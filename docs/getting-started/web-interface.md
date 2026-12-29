# Web interface guide

The console combines the controlled computer's picture, input tools and device settings. Distinguish the two devices: **ATX actions affect the computer; a maintenance reboot restarts BliKVM**.

![Demo settings groups](/assets/images/software-current/settings-en.webp)

*Demo screenshot: actual menus depend on device capabilities and account permissions.*

## Toolbar: everyday tasks

| Tool | Purpose | Verify the result |
| --- | --- | --- |
| Keyboard | Send keys or combinations with the on-screen keyboard. | The computer receives the selected keys. |
| Paste | Type text into the focused program through keyboard emulation. | Test a short passage in an editor before sending long commands. |
| Text extraction | Recognize text in a selected area of the picture. | Check the recognized text before copying or using it. |
| Virtual media | Present an image on BliKVM as USB storage. | The computer detects a disk or CD/DVD. |
| Keyboard macros | Run a configured input sequence. | Check the sequence and window focus before execution. |
| Screenshot / recording | Save a frame or use browser-supported recording. | Inspect the downloaded file; see [video modes](../video/video-modes.md). |
| ATX power | Send power or reset actions over optional ATX wiring. | Check the computer's power state and the requested action. |
| Settings / fullscreen / user | Configure the device, change layout or manage the account. | Opening settings does not itself change the computer's OS. |

**Paste is keyboard input, not a shared clipboard or file transfer.** Results depend on keyboard layout and focus. OCR processes video pixels; it does not read the computer's files or clipboard. Audio and camera tools also depend on configuration, permissions and browser support.

English and other characters available on the target layout need no target OS setup. For characters outside that layout, such as Chinese and Japanese text, see the [paste setup guide](../peripheral-devices/paste-ocr.md).

## Settings: find an entry by task

Open the gear menu and search by setting name or keyword. Available controls depend on the App version, hardware and account permissions.

| Group | Typical tasks |
| --- | --- |
| Device | Check health, display settings and updates. On v4 with a buzzer, 3.1.4 development builds offer **Find this device**. Set a beep duration or stop it early. |
| Video & Camera | Configure HDMI video, external USB cameras and browser camera forwarding. |
| Keyboard, Mouse & USB | Select input modes, USB functions and USB networking. |
| Network | Set IP addresses, time, preferred uplink and Wake-on-LAN. Enable mDNS in Network Details to copy the .local address and download the local CA certificate. |
| KVM Switch | Select or configure an external switch. |
| Remote Access | Configure [VNC Service](../function/vnc.md) and installed networking apps. |
| Account Management | Manage accounts, passwords, two-factor authentication and API tokens. |
| [App Center](../function/app-center.mdx) | Install, update and uninstall extensions. |
| Maintenance | Configure serial ports, manage scripts and troubleshoot the device. |
| Web UI Preferences | Adjust language, theme, input and notifications. |

**Menu changes.** In App 3.1.3, **Network** contains HTTPS certificates, SSH and IP access rules. **Maintenance** contains Prometheus, Home Assistant and IPMI / Redfish. In 3.1.4 development builds, these groups move to **Security** and **Integrations**, respectively.

### App Center and device management

As an administrator, open the **Store** in [App Center](../function/app-center.mdx) and check the minimum App version before installing an extension. Under **Installed**, open settings, update or uninstall the extension. Networking options include WireGuard, Tailscale, ZeroTier and NetBird. For [Cloudflare](../network/internet-access/cloudflare-tunnels.md), check the separate requirements for web access and media relay.

[BliKVM Manager](../function/manager.md) requires App 3.1.4-dev.2026122105 or later. Use the new-tab icon in the installed list to open the device directory and check online status.

### Home Assistant

Search settings for **Home Assistant**, enter the MQTT broker address, port and credentials, test the connection and enable auto-discovery. Home Assistant on the same broker can display device availability, HDMI signal and USB HID connection status. For power and reset buttons, check the [ATX wiring](../function/atx.md) before enabling remote control.

Some actions require an administrator. Operators can receive individual feature permissions; viewers have no keyboard or mouse control. See [Accounts and security](./auth.mdx).

## A typical session

1. Sign in, verify the computer's picture and click the video area before input.
2. For input problems, check keyboard, mouse and USB settings first.
3. Use toolbar tools for temporary tasks such as paste and virtual media, and settings for device configuration.
4. Sign out through the user menu before leaving a shared management computer.

The current software shares input between authorized users. Coordinate with other users before acting; no exclusive-control acquisition or takeover step is required.

## Connection failures

Page access, video and USB input are separate checks. A black screen may come from HDMI, ICE errors from the media network, and failed input from USB or permissions. Start with the [first-steps checklist](./first-steps.mdx), then use the relevant function guide.
