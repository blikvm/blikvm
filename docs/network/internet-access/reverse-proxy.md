# Reverse proxy

**Use HTTPS for both connections.** Open `https://kvm.example.com` in the browser and point the proxy at the device's [HTTPS port](../https.md). By default, the HTTP port redirects to HTTPS. Using that redirect port as the upstream can cause a redirect loop or a failed WebSocket upgrade.

The proxy handles the web interface, API and WebSocket signaling. WebRTC media needs a separate reachable path.

## Deployment checklist

1. Confirm the proxy can reach the device's HTTPS address.
2. Configure domain and certificates, appropriate original Host / forwarding information and WebSocket upgrades.
3. Set long-connection timeouts and upload limits suitable for media and update packages.
4. Use a deployment that verifies the upstream certificate. Keep device authentication enabled.
5. Test page access, login, WebRTC, terminal and necessary uploads separately.

## Nginx example

Place both blocks inside `http`. Replace the public hostname, certificate paths, device address and port. Set `proxy_ssl_name` to a DNS name on the device certificate and trust its issuer. For a self-signed device certificate, verify it before installing it as a trusted certificate. See [certificate settings](../certificates.md).

```nginx
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

server {
    listen 443 ssl;
    server_name kvm.example.com;
    ssl_certificate     /etc/nginx/tls/public-chain.pem;
    ssl_certificate_key /etc/nginx/tls/public-key.pem;

    location / {
        proxy_pass https://192.168.1.50:443;
        proxy_ssl_server_name on;
        proxy_ssl_name device.example.lan;
        proxy_ssl_trusted_certificate /etc/nginx/tls/device-ca.pem;
        proxy_ssl_verify on;

        proxy_http_version 1.1;
        proxy_set_header Host $http_host;
        proxy_set_header X-Forwarded-Host $http_host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;
        proxy_read_timeout 3600s;
    }
}
```

Preserve the original `Host` including any non-default port. For example, if users open `https://kvm.example.com:8443`, forward `kvm.example.com:8443`. Nginx `$host` drops the port. If upstream routing requires a different `Host`, overwrite `X-Forwarded-Host` at the trusted edge with the original public host and port. Leave `Origin` and `Sec-Fetch-Site` unchanged.

Run `nginx -t` before reloading. Sign in through the public HTTPS address. In the browser's Network panel, check that the WebSocket request to `/api/v1/stream/webrtc/signaling` returns `101`, then confirm that the video updates. For [Cloudflare Tunnel](./cloudflare-tunnels.md), leave **HTTP Host Header** unset unless routing requires an override.

## Common failures

| Symptom | Check |
| --- | --- |
| Login, settings changes or WebSocket upgrades return `403` | Check proxy access rules, the public hostname and port, and origin headers at each hop. Keep authentication enabled. |
| Static page works but login fails | Cookies, origin information, HTTPS and authentication forwarding |
| Video stays connecting | WebSocket signaling and separate media path; see [WebRTC](../../video/webrtc.md) |
| Upload interrupted | Body-size limits, buffering and timeouts |
| Unexpected IP rule behavior | Actual proxy and device source addresses; not every forwarded header is trusted |

For a fixed-port media path, HTTPS may use the proxy but UDP requires separate [forwarding](./port-forwarding.md). For VPN access, inspect VPN addresses and routing.
