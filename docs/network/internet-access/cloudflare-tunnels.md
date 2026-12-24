# Remote access to BliKVM with Cloudflare

<iframe
  style={{display: 'block', width: '100%', maxWidth: '560px', aspectRatio: '16 / 9', height: 'auto', border: 0}}
  src="https://www.youtube.com/embed/jXr0UUdD51Y?si=pwrVMgmqpHU7JeB6"
  title="Set up Cloudflare Tunnel for BliKVM V4 with Codex"
  loading="lazy"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>

Sign in as an administrator and install **Cloudflare** from **Settings → App Center → Store**. Configure it under **Settings → Remote Access → Cloudflare**. The connector runs on BliKVM itself, so you don't need a separate computer to run `cloudflared`.

| Goal | Enable | What you need |
| --- | --- | --- |
| Open the BliKVM web interface from outside your network | Cloudflare Tunnel | A domain managed by Cloudflare and a tunnel token |
| Relay WebRTC video when the page loads and local video works, but a direct remote connection fails | Cloudflare Realtime TURN | A TURN key ID and its API token |
| Access the web interface by domain name and relay video | Both | Both sets of credentials |

:::tip Automate Cloudflare setup with AI
Cloudflare supports command-line tools (CLI) and APIs. Once you install the extension, an AI assistant with permission to run commands, manage your Cloudflare resources and operate the BliKVM admin interface can automate the entire setup.

Replace the sample hostname and email address in this prompt before using it.

> Use Cloudflare's CLI and API to create a remotely managed tunnel for BliKVM. First configure Cloudflare Access to allow only `me@example.com`. Then route `kvm.example.com` to the device's local HTTPS service. In BliKVM, open Remote Access → Cloudflare, configure and enable Tunnel, and check the connection status. Keep BliKVM login enabled. Never print tokens in replies or logs.

If you need a video relay, the assistant can also [create a TURN key with the Cloudflare CLI](https://developers.cloudflare.com/realtime/turn/generate-credentials/) and follow step 3. Grant access through a secure credential manager. Keep secrets out of chat. See the [Cloudflare Tunnel API guide](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel-api/).
:::

## 1. Install Cloudflare from App Center

1. Sign in to BliKVM on your local network and confirm that you can see video from the target computer.
2. Open **Settings → App Center → Store**, search for **Cloudflare**, and select **Install**.
3. Select **Open** or go to **Settings → Remote Access → Cloudflare**. You can enable either service independently. If you already have remote web access and only need a video relay, skip to step 3 below.

:::important Version requirements
[Cloudflare extension 2026.12.3](https://github.com/blikvm/blikvm-apps/releases/tag/cloudflared-v2026.12.3) supports ARM64 builds for Pi 4B, CM4, RV1126B and BliKVM v4. It requires **System 3.1.3 or later** and **BliKVM core App 3.1.4-dev.2026121981 or later**.

If the Cloudflare settings are missing after installation, check both versions. The stock 3.1.3 core App does not support this extension. Installing the extension leaves your System and core App versions unchanged. See [Updates and maintenance](../../function/update.md).
:::

## 2. Access the web interface through a tunnel

Replace `kvm.example.com` with your own hostname throughout this example.

### Create the tunnel and connect BliKVM

1. In the [Cloudflare dashboard](https://dash.cloudflare.com/), open **Networking → Tunnels**. Create a remotely managed tunnel and give it a name such as `blikvm`.
2. Open the tunnel details and copy the token from **Overview → Tunnel token**. If you see an installation command, copy only the token starting with `eyJ`. You can skip running the command on the device.
3. In BliKVM, go to **Settings → Remote Access → Cloudflare**. Paste the token into the **Cloudflare Tunnel** token field, save the settings and enable Tunnel.
4. Check that the connector is online in the Cloudflare dashboard before adding the hostname.

### Restrict access and add a route

:::warning Protect the hostname before publishing it
In Cloudflare Zero Trust, open **Access → Applications** and add a self-hosted application for `kvm.example.com`. Create an Allow policy limited to trusted users or groups. Keep BliKVM authentication enabled and exclude tokens from screenshots and shared logs.
:::

In the tunnel details, select **Routes → Add route → Published application**. Configure the service and save the route.

| Setting | Example | Notes |
| --- | --- | --- |
| Hostname | `kvm.example.com` | Use the hostname protected by your Access policy. |
| Service type | `HTTPS` | By default, BliKVM uses HTTP for redirects. |
| URL | `127.0.0.1:443` | The connector and web service run on the same device. If you changed the HTTPS port, check your [web port settings](../https.md). |
| Origin Server Name | DNS name on the device certificate | If the certificate covers a domain instead of the loopback IP, enter the matching DNS name. The connector must also trust the issuer. |

Use HTTPS for the public address and leave **HTTP Host Header** unset to preserve the public hostname. **Origin Server Name** is used for upstream certificate verification. If the page loads but login or WebSocket upgrades return `403`, check the Access policy and [reverse proxy settings](./reverse-proxy.md).

For a self-signed certificate, review the [certificate settings](../certificates.md) and establish trust at the origin. The browser sees Cloudflare's public certificate. The connector verifies the certificate served by BliKVM.

Check the Cloudflare status panel in BliKVM. It lists exact hostnames routed to local HTTP port 80 or HTTPS port 443. If you use a custom port, test the hostname directly.

Turn off Wi-Fi on your phone and open `https://kvm.example.com` over cellular data. Authenticate with Cloudflare Access, sign in to BliKVM and test video, keyboard and mouse control. **If video works, you can skip TURN.**

## 3. Enable a WebRTC video relay if needed

Tunnel carries web traffic. WebRTC establishes a separate media connection. If video works locally but fails remotely, you can relay it through Cloudflare Realtime TURN.

1. In the Cloudflare dashboard, go to **Realtime → TURN** and [create a dedicated TURN key](https://developers.cloudflare.com/realtime/turn/generate-credentials/) for this device.
2. In BliKVM, open **Settings → Remote Access → Cloudflare** and enter both values under **Cloudflare Realtime TURN**.

   | BliKVM field | Value from Cloudflare |
   | --- | --- |
   | TURN Key ID | The key ID (`uid`) |
   | API Token | The secret for that same TURN key (`secret`) |

3. Save the settings, enable TURN and **reload the viewer in your browser** to establish a new WebRTC connection.
4. Allow outbound **UDP 3478** from BliKVM. Browsers also support TURN over **TLS 443**. Cloudflare may charge for relay traffic.

The connector refreshes short-lived WebRTC credentials automatically. You can leave the temporary username and password to the connector. Never enter a tunnel token or an account-level API token in the TURN API Token field. BliKVM stores saved tokens on the device. Leave token fields blank to reuse the saved values when changing other settings.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Cloudflare is missing from the store | Check administrator access, platform compatibility, both software versions and connectivity to the [app catalog](https://github.com/blikvm/blikvm-apps/blob/HEAD/catalog/v2/catalog.json). |
| Tunnel is offline | Check the device's Internet connection. Verify that you copied only the token for this tunnel. |
| Tunnel is online but the hostname returns 502 | Check the HTTPS port, origin certificate name and trust chain. See [Origin TLS settings](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/origin-parameters/). |
| Login works but video fails | Verify local video, check the TURN key and outbound UDP 3478, then reload the viewer. See [WebRTC troubleshooting](../../video/webrtc.md). |

Cloudflare documentation · [Create a tunnel and publish an application](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/) · [Get or rotate a tunnel token](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/)
