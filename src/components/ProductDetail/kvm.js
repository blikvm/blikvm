// Keep hardware, installation photos and bundle decisions together for each model.
const cm = 'BLKVM-CM4/';
const card = 'BLIKVM-PCIe/BLIKVM_PCIe_Installation_Guide.assets/';
const hat = 'BLIKVM-HAT/hat-install/';
const piPhoto = (n) => hat + 'IMG_' + n + '.JPG';

function cm4Choices(t) {
  return [
    [
      t('已有 CM4', 'I have a CM4'),
      t('选不含 CM4 的套件', 'Choose the kit without CM4'),
      t(
        'CM4 Lite 从 microSD 启动。带 eMMC 的模块要把系统写入板载存储，不能直接拿预装卡启动。',
        'CM4 Lite boots from microSD. For a module with eMMC, flash the onboard storage instead of using the preloaded card.',
      ),
    ],
    [
      t('从零搭建', 'Starting from scratch'),
      t('选含 CM4 的套餐', 'Choose a bundle with CM4'),
      t(
        '先核对内存和存储版本。需要无线联网时，选带 Wi-Fi 的 CM4，并确认套餐包含匹配天线。',
        'Check the memory and storage options. For Wi-Fi, choose a wireless CM4 and check that the matching antenna is included.',
      ),
    ],
  ];
}
function v1(t) {
  return {
    title: t('不用拆开主机，\n也能远程进 BIOS。', 'Enter BIOS remotely.\nKeep the case closed.'),
    intro: t(
      '用 HDMI 和 USB 把工作站连到 v1，再给 v1 独立供电并联网。提前配好 VPN 后，你在家也能看开机提示、进 BIOS、选回正确的硬盘。电脑无需安装软件。要远程开机，另接主板 ATX 排针。',
      'Connect your workstation to v1 over HDMI and USB. Give v1 its own power and network, then set up VPN access. Read the boot prompt, enter BIOS and select the right drive from home without opening the PC or installing software on it.',
    ),
    fit: t(
      '外置式 · 可选含 CM4 或自备 CM4 的套件',
      'External unit · Choose a CM4 bundle or bring your own module',
    ),
    tags: [
      t('外置 CM4 主机', 'External CM4 unit'),
      'HDMI 1080p60',
      t('独立供电', 'Independent power'),
      t('ATX 开关机', 'ATX power'),
    ],
    rescue: [
      t('重启后远程桌面一直连不上？', 'No remote desktop after a restart?'),
      t(
        '上次维护后，工作站还插着启动盘。打开 v1 控制台，看到它又进了安装程序，就可以从启动菜单选回系统盘。电脑还没进桌面，你已经能动手处理。',
        'A bootable drive was left plugged in after maintenance. Open v1 and see that the installer has started again. Select the system disk from the boot menu before the desktop is even available.',
      ),
    ],
    showcase: [
      t('桌边放个小盒子，保留原有主机布局', 'Keep your workstation intact'),
      t(
        '适合不想占用扩展槽的工作站、迷你主机和测试台。换一台电脑排障时，可以把 v1 和线缆一起带过去。',
        'A compact fit for mini PCs, workstations with occupied expansion slots and shared test benches. Move the box and cables to another machine when needed.',
      ),
      [
        [
          cm + 'blikvm-cm4.png',
          t('金属机身', 'Metal enclosure'),
          t(
            '120 × 70 × 37 mm，可放在主机旁或机柜托盘上。',
            '120 × 70 × 37 mm for a desk or rack shelf.',
          ),
        ],
        [
          cm + 'Interface-Layout-Diagram.png',
          t('视频和控制分开接', 'Separate video and control'),
          t(
            'HDMI IN 接画面，OTG 接电脑 USB，PWR IN 单独供电。',
            'HDMI IN for video, OTG for host USB and PWR IN for power.',
          ),
        ],
        [
          cm + 'v1-wifi-interface.png',
          t('按环境选联网方式', 'Choose your network'),
          t(
            '可用网线接入。无线版 CM4 可按图安装外接天线。',
            'Use Ethernet or fit an antenna to a wireless CM4.',
          ),
        ],
      ],
    ],
    hardware: [
      [
        'CM4',
        t('手边的 CM4，也能用来管理服务器', 'Put a spare CM4 to work'),
        t(
          '已有计算模块时，选自组套件即可复用。载板把 HDMI 采集、USB 控制和 ATX 接口集中在一起。装好模块和导热垫，就能把一套独立管理设备留在服务器旁。',
          'Reuse a Compute Module 4 in the assembly kit. The carrier combines HDMI capture, USB control and ATX. Fit the module and thermal pad to build a dedicated console that stays beside your server.',
        ),
        cm + 'blikvm-cm4-hardware-features.png',
        t(
          'Lite 版用 microSD，eMMC 版需单独烧录。',
          'Use microSD with Lite modules. Flash eMMC models separately.',
        ),
      ],
      [
        'OLED',
        t('电脑关了，管理入口还在', 'Stay reachable when the PC is off'),
        t(
          'PWR IN 单独接 5 V / 3 A 电源，电脑关机后 v1 仍可在线。首次联网时，从 OLED 读取 IP，在同一局域网用浏览器登录，更改密码后就能检查画面。',
          'Connect a separate 5 V / 3 A supply to PWR IN. With the PC off, v1 can stay online. Read the IP on the OLED, sign in from the same LAN and change the password before testing video.',
        ),
        cm + 'v1-atx02.jpg',
        t(
          'V2.2 硬件请用 USB-A 转 USB-C 线供电。图中为选配 ATX 扩展接法。',
          'Use USB-A to USB-C power on hardware revision V2.2. Optional ATX expansion shown.',
        ),
      ],
    ],
    atx: [
      t(
        '要在家启动办公室的电脑？将 CN-ATX 通过配套线连接到主板前面板排针。在浏览器核对电源指示，再模拟一次短按。需要从机箱挡板引出连接时，可选 v1 专用 ATX 扩展套件。',
        'To start a powered-down desktop, wire CN-ATX to its front-panel header. Check the power indicator in the browser and send a short press. An optional v1 ATX expansion kit can route the connection through a rear bracket.',
      ),
      cm + 'atx-cable-computer.png',
    ],
    power: 'PWR IN · 5 V / 3 A',
    usb: 'OTG',
    network: t(
      '以太网 · Wi-Fi 取决于 CM4 和天线',
      'Ethernet · Wi-Fi with a wireless CM4 and antenna',
    ),
    wiring: [
      ['HDMI IN', t('电脑 HDMI 输出', 'PC HDMI output')],
      ['OTG', t('电脑 USB 数据口', 'PC USB data port')],
      ['PWR IN', '5 V / 3 A'],
      ['ETH', t('路由器或交换机', 'Router or switch')],
      ['CN-ATX', t('选接主板前面板', 'Optional front-panel header')],
    ],
    specs: [
      [t('机身', 'Enclosure'), '120 × 70 × 37 mm'],
      [t('显示', 'Display'), '0.96″ OLED · 128 × 64'],
      [t('扩展', 'Expansion'), 'CN-ATX · 2 × USB-A · RTC'],
    ],
    choices: cm4Choices(t),
    boxPhoto: cm + 'Dimensions.png',
    boxAlt: t('v1 机身尺寸图', 'v1 enclosure dimensions'),
    kit: [
      t('套件参考', 'Typical kit'),
      t(
        '载板、金属外壳、散热风扇、32 GB microSD、ATX 线。按套餐确认 CM4、OLED 和天线。',
        'Carrier, metal case, fan, 32 GB microSD and ATX lead. Check CM4, OLED and antenna options.',
      ),
    ],
    bring: t(
      '准备 HDMI 线、USB 数据线、网线和 5 V / 3 A 电源。',
      'Have an HDMI cable, USB data cable, Ethernet cable and 5 V / 3 A supply ready.',
    ),
    faq: [
      [
        t('不开机箱能用到哪些功能？', 'What works without opening the case?'),
        t(
          '接好外部 HDMI 和 USB 即可看画面、用键鼠和虚拟介质。模拟机箱电源键需要另接主板 ATX 排针。',
          'External HDMI and USB provide video, keyboard, mouse and virtual media. Power-button control requires internal ATX wiring.',
        ),
      ],
      [
        t('能同时保留原来的显示器吗？', 'Can I keep my desk monitor?'),
        t(
          'v1 只有 HDMI 输入。可让显卡通过第二路输出连接本地显示器，或另配兼容分配器。需要内置 HDMI 环出可看 v4。',
          'v1 has an HDMI input only. Use another graphics output or a compatible splitter for your monitor. Consider v4 for built-in HDMI loop-out.',
        ),
      ],
      [
        t('没有无线版 CM4 能用吗？', 'Do I need a wireless CM4?'),
        t(
          '可以直接接有线网络。只有带无线模块的 CM4 才能搭配天线使用 Wi-Fi。',
          'Ethernet works without wireless hardware. An antenna alone cannot add Wi-Fi to a non-wireless CM4.',
        ),
      ],
    ],
    guide: 'device-guides/BliKVM-v1-datasheet',
    guideName: t('尺寸与接口图', 'Dimensions and ports'),
    closing: t('给工作站留一条独立的远程通道', 'Give your workstation an independent console'),
  };
}

