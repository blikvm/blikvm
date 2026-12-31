---
slug: diy-blikvm-aura-c792
title: "Build a BliKVM with a Luckfox Aura RV1126B and C792"
description: "Wire HDMI loop-out, CSI-2 and I²S audio, then use a browser to enter the BIOS, mount an ISO and forward a webcam and microphone. Includes wiring diagrams and four demos."
authors: [blikvm]
tags: [blikvm, c792, hdmi-to-csi, video-capture]
image: /assets/images/diy-blikvm-aura-c792/metal-case.webp
---

Your PC is waiting at the boot menu. Its operating system hasn’t started, so there’s no remote desktop to connect to. With HDMI and USB plugged into this little box, you can see the menu in a browser, press a key and boot a rescue ISO from your laptop. The PC needs no remote access software.

<!-- truncate -->

![BliKVM in its metal enclosure](/assets/images/diy-blikvm-aura-c792/metal-case.webp)

## GSV2001 HDMI splitter with one input and two outputs

The GSV2001 on the [C792](/docs/device-guides/C792) splits one HDMI input into two paths. One drives the desk monitor. The other feeds the TC358743 on the board. You only need one HDMI port on the PC and no external splitter.

| Signal path | What to expect |
|---|---|
| HDMI input | Up to 4K at 60 Hz, depending on the source and display |
| 1 · Local loop-out | HDMI Loop-out drives the desk monitor at up to 4K at 60 Hz. |
| 2 · Remote capture | The TC358743 sends up to 1080p60 to the Aura over four CSI-2 lanes on the 22-pin port. |
| Aura → browser | The RV1126B supports H.264 and H.265. Start with H.264. |

> **Local 4K and remote 1080p at the same time.** With a 4K 60 Hz input, the C792 preserves 4K on the monitor and scales the capture feed to 1080p60. Both users can follow the same boot sequence.

## Identify the parts

Start with the two boards. The black Aura board with Ethernet and four USB ports runs BliKVM. The green C792 board has two HDMI sockets and captures the picture. The white ribbon carries video between them.

![Parts for the metal enclosure build](/assets/images/diy-blikvm-aura-c792/parts.webp)

| Position | Parts | What to check |
|---|---|---|
| Left | Metal lid and base | Align the openings and check that plugs can seat fully. |
| Center | Aura above the C792 | Check port orientation and mounting holes. |
| Right | Antennas, coax leads and power lead | Secure the mounts, check polarity and avoid pinching wires. |
| Lower left | Brass standoffs and screws | Sort by mounting position and check lengths. |
| Lower center | Ribbon and jumpers | With power off, check ribbon contacts and audio pins. |

This build uses a metal enclosure. Check your kit list for the included parts.

## What you’ll need

![Luckfox Aura development board. Image from Luckfox.](/assets/images/diy-blikvm-aura-c792/aura.webp)

![BliKVM C792, front and back. Find the 22-pin CSI-2 socket at the bottom right.](/assets/images/C792/image-20250520101420516.webp)

