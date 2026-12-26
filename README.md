# Booting Ubuntu from a USB drive connected to BliKVM

[Hardware test for BliKVM issue #100](https://github.com/blikvm/blikvm/issues/100) · 26 December 2026

These 1920 × 1080 JPEGs are unedited HDMI captures in playback order. For a short demo, use **01 → 02 → 03 → 05 → 07 → 10**. The file [shots.csv](./shots.csv) contains English and Chinese captions. Frame 11 documents the exit behavior.

## Test scope

A local test program ran the proposed whole-drive passthrough code on a CM4-based BliKVM. The 64 GB drive was prepared with Ubuntu 26.10 Desktop amd64. The PC saw a read-only USB disk with its partition table. We selected the disk in the F8 boot menu and opened the graphical installer. We chose **Try Ubuntu** and left the internal installation in place.

The CM4 ran BliKVM OS 3.1.3 with a separate test program. This was a development test. The production UI, legacy BIOS boot, Unraid licensing and a full disk installation were outside this run. During exit, the test program and the running service both tried to rebind the USB controller. The installation medium was ejected, but Enter did not dismiss the removal prompt. An ATX reset returned the PC to the existing OS.

## 剪辑说明

所有图片均为原始实机截图。短片建议按 **01 → 02 → 03 → 05 → 07 → 10** 编排。第 11 张记录退出时的问题。适合说明的功能是通过 BliKVM 将外接启动盘以只读方式提供给被控电脑，并通过 UEFI 进入 Ubuntu 安装器。本次使用开发测试程序，未执行系统安装，未验证 Unraid 授权或传统 BIOS 启动。

| Frame | English | 简体中文 |
| --- | --- | --- |
| [01](./01-uefi-device.jpg) | UEFI lists BLIKVM FLASH DISK 1.0 with a capacity of 63.8 GB. | 主板 UEFI 识别到 63.8 GB 的 BLIKVM FLASH DISK。 |
| [02](./02-boot-menu.jpg) | The F8 menu selects partition 2 for a one-time UEFI boot. | 从 F8 一次性启动菜单选择外接盘的第 2 分区。 |
| [03](./03-grub.jpg) | GRUB offers Try or Install Ubuntu. | 进入 GRUB，选择试用或安装 Ubuntu。 |
| [04](./04-ubuntu-startup.jpg) | The Ubuntu live environment starts. | Ubuntu 试用系统开始启动。 |
| [05](./05-welcome.jpg) | The graphical installer opens at language selection. | 图形安装器显示语言选择页。 |
| [06](./06-accessibility.jpg) | A remote click advances to accessibility settings. | 通过远程鼠标进入辅助功能页。 |
| [07](./07-keyboard-input.jpg) | The installer receives usb306 in its keyboard test field. | 通过 KVM 键盘在测试框输入 usb306。 |
| [08](./08-network.jpg) | The installer continues offline. | 不连接网络，继续安装向导。 |
| [09](./09-installer-options.jpg) | The installer offers Install Ubuntu and Try Ubuntu. | 安装器显示安装与试用两个选项，尚未执行安装。 |
| [10](./10-try-ubuntu.jpg) | Try Ubuntu is selected to leave the installer without installing. | 选择试用 Ubuntu，退出安装器，不写入系统盘。 |
| [11](./11-media-removal.jpg) | Ubuntu requests removal of the installation medium on exit. | Ubuntu 退出时提示移除安装介质。本次退出需要用 ATX 重启。 |