function v2(t) {
  return {
    title: t('机箱里加一张卡，\n远程也能按下开机键。', 'One card inside.\nStart your PC remotely.'),
    intro: t(
      '给没有独立管理口的台式机或服务器加装 v2。用 PoE 或独立电源让管理卡保持在线，接好 ATX 后，你就能从浏览器开机、看自检、进 BIOS。USB 和机箱按键线还可以留在机箱里。',
      'Add v2 to a desktop or server without a dedicated management port. Keep it online with PoE or a separate supply. With ATX connected, start the PC, watch POST and enter BIOS from a browser. Route USB and case button leads inside.',
    ),
    fit: t(
      '内置式 · 需挡板空间、CM4、独立供电及 HDMI 和 USB 连接',
      'Internal card · Requires bracket space, CM4, separate power, HDMI and USB',
    ),
    tags: [
      t('全高 / 半高挡板', 'Two bracket heights'),
      'HDMI 1080p60',
      '802.3af PoE',
      t('机内 USB + ATX', 'Internal USB + ATX'),
    ],
    rescue: [
      t('机房里的主机，停在自检哪一步？', 'Where did the rack PC stop?'),
      t(
        '周末换盘后，机器迟迟不上线。先看 v2 的电源指示，再打开控制台。如果画面停在硬件变更提示，就能用键盘进入设置，确认新盘是否被识别。',
        'A machine stays offline after a weekend drive replacement. Check the power state and open the console. If firmware stopped at a hardware change prompt, use the keyboard to enter setup and check whether the new disk appears.',
      ),
    ],
    showcase: [
      t('看一眼装机前后，再决定怎么走线', 'See how the card fits into a PC'),
      t(
        'PCIe 形态便于固定。画面仍通过显卡 HDMI 线接入，键鼠走 USB，管理卡由 PoE 或 5 V 电源独立供电。',
        'The PCIe form factor secures the card. Video still comes from the graphics output over HDMI, control travels over USB and power comes from PoE or a separate 5 V supply.',
      ),
      [
        [
          card + 'install_cm4_and_4_spacers_2.jpg',
          t('装入 CM4', 'Fit the CM4'),
          t(
            '选择自备模块或含 CM4 的版本，按手册装好散热片。',
            'Choose a kit or a CM4 bundle. Fit the heatsink as shown in the guide.',
          ),
        ],
        [
          card + 'connect_USB_and_ATX_motherboard.jpg',
          t('机内接线', 'Wire the headers'),
          t(
            '按主板定义连接 USB 与前面板排针，保留原机箱按键。',
            'Match USB and front-panel pins to the motherboard diagram.',
          ),
        ],
        [
          card + 'finish_installation_1.jpg',
          t('机外接线', 'Connect the rear ports'),
          t(
            '显卡接 HDMI IN，再接网线和所选电源。',
            'Patch the graphics output to HDMI IN. Connect the network and power.',
          ),
        ],
      ],
    ],
    hardware: [
      [
        'PCIe',
        t('塔式机和矮机箱，都有合适的挡板', 'Match the bracket to your chassis'),
        t(
          '标准塔式工作站可以使用全高挡板。矮机箱可换半高挡板，给机柜里每台电脑保留自己的管理入口。合盖前核对散热片、相邻显卡和 HDMI 插头的空间。',
          'Use the standard bracket in a tower or fit the low-profile bracket for a compact chassis. Each machine can have its own console. Check clearance around the heatsink, the next card and the HDMI plug.',
        ),
        'BLIKVM-PCIe/BLIKVM_PCIe_main1.png',
        t(
          '选装风扇会增加厚度，紧邻显卡时请先量好间距。',
          'An optional fan adds thickness. Check the space next to the GPU.',
        ),
      ],
      [
        'USB-PC2',
        t('把键鼠数据线藏进机箱', 'Keep the host USB cable inside'),
        t(
          '主板有空闲 USB 排针时，使用 USB-PC2 在机箱内连接。排针已经占满，也可以从挡板 USB-C 口接到电脑的 USB 口。两种接法都能在启动时发送按键。',
          'Connect USB-PC2 to a free motherboard USB header. If the headers are occupied, run a cable from the bracket USB-C port to the PC instead. Both routes carry keyboard input at boot.',
        ),
        card + 'pin_definition_back.jpg',
        t('两条主机 USB 路径只能选一条。', 'Use only one of the two host USB connections.'),
      ],
      [
        'PoE',
        t('主机关机后，管理卡继续在线', 'Keep management power independent'),
        t(
          '接到 802.3af PoE 交换机，一根网线就能给 v2 联网和供电。普通交换机搭配 5 V / 3 A 电源也可以。重启或重装主机时，v2 的供电和网络都独立于主机。',
          'An 802.3af PoE switch provides network and power over one cable. A regular switch plus a 5 V / 3 A supply also works. The management network and power stay independent during reboots and reinstalls.',
        ),
        card + 'Connect_the_network_cable.jpg',
        t(
          '使用 PoE 时无需再接 PWR IN。PoE 仅给管理卡供电。',
          'Leave PWR IN unused with PoE. PoE powers the management card only.',
        ),
      ],
      [
        'OLED',
        t('一排相似的机箱，找准要维护的那台', 'Identify the right machine in a row of PCs'),
        t(
          '把外接 OLED 固定在机箱外侧，现场同事就能读出管理卡的 IP 地址。你在浏览器核对地址，再接手排障。屏幕还能显示 CM4 的温度，方便检查散热。',
          'Mount the OLED where a colleague can read the management IP. Match it to the address in your browser before you take control. The display can also show the CM4 temperature to help you check cooling.',
        ),
        card + 'OLED_out.jpg',
        t(
          '屏幕显示的是管理卡的信息，主机系统无需启动。',
          'The display reports the management card’s status even before the PC boots.',
        ),
      ],
      [
        'CM4',
        t('在插卡之前，先选好散热方案', 'Plan for cooling before you fit the card'),
        t(
          '给 CM4 贴好导热垫、装上金属散热片。机箱风道受限且相邻槽位有余量时，可以加装风扇。先在机箱外核对线序和风扇方向，再固定整卡。',
          'Fit the thermal pad and metal heatsink to the CM4. If case airflow is limited and the next slot has room, add the fan. Check the wiring and fan orientation outside the case before mounting the card.',
        ),
        card + 'install_fan_ok.jpg',
        t(
          '保留 microSD 卡座上的绝缘胶带，避免 CM4 与卡座接触。',
          'Keep the insulating tape on the microSD holder to prevent contact with the CM4.',
        ),
      ],
    ],
    atx: [
      t(
        '双排 ATX 接口一排连主板，一排接回机箱按键。你在浏览器远程开机，现场同事仍然可以按原来的按钮。接好电源灯信号，还能先查主机状态再操作。',
        'Connect one ATX row to the motherboard and the other to the original case buttons. Start the PC from your browser while colleagues keep using the physical button. Wire the power LED to check state before acting.',
      ),
      'BLIKVM-PCIe/atx-cp.png',
    ],
    power: '802.3af PoE / 5 V 3 A',
    usb: t('USB-C 或机内 USB-PC2', 'USB-C or internal USB-PC2'),
    network: '1000 Mbps Ethernet',
    wiring: [
      ['HDMI IN', t('显卡 HDMI 输出', 'Graphics HDMI output')],
      ['USB-PC2 / USB-C', t('主板排针或机外 USB', 'Header or external USB')],
      ['ETH / PoE', t('千兆网络，可选 PoE', 'Gigabit LAN, optional PoE')],
      ['PWR IN', t('不用 PoE 时接 5 V / 3 A', '5 V / 3 A without PoE')],
      ['ATX', t('选接主板与机箱按钮', 'Optional mainboard and case buttons')],
    ],
    specs: [
      [t('安装', 'Mounting'), t('全高 / 半高 PCIe 挡板', 'Standard / low-profile PCIe bracket')],
      [t('状态显示', 'Status'), 'OLED · 128 × 64'],
      [t('扩展', 'Expansion'), 'ATX · RTC · UART · PWM'],
    ],
    choices: cm4Choices(t),
    boxPhoto: card + 'PCIe_all.jpg',
    kit: [
      t('装机套件参考', 'Typical installation kit'),
      t(
        '管理卡、挡板、OLED、散热片、风扇、32 GB microSD、HDMI 线、USB 与 ATX 线组。',
        'Card, bracket, OLED, heatsink, fan, 32 GB microSD, HDMI cable, USB and ATX leads.',
      ),
    ],
    bring: t(
      '确认有安装空间和主机视频输出，另备 PoE 或 5 V / 3 A 电源。RTC 使用 CR1220 电池。',
      'Check chassis space, host video output and PoE or a 5 V / 3 A supply. The RTC uses a CR1220 battery.',
    ),
    faq: [
      [
        t('插上 PCIe 卡就能看画面吗？', 'Does the slot carry the video?'),
        t(
          '还要从显卡 HDMI 输出接到 v2 的 HDMI IN，接好 USB 数据线、网络和独立电源。',
          'Connect the graphics HDMI output to HDMI IN. The card also needs host USB, network and independent power.',
        ),
      ],
      [
        t('主板没有空闲 USB 排针怎么办？', 'What if all internal USB headers are occupied?'),
        t(
          '用挡板的 USB-C 口接主机外部 USB，留空 USB-PC2。',
          'Use the USB-C port on the bracket and leave USB-PC2 disconnected.',
        ),
      ],
      [
        t('只有 VGA 输出的服务器可以用吗？', 'Can I use a VGA-only server?'),
        t(
          '需使用方向正确的 VGA 转 HDMI 转换器。下单前确认套餐是否包含，并核对服务器开机时的输出模式。',
          'Use a VGA-to-HDMI converter. Check the bundle and confirm support for the server’s boot video mode.',
        ),
      ],
    ],
    guide: 'installation-instructions/BliKVM-v2-installation',
    guideName: t('查看装机实拍', 'Installation photos'),
    closing: t('为下一次无人值守重启做好准备', 'Be ready for the next unattended restart'),
  };
}

