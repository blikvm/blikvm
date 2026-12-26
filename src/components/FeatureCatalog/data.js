// Each feature links to the guide that describes its setup and requirements.
export const featureGroups = [
  {
    id: 'console',
    title: ['远程控制台', 'Remote console'],
    features: [
      ['设置向导', 'Setup wizard', '按使用场景选择功能，检查更改后保存，稍后从待完成清单继续。', 'Choose features by use case, review changes and return to unfinished tasks.', 'getting-started/first-steps#setup-wizard', {
        requirements: ['支持设置向导的 3.1.4 开发版，需要设备配置权限。', 'Requires a 3.1.4 development build with the wizard and device configuration permission.'],
      }],
      ['浏览器远程控制', 'Browser remote control', '通过 HDMI 查看被控电脑，包括 BIOS 和启动画面。', 'View the target over HDMI, including BIOS and boot screens.', 'getting-started/web-interface'],
      ['USB 键鼠', 'USB keyboard and mouse', '通过 USB HID 操作被控电脑，支持屏幕键盘和键鼠转发。', 'Control the target through USB HID using keyboard and mouse forwarding or the on-screen keyboard.', 'peripheral-devices/keyboard-mouse/hid-passthrough'],
      ['本地键鼠直通', 'Local USB input passthrough', '把接在 BliKVM USB 主机口的键鼠输入转发给被控电脑。鼠标直通需要启用相对鼠标。', 'Forward a keyboard and mouse plugged into the BliKVM USB host port. Mouse passthrough requires relative mouse support.', 'peripheral-devices/keyboard-mouse/hid-passthrough'],
      ['远程控制手机', 'Remote phone control', '查看手机的 HDMI 画面并通过 USB 操作手机。需要支持视频输出和外接键鼠的手机及适配器。', 'View the HDMI output of a compatible phone and control it over USB. The phone and adapter must support video output and external input.', 'function/remote-phone-control', {keywords: 'iPhone 手机投屏'}],
      ['游戏手柄', 'Gamepad forwarding', '从浏览器将实体手柄输入转发给电脑或 Nintendo Switch。', 'Forward a physical controller from your browser to a computer or Nintendo Switch.', 'peripheral-devices/gamepad', {
        keywords: '远程游戏 远程手柄 手柄转发 游戏控制器 controller joystick HID USB OTG',
        requirements: ['App 3.0.5 起。需要可信 HTTPS 和 USB 数据连接，Switch 独占模式会暂停其他 USB 功能。', 'App 3.0.5 or later. Requires trusted HTTPS and a USB data connection. Switch mode pauses the other USB functions.'],
      }],
      ['鼠标模式与触控', 'Mouse modes and touch input', '按设备支持选择绝对、相对或双鼠标模式，调整灵敏度与滚轮方向。', 'Choose absolute, relative or dual mouse mode where supported. Adjust sensitivity and scroll direction.', 'peripheral-devices/keyboard-mouse/mouse'],
      ['鼠标微动与防休眠', 'Mouse jiggler', '定时发送轻微的鼠标移动，保持被控电脑活动。', 'Send small periodic mouse movements to keep the computer active.', 'peripheral-devices/keyboard-mouse/mouse-jiggler', {
        requirements: ['仅启用绝对鼠标时的微动支持见 3.1.4 开发版。', 'Jiggling with only an absolute mouse enabled is available in 3.1.4 development builds.'],
      }],
      ['组合键与宏', 'Shortcuts and macros', '发送快捷键或运行配置好的按键序列。', 'Send shortcuts or run a configured key sequence.', 'peripheral-devices/keyboard-mouse/shortcuts'],
      ['文本输入与 OCR', 'Text input and OCR', '通过模拟键盘粘贴文本，或识别画面中的文字。英文等当前布局可直接输入的字符无需配置被控系统。中文、日文等超出布局范围的字符，需要按 Windows、macOS 或 Linux 的要求设置。', 'Paste text through keyboard emulation or recognize text on screen. English and other characters available on the target layout need no target OS setup. Characters outside that layout, such as Chinese and Japanese text, require Unicode input support on Windows, macOS or Linux.', 'peripheral-devices/paste-ocr'],
      ['键盘布局与屏幕键盘', 'Keyboard layouts and on-screen keyboard', '选择被控机键盘布局，按键位或本机布局输入。', 'Choose the target keyboard layout and send keys by position or use your local layout.', 'function/interface-preferences'],
      ['界面偏好与设备名称', 'Interface preferences and branding', '设置语言、主题、工具栏、通知和光标样式。管理员还可自定义登录页与浏览器标签页的设备名称。', 'Set the language, theme, toolbar, alerts and cursor style. Administrators can customize the device name on the login screen and browser tab.', 'function/interface-preferences'],
      ['设置搜索', 'Settings search', '按名称或关键词查找设置和工具栏操作，直接跳到对应位置。', 'Find settings and toolbar actions by name or keyword and jump to the matching control.', 'getting-started/web-interface'],
    ],
  },
  {
    id: 'media',
    title: ['画面、音频与摄像头', 'Video, audio, and cameras'],
    features: [
      ['HDMI 视频与串流', 'HDMI video and streaming', '按设备和浏览器支持选择 H.264 / H.265 WebRTC 或 MJPEG。', 'Choose H.264 or H.265 over WebRTC, or MJPEG, where supported by the device and browser.', 'video/video-modes'],
      ['画面方向与色彩', 'Image orientation and color', '调整画面方向、亮度、对比度和饱和度。可用旋转角度取决于编码模式和设备版本。', 'Adjust orientation, brightness, contrast and saturation. Available rotations depend on the codec and device version.', 'video/video-modes'],
      ['截图与录制', 'Screenshots and recording', '保存远程画面截图，或使用浏览器支持的录制功能。', 'Save a remote frame or record using supported browser functionality.', 'video/video-modes'],
      ['EDID', 'EDID', '选择预设或上传自定义 EDID，声明支持的分辨率与刷新率。', 'Select a preset or upload a custom EDID to advertise resolutions and refresh rates.', 'video/edid', {
        requirements: ['需要采集硬件支持写入 EDID。当前 v4/H616 采集方案不支持软件写入。', 'Requires capture hardware with EDID write support. The current v4/H616 capture integration does not support software writes.'],
        compare: 'blikvm',
      }],
      ['HDMI 环出', 'HDMI passthrough', '把 HDMI 输入同时送到本地显示器。', 'Send the HDMI input to a local monitor as well.', 'video/hdmi-passthrough', {
        keywords: '本地屏幕 loop out loopback',
        requirements: ['需要 HDMI 输出接口。v3 HAT 搭配 Pi 4B 的软件环出见 3.1.4 开发版，开启后 H.264 与本地输出上限均为 30 fps。', 'Requires HDMI output. On v3 HAT with Pi 4B, software loopout in 3.1.4 development builds limits both H.264 and local output to 30 fps while enabled.'],
        compare: 'blikvm',
      }],
      ['远程音频与模拟麦克风', 'Remote audio and microphone emulation', '在浏览器收听被控电脑声音，或将管理端麦克风转发成被控端的 USB 麦克风。', 'Listen to target audio or forward the management microphone as a USB microphone on the target.', 'peripheral-devices/two-way-audio'],
      ['第二路 USB 摄像头', 'Secondary USB camera', '通过 BliKVM 的 USB 主机口接入兼容摄像头，查看独立于 HDMI 的画面。', 'Connect a compatible camera to the BliKVM USB host port for a feed separate from HDMI.', 'video/cameras'],
      ['UVC 摄像头转发', 'UVC camera forwarding', '把管理端的视频送到被控电脑的相机或会议软件。', 'Send video from your browser to a camera or meeting app on the target.', 'video/cameras', {
        keywords: 'webcam web camera 浏览器摄像头 视频会议 USB OTG',
        requirements: ['需要启用 USB UVC，并使用可信 HTTPS 和有摄像头发送权限的账号。', 'Requires USB UVC, trusted HTTPS, and an account with camera-send permission.'],
      }],
      ['HDMI 分析与延迟检查', 'HDMI analysis and latency', '查看输入信号信息，排查采集与串流链路。', 'Inspect input signal information and troubleshoot capture and streaming.', 'video/latency'],
    ],
  },
  {
    id: 'recovery',
    title: ['装机、恢复与电源', 'Installation, recovery, and power'],
    features: [
      ['虚拟光驱与闪存盘', 'Virtual CD/DVD and flash drive', '挂载 ISO 启动安装或救援环境，或用虚拟闪存盘传文件。', 'Boot an installer or rescue image from ISO, or transfer files using a virtual flash drive.', 'peripheral-devices/msd', {
        keywords: '装机 远程装机 重装系统 远程重装系统 虚拟介质 remote reinstall virtual media boot menu USB OTG 文件管理 新建文件夹 file manager',
        requirements: ['需要 USB 数据连接，且已启用 USB 存储功能。', 'Requires a USB data connection and an enabled USB storage function.'],
      }],
      ['镜像下载与 URL 直接挂载', 'Image downloads and direct ISO mounting', '从链接下载镜像到设备，或直接按需读取远程 ISO，无需先下载整个文件。', 'Download an image to the device or mount a remote ISO read-only and fetch its contents on demand.', 'peripheral-devices/msd', {
        keywords: 'HTTP HTTPS 虚拟光驱 在线挂载 远程镜像 virtual media',
        requirements: ['直接挂载需要服务器支持 HTTP 分段请求，挂载期间链接须持续可用。RV1126B 还需要支持 FUSE 的系统。', 'Direct mounting requires HTTP byte-range support and a reachable URL throughout use. RV1126B also needs a system with FUSE.'],
      }],
      ['USB 设备标识', 'USB device identifiers', '配置被控电脑看到的 VID、PID、厂商、产品名称及序列号。', 'Configure the VID, PID, manufacturer, product and serial number reported to the computer.', 'peripheral-devices/usb'],
      ['USB 功能配置', 'USB function configuration', '按设备支持启用键鼠、存储、麦克风和摄像头等 USB 类。', 'Enable supported USB classes such as keyboard, mouse, storage, microphone, and camera.', 'peripheral-devices/usb', {
        keywords: 'USB OTG USB gadget 自定义USB功能 USB 虚拟网络',
        requirements: ['可同时启用的功能取决于设备的 USB 端点容量。', 'Available combinations depend on the device’s USB endpoint capacity.'],
      }],
      ['ATX 电源和复位', 'ATX power and reset', '从浏览器操作电源、复位并查看电源状态。', 'Control power and reset and check power status from the browser.', 'function/atx', {
        keywords: '远程开机 远程关机 remote power cycle motherboard',
        requirements: ['需要兼容的 ATX 控制板及主板接线。', 'Requires a compatible ATX board and motherboard wiring.'],
      }],
      ['BIOS 模式', 'BIOS key repeat', '在启动期间连续发送选定的 BIOS 按键，帮助进入固件设置。', 'Repeat the selected BIOS key during startup to enter firmware setup.', 'function/atx', {
        requirements: ['需要 USB 键盘连接和强制电源操作权限。按键由主板固件决定。', 'Requires USB keyboard connectivity and force-power permission. The correct key depends on the motherboard firmware.'],
      }],
      ['网络唤醒', 'Wake-on-LAN', '发送唤醒包。被控电脑的固件、网卡和网络需支持。', 'Send a wake packet to a target with compatible firmware, network adapter, and network.', 'function/wake-on-lan'],
      ['串口终端', 'Serial terminal', '连接被控设备串口，选择端口与波特率并查看启动日志。', 'Select the target serial port and baud rate to view boot logs and interact with the device.', 'function/serial-terminal'],
      ['多机切换', 'Multi-computer switching', '切换多台电脑的 HDMI 画面和 USB 键鼠。新版 3.1.4 开发版支持最近通道预览，切换期间暂停输入，挂载虚拟介质时会提示确认。', 'Switch HDMI video and USB input between computers. Newer 3.1.4 development builds show recent channel previews, pause input during transitions and warn when virtual media is mounted.', 'peripheral-devices/kvm-switch', {
        keywords: '多主机切换 一控多 KVM switch multi host',
        requirements: ['BliSwitch v1 支持 4 台，v2 支持 8 台。v2 接好 ATX 后可逐台控制电源。', 'BliSwitch v1 supports 4 computers and v2 supports 8. The v2 supports per-host power with ATX wiring.'],
        compare: 'bliswitch',
      }],
    ],
  },
  {
    id: 'network',
    title: ['网络与远程访问', 'Networking and remote access'],
    features: [
      ['本地网络与固定 IP', 'LAN and static IP', '查看地址和配置固定 IP、网关与 DNS。', 'Inspect addresses and configure a static IP, gateway, and DNS.', 'network/static-ip'],
      ['Wi-Fi 与 v4 面板配网', 'Wi-Fi and v4 front-panel setup', '在有无线硬件和驱动的设备上配网。v4 面板配网需要相应系统镜像。', 'Connect supported wireless hardware. Front-panel setup on v4 requires a compatible system image.', 'network/wifi'],
      ['局域网发现', 'Local discovery', '启用 mDNS，通过设备主机名对应的 .local 地址访问设备或下载本地 CA 证书。', 'Enable mDNS, use the hostname-based .local address and download the local CA certificate.', 'getting-started/web-interface', {keywords: '设备发现 Bonjour local address'}],
      ['USB 虚拟网卡与网络共享', 'USB networking and internet sharing', '通过 RNDIS 或 NCM 连接被控电脑，配置 DHCP 并按需共享 BliKVM 的上网连接。', 'Connect the target over RNDIS or NCM, configure DHCP and optionally share the BliKVM uplink.', 'peripheral-devices/usb'],
      ['USB 4G 与出口选择', 'USB 4G and uplink selection', '查看兼容 USB 4G 网卡的地址和流量，在多个网络之间选择首选出口。', 'View the address and traffic of a compatible cellular adapter and select the preferred uplink.', 'network/usb-4g', {
        keywords: 'LTE 蜂窝网络 路由 备用网络 Huawei E8372h-820',
        requirements: ['需要可用的 SIM 卡、USB 以太网模式和匹配的系统驱动。', 'Requires an active SIM, USB Ethernet mode and a compatible system driver.'],
      }],
      ['VPN 与组网', 'VPN and overlay networking', '按已有网络和访问需求选用组网工具，验证远程画面和键鼠。', 'Choose a network service and verify remote video and input.', 'network/internet-access/overview'],
      ['WireGuard', 'WireGuard', '导入 wg0.conf，连接已有的 VPN 隧道。', 'Import wg0.conf to connect to an existing VPN.', 'network/internet-access/wireguard', {keywords: '组网 应用中心 VPN App Center'}],
      ['Tailscale', 'Tailscale', '用 Auth key 将设备加入现有 Tailnet。', 'Use an auth key to join a tailnet.', 'network/internet-access/tailscale', {keywords: '组网 应用中心 VPN App Center'}],
      ['ZeroTier', 'ZeroTier', '填写网络 ID，在控制器授权节点。', 'Join by network ID and authorize the node in the controller.', 'network/internet-access/zerotier', {keywords: '组网 应用中心 VPN App Center'}],
      ['NetBird', 'NetBird', '使用 Setup Key 加入团队网络，可选云端或自建管理服务。', 'Enroll with a setup key using NetBird Cloud or a self-hosted management server.', 'network/internet-access/netbird', {keywords: '组网 应用中心 VPN App Center'}],
      ['反向代理', 'Reverse proxy', '通过代理访问网页和 WebSocket 服务，并单独验证视频连接。', 'Proxy the web interface and WebSocket connections, then verify the video path separately.', 'network/internet-access/reverse-proxy'],
      ['端口转发', 'Port forwarding', '设置 WebRTC 固定 UDP 端口，配合路由器转发规则使用。', 'Configure a fixed WebRTC UDP port to match the forwarding rules on your router.', 'network/internet-access/port-forwarding'],
      ['WebRTC 穿透与中继', 'WebRTC traversal and relay', '用 STUN 发现可用地址，直连失败时通过配置好的 TURN 服务器中继音视频。', 'Use STUN to discover addresses and a configured TURN server to relay media when a direct connection fails.', 'video/webrtc', {keywords: 'ICE NAT'}],
      ['Cloudflare 隧道与中继', 'Cloudflare Tunnel and TURN', '通过 Tunnel 发布网页入口，通过 Realtime TURN 中继 WebRTC。两项可分别配置。', 'Use Tunnel for web access and Realtime TURN for WebRTC relay. Configure either service independently.', 'network/internet-access/cloudflare-tunnels', {
        keywords: 'cloudflared 内网穿透 应用中心 App Center',
        requirements: ['应用中心扩展，要求 System 3.1.3 或更高版本、App 3.1.4-dev.2026121981 或更高版本及相应 Cloudflare 凭证。', 'App Center extension requiring System 3.1.3 or later, App 3.1.4-dev.2026121981 or later and the corresponding Cloudflare credentials.'],
      }],
      ['BliKVM 云接入', 'BliKVM Cloud', '在支持云绑定的设备上用配对码连接云平台，并检查远程连接状态。', 'Pair a supported device with the cloud platform and check connectivity.', 'network/internet-access/cloud', {
        requirements: ['仅在设备提供云绑定入口时可用。当前 v4 和树莓派方案不提供此入口。', 'Requires cloud binding support. Current v4 and Raspberry Pi builds do not offer this option.'],
      }],
      ['DDNS-Go 动态域名', 'DDNS-Go dynamic DNS', '使用 DDNS 更新域名记录，适合公网地址会变化的部署。', 'Update DNS records when the deployment’s public address changes.', 'function/ddns-go', {keywords: '应用中心 App Center 动态 DNS'}],
      ['VNC 服务', 'VNC service', '在支持的配置上用兼容的 VNC 客户端查看画面和操作键鼠。', 'View video and send input with a compatible VNC client on supported configurations.', 'function/vnc'],
    ],
  },
  {
    id: 'security',
    title: ['账号与安全', 'Accounts and security'],
    features: [
      ['账号、角色与权限', 'Accounts, roles, and permissions', '按管理员、操作员和查看者分配权限，可单独授权电源、媒体和输入等操作。', 'Assign administrator, operator, or viewer roles and grant specific actions such as power, media, and input.', 'getting-started/auth'],
      ['双因素认证', 'Two-factor authentication', '绑定验证器应用生成动态验证码。3.1.4 开发版关闭本人双因素认证时需要当前密码和新验证码。', 'Pair an authenticator app. In 3.1.4 development builds, disabling your own 2FA requires the current password and a fresh code.', 'getting-started/auth', {keywords: '2FA TOTP 双重验证'}],
      ['HTTPS 与证书', 'HTTPS and certificates', '管理设备 HTTPS 证书，为浏览器和 API 客户端配置证书信任。', 'Manage the device’s HTTPS certificate and configure trust for browsers and API clients.', 'network/certificates'],
      ['API 令牌与会话管理', 'API tokens and sessions', '为自动化任务创建有期限、限定权限的令牌，撤销不再使用的令牌。', 'Issue time-limited tokens with scoped permissions for automation and revoke unused tokens.', 'getting-started/auth'],
      ['安全审计 API', 'Security audit API', '具有审计读取权限的账号可查询最近 500 条安全事件。', 'Accounts with audit read permission can retrieve the latest 500 security events.', 'development/api', {keywords: 'audit.read 审计日志 /api/v1/audit'}],
      ['IP 访问规则', 'IP access rules', '按来源地址限制访问。', 'Restrict access by source address.', 'network/security'],
    ],
  },
  {
    id: 'automation',
    title: ['开发与自动化', 'Development and automation'],
    features: [
      ['REST API 与 OpenAPI', 'REST API and OpenAPI', '查阅认证、请求参数和响应结构，集成设备操作。', 'Use the authentication, request, and response reference to integrate device operations.', 'development/api'],
      ['键盘 API 与 Keycode', 'Keyboard API and keycodes', '查阅按键编码，按用途选择单键、组合键或文本输入接口。', 'Look up keycodes and choose endpoints for single keys, combinations, or text input.', 'development/keyboard-api'],
      ['系统脚本', 'System scripts', '在支持的系统和 App 上管理手动任务、开机任务及常驻服务。脚本运行在 BliKVM 上。', 'Manage manual tasks, startup tasks, and resident services with a compatible system and app. Scripts run on BliKVM.', 'function/scripts'],
      ['外接 USB 镜像存储 API', 'External USB image storage API', '通过 API 枚举外接磁盘，选择虚拟介质镜像的存储位置或切回内部存储。', 'List attached drives and select a virtual media image store or switch back to internal storage via the API.', 'peripheral-devices/msd', {
        keywords: 'msd/drives msd/store 移动硬盘',
        requirements: ['3.1.4 开发版接口，需要系统支持相应文件系统。NTFS 仅支持读取。', 'API in 3.1.4 development builds. Requires filesystem support on the device. NTFS is read-only.'],
      }],
    ],
  },
  {
    id: 'integrations',
    title: ['应用与集成', 'Apps and integrations'],
    features: [
      ['应用中心', 'App Center', '从商店安装、更新和卸载扩展，或上传兼容的应用包。', 'Install, update and uninstall extensions from the store or upload a compatible app package.', 'function/app-center', {keywords: '应用商店 插件 App Store extensions'}],
      ['BliKVM Manager', 'BliKVM Manager', '在独立页面管理设备目录，查看多台 BliKVM 的在线状态。', 'Open the device directory in a separate page and check which BliKVM devices are online.', 'function/manager', {
        keywords: '多设备管理 集中管理 设备列表 fleet 应用中心 App Center',
        requirements: ['应用中心扩展，需要管理员权限、System 3.1.3 或更高版本及 App 3.1.4-dev.2026122105 或更高版本。', 'App Center extension requiring administrator access, System 3.1.3 or later and App 3.1.4-dev.2026122105 or later.'],
      }],
      ['Home Assistant 与 MQTT', 'Home Assistant and MQTT', '自动发现设备，查看在线、HDMI 信号和 USB HID 状态。接好 ATX 并允许远程控制后，可操作电源和复位。', 'Discover devices and monitor availability, HDMI signal and USB HID status. With ATX wired and remote control enabled, operate power and reset.', 'getting-started/web-interface', {keywords: '智能家居 MQTT broker'}],
      ['IPMI 与串口重定向', 'IPMI and Serial over LAN', '通过 IPMI 查看和控制电源，或用 SoL 连接被控机串口。', 'Check and control power through IPMI or access the target serial console over SoL.', 'function/ipmi-redfish', {
        requirements: ['电源操作需要 ATX 接线，SoL 需要已配置的被控机串口。', 'Power control requires ATX wiring. SoL requires a configured target serial port.'],
      }],
      ['Redfish', 'Redfish', '通过 Redfish 查询电源状态、执行 ATX 操作，挂载或弹出已存储的镜像。', 'Read power state, perform ATX actions and mount or eject stored images through Redfish.', 'function/ipmi-redfish'],
      ['Prometheus 指标', 'Prometheus metrics', '启用指标并复制采集地址，按接口权限配置采集端。', 'Enable metrics, copy the endpoint and configure the collector with the required permissions.', 'function/diagnostics'],
      ['设备监控与 Zabbix', 'Device monitoring and Zabbix', '通过 HTTPS API 采集温度、内存、存储和运行时间等指标。', 'Poll the HTTPS API for temperature, memory, storage and uptime.', 'function/monitoring'],
    ],
  },
  {
    id: 'maintenance',
    title: ['升级与维护', 'Updates and maintenance'],
    features: [
      ['首次烧录与重装', 'First flash and reinstall', '按型号选择系统镜像，按手册烧录到相应的启动介质。', 'Choose an image for your model and follow the guide to flash the appropriate boot media.', 'getting-started/flashing-os'],
      ['App 更新与 A/B 系统更新', 'App updates and A/B system updates', '分别使用匹配平台的 App 包或 A/B 系统更新包。A/B 更新还需满足设备启动条件。', 'Use the matching app package or A/B system bundle. A/B updates also require compatible boot firmware and system support.', 'function/update'],
      ['设备信息、日志与诊断', 'Device information, logs, and diagnostics', '查看系统与 App 版本，查看实时日志或导出诊断资料。', 'Check system and app versions, view live logs, or export diagnostics.', 'function/diagnostics'],
      ['蜂鸣定位', 'Find this device', '让设备定时鸣响，方便在机架中定位。可提前停止。', 'Sound the buzzer to identify a unit in a rack. Stop it manually or let the timer expire.', 'getting-started/web-interface', {
        keywords: '蜂鸣器 查找此设备 buzzer locator beep',
        requirements: ['3.1.4 开发版，需要带蜂鸣器并提供此功能的硬件，例如 BliKVM v4。', 'Requires a 3.1.4 development build and supported buzzer hardware such as BliKVM v4.'],
      }],
      ['健康阈值与风扇', 'Health thresholds and fan control', '调整资源占用和温度告警阈值。支持风扇控制的设备还可设置风扇启动温度。', 'Adjust resource and temperature warning thresholds. Set the fan temperature threshold on supported devices.', 'function/fan', {
        requirements: ['当前 v4 / H616 不支持软件风扇控制。', 'Software fan control is unavailable on the current v4 / H616 integration.'],
      }],
      ['时区、校时与 RTC', 'Time zone, synchronization and RTC', '选择时区与 NTP 服务器。断电走时需要 RTC 和备用电源。', 'Choose the time zone and NTP servers. Keeping time without power requires an RTC and backup power.', 'function/rtc'],
      ['网页终端', 'Web terminal', '在浏览器中打开 BliKVM 本机的管理终端。需要设备终端权限。', 'Open the management shell of BliKVM itself in the browser with device terminal permission.', 'function/ssh'],
      ['SSH 管理', 'SSH administration', '管理 SSH 服务、登录密钥和密码，使用独立的 SSH 客户端维护设备。', 'Manage SSH access, keys and passwords for maintenance through an SSH client.', 'function/ssh'],
      ['恢复出厂设置', 'Factory reset', '按设备手册清除配置并重新初始化设备。', 'Clear configuration and reinitialize the device following the guide.', 'function/factory-reset'],
      ['设备屏幕与前面板', 'Device display and front panel', '在支持的型号上查看本地状态。v4 的面板操作见设备指南。', 'View local status on supported models. See the v4 guide for front-panel controls.', 'device-guides/BliKVM-v4-guide'],
    ],
  },
];
