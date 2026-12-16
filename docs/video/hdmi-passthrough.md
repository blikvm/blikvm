# HDMI passthrough

## BliKVM v3 HAT on Raspberry Pi 4B {#pi4b}

The Pi sends captured video and audio to a local monitor on **HDMI 0** or **HDMI 1**. It uses one port at a time. See [v3 HAT loopout setup](../device-guides/BliKVM-v3-guide.mdx#hdmi-loopout) for cabling and switch location.

Loopout limits H.264 encoding and local HDMI output to **30 fps** until you turn it off or restart the device.

| What you see | What to check |
| --- | --- |
| No HDMI Loopout switch | Check that you have a Raspberry Pi 4B, a BliKVM version with loopout support, and permission to configure the device. |
| Waiting for video signal | Check the target computer’s video output and look for a picture in the web interface. |
| HDMI output unavailable. Check the display connection. | Turn on the monitor and check the selected input and Micro HDMI cable. |
| Playing on HDMI0 / Playing on HDMI1 | Check that the monitor is connected to the port shown. |

## Other models

Follow the wiring diagram for your model. The output method and available controls depend on the hardware and software version.

For local video but a black web picture, inspect capture and transport. For working web video but a dark local monitor, inspect passthrough cabling, monitor source and mode compatibility. Maximum HDMI input capability is not network-encoding resolution; see [Video modes](./video-modes.md).
