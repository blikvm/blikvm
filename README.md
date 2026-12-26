# Boot Ubuntu from a physical drive connected to BliKVM

[Hardware retest for issue #100](https://github.com/blikvm/blikvm/issues/100) · 26 December 2026

These 13 original 1920 × 1080 HDMI captures follow a single run on a CM4-based BliKVM. A development build exposed a 64 GB USB drive to a physical PC as read-only storage. The PC booted Ubuntu 26.10 through its one-time UEFI menu. We selected **Try Ubuntu** and left the internal OS in place.

For a short video, use **01 → 02 → 03 → 05 → 07 → 10 → 12 → 13**. [shots.csv](./shots.csv) includes English and Chinese captions.

Ubuntu ejected the drive on exit. The KVM service restored the previous virtual CD-ROM while keeping the keyboard connected. We waited about 50 seconds after ejection, pressed Enter once and watched the PC restart into its original OS. The final login screen was left out for privacy.

This demonstrates the CM4 test setup. V4 Unraid boot and USB identity for licensing still need separate validation.
