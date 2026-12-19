"""Mirror reviewed application releases and their signed catalogue."""

import argparse
import base64
import importlib.util
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import HTTPRedirectHandler, Request, build_opener

from publication_common import (
    APPLICATIONS, ATOMGIT, PublicationError, expected_assets,
    read_plan, release_url, require, sha256, fetch, catalogue_url, verify_public_asset,
)

OWNER = ATOMGIT.split("/")[0]
REPO = "/repos/" + ATOMGIT
RELEASES = REPO + "/releases"
CATALOG = REPO + "/contents/catalog/v2/catalog.json"


class AtomGitEndpointError(PublicationError):
    def __init__(self, method, route, status=None, message=None):
        self.status = status
        detail = f"returned HTTP {status}" if status is not None else "could not complete"
        super().__init__(f"AtomGit {method} {route} {detail}" + (f" ({message})" if message else ""))


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, request, file, status, message, headers, new_url):
        return None


def atomgit(token, route, method="GET", fields=None, *, allow_missing=False, host="api.atomgit.com"):
    query = {"access_token": token}
    data = None
    if method == "GET":
        query.update(fields or {})
    elif fields is not None:
        data = json.dumps(fields).encode()
    url = f"https://{host}/api/v5{route}?{urlencode(query)}"
    request = Request(url, method=method, data=data, headers={
        "Content-Type": "application/json", "Accept": "application/json",
    })
    try:
        with build_opener(NoRedirect).open(request, timeout=35) as response:
            return json.load(response)
    except HTTPError as error:
        if allow_missing and error.code == 404:
            return None
        message = None
        if error.code in (400, 409, 422):
            body = error.read(8192)
            try:
                diagnostic = json.loads(body)
                if isinstance(diagnostic, dict):
                    allowed = ("message", "msg", "error", "error_description", "errorMessage", "error_code",
                               "error_msg", "error_message", "error_info", "errorMessage", "error_description", "description",
                               "code", "status", "reason", "detail", "msg_cn", "msg_en")
                    values = [f"{key}={diagnostic[key]}" for key in allowed
                              if isinstance(diagnostic.get(key), (str, int))]
                    message = "JSON fields=" + ",".join(sorted(diagnostic)) + " " + " ".join(values)
                    if len(values) < 2:
                        brief = json.dumps(diagnostic, ensure_ascii=False)
                        if "://" not in brief and "access_token" not in brief.lower():
                            message += " " + brief
                    message = " ".join(message.replace(token, "[redacted]").split())[:360]
            except (ValueError, AttributeError):
                text = " ".join(body.decode(errors="replace").replace(token, "[redacted]").split())
                if text.startswith("<"):
                    message = "HTML error page"
                else:
                    message = text[:160] or "empty error response"
        raise AtomGitEndpointError(method, route, error.code, message) from None
    except (URLError, OSError, ValueError):
        raise AtomGitEndpointError(method, route) from None


def release_api(token, route="", method="GET", fields=None, allow_missing=False):
    return atomgit(token, RELEASES + route, method, fields, allow_missing=allow_missing)


def check_account(token):
    repo = atomgit(token, REPO)
    require(repo["full_name"] == ATOMGIT and repo["private"] is False and repo["default_branch"] == "main",
            "AtomGit repository identity, visibility or default branch changed")
    # The known release token may omit profile scope. Its personal repository
    # listing provides the owner proof without widening that token's scope.
    try:
        profile = atomgit(token, "/user")
    except AtomGitEndpointError as error:
        if error.status not in (401, 403):
            raise
        owned = atomgit(token, "/user/repos", fields={"type": "personal", "per_page": 100})
        require(any(item["full_name"] == ATOMGIT and item["owner"]["login"] == OWNER for item in owned),
                "Token does not list the expected personal mirror repository")
    else:
        require(profile.get("login") == OWNER, "Token does not match the expected mirror account")


def release_title(app, row):
    return f'Cloudflare {row["version"]} for BliKVM ARM64'


def existing_release(token, app, row):
    release = release_api(token, "/tags/" + row["tag"], allow_missing=True)
    if release is not None:
        require(release.get("tag_name") == row["tag"] and release.get("prerelease") is False
                and release.get("name") == release_title(app, row)
                and release_url("github", row["tag"]) in release.get("body", ""),
                f"Existing immutable AtomGit release metadata differs: {row['tag']}")
    return release


