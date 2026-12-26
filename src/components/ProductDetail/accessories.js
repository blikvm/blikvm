export default function accessories(id, { t, zh }) {
  const power = t('供电', 'Power');
  if (id === 'atx')
    return {
      family: 'ATX CONTROL',
      title: t('远程操作\n电源键和复位键', 'Add remote power and reset buttons'),
      intro: t(
        'A 板接控制器，B 板接电脑主板。两块板之间用一条直通网线传递按键和指示灯信号。配合兼容的控制器，可远程开机并查看电源状态。',
        'Connect board A to your controller and board B to the motherboard. A straight-through cable carries button and indicator signals so a compatible controller can start the PC and read its power state.',
      ),
      tags: ['GPIO', 'RJ45', 'PWR / RST', 'LED'],
      sections: [
        [
          'BOARD A',
          t('先核对控制器的引脚', 'Match the controller pins'),
          t(
            '按控制器文档核对 3V3、GND、按键和指示灯引脚。手册中的 Raspberry Pi 4 接法适用于对应的 PiKVM 配置，其他控制器需要单独核对。',
            'Match 3V3, ground, button and indicator pins to your controller. The Pi 4 wiring in the manual is an example for PiKVM. Check the pin map for your own controller.',
          ),
          'atx/status.png',
          t(
            'A、B 两板的 RJ45 口只传 ATX 信号，严禁接交换机或 PoE。',
            'The RJ45 jacks carry ATX signals only. Never connect them to Ethernet or PoE.',
          ),
        ],
        [
          'BOARD B',
          t('接到主板前面板排针', 'Connect to the front-panel header'),
          t(
            '电脑关机并拔掉电源后，对照主板说明书找到电源键、复位键、电源灯和硬盘灯。将对应信号接到 B 板，特别留意 LED 正负极。',
            'Shut down and unplug the PC. Identify power, reset, power LED and drive LED on the motherboard diagram. Match them to board B and check LED polarity.',
          ),
          'atx/ATXA_B.png',
        ],
        [
          'CHECK',
          t('保留机箱按键，分步验证', 'Keep the case buttons working'),
          t(
            '按双排接线图接回机箱按键。恢复供电后，先确认原按键和指示灯正常，再通过控制器测试一次短按。',
            'Reconnect the case leads using the dual-row diagram. Restore power, check the physical buttons and LEDs, then test a short press from the controller.',
          ),
          'atx/ATXA-B-motherboard.png',
          t(
            '复位和强制关机可能导致未保存的数据丢失。',
            'Reset and forced shutdown may lose unsaved work.',
          ),
        ],
      ],
      specs: [
        ['A', t('控制器 GPIO', 'Controller GPIO')],
        ['B', t('主板前面板排针', 'Motherboard front-panel header')],
        [
          t('板间连接', 'Interconnect'),
          t('RJ45 直通线，仅传 ATX 信号', 'Straight-through RJ45 cable for ATX only'),
        ],
        [t('按键', 'Buttons'), 'PWR / RST'],
        [t('指示灯', 'Indicators'), 'PWR / HDD'],
      ],
      guide: 'function/atx',
      guideName: t('网页电源操作', 'Web power control'),
    };
  if (id === 'splitter')
    return {
      family: 'USB / PWR',
      title: t('独立供电，\n保留 USB 数据连接', 'Power your Pi and keep USB data connected'),
      intro: t(
        '树莓派 4B 的 USB-C 口既要接电源，又要和电脑交换数据。分离器将这两条线路分开，电脑关机后，独立电源仍能给树莓派供电。',
        'The Pi 4B uses one USB-C port for both power and OTG. Split the two paths so a dedicated supply keeps the Pi running when the connected PC shuts down.',
      ),
      tags: ['Raspberry Pi 4B', '5 V', 'USB-C', 'OTG'],
      sections: [
        [
          'RPI4 / USB / PWR',
          t('看清三个接口再接线', 'Follow the three port labels'),
          t(
            '断电后，用短 USB-C 线将 RPI4 接到树莓派。USB 接电脑的数据口，最后将 PWR 接到树莓派官方 5 V 电源。',
            'With power off, use a short USB-C cable from RPI4 to the Pi. Connect USB to a data port on the PC, then connect PWR to the official 5 V Pi supply.',
          ),
          'usb-splitter/usb-splitter.png',
          t(
            '仅适用于 5 V。请勿当作通用 USB-C 转接器或快充设备使用。',
            '5 V only. Do not use as a universal USB-C adapter or fast charger.',
          ),
        ],
        [
          'OTG',
          t('通电后，再检查数据连接', 'Check data after power-up'),
          t(
            '电脑应能识别树莓派系统已启用的 USB 设备。若树莓派正常启动但电脑没有反应，检查 USB 线能否传数据，以及系统是否已启用 OTG 设备模式。',
            'The PC should detect the USB functions enabled on the Pi. If the Pi boots but the PC sees nothing, check for a data-capable cable and USB gadget mode.',
          ),
          [
            ['PWR → RPI4', '5 V'],
            ['USB ⇄ RPI4', 'D+ / D−'],
            ['GND', t('三端共地', 'Shared ground')],
          ],
          t(
            '键鼠模拟和虚拟光驱由树莓派系统提供。',
            'Keyboard, mouse and virtual media depend on the Pi software.',
          ),
        ],
        [
          'FIT',
          t('给插头和线缆留出空间', 'Allow room for all three plugs'),
          t(
            '固定到机箱前，按尺寸图检查安装空间，让 USB-C 插头完全插入，避免线缆折弯拉扯接口。手册还提供可打印外壳。',
            'Check the drawing before mounting. Leave space to seat the three plugs without straining the connectors. A printable enclosure is linked in the guide.',
          ),
          'usb-splitter/usb-splitter-size.png',
        ],
      ],
      specs: [
        [t('适用主板', 'Target'), 'Raspberry Pi 4B'],
        [power, '5 V USB-C'],
        [t('数据', 'Data'), 'USB 2.0 D+ / D−'],
        [t('连接电脑', 'Host cable'), 'USB-C ↔ USB-A / USB-C'],
      ],
      guide: 'peripheral-devices/usb',
      guideName: t('配置 USB 功能', 'USB functions'),
    };
  const eight = id === 'bliswitch-v2';
  const count = eight ? 8 : 4;
  const folder = 'Product-Datasheet-BliSwitch-v2.assets/';
  return {
    family: 'KVM SWITCH',
    title: eight
      ? t('八台主机，\n逐台切换和开关机', 'Switch and power up to eight PCs')
      : t('四台电脑，\n共用一套键鼠和显示器', 'One desk for four computers'),
    intro: eight
      ? t(
          '一套键鼠和显示器就能管理机柜里的八台主机。每个通道有独立的 ATX 控制，搭配 BliKVM 后，可以在浏览器里切换画面和操作电源。',
          'Share a monitor, keyboard and mouse across eight rack PCs. Each channel has its own ATX control. Pair with BliKVM to select a computer and operate its power buttons from a browser.',
        )
      : t(
          '把工作站、笔记本和测试机接到同一台显示器，用面板按键或桌面控制器同步切换画面与键鼠。加上 BliKVM，就能从浏览器里选择电脑。',
          'Connect a workstation, laptop and test PC to one monitor. Switch video and input together with a panel button or desktop controller. Add BliKVM for browser access.',
        ),
    tags: eight
      ? ['8 → 1', 'HDMI 1080p60', 'USB', '8 × ATX']
      : ['4 → 1', 'HDMI 4K60', 'USB 2.0', 'AG7210'],
    sections: [
      [
        'HDMI + USB',
        t('同一台主机，接到同一编号', 'Keep video and USB together'),
        t(
          '把每台电脑的 HDMI 和 USB 线接到同一编号的输入组。接好共享显示器和键鼠后，先用面板逐台切换，核对画面和鼠标响应。',
          'Match HDMI and USB from each computer to the same channel number. Connect the shared monitor and input devices. Use the panel to check the picture and mouse on each channel.',
        ),
        eight ? folder + 'connect.png' : 'switch/interface-' + (zh ? 'zh' : 'en') + '1.png',
        t(
          '切换器可独立使用。跨网络操作需另配 BliKVM 等远程 KVM。',
          'The switch works on its own. Network access requires a separate IP KVM such as BliKVM.',
        ),
      ],
      eight
        ? [
            'ATX',
            t('按通道接入主机电源键', 'Wire power control per channel'),
            t(
              '断电后将 ATX 线接到对应电脑的主板前面板排针。按通道标记线缆，恢复供电后先核对电源指示，再短按测试。',
              'Disconnect power, then connect each ATX lead to the matching front-panel header. Label cables by channel. Restore power and verify indicators before testing a short press.',
            ),
            folder + 'back.png',
            t(
              '若切换时 KVM 重启，请按手册检查主机 USB 反向供电。',
              'If the KVM restarts during switching, check the guide for USB back-powering.',
            ),
          ]
        : [
            '4K60',
            t('面板和桌面控制器都能切换', 'Switch from the panel or the desk'),
            t(
              '把切换器放在桌下，桌面控制器留在手边。切换器最高支持 4K60，实际可用模式取决于信号源、线缆及下游显示或采集设备。',
              'Keep the switch under the desk and the controller within reach. The switch supports up to 4K60. The source, cables and display or capture device determine the available modes.',
            ),
            'switch/interface-' + (zh ? 'zh' : 'en') + '3.png',
          ],
      [
        'BliKVM',
        t('分开连接通道控制和键鼠数据', 'Give control and input separate USB paths'),
        t(
          '将视频输出接 BliKVM 的 HDMI IN。控制线接 BliKVM 的 USB 主机口，键鼠数据线接其 USB 设备端。再到「设置 → KVM 切换」选择型号和控制串口。',
          'Connect video out to HDMI IN on BliKVM. Run the control cable to its USB host port, and the keyboard and mouse path to its USB device port. Select the model and control port in Settings → KVM Switch.',
        ),
        eight ? 'v4/assembly' + (zh ? '' : '-en') + '.svg' : 'switch/BliSwitch-v1-BliKVM-v4.png',
        t(
          '图示搭配 BliKVM v4。网页视频规格还取决于 KVM 采集和网络。',
          'Shown with BliKVM v4. Streaming also depends on capture and network limits.',
        ),
      ],
      [
        'WEB CONSOLE',
        t('切换后，先确认主机', 'Verify the selected computer'),
        t(
          '切换前先停止文件写入并安全弹出虚拟介质。选择目标通道，等待画面与 USB 恢复，再核对主机名并发送按键。',
          'Stop writes and safely eject virtual media before switching. Select the target, wait for video and USB to reconnect, then check the hostname before sending input.',
        ),
        eight
          ? 'v4/switch-v2' + (zh ? '' : '-en') + '.png'
          : [
              ['CH 1', t('工作站', 'Workstation')],
              ['CH 2', t('笔记本', 'Laptop')],
              ['CH 3', t('测试主机', 'Test bench')],
              ['CH 4', t('家庭服务器', 'Home server')],
            ],
        eight
          ? t('图为控制台演示，通道名称可自定义。', 'Demo console with example channel names.')
          : t(
              '按主机用途命名通道，方便区分。',
              'Name the channels after the computers they control.',
            ),
      ],
    ],
    specs: [
      [t('通道', 'Channels'), count + ' HDMI + USB → 1'],
      ['HDMI', eight ? '1080p60' : '4096 × 2160 @ 60 Hz'],
      [power, eight ? '5 V / 1 A' : t('主机 USB 或独立 5 V', 'Host USB or separate 5 V')],
      eight ? ['ATX', t('8 路独立控制', '8 independent channels')] : ['USB', 'USB 2.0 · CH444G'],
    ],
    guide: 'peripheral-devices/kvm-switch',
    guideName: t('配置切换器', 'Switch configuration'),
  };
}
