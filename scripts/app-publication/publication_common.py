"""Read-only identity and transfer checks for the app publication stages."""

import hashlib
import json
import re
import ssl
import time
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlsplit
from urllib.request import Request, urlopen

GITHUB = "blikvm/blikvm-apps"
ATOMGIT = "weixin_43053387/blikvm-apps-mirror"
APPLICATIONS = {"cloudflared": ("Cloudflare", "Tunnel and WebRTC TURN for BliKVM ARM64 (bcm2711, rv1126b, sun50i)")}
STABLE_VERSION = re.compile(r"^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$")
CATALOG_LIMIT = 256 * 1024
CHECKSUMS = "SHA256SUMS"


class PublicationError(Exception):
    """An error suitable for printing without release credentials."""


def require(condition, message):
    if not condition:
        raise PublicationError(message)


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def catalogue_url(host, version):
    relative = f"catalog/v{version}/catalog.json"
    if host == "github":
        return f"https://raw.githubusercontent.com/{GITHUB}/main/{relative}"
    if host == "atomgit":
        return f"https://api.atomgit.com/api/v5/repos/{ATOMGIT}/raw/{quote(relative, safe='')}?ref=main"
    raise PublicationError("Unexpected catalog host")


def release_url(host, tag):
    origin = f"https://github.com/{GITHUB}" if host == "github" else f"https://atomgit.com/{ATOMGIT}"
    return f"{origin}/releases/tag/{tag}"


def asset_url(host, tag, filename):
    return release_url(host, tag).replace("/releases/tag/", "/releases/download/") + "/" + filename


def fetch(url, maximum, destination=None, *, not_found=False):
    require(urlsplit(url).scheme == "https", "Expected HTTPS")
    try:
        with urlopen(Request(url, headers={"Accept-Encoding": "identity"}), timeout=45) as response:
            require(response.status == 200 and urlsplit(response.url).scheme == "https",
                    "Expected an anonymous HTTPS response")
            digest = hashlib.sha256()
            if destination is None:
                data = response.read(maximum + 1)
                require(len(data) <= maximum, "Public download exceeds its declared limit")
                return data
            size = 0
            with destination.open("wb") as target:
                for block in iter(lambda: response.read(1024 * 1024), b""):
                    size += len(block)
                    require(size <= maximum, "Public download exceeds its declared size")
                    digest.update(block)
                    target.write(block)
            return size, digest.hexdigest()
    except HTTPError as error:
        if not_found and error.code == 404:
            return None
        raise PublicationError(f"Public download returned HTTP {error.code}") from None
    except (URLError, ssl.SSLError, OSError):
        raise PublicationError("Public download could not complete") from None


def verify_public_asset(host, row, name, expected, destination):
    url = asset_url(host, row["tag"], name)
    for delay in (0, 2, 5, 10, 20, 30):
        if delay:
            time.sleep(delay)
        try:
            result = fetch(url, expected[0], destination)
        except PublicationError:
            continue
        require(result == expected, f"Immutable {host} asset does not match: {name}")
        return
    raise PublicationError(f"Anonymous {host} download unavailable: {name}")


def checksum_bytes(row):
    return f'{row["sha256"]}  {row["file"]}\n'.encode()


def expected_assets(row):
    checksums = checksum_bytes(row)
    return {row["file"]: (row["size"], row["sha256"]), CHECKSUMS: (len(checksums), sha256(checksums))}


def read_plan(path):
    plan = json.loads(path.read_text())
    require(set(plan["releases"]) == set(APPLICATIONS), "Expected exactly the Cloudflare extension")
    require(re.fullmatch(r"[0-9a-f]{40}", plan["githubTarget"]) is not None, "Invalid GitHub release commit")
    for app, row in plan["releases"].items():
        version = row["version"]
        require(STABLE_VERSION.fullmatch(version) is not None, f"Expected a stable version for {app}")
        require(row["tag"] == f"{app}-v{version}", f"Unexpected tag for {app}")
        require(row["file"] == f"blikvm-{app}-{version}-arm64.tar.gz", f"Unexpected archive name for {app}")
        require(re.fullmatch(r"[0-9a-f]{64}", row["sha256"]) and 0 < row["size"] <= 100 * 1024 * 1024,
                f"Invalid archive metadata for {app}")
    for host in ("github", "atomgit"):
        for key in ("previous", "v2"):
            require(re.fullmatch(r"[0-9a-f]{64}", plan["catalogs"][host][key]) is not None,
                    f"Invalid {host} catalog digest")
    return plan