def ensure_release(token, plan, app, row):
    release = existing_release(token, app, row)
    if release is not None:
        return release
    tag = row["tag"]
    tags = atomgit(token, REPO + "/tags", fields={"page": 1, "per_page": 100})
    require(len(tags) < 100, "AtomGit tag listing needs pagination review")
    if tag not in {item["name"] for item in tags}:
        atomgit(token, REPO + "/tags", "POST", {"refs": "main", "tag_name": tag})
    fields = {
        "tag_name": tag, "name": release_title(app, row),
        "release_status": "latest",
        "body": (f'{APPLICATIONS[app][0]} {row["version"]} for BliKVM App Center. {APPLICATIONS[app][1]}.\n\n'
                 f'Minimum System {plan["minimumSystem"]} and core App {plan["minimumCore"]}.\n'
                 f'Source: {release_url("github", tag)}\nArchive SHA-256: {row["sha256"]}.'),
    }
    try:
        result = atomgit(token, RELEASES, "POST", fields)
    except AtomGitEndpointError as error:
        existing = existing_release(token, app, row)
        if existing is not None:
            return existing
        if error.status not in (400, 404, 405, 500, 502, 503, 504):
            raise
        print(f"{app}: documented endpoint returned {error}", flush=True)
        result = atomgit(token, RELEASES, "POST", fields, host="api.gitcode.com")
    require(result.get("tag_name") == tag and result.get("prerelease") is False,
            f"Unexpected result creating stable AtomGit release: {tag}")
    return result


def firmware_mirror(path):
    spec = importlib.util.spec_from_file_location("verified_firmware_mirror", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    def uploader_api(token, route="", method="GET", fields=None, allow_missing=False):
        try:
            return release_api(token, route, method, fields, allow_missing)
        except AtomGitEndpointError as error:
            raise module.AtomGitAPIError(method, error.status) from None

    module.api = uploader_api
    module.WEB = f"https://gitcode.com/{ATOMGIT}/releases"
    return module


def mirror_app(token, plan, uploader, app, row):
    with TemporaryDirectory(prefix=f"blikvm-{app}-release-") as temporary:
        directory = Path(temporary)
        files = expected_assets(row)
        for name, expected in files.items():
            verify_public_asset("github", row, name, expected, directory / name)
        release = ensure_release(token, plan, app, row)
        existing = uploader.asset_names(release)
        for name, expected in files.items():
            if name not in existing:
                try:
                    uploader.upload_and_verify(token, row["tag"], directory / name, expected)
                except uploader.MirrorError as error:
                    raise PublicationError(str(error)) from None
        for name, expected in files.items():
            verify_public_asset("atomgit", row, name, expected, directory / "atomgit-verification")
        print(f"Verified stable AtomGit release: {release_url('atomgit', row['tag'])}", flush=True)

def verify_releases(token, plan):
    for app, row in plan["releases"].items():
        require(existing_release(token, app, row) is not None, f"Missing stable AtomGit release: {row['tag']}")
        with TemporaryDirectory(prefix=f"verify-{app}-mirror-") as temporary:
            for name, expected in expected_assets(row).items():
                verify_public_asset("atomgit", row, name, expected, Path(temporary) / name)


def current(token, plan):
    existing = atomgit(token, CATALOG, fields={"ref":"main"})
    digest = sha256(base64.b64decode(existing["content"]))
    require(digest in plan["catalogs"]["atomgit"].values(), "Review concurrent catalogue edit before publication: " + digest)
    print("Verified current mirror catalogue",digest,flush=True)
    return existing, digest


def publish_catalogue(token, plan, source):
    candidate = source.read_bytes()
    require(sha256(candidate)==plan["catalogs"]["atomgit"]["v2"],"Invalid mirror catalogue digest")
    verify_releases(token, plan)
    existing,digest=current(token,plan)
    if digest!=sha256(candidate):
        atomgit(token,CATALOG,"PUT",{"content":base64.b64encode(candidate).decode(),"sha":existing["sha"],
            "branch":"main","message":"Update signed Cloudflare to 2026.12.3 for ARM64"})
    for delay in (0,5,10,20,30):
        time.sleep(delay)
        try:
            if sha256(fetch(catalogue_url("atomgit",2),262144)) == sha256(candidate):
                print("Verified public AtomGit catalogue",flush=True)
                return
        except PublicationError:
            continue
    raise PublicationError("Mirror catalogue not available anonymously")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", choices=("preflight", "assets", "catalog"))
    parser.add_argument("plan", type=Path)
    parser.add_argument("catalog", type=Path)
    parser.add_argument("--uploader", type=Path, help="existing scripts/mirror-atomgit-release.py")
    args = parser.parse_args()
    try:
        token = os.environ.pop("ATOMGIT_TOKEN", "")
        require(bool(token), "AtomGit workflow token is unavailable")
        check_account(token)
        plan = read_plan(args.plan)
        current(token,plan)
        if args.stage == "preflight":
            for app, row in plan["releases"].items():
                existing = existing_release(token, app, row)
                print(json.dumps({"app": app, "tag": row["tag"], "existing": existing is not None}), flush=True)
        elif args.stage == "assets":
            require(args.uploader is not None, "Provide the existing verified release uploader")
            mirror_app(token,plan,firmware_mirror(args.uploader),"cloudflared",plan["releases"]["cloudflared"])
        else:
            publish_catalogue(token, plan, args.catalog)
    except PublicationError as error:
        parser.exit(1, str(error) + "\n")


if __name__ == "__main__":
    main()
