---
slug: diy-blikvm-aura-c792
title: "用幸狐 Aura RV1126B 和 C792 DIY 一台 BliKVM"
description: "连接 HDMI 环出、CSI-2 和 I²S 音频，在浏览器里操作 BIOS、挂载系统镜像、转发摄像头和麦克风。附接线图和四段演示。"
authors: [blikvm]
tags: [blikvm, c792, hdmi-to-csi, video-capture]
image: /assets/images/diy-blikvm-aura-c792/metal-case.webp
---

电脑停在 BIOS，远程桌面还没启动，怎么替它选一个启动盘？把电脑的 HDMI 和 USB 接到这台小盒子上，你就能在浏览器里看开机画面、按启动菜单键，再把手边的 ISO 挂成远端电脑的光驱。整个过程不需要在被控机上安装客户端。

<!-- truncate -->

![BliKVM 金属外壳整机](/assets/images/diy-blikvm-aura-c792/metal-case.webp)

## GSV2001 一分二，本地显示与远程采集同时进行

[C792](/docs/device-guides/C792) 板载的 GSV2001 将被控电脑的一路 HDMI 输入分成两路。一路接桌上的显示器，另一路在板内送往 TC358743。电脑只需一个 HDMI 输出口，也不用另买分配器。

| 信号路径 | 功能与规格 |
|---|---|
| HDMI 输入 | 最高 4K 60 Hz，实际时序取决于信号源和显示器 |
| 第一路 · 本地环出 | HDMI Loop-out 接显示器，最高 4K 60 Hz |
| 第二路 · 远程采集 | TC358743 通过 22 针四通道 CSI-2 将画面送到 Aura，最高 1080p60 |
| Aura → 浏览器 | RV1126B 支持 H.264 和 H.265 编码，首次连接建议选 H.264 |

> **本地看 4K，远程看 1080p。** 输入为 4K 60 Hz 时，C792 保留本地环出的 4K 画面，同时将采集画面缩至 1080p60。现场和远程用户能同时看到同一台电脑的开机过程。

## 先认清桌上的配件

先找到两块电路板。带网口和四个 USB 接口的黑色主板负责运行 BliKVM，带两个 HDMI 接口的绿色 C792 负责采集画面。两块板之间用白色排线传输视频。

![金属外壳版配件一览](/assets/images/diy-blikvm-aura-c792/parts.webp)

| 图中位置 | 配件 | 装配时注意 |
|---|---|---|
| 左侧 | 金属上盖和底壳 | 将接口对准开孔，检查插头能否插到底。 |
| 中间 | 上方 Aura 主板，下方 C792 采集板 | 固定前核对接口朝向和安装孔。 |
| 右侧 | 两根天线及左边的转接线、红黑线 | 固定天线座，核对电源极性，合盖时避免压线。 |
| 左下 | 铜柱和螺丝 | 按位置分组，确认铜柱高度和螺丝长度。 |
| 下方中间 | 白色排线和彩色跳线 | 断电后核对排线触点方向及音频引脚。 |

图中使用金属外壳。实际配件以所选套件清单为准。

## 工作台上需要什么

![幸狐 Luckfox Aura 开发板，图源为幸狐](/assets/images/diy-blikvm-aura-c792/aura.webp)

![BliKVM C792 正反面，右图下方是 22 针 CSI-2 接口](/assets/images/C792/image-20250520101420516.webp)

