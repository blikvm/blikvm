# WireGuard

If **WireGuard** is missing from Remote Access, sign in as an administrator and check the [App Center](../../function/app-center.mdx) store. Install it if available, then open its settings under **Installed**.

Open **Settings → Remote Access → WireGuard**. Prepare `wg0.conf` for your existing VPN service. This page manages the device tunnel, not VPN-server deployment.

## Upload and enable

1. Have the VPN administrator allocate a unique tunnel address and key, peers, Endpoint, AllowedIPs and required DNS.
2. Choose the configuration and use **Upload** or **Upload and enable**.
3. Check the saved configuration, service state and tunnel IP. Check the download options before backing up.
4. Join the management computer to a routable VPN network and open the displayed VPN address.
5. Verify video, input and reconnection after refresh.

## Choosing a backup

Newer development builds offer two downloads. **Download without keys** relies on the keys retained on this device. It cannot restore a tunnel on a replacement device. If the device cannot confirm key removal, the browser cancels this download.

**Download full configuration** includes the private key and any preshared keys. Keep it in protected storage and out of support tickets. Treat older **Download current file** exports as sensitive too.

## Troubleshooting

- No handshake: check server Endpoint, UDP reachability, keys and peer settings.
- Handshake but no access: check AllowedIPs, both routes, firewalls and address conflicts.
- Configuration exists but service disabled: upload and tunnel activation are separate states.
- Other outbound traffic fails: inspect default-route takeover and DNS reachability.

The web flow needs no old package-install, `iptables` or `systemctl` examples. Full-tunnel routes such as `0.0.0.0/0` change device egress and should be chosen by an administrator who knows the topology, not used as universal defaults.