function v3(t) {
  return {
    title: t('手边的树莓派 4B，\n变成远程控制台。', 'Turn your Pi 4B into\na remote console.'),
    intro: t(
      '给现有的 Pi 4B 加一块 v3 HAT，就能从浏览器看家用服务器的启动画面、用键鼠进 BIOS，甚至挂载镜像重装系统。测试台上省下一套显示器和键鼠，配好 VPN 后出门也能继续调试。',
      'Add the v3 HAT to a Pi 4B you already own. Watch your home server boot, enter BIOS with a keyboard and mouse, or mount an installer from a browser. Save space on your bench and set up a VPN to keep working away from home.',
    ),
    fit: t(
      '图为组装效果 · HAT 套件需自备 Raspberry Pi 4B',
      'Assembled unit shown · Supply your own Raspberry Pi 4B for the HAT kit',
    ),
    tags: ['Raspberry Pi 4B', 'HDMI 1080p50', '802.3af PoE', t('1U 机架安装', '1U rack mounting')],
    rescue: [
      t('家里的服务器换了系统，怎么找回它？', 'A new OS and no network connection?'),
      t(
        '重装后 SSH 还没配置，主机也没拿到 IP。只要还能连到 v3，你就能看见本地登录提示，通过 USB 输入命令，重新配置服务器网络。',
        'The server has no IP address yet and SSH is still disabled. As long as v3 is reachable, you can see the local login prompt, type over USB and bring the server network back up.',
      ),
    ],
    showcase: [
      t('从一块 Pi 4B 到一套机架控制台', 'From a bare Pi 4B to a rack console'),
      t(
        '保留已经熟悉的开发板。HAT 增加 HDMI 采集和 ATX 控制，树莓派负责网络、USB 和运行 BliKVM 系统。',
        'Keep the board you know. The HAT adds HDMI capture and ATX control. The Pi handles networking, USB and the BliKVM software.',
      ),
      [
        [
          piPhoto(8335),
          t('接入 CSI 排线', 'Connect the CSI ribbon'),
          t(
            '断电后连接摄像头接口，核对排线触点和锁扣。',
            'With power off, check the contact orientation and latch on the camera connector.',
          ),
        ],
        [
          piPhoto(8348),
          t('叠装 HAT', 'Stack the HAT'),
          t(
            '对齐排针、固定支柱，按图连接采集模块。',
            'Align the headers, secure the spacers and connect the capture board.',
          ),
        ],
        [
          piPhoto(8357),
          t('装进金属外壳', 'Fit the metal case'),
          t(
            '装好导热垫与外壳，可按需加装机架耳。',
            'Fit the thermal pad and enclosure. Add rack ears if needed.',
          ),
        ],
      ],
    ],
    hardware: [
      [
        'HDMI IN',
        t('把被控电脑的画面送进树莓派', 'Bring the PC display into the Pi'),
        t(
          '树莓派自己的 Micro HDMI 是输出口。把电脑 HDMI 接到 HAT 的输入口，视频经过 CSI 排线进到 Pi 4B。这样就能在浏览器查看开机自检和系统安装画面。',
          'The Micro HDMI connectors on the Pi are outputs. Connect the computer to HDMI IN on the HAT. Video travels over the CSI ribbon to the Pi so you can see startup diagnostics and the installer in a browser.',
        ),
        'BLIKVM-HAT/hat.png',
        t(
          'Pi 4B 的双通道 CSI 采集路径最高支持 1080p50 输入。',
          'The two-lane Pi 4B capture path supports up to 1080p50 input.',
        ),
      ],
      [
        'PoE / USB-C',
        t('机柜用 PoE，桌面用独立电源', 'PoE in a rack or USB power at a desk'),
        t(
          '接入 802.3af PoE 交换机时，按手册设置跳帽，可省去分电板。用普通交换机时，分电板的 RPI4 接树莓派、USB 接电脑、PWR 接 5 V / 3 A 电源。',
          'With an 802.3af PoE switch, set the jumper as shown in the guide and skip the splitter. Otherwise connect RPI4 on the splitter to the Pi, USB to the PC and PWR to a 5 V / 3 A supply.',
        ),
        piPhoto(8375),
        t(
          '两种方案都需要 USB 数据连接。使用 PoE 时无需再接 PWR。',
          'Both setups require host USB data. Leave PWR unused with PoE.',
        ),
      ],
      [
        'MICRO HDMI',
        t('同事看现场屏幕，你看浏览器', 'Work alongside someone at the rack'),
        t(
          '在支持软件环出的 3.1.4 开发版上，可把显示器接到 Pi 的 HDMI 0 或 HDMI 1，在网页开启 HDMI 环出。现场同事可以对照屏幕操作，你也能远程查看同一台电脑。',
          'On 3.1.4 development builds with software loopout, connect a local monitor to HDMI 0 or HDMI 1 on the Pi and enable HDMI Loopout. A colleague at the rack can follow the same screen while you assist remotely.',
        ),
        'BLIKVM-HAT/case.png',
        t(
          '每次使用一个输出口。开启时本地输出与 H.264 编码均限制为 30 fps。购买前请核对系统版本。',
          'One output is active at a time. Loopout caps local output and H.264 encoding at 30 fps. Check software support before buying.',
        ),
      ],
    ],
    atx: [
      t(
        '将 ATX 转接板装在被控电脑上，接到主板前面板排针，再用直通线连接 HAT 的 CN-ATX。以后需要启动家里的主机时，先看电源状态，再在网页上短按开机。',
        'Fit the ATX adapter in the controlled PC, wire it to the front-panel header and run a straight-through cable to CN-ATX on the HAT. Check the power state from your browser before tapping the power button.',
      ),
      piPhoto(8369),
    ],
    power: '802.3af PoE / 5 V 3 A',
    usb: 'Pi 4B USB-C OTG',
    network: '1000 Mbps Ethernet · Wi-Fi',
    wiring: [
      ['HAT · HDMI IN', t('电脑 HDMI 输出', 'PC HDMI output')],
      ['Pi · USB-C', t('电脑 USB，按供电方式接线', 'Host USB via the chosen power setup')],
      ['Pi · ETH', t('网络，可选 PoE', 'LAN, optional PoE')],
      ['HAT · CN-ATX', t('仅接 ATX 转接板', 'ATX adapter only')],
      ['Pi · HDMI 0 / 1', t('选接显示器，需软件环出支持', 'Optional display with loopout support')],
    ],
    specs: [
      [t('机身', 'Case'), t('金属外壳 · 可装入 1U 机架', 'Metal enclosure · 1U rack option')],
      [t('状态显示', 'Status'), 'OLED · RTC · PWM'],
      [
        t('本地输出', 'Local output'),
        t('开发版软件环出 · 最高 30 fps', 'Development builds · Up to 30 fps'),
      ],
    ],
    choices: [
      [
        t('手边已有 Pi 4B', 'Already own a Pi 4B?'),
        t('选 v3 HAT 套件', 'Choose the v3 HAT kit'),
        t(
          '用套件中的系统卡或另备 microSD，保留原卡上的项目。确认 Pi 4B 的 CSI 排线接口和 GPIO 排针可用。',
          'Keep your project on its original card. Use the supplied microSD if included, or a spare card. Check that CSI and GPIO are available.',
        ),
      ],
      [
        t('还没有树莓派', 'Starting without a Pi?'),
        t('先核对主板和总预算', 'Include the board in your budget'),
        t(
          '标准 HAT 套件需另备 Pi 4B。若希望买来就能接线使用，可同时比较一体式 v4。',
          'Budget for a Pi 4B in addition to the HAT kit. For a ready-to-connect unit, compare the all-in-one v4.',
        ),
      ],
    ],
    parts: [
      [piPhoto(8329), t('HAT 主板', 'HAT board')],
      [piPhoto(8324), t('金属外壳', 'Metal case')],
      [piPhoto(8366), t('ATX 转接板', 'ATX adapter')],
      [piPhoto(8374), t('USB 分电板', 'USB splitter')],
    ],
    kit: [
      t('HAT 套件参考', 'Typical HAT kit'),
      t(
        'HAT、金属外壳、ATX 转接板、USB 分电板、HDMI EDID 模拟器、32 GB microSD 卡、排线及安装工具。',
        'HAT, metal case, ATX adapter, USB splitter, HDMI EDID emulator, 32 GB microSD, ribbon and tools.',
      ),
    ],
    bring: t(
      '自备 Pi 4B、HDMI 和 USB 数据线、网线及电源。RTC 需 CR1220 电池。',
      'Supply the Pi 4B, HDMI, USB data and Ethernet cables, and power. The RTC uses a CR1220 battery.',
    ),
    faq: [
      [
        t('能把 HAT 直接装在 Pi 5 上吗？', 'Will this HAT fit a Pi 5?'),
        t(
          'v3 按 Pi 4B 的接口、排线和外壳设计。请按 Pi 4B 选购。',
          'v3 is designed for the Pi 4B connectors, ribbon and enclosure. Plan on using a Pi 4B.',
        ),
      ],
      [
        t('接了 PoE 还要 USB 线吗？', 'Do I still need USB with PoE?'),
        t(
          '需要。PoE 给 v3 供电和联网，电脑仍通过 USB 接收键鼠和虚拟介质。',
          'Yes. PoE powers and networks v3. USB still carries keyboard, mouse and virtual media to the computer.',
        ),
      ],
      [
        t('必须接本地显示器吗？', 'Can I use it without a local display?'),
        t(
          '远程访问只需要电脑给 HAT 输出 HDMI 信号。只有需要本地同步查看时，才要考虑软件环出。',
          'The computer only needs to send HDMI to the HAT. Software loopout is optional for a local monitor.',
        ),
      ],
    ],
    guide: 'installation-instructions/BliKVM-v3-installation',
    guideName: t('查看组装图解', 'HAT assembly'),
    closing: t('让下一次装机，从浏览器开始', 'Put your Pi 4B to work on the next install'),
  };
}

export default function kvm(id, t) {
  const model = { 'blikvm-v1': v1, 'blikvm-v2': v2, 'blikvm-v3': v3 }[id](t);
  const pi = id === 'blikvm-v3';
  return {
    ...model,
    specs: [
      [t('平台', 'Platform'), pi ? 'Raspberry Pi 4B' : 'Raspberry Pi Compute Module 4'],
      [t('HDMI 输入', 'HDMI input'), pi ? '1080p50' : '1080p60'],
      [t('主机连接', 'Host USB'), model.usb],
      [t('供电', 'Power'), model.power],
      [t('网络', 'Network'), model.network],
      ...model.specs,
    ],
  };
}