| 准备的物料 | 选购或接线时注意 |
|---|---|
| [幸狐 Aura](https://www.luckfox.cn/Luckfox-Aura) × 1 | RV1126B 主板，配对应启动介质、供电和散热器 |
| [BliKVM C792](/docs/device-guides/C792) × 1 | GSV2001 实现 HDMI 一分二，TC358743 将画面转成 CSI-2 |
| 四通道排线或转接板 × 1 | C792 的 22 针口接 Aura CSI0，核对两端针序、间距、触点面及 I²C 控制线 |
| HDMI 线、USB 数据线、网线各 1 条 | 接本地屏再加一条 HDMI 线。USB 线需要支持数据传输 |
| 电源和音频跳线 | 为 C792 准备稳定的独立 5 V 供电。采集 HDMI 声音另备 4 根 I²S 接线 |
| 外壳 | 金属外壳及配套的铜柱、螺丝 |

### 先把信号方向弄清楚

![GSV2001 一分二，一路环出到显示器，另一路送入板载 TC358743](/assets/images/diy-blikvm-aura-c792/wiring-zh.svg)

**先断电再插排线。** 按接口标记找 Pin 1，确认转接关系后再扣锁。C792 另一面的 15 针口只有两条数据通道。要实现 1080p60，请使用图中的 22 针接口。不要只凭排线宽度判断能否直连。

## 让浏览器看到第一帧

1. **选对镜像。** 在 [v3.1.4 发布页](https://github.com/blikvm/blikvm/releases/tag/v3.1.4) 下载 RV1126B + TC358743 完整镜像 `blikvm-rv1126b-tc358743-3.1.4.img.xz` 和 `SHA256SUMS`。先校验压缩包，再解压出 `.img`。备份启动卡，按[刷写指南](/docs/getting-started/flashing-os)写入 microSD 卡并验证。首次安装需要完整镜像，应用包和系统升级包不能直接写卡。
2. **先接视频。** 在断电状态接好 CSI0 和音频线。把电脑的 HDMI 输出接到 C792 的 HDMI Input。第一次让 Loop-out 空着，方便排查信号。接好网线和供电，启动 Aura 和被控机。
3. **打开控制台。** 在路由器 DHCP 列表找到 Aura 的地址，用同一局域网的浏览器访问它，按[首次使用指南](/docs/getting-started/first-steps)完成登录并设置独立密码。在被控机选 1920 × 1080、60 Hz，先用 H.264 看画面。
4. **让按键生效。** 按供电方案将 Aura 的 USB Device / OTG 口用数据线接到被控机。启用键盘和鼠标，重启被控机，进入 BIOS 后用方向键移动选中项。确认后退出，不保存设置。
5. **最后接回本地屏。** 把显示器接到 HDMI Loop-out。接入后被控机可能重新读取显示器的 EDID。等画面稳定，再核对本地屏和远端的分辨率与帧率。

### 双向语音用的是两条通道

**听远端电脑的声音**　HDMI 把声音送到 C792。按下表将 TC358743 的 I²S 输出接到 Aura 的 SAI2 M1。下表是 Aura 40 针排针的物理脚号，接线前确认电平兼容 3.3 V，按信号名核对 C792 丝印。

| C792 音频信号 | Aura 信号 | 物理脚号 |
|---|---|---|
| A_SCK · 位时钟 | SAI2_SCLK_M1 | 35 |
| A_WFS · 左右声道时钟 | SAI2_LRCK_M1 | 27 |
| A_SD · 数据输出 | SAI2_SDI0_M1 | 40 |
| GND · 共地 | GND | 6 或其他地脚 |

本方案中 TC358743 提供时钟，A_OSCK 留空。把被控机的音频输出选为 HDMI，播放一段测试音，在浏览器里打开声音。

**让对方听到你**　在 BliKVM 启用浏览器麦克风，授予网页录音权限。在被控机的录音设置中选新出现的 USB 麦克风，说话时观察电平。回传走 USB，所以只接 HDMI 时只能听到一个方向。[双向音频说明](/docs/peripheral-devices/two-way-audio)

## 一根 USB 线能做什么

打开 **键鼠与 USB → 自定义 USB 功能**。先保留键盘和一种鼠标模式，再按照任务增加外设。点击 **应用 USB 功能** 后，等被控机识别出新设备再操作。

![BliKVM 的实际设置界面。顶部显示当前使用的 USB 端点数](/assets/images/diy-blikvm-aura-c792/usb.png)

### 装系统或传文件

打开 **USB 大容量存储**。装系统时挂载 ISO，在被控机启动菜单选择虚拟光驱。复制驱动时换用虚拟 U 盘。写入结束后先在被控机安全弹出，再从 BliKVM 卸载。[虚拟介质指南](/docs/peripheral-devices/msd)

### 给被控机增加一张网卡

打开 **USB 网络 → 配置**，按被控机驱动支持选择 RNDIS 或 NCM。维护网段要避开已有局域网和 VPN 网段。启用 DHCP 后，在 Windows 用 `ipconfig`，在 Linux 用 `ip addr` 查看新网卡的地址。这个地址和你访问 BliKVM 网页的地址各有用途。

### 让远端会议软件使用你手边的摄像头

在受信任的 HTTPS 页面启用 **UVC 摄像头**，授权浏览器访问本地摄像头并开始发送。要同时传送声音，请授权浏览器使用麦克风并启用虚拟麦克风。在被控机的会议软件里选择对应的 USB 摄像头和麦克风，先检查预览和输入电平，再加入会议。视频从你这里发往被控机，和观看 HDMI 画面的方向相反。[摄像头转发指南](/docs/video/cameras)

> **为什么开不了所有开关？** 图中 IN 端点已用 6/9，麦克风和 UVC 各需要 2 个。两者同时打开会用到 10 个。关闭当前不用的一种鼠标模式，就能腾出 1 个 IN 端点。最终组合以[设备的 USB 设置页](/docs/peripheral-devices/usb)为准。

### 常用的几个快捷操作

在 BIOS 中可用软键盘发送组合键，重复操作可保存成宏。排查启动故障时可以截图、录像或调整 EDID。通过 VPN 连接时，先降低画质或帧率，再尝试浏览器支持的 H.265。多人维护时可按账号分配权限，启用双因素认证。也可以用 WireGuard 接入维护网络，或通过 REST API 和 OpenAPI 对接现有管理平台。完整功能和使用条件见 [BliKVM 软件功能表](/features)。

### 一台 KVM 还能接什么？

配合 BliSwitch，可在 4 台或 8 台主机间切换。兼容的游戏机可接收虚拟手柄输入。用手机浏览器能控制电脑，反过来控制手机则要求手机和转接器支持视频输出与外接输入。BliKVM 软件免费使用，无需订阅，云服务可选。也可以在应用中心安装 WireGuard，或[开发自己的应用](https://github.com/blikvm/blikvm-apps)。

## 电脑在办公室，怎样在家开会？

在办公室电脑上打开会议软件。你在家用浏览器连接 BliKVM，戴上耳机，就能用手边的摄像头和麦克风参会。

![蓝线从右往左，传回会议画面和声音。绿线从左往右，送出你的影像和声音。](/assets/images/diy-blikvm-aura-c792/av-zh.webp)

### 先接收，再发送

1. **看画面、听声音。** 将办公室电脑的 HDMI 输出接至 BliKVM 的 VIDEO IN，选择 HDMI 作为播放设备。打开浏览器控制台的声音，播放会议软件的测试音。C792 方案还需接好前文的 I²S 音频线。
2. **送出摄像头和麦克风。** 用 USB 数据线把 OTG 口接到办公室电脑。通过受信任的 HTTPS 页面授权浏览器使用摄像头和麦克风。启用 UVC 摄像头和浏览器麦克风，应用 USB 功能后开始转发。
3. **在会议软件里确认。** 选择新出现的 USB 摄像头和 USB 麦克风。在预览里挥手，再说一句话。看到画面变化、输入电平跳动后再入会。

| 你遇到的情况 | 从哪里查起 |
|---|---|
| 我能看见对方，对方看不见我 | 检查浏览器相机权限、UVC 转发及会议软件选中的摄像头。 |
| 对方听不见我 | 检查本地麦克风权限、远端 USB 录音设备和会议静音状态。 |
| 我听不到对方 | 检查远端 HDMI 播放设备、I²S 接线和浏览器静音状态。 |

[观看官方演示](https://www.bilibili.com/video/BV1xruq6GEUX/)　00:05 查看传输方向，01:06 查看摄像头预览，01:11 查看双人会议。

## 看四段演示，动手试一遍

点击蓝色标题或扫码观看 B 站视频。首次试用建议先做键鼠与文字测试，再用备用电脑练习装机。

### [从双板接线到远程控制](https://www.bilibili.com/video/BV13FUVzhEaR/)

[![C792 接线与功能演示](/assets/images/diy-blikvm-aura-c792/wiring-demo-zh.webp)](https://www.bilibili.com/video/BV13FUVzhEaR/)

**00:32** 看 HDMI 环出，**00:42** 看 USB 控制路径。接好后先用方向键移动 BIOS 选中项。**01:45** 起看虚拟 U 盘双向传文件。用一份测试文件试写、弹出、再读回，确认内容一致。

### [让 AI 协助安装 Ubuntu](https://www.bilibili.com/video/BV1bEUhz3EKB/)

[![BliKVM 与 OpenAI Skydive 装机演示](/assets/images/diy-blikvm-aura-c792/ubuntu-demo-zh.webp)](https://www.bilibili.com/video/BV1bEUhz3EKB/)

演示中，OpenAI Skydive 操作 BliKVM 网页。**00:12** 核对 ISO，**00:23** 进入 BIOS，**00:31** 选择虚拟光驱。**00:42** 遇到擦盘选项时暂停，确认后才继续。首次复现可在这里结束，退出安装程序并卸载镜像。

### [把多语言文本送进远端编辑器](https://www.bilibili.com/video/BV1qBCXzuECD/)

[![多语言与 Emoji 输入演示](/assets/images/diy-blikvm-aura-c792/paste-demo-zh.webp)](https://www.bilibili.com/video/BV1qBCXzuECD/)

**00:17** 打开工具栏的 Paste，选择被控系统并匹配键盘布局。先在远端文本编辑器内点出光标，再试发 `测试 / 日本語 / Hello` 和一个表情。文字通过 USB 模拟按键输入，发送期间保持焦点。Windows 首次配置见 **00:55** 和[分系统指南](/docs/peripheral-devices/paste-ocr)。

### [用远端电脑开会，调用手边的摄像头和麦克风](https://www.bilibili.com/video/BV1xruq6GEUX/)

[![双向音视频会议演示](/assets/images/diy-blikvm-aura-c792/meeting-demo-zh.webp)](https://www.bilibili.com/video/BV1xruq6GEUX/)

**00:05** 看两条信号路径。远端电脑通过 HDMI 传回会议画面和声音。浏览器授权后，开启 UVC 和虚拟麦克风，在远端会议软件中选中这两个 USB 设备。**01:06** 检查摄像头预览，**01:11** 查看双方画面。

## 装好金属外壳并测试

![金属外壳整机（无丝印版）](/assets/images/diy-blikvm-aura-c792/case-no-logo.webp)

断电后，先将两块板放入金属外壳，对齐安装孔，检查 HDMI、网口和 USB 插头能否插到底。接好排线、音频线和天线馈线，确认合盖时不会压线，再拧紧螺丝。

### 装好以后，做一次完整的远程启动

重启被控机，从浏览器进入启动菜单，选中挂载的救援 ISO。看到救援程序首页就可以退出，卸载镜像并正常启动。这样一次就能检查开机画面、键盘输入和虚拟光驱。

| 如果遇到 | 先检查 |
|---|---|
| 本地屏有图，浏览器黑屏 | 固定为 1080p60，检查 CSI0 排线和镜像名中的 tc358743 |
| 视频正常，键鼠不动 | 检查 OTG 数据线、输入权限，以及被控机是否识别 USB 键盘 |
| 有画面但没有声音 | 检查 HDMI 播放设备、I²S 共地和网页静音状态 |