| Part | What to look for |
|---|---|
| 1 × [Luckfox Aura](https://www.luckfox.cn/Luckfox-Aura) | RV1126B board, boot media, suitable power supply and heatsink |
| 1 × [BliKVM C792](/docs/device-guides/C792) | GSV2001 provides 1×2 HDMI splitting and TC358743 converts it to CSI-2 |
| 1 × four-lane ribbon or adapter | C792 22-pin to Aura CSI0. Check pinout, pitch, contact faces and I²C lines at both ends. |
| HDMI, USB data and Ethernet cables | Add a second HDMI cable if you want a local monitor. |
| Power and audio leads | Give the C792 a stable, separate 5 V supply. Add four jumper wires for HDMI audio. |
| Enclosure | Metal enclosure with matching standoffs and screws. |

### Trace the signal paths

![GSV2001 splits HDMI between the local monitor and the onboard TC358743.](/assets/images/diy-blikvm-aura-c792/wiring-en.svg)

**Disconnect power before handling the ribbon.** Locate pin 1 on both boards and verify the adapter mapping before closing the latches. The other socket on the C792 has 15 pins and two data lanes. Use the 22-pin connector for 1080p60. Matching ribbon widths alone cannot establish compatibility.

## Get a picture in your browser

1. **Choose the full image.** From the [v3.1.4 release](https://github.com/blikvm/blikvm/releases/tag/v3.1.4), download `blikvm-rv1126b-tc358743-3.1.4.img.xz` and `SHA256SUMS`. Verify the compressed file before extracting the `.img`. Back up the microSD card, then [write and verify the image](/docs/getting-started/flashing-os). A fresh installation needs the full image. App archives and system update bundles cannot boot a blank card.
2. **Start with one display path.** With power off, connect CSI0 and the audio leads described below. Run HDMI from the target PC to HDMI Input on the C792. Leave Loop-out empty for the first test. Connect Ethernet and power, then start the Aura and the PC.
3. **Open the console.** Find the Aura in your router’s DHCP list. Browse to its address from the same LAN and follow [First steps](/docs/getting-started/first-steps) to sign in and set a unique password. Set the PC to 1920 × 1080 at 60 Hz and start with H.264.
4. **Try a key before the OS loads.** Following the board’s power arrangement, connect the Aura USB Device / OTG port to the PC with a data cable. Enable keyboard and mouse. Restart the PC, enter firmware setup and move the highlight with the arrow keys. Exit without saving.
5. **Reconnect the desk monitor.** Plug it into HDMI Loop-out. The PC may read a different EDID and change modes. Once the picture settles, check the monitor timing and browser stream separately.

### Two-way audio takes two paths

**Listen to the PC.** HDMI carries sound to the C792. Wire the TC358743 I²S output to SAI2 M1 on the Aura using the physical pin numbers below. Verify 3.3 V logic compatibility and identify the signals on your C792 before connecting them.

| C792 signal | Aura signal | 40-pin header |
|---|---|---|
| A_SCK · bit clock | SAI2_SCLK_M1 | 35 |
| A_WFS · word select | SAI2_LRCK_M1 | 27 |
| A_SD · data out | SAI2_SDI0_M1 | 40 |
| GND · common ground | GND | 6 or another ground |

The TC358743 provides the clocks. Leave A_OSCK open. Select HDMI playback on the PC, play a test tone and unmute the browser player.

**Send your voice back.** Enable the browser microphone in BliKVM and grant recording permission. On the PC, select the new USB microphone as the recording input. Speak and watch the input meter. Your voice travels back over USB, so HDMI alone only covers playback. [Audio and microphone guide](/docs/peripheral-devices/two-way-audio)

## One cable, several USB devices

Open **Keyboard & USB → Custom USB functions**. Start with the keyboard and one mouse mode. Enable the devices you need, apply the USB changes and let the PC finish detecting them before sending input.

![The USB panel in our Chinese build. The counters at the top show endpoint use.](/assets/images/diy-blikvm-aura-c792/usb.png)

### Install an OS or move files

Enable **USB mass storage**. Mount an ISO and select the virtual optical drive in the PC’s boot menu. For a driver transfer, switch to a virtual flash drive. Eject it on the PC after writing, then unmount it in BliKVM. [Virtual media guide](/docs/peripheral-devices/msd)

### Add a network adapter

Under **USB networking**, choose RNDIS or NCM according to the drivers on the PC. Pick a subnet that doesn’t overlap your LAN or VPN. Enable DHCP and check the new adapter with `ipconfig` on Windows or `ip addr` on Linux. This address belongs to the PC’s USB adapter. Keep using the Aura’s LAN address to open the console.

### Bring your webcam to a remote meeting

Use a trusted HTTPS connection. Enable the **UVC camera**, allow the browser to use your webcam and start forwarding. For voice, allow microphone access and enable USB mic forwarding too. In the PC’s meeting app, select the USB camera and microphone. Check the preview and input level before joining. Your camera feed travels in the opposite direction to the HDMI picture. [Camera forwarding](/docs/video/cameras)

> **Why can’t I enable everything?** The screenshot shows 6 of 9 IN endpoints in use. The microphone and UVC camera each need two more, bringing the total to 10. Turning off the unused mouse mode frees one IN endpoint. Check the counters on [your USB settings page](/docs/peripheral-devices/usb) before applying a combination.

### A few useful console tools

Send key combinations with the on-screen keyboard or save repeated sequences as macros. Capture a screenshot, record a boot failure or adjust EDID. On a slow VPN, reduce quality or frame rate first, then try H.265 if your browser can decode it. For a shared lab, assign account permissions, enable two-factor authentication and connect over WireGuard. The REST API and OpenAPI description also let you integrate the console with existing tools. Check the [BliKVM feature list](/features) for availability and permissions.

### Beyond a single PC

Add a compatible BliSwitch to select one of four or eight hosts, or forward a gamepad to a supported console. A phone browser can control a PC. To control a phone, the phone and adapter must support video out and external input. BliKVM software is free with no required subscription or cloud connection. Install WireGuard in App Center or [build an app](https://github.com/blikvm/blikvm-apps).

## Join a meeting on your office PC

Open the meeting app on the office PC. At home, connect to BliKVM in a browser and use your own headset, webcam and microphone.

![Blue runs right to left for playback. Green runs left to right for your webcam and microphone.](/assets/images/diy-blikvm-aura-c792/av-en.webp)

### Test each direction separately

1. **Watch and listen.** Connect the PC’s HDMI output to VIDEO IN. Select HDMI playback on the PC, unmute the browser console and play a test tone in the meeting app. With the C792, check the I²S wiring described earlier.
2. **Send your camera and voice.** Connect OTG to the PC with a USB data cable. Use trusted HTTPS, grant camera and microphone access, enable the UVC camera and browser microphone, apply the USB settings and start forwarding.
3. **Check the meeting app.** Select the new USB camera and USB microphone. Wave at the preview and speak. Check the picture and input meter before joining.

| Symptom | First checks |
|---|---|
| I see them, but they can’t see me | Browser camera permission, UVC forwarding and the camera selected in the meeting app. |
| They can’t hear me | Local mic permission, USB recording input on the PC and meeting mute controls. |
| I can’t hear them | HDMI playback on the PC, I²S wiring and browser mute controls. |

[Watch the demo](https://www.bilibili.com/video/BV1xruq6GEUX/) at 00:05 for both paths, 01:06 for the camera preview and 01:11 for the two-person call.

## Four hands-on demos

Open the titles or scan the codes for the original Mandarin videos on Bilibili. Try input first. Use a spare computer for the installer walkthrough.

### [From wiring to remote control](https://www.bilibili.com/video/BV13FUVzhEaR/)

[![C792 wiring and console tour](/assets/images/diy-blikvm-aura-c792/wiring-demo-en.webp)](https://www.bilibili.com/video/BV13FUVzhEaR/)

Compare HDMI loop-out at **00:32** with USB input at **00:42**. Use the arrow keys to move the BIOS highlight. At **01:45**, try a two-way file transfer. Write a sample file to the virtual flash drive, eject it safely and read it back on the other side.

### [Install Ubuntu with AI assistance](https://www.bilibili.com/video/BV1bEUhz3EKB/)

[![BliKVM and OpenAI Skydive](/assets/images/diy-blikvm-aura-c792/ubuntu-demo-en.webp)](https://www.bilibili.com/video/BV1bEUhz3EKB/)

OpenAI Skydive operates the BliKVM web console. Watch the ISO check at **00:12**, BIOS at **00:23** and virtual DVD selection at **00:31**. At **00:42**, the agent pauses before erasing a disk. For a dry run, stop there, quit the installer and unmount the ISO.

### [Send multilingual text and emoji](https://www.bilibili.com/video/BV1qBCXzuECD/)

[![Multilingual paste demo](/assets/images/diy-blikvm-aura-c792/paste-demo-en.webp)](https://www.bilibili.com/video/BV1qBCXzuECD/)

At **00:17**, open Paste. Match the target OS and keyboard layout. Focus a text editor and try `测试 / 日本語 / Hello` and an emoji. Keep focus while the USB keyboard sends the text. For Windows setup, see **00:55** and the [OS-specific guide](/docs/peripheral-devices/paste-ocr).

### [Join a meeting on the remote PC](https://www.bilibili.com/video/BV1xruq6GEUX/)

[![Two-way audio and video](/assets/images/diy-blikvm-aura-c792/meeting-demo-en.webp)](https://www.bilibili.com/video/BV1xruq6GEUX/)

At **00:05**, follow both paths. HDMI brings the meeting back to your browser. Allow camera and mic access, enable UVC and USB microphone forwarding, then select both in the remote meeting app. See the preview at **01:06** and both participants at **01:11**.

## Fit the metal enclosure and test the build

![BliKVM in the unbranded metal enclosure](/assets/images/diy-blikvm-aura-c792/case-no-logo.webp)

Disconnect power and align both boards with the mounting holes in the metal enclosure. Check that the HDMI, Ethernet and USB plugs seat fully. Connect the ribbon, audio and antenna leads. Make sure the lid clears the cables before tightening the screws.

### Put the finished build through a boot cycle

Restart the PC. From the browser, open the boot menu and select a mounted rescue ISO. Once its welcome screen appears, exit, unmount the image and boot normally. This single test exercises pre-boot video, keyboard input and the virtual optical drive.

| Symptom | First checks |
|---|---|
| Local picture, blank browser | Set 1080p60, check CSI0 and look for tc358743 in the image name. |
| Picture but no input | Check OTG data cable, input permissions and keyboard detection on the PC. |
| Picture but no sound | Check HDMI playback, shared I²S ground and the browser mute control. |
