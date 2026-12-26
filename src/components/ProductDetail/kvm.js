export default function kvm(id, { t, zh }) {
  const lang = zh ? 'zh' : 'en';
  const cm4 = 'Raspberry Pi Compute Module 4';
  const poe = '802.3af PoE';
  const u = t('主机 USB', 'Host USB');
  const power = t('供电', 'Power');
  const atx = t('电源控制', 'Power control');
  const models = {
    'blikvm-v1': {
      title: t('用 CM4 搭建\n独立远程 KVM', 'Turn a CM4 into a remote console'),
      intro: t(
        '把 v1 放在工作站旁边，接入 HDMI、USB 和网络。电脑重启后即使停在 BIOS，你也能从浏览器看见提示、选择启动盘。被控电脑无需安装软件。',
        'Place v1 beside your workstation and connect HDMI, USB and Ethernet. If the PC stops in BIOS during a restart, read the prompt and select a boot drive from a browser. No software is needed on the PC.',
      ),
      tags: ['Raspberry Pi CM4', 'HDMI 1080p60', 'OLED', 'ATX'],
      first: [
        [
          'CM4',
          t('手边有 CM4？先确认存储版本', 'Which CM4 do you have?'),
          t(
            '自组套件需另备 CM4。Lite 版使用 microSD 卡，带 eMMC 的版本把系统写入模块。按手册对齐两排连接器，装上导热垫与金属外壳。',
            'Supply a CM4 for the assembly kit. Use a microSD card with CM4 Lite or flash the onboard storage on an eMMC model. Align both connectors before fitting the thermal pad and enclosure.',
          ),
          'BLKVM-CM4/main.png',
        ],
        [
          'HDMI + OTG',
          t('视频、键鼠和供电，各接一条线', 'Follow the three connections'),
          t(
            '主机视频输出接 HDMI IN，主机 USB 接 OTG，独立电源接 PWR IN。接入有线网络后，在同一局域网打开 OLED 显示的地址。',
            'Run video to HDMI IN, host USB to OTG and a separate supply to PWR IN. Connect Ethernet and open the OLED address from the same LAN.',
          ),
          'BLKVM-CM4/Interface-Layout-Diagram.png',
          t(
            '按手册选用 USB-A 转 USB-C 线。开机阶段若键鼠无法识别，请直连主机 USB 口。',
            'Use USB-A to USB-C as specified in the guide. Connect directly to the host if input fails at boot.',
          ),
        ],
      ],
      atx: t(
        '将 CN-ATX 连接到兼容主板的前面板排针。',
        'Connect CN-ATX to the front-panel header of a compatible motherboard.',
      ),
      atxImage: 'BLKVM-CM4/ATX-interface.png',
      specs: [
        ['HDMI', '1080p60'],
        [u, 'USB OTG'],
        [power, 'PWR IN · 5 V / 3 A'],
        [atx, 'CN-ATX'],
        [t('状态屏', 'Display'), '0.96″ OLED · 128 × 64'],
      ],
      guide: 'device-guides/BliKVM-v1-datasheet',
      guideName: t('查看尺寸与接口', 'Dimensions and connectors'),
    },
    'blikvm-v2': {
      title: t('把远程控制装进机箱', 'Put remote access inside your PC'),
      intro: t(
        '用机箱背部的扩展槽固定 CM4 管理卡，电源键和 USB 线可以留在机箱内。即使主机系统无法启动，也能通过独立供电的 v2 进入 BIOS、检查硬盘或重装系统。',
        'Mount the CM4 management card in an expansion slot and route USB and power-button wiring inside the chassis. With independent power, v2 lets you check drives in BIOS or reinstall an unbootable PC.',
      ),
      tags: ['Raspberry Pi CM4', 'PCIe', 'HDMI 1080p60', poe],
      first: [
        [
          'PCIe',
          t('全高、半高机箱都能安装', 'Choose the right bracket'),
          t(
            '按机箱高度选用标准或半高挡板，装好 CM4 并固定板卡。将显卡 HDMI 输出接到挡板上的 HDMI IN。使用 PoE 或单独的 5 V 电源让管理卡保持在线。',
            'Fit the full-height or low-profile bracket, install the CM4 and secure the card. Patch the graphics output to HDMI IN on the bracket. Keep the card reachable through PoE or an independent 5 V supply.',
          ),
          'BLIKVM-PCIe/BLIKVM_PCIe_main1.png',
          t(
            '安装前先关机、断电，确认挡板空间和 HDMI 走线。',
            'Shut down and disconnect power before installation. Check bracket clearance and HDMI routing.',
          ),
        ],
        [
          'USB-PC',
          t('键鼠数据线可以藏在机箱里', 'Route USB inside the chassis'),
          t(
            '主板有空闲 USB 排针时，可用 USB-PC2 在机箱内部连接。没有合适的排针时，用挡板上的 USB-C 口连接电脑 USB。',
            'Use USB-PC2 with a spare motherboard USB header for internal wiring. If the header is occupied, connect the USB-C port on the bracket to the computer.',
          ),
          'BLIKVM-PCIe/BLIKVM_PCIe_main-define.png',
          t('USB-C 和 USB-PC2 二选一，不能同时连接。', 'Use only one host connection at a time.'),
        ],
      ],
      atx: t(
        '一排接主板前面板排针，另一排接回机箱按钮，保留现场开机能力。',
        'Connect one row to the motherboard and the other to the case wiring to keep the original power button working.',
      ),
      atxImage: 'BLIKVM-PCIe/atx-cp.png',
      specs: [
        ['HDMI', '1080p60 · TC358743'],
        [u, t('USB-C 或 USB-PC2', 'USB-C or USB-PC2')],
        [power, poe + ' / 5 V 3 A'],
        [t('网络', 'Network'), '1000 Mbps Ethernet'],
        [atx, t('双排 ATX 排针', 'Dual-row ATX header')],
      ],
      guide: 'installation-instructions/BliKVM-v2-installation',
      guideName: t('查看装机步骤', 'Card installation'),
    },
    'blikvm-v3': {
      title: t('把树莓派 4B\n变成远程 KVM', 'Turn your Pi 4B into a remote KVM'),
      intro: t(
        '在已有的树莓派 4B 上加装 v3 HAT。用浏览器查看服务器的启动画面、操作键鼠，在支持环出的版本上还可连接现场显示器，和机房同事一起排查故障。',
        'Fit the v3 HAT to your Raspberry Pi 4B. Watch a server boot and control it from your browser. On builds with loopout support, connect a local monitor so a colleague can follow along.',
      ),
      tags: ['Raspberry Pi 4B', 'HDMI 1080p50', poe, 'ATX'],
      first: [
        [
          'HAT',
          t('保留你的树莓派，增加 HDMI 输入', 'Add HDMI capture to your Pi'),
          t(
            '断电后装好 HAT 和 CSI 排线。将主机视频接到 HAT 的 HDMI IN，用分离器把 Pi 的 USB-C 接到主机数据线和独立电源。选择 PoE 时按手册设置跳帽。',
            'With power off, fit the HAT and CSI ribbon. Connect the PC to HDMI IN on the HAT. Use the splitter for host data and separate power at the Pi USB-C port. For PoE, set the jumper as shown in the guide.',
          ),
          'BLIKVM-HAT/hat.png',
          t(
            '使用 PoE 供电时无需再接 PWR。自组套件需另备 Pi 4B 和系统卡。',
            'Leave PWR disconnected when using PoE. Supply a Pi 4B and system card for the assembly kit.',
          ),
        ],
        [
          'MICRO HDMI',
          t('现场显示器接树莓派的输出口', 'Share the picture with a local display'),
          t(
            '将显示器接到 Pi 4B 的 HDMI 0 或 HDMI 1。在支持环出的 3.1.4 开发版中打开「设置 → 视频与摄像头 → HDMI 视频」，开启 HDMI 环出，查看当前输出端口。',
            'Connect the monitor to HDMI 0 or HDMI 1 on the Pi 4B. On compatible 3.1.4 development builds, enable HDMI Loopout in Settings → Video & Camera → HDMI Video. Check which output is active.',
          ),
          'BLIKVM-HAT/case.png',
          t(
            '开启环出后，H.264 编码和本地输出均限制为 30 fps。',
            'Loopout limits both local output and H.264 encoding to 30 fps.',
          ),
        ],
      ],
      atx: t(
        '将 HAT 上的 ATX 口经转接板连接到兼容主板。请将 ATX 与以太网口分开。',
        'Wire the HAT ATX port through the adapter to a compatible motherboard. Keep ATX and Ethernet connections separate.',
      ),
      atxImage: 'BLIKVM-HAT/ATX-A-B.png',
      specs: [
        ['HDMI IN', '1080p50'],
        [t('本地输出（开发版）', 'Loopout (dev)'), 'Micro HDMI · 30 fps'],
        [u, 'USB-C OTG'],
        [power, poe + ' / 5 V 3 A'],
        [t('网络', 'Network'), '1000 Mbps Ethernet'],
        [atx, t('ATX 转接板', 'ATX adapter')],
      ],
      guide: 'installation-instructions/BliKVM-v3-installation',
      guideName: t('查看组装图解', 'HAT assembly'),
    },
  };
  const model = models[id];
  return {
    ...model,
    family: 'KVM OVER IP',
    specs: [[t('平台', 'Platform'), id === 'blikvm-v3' ? 'Raspberry Pi 4B' : cm4], ...model.specs],
    sections: [
      ...model.first,
      [
        'BIOS / UEFI',
        t('系统进不去，先看开机画面', 'Troubleshoot before the OS loads'),
        t(
          '重启时从浏览器查看自检信息，用虚拟键盘发送主板设置键。检查启动盘是否被识别，再决定是否进入修复环境。',
          'Watch startup messages from your browser and send the setup key with the virtual keyboard. Check that the boot drive is detected before starting a repair.',
        ),
        'software-current/console-' + lang + '.png',
        t(
          '图为模拟控制台。HDMI 输入规格与网页端实际帧率不同，后者还取决于编码和网络。',
          'Demo console shown. Stream frame rate depends on encoding and network conditions as well as the HDMI source.',
        ),
      ],
      [
        'ATX',
        t('远程按下机箱电源键', 'Reach the case power button'),
        model.atx +
          t(
            ' 接线完成后，在控制台核对电源状态，再模拟短按开机。',
            ' Check the power indicator in the console, then send a short press to start the PC.',
          ),
        model.atxImage,
        t(
          '接线前断电并核对主板手册。使用时主机需要待机供电，强制关机可能丢失数据。',
          'Disconnect power and check the motherboard manual before wiring. The PC needs standby power in use. Forced shutdown risks data loss.',
        ),
      ],
      [
        'VIRTUAL MEDIA',
        t('从浏览器挂载救援盘', 'Boot from a rescue image'),
        t(
          '上传镜像，挂载为虚拟光驱或 U 盘。在主机启动菜单中选择对应设备，完成修复后弹出介质，恢复从本地磁盘启动。',
          'Upload an image and mount it as a virtual DVD or USB drive. Choose it in the boot menu. After repair, eject the media and boot from local storage.',
        ),
        'software-current/virtual-media-' + lang + '-detail.png',
        t(
          '主机需支持 USB 启动。写盘前先备份并核对目标盘。',
          'USB boot support is required. Back up and check the destination before writing.',
        ),
      ],
      [
        'ACCESS',
        t('给同事分配合适的权限', 'Choose what each operator can do'),
        t(
          '在局域网通过设备地址登录。可让值班人员查看画面，只给维护账号开放键鼠、虚拟介质和电源操作。跨网络访问可使用支持的 VPN。',
          'Sign in on the LAN. Let operators watch the screen and grant input, media and power controls to maintenance accounts. Use a supported VPN to reach the console from another network.',
        ),
        'software-current/accounts-' + lang + '-detail.png',
        t(
          '控制台为演示截图，具体功能取决于系统版本与账号权限。',
          'Demo screenshot. Features depend on the installed version and permissions.',
        ),
      ],
    ],
  };
}
