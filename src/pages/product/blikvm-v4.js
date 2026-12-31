import ProductMedia, { useShopMode } from '@site/src/components/ProductMedia';
import React from 'react';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { useLocation } from '@docusaurus/router';
import KvmSoftware, { SoftwareJump } from '../../components/ProductDetail/KvmSoftware';
import Layout from '@theme/Layout';
import useSiteLanguage from '../../components/useSiteLanguage';
import { getProducts } from '../../components/ChineseProductCatalog/data';
import '../../components/ProductDetail/console.css';

function V4({ zh, buy, shop, noWifi }) {
  const t = (a, b) => (zh ? a : b);
  const lang = zh ? 'zh' : 'en',
    base = zh ? '/zh-CN' : '';
  const img = (path, alt, hero = false) => (
    <ProductMedia
      shop={shop}
      hero={hero}
      width={hero ? 960 : undefined}
      height={hero ? 720 : undefined}
      src={path.startsWith('/') ? path : '/assets/images/' + path}
      alt={alt}
    />
  );
  const sw = (name, alt) => img('software-current/' + name.replace('@', lang) + '.png', alt);
  const actions = () =>
    !shop && (
      <nav>
        <a href={buy}>{t('查看淘宝套餐', 'Shop on AliExpress')} ↗</a>
        <a href="/demo/?platform=v4">{t('试用网页控制台', 'Try the web demo')}</a>
        <a href={base + '/docs/device-guides/BliKVM-v4-guide/'}>
          {t('查看接线手册', 'Wiring guide')}
        </a>
      </nav>
    );
  const unit = (n, k, h, p, visual, note) => (
    <section key={n} className={'u' + n}>
      <div>
        <small>
          {n}　/　{k}
        </small>
        <h2>{h}</h2>
        <p>{p}</p>
        {note && <aside>{note}</aside>}
      </div>
      {visual && <figure>{visual}</figure>}
    </section>
  );
  const rows = (arr) => (
    <div className="flows">
      {arr.map(([name, value]) => (
        <div key={name}>
          <b>{name}</b>
          <span>{value}</span>
        </div>
      ))}
    </div>
  );
  const specs = [
    [
      'HDMI',
      t('1 路输入，最高 4K@30Hz · 1 路本地环出', '1 input up to 4K at 30 Hz · 1 local loop output'),
    ],
    [
      t('网络', 'Network'),
      noWifi ? t('百兆以太网', '100 Mbps Ethernet') : t('百兆以太网 · Wi-Fi 802.11 b/g/n', '100 Mbps Ethernet · 802.11 b/g/n Wi-Fi'),
    ],
    [t('供电任选', 'Power options'), 'IEEE 802.3af PoE / USB-C 5 V 3 A / DC 12 V 2 A'],
    [t('平台', 'Platform'), 'Allwinner H616 / H313 · 1 GB RAM · microSD'],
    [
      t('前面板', 'Front panel'),
      t('1.33 英寸彩色 LCD · 240 × 240 · 双按键', '1.33″ color LCD · 240 × 240 · two buttons'),
    ],
    [t('控制接口', 'Control'), 'USB-PC · USB 2.0 · ATX · UART'],
    [t('机身', 'Enclosure'), '100 × 134 × 44.4 mm · 0.45 kg'],
  ];
  return (
    <article className="bliv4 productDetail" data-shop={shop || undefined} data-no-wifi={noWifi || undefined}>
      <section className="intro">
        <div>
          <small>BliKVM v4　 /　 KVM OVER IP</small>
          <h1>
            {t('电脑卡在开机画面？', 'Stuck at boot?')}
            <br />
            {t('打开浏览器就能接手。', 'Take control from a browser.')}
          </h1>
          <p>
            {t(
              '把 BliKVM v4 接到电脑的 HDMI 和 USB 接口，接通电源与网络。从开机自检、进入 BIOS 到重装系统，你都能在浏览器里看画面、用键鼠。被控电脑无需安装远程软件。还能把你手边的摄像头、麦克风和手柄接入远端。',
              'Connect v4 to HDMI and USB. See startup messages, use the keyboard and mouse in UEFI, and reinstall an operating system from your browser. No remote agent is needed on the target PC. Forward your camera, microphone or gamepad from the browser, too.',
            )}
          </p>
          {actions()}
          <SoftwareJump shop={shop} />
        </div>
        <figure>{img('/img/product/blikvm-v4-transp.webp', 'BliKVM v4', true)}</figure>
        <footer>
          {[
            '4K@30Hz HDMI ' + t('输入', 'in'),
            t('HDMI 环出', 'HDMI loop-out'),
            noWifi ? t('PoE 供电', 'PoE power') : 'PoE + Wi-Fi',
            t('ATX 电源控制', 'ATX control'),
          ].map((v) => (
            <b key={v}>{v}</b>
          ))}
        </footer>
      </section>
      {unit(
        '01',
        t('远程控制', 'REMOTE CONSOLE'),
        t('系统还没启动，先看清它停在哪一步', 'See what happens before login'),
        t(
          '办公室电脑更新后无法登录，家里的服务器换了启动盘，实验室主机停在报错页。只要 v4 在线、主机有 HDMI 输出，就能先查看屏幕。通过 USB 模拟键盘和鼠标，发送主板设置快捷键，或打开启动菜单选择硬盘。',
          'An update stalls, a lab PC reports an error, or a home server boots from the wrong disk. With v4 online and HDMI active, inspect the screen. USB keyboard and mouse emulation lets you send the setup key or select a boot device.',
        ),
        sw('console-@', t('浏览器控制台示意', 'Web console demo')),
        t(
          '示例为演示控制台。开机快捷键和 USB 支持取决于主板固件。',
          'Demo console shown. Startup keys and USB support depend on the firmware.',
        ),
      )}
      {unit(
        '02',
        t('本地与远程显示', 'HDMI IN + OUT'),
        t('现场看显示器，远端看浏览器', 'Keep the local monitor connected'),
        t(
          '主机接 HDMI IN，显示器接 HDMI OUT。现场同事看到故障时，你也能在浏览器里查看同一台电脑，不必让对方拔线或举着手机拍屏。',
          'Connect the PC to HDMI IN and the desk monitor to HDMI OUT. A colleague can follow along locally while you troubleshoot the same computer in your browser.',
        ),
        img('v4/BliKVM-v4-back.png', t('v4 背面接口', 'Rear ports')),
        t(
          '最高 4K@30Hz 指 HDMI 输入。浏览器画质与帧率取决于采集、编码及网络。适配的 H616 镜像支持 H.264 硬件编码与 MJPEG。',
          '4K at 30 Hz is the HDMI input limit. Stream resolution and frame rate depend on capture, encoding and network conditions. Compatible H616 images offer hardware H.264 encoding and MJPEG.',
        ),
      )}
      {unit(
        '03',
        t('虚拟介质', 'VIRTUAL MEDIA'),
        t('远程装系统，省去现场插 U 盘', 'Mount an installer from your desk'),
        t(
          '把安装或救援镜像上传到 v4，挂载为虚拟光驱或 U 盘。重启主机，选择对应的 USB 启动项，就能进入安装程序或修复环境。完成后弹出镜像，从本地硬盘启动。',
          'Upload an installer or rescue image to v4 and present it as a virtual DVD or USB drive. Reboot the PC, select the USB boot entry and run the installer or repair tools. Eject the image before returning to the local disk.',
        ),
        sw('virtual-media-@-detail', t('虚拟介质示例', 'Virtual media demo')),
        t(
          '需要足够的存储空间及主机 USB 启动支持。写盘前请备份并核对目标盘。',
          'Check free storage and USB boot support. Back up data and verify the destination disk before writing.',
        ),
      )}
      {unit(
        '04',
        t('主机电源控制', 'ATX POWER'),
        t('把机箱电源键带到浏览器里', 'Reach the power button remotely'),
        t(
          '将 ATX 转接板接到兼容主板的前面板排针，再连到 v4 的 ATX 口。按接线情况，可在网页里查看电源指示、模拟短按电源键或按下复位键。适合没有独立管理接口的台式机。',
          'Wire the ATX adapter to compatible front-panel headers and connect it to the ATX port on v4. Read the power indicator, tap the power button or reset the PC, depending on wiring. Useful for desktops without a management controller.',
        ),
        img(
          'atx/ATXA_B.png',
          t('ATX 主板端转接板示意', 'Motherboard-side ATX adapter illustration'),
        ),
        t(
          '主机需有待机电源，v4 需保持供电。笔记本通常没有此排针。强制关机或复位可能丢失数据。',
          'Keep v4 powered and the PC on standby power. Most laptops lack these headers. Forced shutdown or reset can lose data.',
        ),
      )}
      {unit(
        '05',
        t('网络与供电', 'POWER & NETWORK'),
        t('机柜里，一根网线给 v4 联网供电', 'One Ethernet cable for data and power'),
        t(
          '连接支持 802.3af 的 PoE 交换机，减少一个电源插座。普通交换机可搭配 USB-C 或 DC 独立供电。这样即使被控电脑关机，仍能访问 v4。',
          'Use an 802.3af PoE switch to save a power outlet. With a regular switch, power v4 separately via USB-C or DC so it stays reachable when the PC shuts down.',
        ),
        <div className="power">
          <strong>PoE</strong>IEEE 802.3af
          <hr />
          USB-C　5 V / 3 A<hr />
          DC　12 V / 2 A
        </div>,
        t(
          'PoE 为 v4 供电。主机仍需 HDMI 和 USB 数据线。ATX 与网络插口用途不同。',
          'PoE powers v4. HDMI and USB data connections are still required. The ATX jack is separate from LAN.',
        ),
      )}
      {unit(
        '06',
        t('前面板', 'FRONT PANEL'),
        t('看一眼彩屏，就知道设备 IP', 'Find the IP address at a glance'),
        noWifi ? t(
          '1.33 英寸彩屏显示设备地址。新版状态页还能查看温度、负载和存储空间。',
          'Read the IP on the 1.33-inch color screen. Newer status pages show temperature, load and free space.',
        ) : t(
          '1.33 英寸彩屏显示设备地址。新版状态页还能查看温度、负载和存储空间。没有网线时，在支持配网的系统上同时长按两个按键约 3 秒，按屏幕提示连接临时热点，设置 Wi-Fi。',
          'Read the IP on the 1.33-inch color screen. Newer status pages show temperature, load and free space. On supported images, hold both buttons for about three seconds and follow the temporary hotspot instructions to set up Wi-Fi.',
        ),
        img('v4/BliKVM-v4-front.png', t('v4 正面彩屏', 'Front LCD')),
        !noWifi && t(
          '彩屏显示 v4 状态。双键配网需要匹配的系统镜像与驱动。',
          'The LCD shows device status. Button-based setup requires a compatible system image and driver.',
        ),
      )}
      {unit(
        '07',
        t('键鼠环出 · USB 直通', 'LOCAL USB PASSTHROUGH'),
        t('站在主机旁，照样能用键鼠', 'Keep a local keyboard and mouse'),
        t(
          '把现场键鼠接到 v4 的 USB 主机口，显示器接 HDMI OUT。启用键鼠直通后，现场人员可以直接操作主机，远程同事也能通过浏览器查看和协助。交接时不用来回拔线。',
          'Plug local input devices into the USB host port and a monitor into HDMI OUT. Enable passthrough so a colleague can work at the machine while you assist in the browser.',
        ),
        rows([
          [t('现场键鼠', 'Local input'), 'USB → BliKVM v4 → USB-PC'],
          [t('现场画面', 'Local video'), 'HDMI IN → HDMI OUT'],
          [t('远程协助', 'Remote access'), t('浏览器 ⇄ BliKVM v4', 'Browser ⇄ BliKVM v4')],
        ]),
        t(
          '鼠标直通需启用相对鼠标模式。此功能针对键盘和鼠标，不代表所有 USB 外设均可直通。',
          'Enable relative mouse mode. Passthrough covers keyboards and mice, not arbitrary USB devices.',
        ),
      )}
      {unit(
        '08',
        t('USB 麦克风模拟 · UVC 摄像头模拟', 'USB MICROPHONE + UVC'),
        t('让远端电脑听到你，也看到你', 'Use your mic and camera on the remote PC'),
        t(
          '在笔记本浏览器中授权麦克风或摄像头，v4 将声音或画面转成远端电脑可识别的 USB 麦克风或 UVC 摄像头。在远端的录音、相机或会议软件里选择对应设备，就能测试录音、预览画面或参加会议。',
          'Grant microphone or camera access in your browser. The remote PC sees a USB microphone or UVC camera. Select it in a recording or meeting app to test audio or preview video.',
        ),
        zh ? (
          <div className="cam">
            {img('software-current-zh/camera-zh-detail.png', '浏览器摄像头转发设置示例')}
          </div>
        ) : (
          rows([
            ['Audio', 'Browser → USB microphone'],
            ['Video', 'Browser → UVC camera'],
          ])
        ),
        t(
          '需使用可信 HTTPS 并启用对应 USB 功能。可同时启用的设备组合取决于 USB 端点容量。摄像头规格以界面可选项为准。',
          'Requires trusted HTTPS and the corresponding USB functions. Available combinations and camera profiles depend on the device.',
        ),
      )}
      {unit(
        '09',
        t('游戏手柄模拟', 'GAMEPAD EMULATION'),
        t('手柄连在身边，远端也能响应', 'Bring your controller to the remote machine'),
        t(
          '将手柄通过蓝牙或 USB 连到运行浏览器的电脑。打开手柄转发，先检查按键和摇杆，再切换到远端游戏或控制器测试界面。方向键、摇杆和按键输入通过 v4 送到被控设备。',
          'Pair a controller with the browser computer over Bluetooth or USB. Check sticks, buttons and the D-pad in the console, then forward inputs to a compatible game or test app.',
        ),
        <div className="pad">
          <svg
            viewBox="0 0 400 190"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
          >
            <path d="M120 28 Q66 10 45 74 L22 143 Q16 183 56 175 L123 131 H277 L344 175 Q384 183 378 143 L355 74 Q334 10 280 28Z" />
            <path d="M83 75h46m-23-23v46M174 64h15m22 0h15" strokeLinecap="round" />
            {[
              [294, 52],
              [294, 94],
              [273, 73],
              [315, 73],
              [160, 102],
              [240, 102],
            ].map(([x, y], i) => (
              <circle key={x + y * 10} cx={x} cy={y} r={i < 4 ? 6 : 15} />
            ))}
          </svg>
          USB HID　/　Nintendo Switch
        </div>,
        t(
          '支持通用 USB HID 手柄和 Nintendo Switch 独立模式。Switch 模式会暂停其他 USB 功能，切换前请弹出已挂载的镜像。',
          'Choose generic USB HID or standalone Nintendo Switch mode. Eject mounted images first. Switch mode pauses other USB functions.',
        ),
      )}
      {unit(
        '10',
        t('输入与识别', 'KEYBOARD & OCR'),
        t('中文、英文，连表情也能粘贴', 'Paste Chinese, English and even emoji'),
        t(
          '把中英文混排的文字、表情符号或多行命令粘到网页工具栏，v4 就能模拟 USB 键盘，把内容输入到远端电脑。遇到无法复制的报错，框选画面，用 OCR 提取文字。常用组合键还可以保存为宏，重复维护时直接调用。',
          'Paste mixed-language text, emoji or multiple lines of commands into the toolbar and v4 types it through USB keyboard emulation. Select an error message on screen and extract the text with OCR. Save frequent key sequences as macros for repeat jobs.',
        ),
        <div className="terminal">
          <em>USB HID　/　{t('粘贴示例', 'Paste')}</em>
          <code>
            {t('你好，BliKVM！👋', 'Hello, BliKVM! 👋')}
            <br />
            {t('Hello, world! 🚀', '你好，世界！🚀')}
          </code>
          <hr />
          <em>OCR　/　{t('文字提取示例', 'Example')}</em>
          <code>No bootable device</code>
        </div>,
      )}
      <KvmSoftware number="11" model="blikvm-v4" shop={shop} noWifi={noWifi} />
      {unit(
        '12',
        t('开发者 · OpenAPI', 'DEVELOPER API'),
        t('让运维平台直接调用 v4', 'Integrate v4 with your own tools'),
        t(
          '把 v4 接入巡检脚本或运维后台。批量查看各台设备的视频流状态，遇到异常再抓取屏幕快照。需要维护时，可通过授权接口发送键盘输入、挂载镜像或控制 ATX 电源。',
          'Check video status across devices, capture a snapshot on a fault, or integrate keyboard input, media mounting and ATX power actions into authorized maintenance workflows.',
        ),
        <div className="api">
          {[
            'GET /api/v1/stream/status',
            'GET /api/v1/video/snapshot',
            'GET /api/v1/atx',
            'POST /api/v1/hid/paste',
            'POST /api/v1/msd/mount',
          ].map((v) => (
            <div key={v}>
              <b>{v.split(' ')[0]}</b>
              {v.split(' ')[1]}
            </div>
          ))}
        </div>,
        <>
          {t(
            '设备自带交互文档 /docs 和接口定义 /openapi.yaml。接口以运行版本、设备能力与账号权限为准。',
            'Use the device’s /docs and /openapi.yaml. Operations vary by release, capabilities and permissions.',
          )}
          {!shop && (
            <a href={base + '/api-reference/'}>{t(' 浏览 OpenAPI →', ' Explore OpenAPI →')}</a>
          )}
        </>,
      )}
      {unit(
        '13',
        t('权限与审计', 'ACCESS CONTROL'),
        t('谁能看画面，谁能按电源键？', 'Decide who can take action'),
        t(
          '在局域网内通过设备地址访问。为同事分配独立账号，分别授权查看、键鼠输入、挂载镜像和电源控制。例如，值班同事可以查看故障画面，只有获授权的维护人员才能重启主机。',
          'Connect by IP on the LAN. Give teammates separate accounts and control who can view video, send input, mount media or operate power. For example, let staff monitor the screen while reserving power controls for authorized technicians.',
        ),
        sw('accounts-@-detail', t('账号设置示例', 'Account settings example')),
        t(
          '支持的版本可启用双重验证、限制来源 IP 和查看审计记录。VPN 需另行配置。',
          'Supported releases offer two-factor authentication, IP rules and audit logs. VPN setup is separate.',
        ),
      )}
      {unit(
        '14',
        t('扩展能力', 'EXPANSION'),
        t('两台设备并排上架，管理多达八台主机', 'Switch between up to eight PCs'),
        t(
          '用配套连接件将 BliKVM v4 与 BliSwitch v2 并排固定，组成一套 1U 机架式远程控制系统。接好线缆后，在网页中选择通道，就能切换对应主机的 HDMI 画面和 USB 键鼠。接好各通道的 ATX 线，还可以分别控制主机电源。',
          'Join BliKVM v4 and BliSwitch v2 side by side with the mounting bracket in a single 1U rack space. Select a channel in the web console to switch video and USB input between up to eight computers. Wire each ATX channel for individual power control.',
        ),
        <>
          <img
            loading={shop ? 'eager' : 'lazy'}
            width="1500"
            height="875"
            className="assembly"
            src={zh ? '/assets/images/v4/assembly.svg' : '/assets/images/v4/assembly-en.svg'}
            alt={t(
              'BliKVM v4、连接件及 BliSwitch v2 拼装示意图',
              'BliKVM v4 and BliSwitch v2 joined by a rack bracket',
            )}
          />
          <div className="switchPanels">
            {[
              [
                'quick',
                t('菜单栏快捷切换', 'Toolbar shortcut'),
                t(
                  '在「设置 → 界面 → 外观」的「标题栏按钮」中开启「KVM 切换」。之后点击顶部切换器图标，直接选择主机。',
                  'Enable KVM Switch under Settings → GUI → Appearance → Title bar buttons, then select a host from the toolbar.',
                ),
              ],
              [
                'switch-v2',
                t('看清当前通道', 'Check the active channel'),
                t(
                  '打开「设置 → KVM 切换」，八台主机一目了然。切换后，先核对「正在显示」的主机，再发送按键或控制电源。',
                  'Open Settings → KVM Switch to see all eight hosts. Check the active host before sending input or power commands.',
                ),
              ],
              [
                'model',
                t('自行添加第三方切换器', 'Add a third-party switch'),
                t(
                  '已有支持串口控制的切换器？在「切换器型号」中选择「新建型号」，按厂商协议设置波特率、通道数和各通道的切换指令。',
                  'For compatible serial switches, open Switch models → New model and enter the baud rate, channel count and commands from the manufacturer.',
                ),
              ],
            ].map(([id, h, p], i) => (
              <div className="switchPanel" key={id}>
                <div>
                  <small>0{i + 1}　/　KVM SWITCH</small>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
                <ProductMedia
                  shop={shop}
                  src={'/assets/images/v4/' + id + (zh ? '' : '-en') + '.png'}
                  alt={h}
                />
              </div>
            ))}
          </div>
          <figcaption>
            {t(
              '控制台演示截图。主机名称和串口指令为示例，第三方型号需匹配实际设备的串口协议。',
              'Demo screenshots. Names and commands are illustrative. Third-party devices require a compatible serial protocol.',
            )}
          </figcaption>
        </>,
        t(
          '连接件用于机械固定。BliSwitch v2 另购，连接件与线缆请按所选套餐核对。',
          'The bracket secures the units mechanically. BliSwitch v2 is sold separately. Check your bundle for the bracket and cables.',
        ),
      )}
      {unit(
        '15',
        t('快速接线', 'QUICK START'),
        t('接好三条线路，再打开浏览器', 'Connect video, USB and network'),
        t(
          '① 主机 HDMI 输出接 v4 的 HDMI IN。② 用 USB 数据线连接主机和 USB-PC。③ 接入网络并为 v4 供电。在同一局域网的浏览器中打开彩屏显示的地址，登录后修改默认密码。',
          '1. Connect PC video to HDMI IN. 2. Connect a USB data cable from the PC to USB-PC. 3. Connect the network and supply power. Open the LCD address from a browser on the same LAN and change the default password.',
        ),
        img(
          'v4/v4-Connection-Diagram.png',
          t('含选配连接的接线图', 'Wiring with optional connections'),
        ),
        t(
          '本地显示器及 ATX 按需接入。请勿将 ATX 口接入交换机。',
          'Local monitor and ATX wiring are optional. Keep the ATX jack separate from Ethernet.',
        ),
      )}
      <section className="spec">
        <div>
          <small>16　/　{t('硬件参数', 'SPECIFICATIONS')}</small>
          <h2>BliKVM v4</h2>
          <p>
            {t(
              '购买前请确认主机有可用的 HDMI 输出和 USB 数据接口。只有 DP 或 USB-C 视频输出时，需自备兼容的 HDMI 转接器。',
              'Check for HDMI output and a USB data port on the PC. For DisplayPort or USB-C video, supply a compatible HDMI adapter.',
            )}
          </p>
        </div>
        <dl>
          {specs.map(([a, b]) => (
            <div key={a}>
              <dt>{a}</dt>
              <dd>{b}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="kit" id="package">
        <div>
          <small>17　/　{t('标准套件', 'STANDARD KIT')}</small>
          <h2>{t('BliKVM v4 产品清单', 'BliKVM v4 · In the box')}</h2>
        </div>
        <ul className="kitItems">
          <li className="kitMain">
            <img
              src="/img/product/blikvm-v4-transp.webp"
              alt=""
              loading={shop ? 'eager' : 'lazy'}
              width="960"
              height="720"
            />
            <h3>
              {t('BliKVM v4 主机', 'BliKVM v4')} <span>× 1</span>
            </h3>
          </li>
          {[
            [noWifi ? t('天线', 'Antenna') : t('Wi-Fi 天线', 'Wi-Fi antenna'), 1],
            [t('ATX 适配器', 'ATX adapter'), 1],
            [t('1U 安装挂耳', '1U rack ears'), 2],
            [
              t('ATX 杜邦线', 'ATX leads'),
              2,
              t('8 针 · 60 cm', '8-pin · 60 cm'),
              t('母对母、母对公各 1 条', '1 female–female, 1 female–male'),
            ],
            [t('安装螺丝', 'Mounting screws'), 8, 'M2.5 × 5 mm'],
            [t('硅胶防撞粒', 'Silicone feet'), t('1 组', '1 set')],
          ].map(([name, count, size, ends], i) => (
            <li key={name}>
              <div className="kitPhoto">
                <img
                  src="/assets/images/v4/kit-accessories.webp"
                  alt=""
                  loading={shop ? 'eager' : 'lazy'}
                  width="1536"
                  height="1024"
                  style={{ left: '-' + (i % 3) * 100 + '%', top: i < 3 ? 0 : '-100%' }}
                />
              </div>
              <h3>
                {name} <span>× {count}</span>
              </h3>
              {size && <p>{size}</p>}
              {ends && <p>{ends}</p>}
            </li>
          ))}
        </ul>
      </section>
      {unit(
        '18',
        t('售后与技术支持', 'SUPPORT'),
        t('从第一次接线到后续升级，都有技术支持', 'Get help from setup to updates'),
        t(
          '首次安装可以对照中文图解接线，跟着视频设置虚拟光驱。遇到 HDMI 无画面、USB 识别或网络问题，可先查故障指南，再带上设备型号、系统版本和脱敏截图联系技术支持。后续升级可查阅固件下载与版本说明。',
          'Use illustrated setup guides and video tutorials. For help with HDMI, USB or connectivity, share your model, version and redacted screenshots with support. Firmware downloads and release notes are available online.',
        ),
        shop ? (
          rows([
            [t('安装指导', 'Setup'), t('接线图与视频教程', 'Wiring diagrams and tutorials')],
            [
              t('售后咨询', 'Support'),
              t('通过订单联系店铺客服', 'Contact the seller through your order'),
            ],
            [
              t('持续维护', 'Maintenance'),
              t('固件更新与版本说明', 'Firmware updates and release notes'),
            ],
          ])
        ) : (
          <div className="help">
            {[
              [base + '/docs/getting-started/faq/', t('常见问题与故障排查', 'Troubleshooting')],
              [base + '/download/', t('固件下载', 'Downloads')],
              ['https://qm.qq.com/q/V0qWcbNoIi', t('加入 QQ 交流群', 'QQ group')],
              ['https://discord.com/invite/ffTDcauqyZ', 'Discord'],
              ['mailto:info@blicube.com', 'info@blicube.com'],
            ].map(([url, label]) => (
              <a key={url} href={url}>
                {label} ↗
              </a>
            ))}
          </div>
        ),
      )}
      {!shop && (
        <section className="end">
          <div>
            <h2>{t('先试试控制台，再选套餐', 'Explore the console before you buy')}</h2>
            <p>{t('在线演示使用模拟数据。', 'The interactive demo uses simulated data.')}</p>
            {actions()}
          </div>
        </section>
      )}
    </article>
  );
}

const mainImages = [
  ['01-cover', 'BliKVM v4 远程 KVM 控制器', 'BliKVM v4 KVM over IP'],
  ['02-console', '远程进入 BIOS', 'Remote BIOS access'],
  ['03-hdmi', 'HDMI 输入与环出', 'HDMI input and loop-out'],
  ['04-media', '虚拟介质与远程装机', 'Virtual media and remote OS installation'],
  ['05-white', 'BliKVM v4 白底图', 'BliKVM v4 on white'],
];

function MainImages() {
  const { base, t } = useSiteLanguage();
  const title = t('BliKVM v4 淘宝主图', 'BliKVM v4 AliExpress images');
  return (
    <Layout title={title} noFooter>
      <main className="productDetail" data-shop="true" aria-label={title}>
        {mainImages.map(([name, zhAlt, enAlt]) => {
          const alt = t(zhAlt, enAlt);
          const folder = name === '05-white' ? '' : t('zh/', 'en/');
          const src = base + '/assets/images/v4/main/' + folder + name + '.jpg';
          return (
            <a key={name} href={src} download={'BliKVM-v4-' + name + '.jpg'} title={t('下载', 'Download ') + alt}>
              <img src={src} alt={alt} width="1600" height="1600" style={{ display: 'block', width: '100%' }} />
            </a>
          );
        })}
      </main>
    </Layout>
  );
}

export default function Page() {
  const { zh } = useSiteLanguage();
  const shop = useShopMode();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  if (useIsBrowser() && params.has('main')) return <MainImages />;
  // Only apply the flag to v4 shop exports requested with ?shop&nowifi.
  const noWifi = shop && params.has('nowifi');
  const buy = getProducts(zh).find((p) => p.id === 'blikvm-v4').buy;
  return (
    <Layout
      title={zh ? 'BliKVM v4 一体式远程 KVM' : 'BliKVM v4 | KVM over IP'}
      description={
        noWifi ? (zh
          ? '浏览器管理 BIOS、虚拟光驱和 ATX 电源，支持 HDMI 环出与 PoE。'
          : 'Access BIOS, virtual media and ATX power in your browser. HDMI loop-out and PoE.') : zh
          ? '浏览器管理 BIOS、虚拟光驱和 ATX 电源，支持 HDMI 环出、PoE 与 Wi-Fi。'
          : 'Access BIOS, virtual media and ATX power in your browser. HDMI loop-out, PoE and Wi-Fi.'
      }
      image="/img/share/blikvm-v4.jpg"
    >
      <V4 zh={zh} buy={buy} shop={shop} noWifi={noWifi} />
    </Layout>
  );
}
