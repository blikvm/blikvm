# NetBird

Join BliKVM to your team's NetBird network and open its assigned address from an authorized computer. NetBird runs on BliKVM, so you can keep working through a reinstall as long as BliKVM stays powered and connected.

## Install and connect

1. Keep LAN access available. Ask your administrator for a valid **Setup Key** and confirm the new peer's groups and access policy. For a self-hosted deployment, get the management server URL.
2. As an administrator, open **Settings → App Center → Store**, find **NetBird**, check version requirements and install it. Open an existing installation under **Installed**.
3. Leave the management server URL empty for NetBird Cloud or enter your own server URL. Supply the **Setup Key** for first enrollment, save and connect.
4. Confirm the peer, groups and access in your management console. Open the assigned BliKVM address on another authorized computer and sign in.
5. Test login, sustained video and input over an external connection such as a phone hotspot. Refresh and check that the session reconnects.

## Troubleshooting

- **Missing app** — Check that the [App Center](../../function/app-center.mdx) store loaded. Check the platform, System and App requirements. If a script already runs NetBird, identify the active instance before starting another client.
- **Cannot enroll** — Check the management URL, device time, DNS, key expiration and remaining uses. Keep the setup key out of screenshots and support tickets.
- **Address assigned but console unreachable** — Verify that both peers are online, check group policies and make sure you used the address assigned to BliKVM.
- **Console loads without video** — Check HDMI on the LAN, then verify the [WebRTC media path](../../video/webrtc.md).

Before stopping or updating the app, test that you can sign in over the LAN or through another remote connection.
