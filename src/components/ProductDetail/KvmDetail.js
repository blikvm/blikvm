import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ProductMedia, { useShopMode } from '../ProductMedia';
import kvm from './kvm';
import s from './kvm.module.css';

const demo = '/demo/?platform=pi';
const imageRoot = '/assets/images/';
function Rows({ items }) {
  return (
    <div className="flows">
      {items.map(([k, v]) => (
        <div key={k}>
          <b>{k}</b>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );
}

function ConsoleKeys({ t }) {
  return (
    <div className="terminal">
      <em>BIOS / UEFI</em>
      <div className={s.keys}>
        <kbd>Del</kbd>
        <kbd>F2</kbd>
        <kbd>F12</kbd>
      </div>
      <hr />
      <em>OCR　/　{t('画面取字示例', 'Text from screen')}</em>
      <code>No bootable device</code>
      <hr />
      <em>USB HID　/　{t('粘贴示例', 'Paste example')}</em>
      <code>ip address show</code>
    </div>
  );
}

function Setup({ info, t, photo }) {
  return (
    <>
      <div className={s.options}>
        {info.choices.map(([who, what, why]) => (
          <div key={who}>
            <small>{who}</small>
            <h3>{what}</h3>
            <p>{why}</p>
          </div>
        ))}
      </div>
      <div className={s.checklist}>
        {info.parts ? (
          <div className={s.parts}>
            {info.parts.map(([src, label]) => (
              <figure key={src}>
                {photo(src, label)}
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          photo(info.boxPhoto, info.boxAlt || info.kit[0])
        )}
        <div>
          <h3>{info.kit[0]}</h3>
          <p>{info.kit[1]}</p>
          <h3>{t('你还需要准备', 'What to have ready')}</h3>
          <p>{info.bring}</p>
          <aside>
            {t(
              '以上为手册中的配置示例。具体型号、数量及随附线材以所选套餐为准。',
              'Examples follow the hardware guide. Check the selected listing for exact parts, quantities and cables.',
            )}
          </aside>
        </div>
      </div>
    </>
  );
}

export default function KvmDetail({ product: p, language: { zh, t, base } }) {
  const shop = useShopMode();
  const info = kvm(p.id, t);
  const isCard = p.id === 'blikvm-v2';
  const isHat = p.id === 'blikvm-v3';
  const [zoom, setZoom] = React.useState(null);
  const dialog = React.useRef(null);
  const photo = (name, alt) => {
    const src = imageRoot + name;
    const img = <ProductMedia src={src} alt={alt} shop={shop} />;
    return shop ? (
      img
    ) : (
      <button
        type="button"
        className={s.zoom}
        aria-label={t('放大查看', 'Enlarge') + ' · ' + alt}
        onClick={() => {
          setZoom({ src, alt });
          dialog.current.showModal();
        }}
      >
        {img}
      </button>
    );
  };
  const screenshot = (name, alt) =>
    photo('software-current/' + name.replace('@', zh ? 'zh' : 'en') + '.png', alt);
  const guide = (path, label) =>
    !shop && (
      <Link className={s.read} to={base + '/docs/' + path + '/'}>
        {label} →
      </Link>
    );
  const buy = <a href={p.buy}>{t('查看淘宝套餐', 'Shop on AliExpress')} ↗</a>;
  const actions = !shop && (
    <nav className={s.actions}>
      {buy}
      <a href={demo}>{t('在线体验', 'Try the demo')}</a>
      <a href="#kit">{t('选购指南', 'Kit guide')}</a>
    </nav>
  );
  const localUsb = !isCard && {
    label: t('现场协作', 'LOCAL USB'),
    title: t('人在机房，也可以直接用键鼠', 'Keep a keyboard at the machine'),
    body: t(
      '把现场键鼠接到 BliKVM 的 USB 主机口，开启直通。你在浏览器里查看安装进度，现场同事可以接手操作。接入兼容的 USB 摄像头，还能从网页查看设备指示灯。',
      'Connect local input devices to the USB host ports and enable passthrough. A colleague can take over while you watch the installation in your browser. A compatible USB camera can also show equipment indicators.',
    ),
    visual: (
      <Rows
        items={[
          [t('现场键鼠', 'Local input'), 'USB → ' + p.title + ' → ' + t('电脑', 'PC')],
          [t('现场摄像头', 'Local camera'), 'USB → ' + p.title + ' → ' + t('浏览器', 'Browser')],
          [t('远程键鼠', 'Remote input'), t('浏览器', 'Browser') + ' → ' + p.title + ' → USB'],
        ]}
      />
    ),
    note: t(
      '鼠标直通需启用相对鼠标。外接摄像头需设备、驱动和权限支持。',
      'Mouse passthrough requires relative mouse mode. Camera access requires a supported device, driver and permissions.',
    ),
    link: guide(
      'peripheral-devices/keyboard-mouse/hid-passthrough',
      t('设置键鼠直通', 'Set up passthrough'),
    ),
  };
  const sections = [
    {
      label: t('远程排障', 'REMOTE CONSOLE'),
      title: info.rescue[0],
      body: info.rescue[1],
      visual: screenshot('console-@', t('BliKVM 模拟控制台', 'BliKVM demo console')),
      note: t(
        '控制台为演示画面。HDMI 输入规格和网页帧率是两个指标，网页表现还取决于编码和网络。',
        'Demo console shown. Browser frame rate also depends on encoding and network conditions.',
      ),
      link: !shop && (
        <a className={s.read} href={demo}>
          {t('打开树莓派版模拟控制台', 'Open the Raspberry Pi demo')} →
        </a>
      ),
    },
    {
      label: t('实物细节', 'HARDWARE TOUR'),
      title: info.showcase[0],
      body: info.showcase[1],
      wide: true,
      visual: (
        <div className={s.gallery}>
          {info.showcase[2].map(([src, title, body]) => (
            <figure key={src}>
              {photo(src, title)}
              <figcaption>
                <h3>{title}</h3>
                <p>{body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      ),
      link: guide(info.guide, info.guideName),
    },
    ...info.hardware.map(([label, title, body, src, note]) => ({
      label,
      title,
      body,
      visual: photo(src, title),
      note,
    })),
    {
      label: t('主机电源', 'ATX POWER'),
      title: t('把机箱电源键带到浏览器里', 'Bring the case power button to your browser'),
      body: info.atx[0],
      visual: photo(info.atx[1], t('电源与复位接线', 'Power and reset wiring')),
      note: t(
        '断电后对照主板手册接线。远程开机需要主机待机电源和在线的 BliKVM。长按或复位可能丢失数据。',
        'Unplug the PC before wiring. Remote start requires standby power and an online BliKVM. Forced shutdown and reset can lose data.',
      ),
      link: guide('function/atx', t('查看电源控制说明', 'Power control guide')),
    },
    {
      label: t('启动与输入', 'BIOS & INPUT'),
      dark: true,
      title: t('一闪而过的 BIOS 提示，也能抓住', 'Catch the short window to enter BIOS'),
      body: t(
        '从 ATX 面板选好主板的启动键，开启连发，再配合主机重启进入设置。遇到无法复制的报错，框选画面用 OCR 取字。常用命令可通过 USB 键盘模拟粘贴，重复按键可保存为宏。',
        'Select the setup key in the ATX panel and start key repeat as the PC restarts. Capture an error message with OCR, paste commands through USB keyboard emulation and save frequent key sequences as macros.',
      ),
      visual: <ConsoleKeys t={t} />,
      note: t(
        '支持连发的版本每 0.5 秒发送一次，最长 30 秒。需要相应权限及 USB 键盘连接，按键因主板而异。',
        'On supported versions the key repeats every 0.5 seconds for up to 30 seconds. Requires permission and USB keyboard support. Setup keys vary.',
      ),
      link: guide('peripheral-devices/paste-ocr', t('查看粘贴与识别用法', 'Paste and OCR guide')),
    },
    {
      label: t('远程装机', 'VIRTUAL MEDIA'),
      title: t('硬盘没有系统，也能从家里装机', 'Install an OS on a blank drive'),
      body: t(
        '把安装或救援 ISO 传到 BliKVM，挂载成只读光驱。重启电脑，在启动菜单选择虚拟光驱，跟着画面完成安装。最后弹出镜像，切回硬盘启动。需要传驱动或导出日志时，可改用可读写的虚拟 U 盘。',
        'Upload an installer or rescue ISO and mount it as a read-only DVD. Restart the PC, select the virtual drive and follow the installer. Eject the image before booting from disk. Use the writable virtual flash drive for drivers and logs.',
      ),
      visual: screenshot(
        'virtual-media-@-detail',
        t('控制台虚拟光驱与镜像列表', 'Virtual media and ISO list'),
      ),
      note: t(
        '主机需支持 USB 启动。写入前请备份并核对目标盘，断开可写介质前先安全弹出。',
        'Requires USB boot support. Back up and verify the destination before writing. Safely eject writable media before disconnecting.',
      ),
      link: guide(
        'peripheral-devices/msd',
        t('查看挂载和传文件步骤', 'Mount media and transfer files'),
      ),
    },
    {
      label: t('USB 外设模拟', 'USB EMULATION'),
      title: t('把身边的摄像头和麦克风带到远端', 'Use your camera and mic on the remote PC'),
      body: t(
        '测试远端电脑上的会议软件时，在浏览器授权本地摄像头和麦克风，再在远端应用里选择模拟的 USB 设备。需要测试控制器输入时，还可以转发手柄的按键和摇杆。',
        'Testing a conferencing app on another computer? Allow camera and microphone access in your browser, then select the emulated USB devices in the remote app. For controller tests, forward buttons and stick movements from a local gamepad.',
      ),
      visual: (
        <div className={s.deviceGrid}>
          {[
            ['UVC', t('摄像头画面', 'Camera video')],
            ['USB Audio', t('麦克风输入', 'Microphone input')],
            ['USB HID', t('手柄输入', 'Gamepad input')],
          ].map(([k, v]) => (
            <div key={k}>
              <span>{v}</span>
              <i aria-hidden="true">→</i>
              <b>{k}</b>
            </div>
          ))}
        </div>
      ),
      note: t(
        '需要可信 HTTPS、对应权限及启用的 USB 功能。可同时使用的组合受硬件端点数量限制。',
        'Requires trusted HTTPS, permissions and enabled USB functions. Available combinations depend on USB endpoint capacity.',
      ),
      link: guide('video/cameras', t('查看摄像头设置', 'Camera setup')),
    },
    localUsb,
    {
      label: t('异地访问', 'REMOTE ACCESS'),
      title: t('主机在重装，远程通道也能保持在线', 'Keep your way in during a reinstall'),
      body: t(
        '在 BliKVM 的应用中心安装适用的 VPN 应用，接入你的专网。从获授权的笔记本打开设备地址，就可以看启动画面。即使被控电脑还没有网卡驱动，也能继续装系统。',
        'Install a supported VPN app on BliKVM and join your private network. Open its address from an authorized laptop. You can keep working through the installer even before the target PC has a network driver.',
      ),
      visual:
        zh && !shop ? (
          <video
            className={s.movie}
            controls
            playsInline
            preload="none"
            poster="/videos/app-center-zh.jpg"
            src="/videos/app-center-zh.mp4"
            aria-label="应用中心安装 WireGuard 演示"
          />
        ) : (
          <Rows
            items={[
              ['WireGuard', t('导入隧道配置', 'Import a tunnel profile')],
              ['Tailscale', t('加入已有网络', 'Join a tailnet')],
              ['ZeroTier', t('加入网络并授权', 'Join and authorize')],
              ['NetBird', t('连接私有网络', 'Join a private network')],
            ]}
          />
        ),
      note: t(
        'BliKVM 自身须持续供电和联网。应用可用性与版本有关，出门前请从外网测试画面和输入。',
        'Keep BliKVM powered and connected. Apps vary by version. Test video and input from outside your LAN before leaving.',
      ),
      link: guide('function/app-center', t('应用中心使用指南', 'App Center guide')),
    },
    {
      label: t('权限与协作', 'ACCESS CONTROL'),
      title: t('同事能看屏幕，谁能重启主机？', 'Choose who can see the screen and who can reboot'),
      body: t(
        '为同事分配独立账号。值班人员先查看故障画面，维护人员再接手键鼠、挂载镜像或控制电源。支持的版本还能启用双重验证、限制来源 IP 并查看审计记录。',
        'Give teammates separate accounts. Let operators see the screen and reserve input, media and power actions for technicians. Supported builds also offer two-factor authentication, IP rules and audit history.',
      ),
      visual: screenshot('accounts-@-detail', t('账号管理设置入口', 'Account management settings')),
      link: guide('getting-started/auth', t('配置账号与权限', 'Accounts and permissions')),
    },
    {
      label: t('开发与运维', 'OPENAPI'),
      dark: true,
      title: t('批量巡检，先找出需要处理的那台', 'Find the machine that needs attention'),
      body: t(
        '在实验室或多工位环境中，用授权脚本检查视频流和电源状态，发现异常再抓一张画面。需要人工判断时，从浏览器接手。设备内置接口文档，便于接入现有工具。',
        'Poll video and power states from an authorized maintenance script. Capture a snapshot when something changes and open the browser console to investigate. Built-in API documentation helps integrate with your tools.',
      ),
      visual: (
        <div className="api">
          {['/api/v1/stream/status', '/api/v1/atx', '/api/v1/video/snapshot'].map((url) => (
            <div key={url}>
              <b>GET</b>
              {url}
            </div>
          ))}
        </div>
      ),
      note: t(
        '实际接口以设备的 /docs 和 /openapi.yaml 为准。',
        'Check /docs and /openapi.yaml on your device for supported operations.',
      ),
      link: !shop && (
        <Link className={s.read} to={base + '/api-reference/'}>
          {t('浏览接口参考', 'Explore the API')} →
        </Link>
      ),
    },
    !isCard && {
      label: t('扩展到多台电脑', 'MULTI-HOST'),
      title: t('下一台电脑，也能共用这个控制台', 'Add more computers to the same console'),
      body: t(
        '搭配另购的 BliSwitch v1，可切换 4 台主机。v2 可切换 8 台，并在接好各路 ATX 后分别控制电源。让同一台电脑的 HDMI、USB 和电源线对应同一个通道号，再从网页选择主机。',
        'Add a BliSwitch v1 to select among four computers, or v2 for eight computers with individually wired ATX control. Match HDMI, USB and power leads by channel, then select one host at a time from the browser.',
      ),
      visual: (
        <div className={s.switchPair}>
          <ProductMedia
            src="/img/product/bliswitch-v2-transp.webp"
            alt="BliSwitch v2"
            shop={shop}
          />
          {photo(
            zh ? 'v4/switch-v2.png' : 'v4/switch-v2-en.png',
            t('演示控制台的八路通道选择', 'Eight-channel selection in the demo'),
          )}
        </div>
      ),
      note: t(
        '需独立切换器控制线。切换前先安全弹出虚拟介质。',
        'Requires a separate switch control cable. Safely eject virtual media before switching.',
      ),
      link: !shop && (
        <Link className={s.read} to={base + '/product/bliswitch-compare/'}>
          {t('对比两款切换器', 'Compare switches')} →
        </Link>
      ),
    },
    {
      label: t('快速接线', 'QUICK START'),
      title: t('第一次接线，按接口标记走', 'Connect by the port labels'),
      body: t(
        '先接 HDMI、USB 数据线和网络，再为 BliKVM 供电。查看 OLED 或路由器的 DHCP 列表，在同一局域网打开设备地址，登录并修改密码。先确认能看画面、能打字，再按需接入 ATX。',
        'Connect HDMI, host USB and networking, then power BliKVM. Find its address on the OLED or router DHCP list. Sign in from the same LAN and change the password. Verify video and typing before adding optional ATX wiring.',
      ),
      visual: <Rows items={info.wiring} />,
      note: isHat
        ? t(
            'CN-ATX 与网口用途不同，严禁将 ATX 线接入交换机或 PoE。',
            'Keep the ATX cable away from Ethernet switches and PoE ports.',
          )
        : null,
      link: guide(p.manual, t('查看本型号接线手册', 'Open the wiring guide')),
    },
    {
      label: t('硬件参数', 'SPECIFICATIONS'),
      title: p.title,
      body: info.fit,
      link: guide(info.guide, info.guideName),
      visual: (
        <dl>
          {info.specs.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: 'kit',
      wide: true,
      label: t('选套餐', 'BUYING GUIDE'),
      title: t('如何选购 ' + p.title + '？', 'Choose your ' + p.title + ' kit'),
      visual: (
        <>
          <Setup info={info} t={t} photo={photo} />
          {!shop && (
            <nav className={s.order}>
              <a href={p.buy}>
                {t('查看 ' + p.title + ' 淘宝套餐', 'Shop ' + p.title + ' on AliExpress')} ↗
              </a>
              <Link to={base + '/docs/' + p.manual + '/'}>
                {t('核对接线手册', 'Check the wiring guide')} →
              </Link>
              <Link to={base + '/products#blikvm'}>{t('对比其他型号', 'Compare models')} →</Link>
            </nav>
          )}
        </>
      ),
    },
    {
      wide: true,
      label: t('购买前常见问题', 'BEFORE YOU BUY'),
      title: t('关于 ' + p.title + '，你可能还想知道', 'More about ' + p.title),
      visual: (
        <div className={s.faq}>
          {info.faq.map(([q, a]) => (
            <details key={q} open={shop || undefined}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      ),
    },
    {
      label: t('技术支持', 'SUPPORT'),
      title: t('从接好第一根线，到下一次升级', 'From first connection to future updates'),
      body: t(
        '遇到无画面、键鼠不响应或网络问题，可按型号手册和故障指南逐项核对。需要协助时，请提供硬件型号、系统与 App 版本以及脱敏截图。',
        'For a blank display, missing input or a connection problem, start with the model guide and troubleshooting steps. When contacting support, include the hardware model, system and app versions, and a redacted screenshot.',
      ),
      visual: shop ? (
        <Rows
          items={[
            [t('接线与组装', 'Installation'), t('图文手册', 'Illustrated guides')],
            [
              t('售后咨询', 'Support'),
              t('通过订单联系店铺', 'Contact the seller through your order'),
            ],
            [t('软件维护', 'Maintenance'), t('固件与更新说明', 'Firmware and update notes')],
          ]}
        />
      ) : (
        <div className="help">
          <Link to={base + '/docs/' + p.manual + '/'}>
            {p.title} {t('使用手册', 'manual')} →
          </Link>
          <Link to={base + '/docs/getting-started/faq/'}>
            {t('常见问题与排障', 'Troubleshooting')} →
          </Link>
          <Link to={base + '/download/'}>{t('固件下载', 'Firmware downloads')} →</Link>
          <a href="mailto:info@blicube.com">info@blicube.com ↗</a>
        </div>
      ),
    },
  ].filter(Boolean);
  return (
    <Layout title={p.title + ' · ' + p.description} description={info.intro}>
      <main className={'bliv4 productDetail ' + s.page} data-shop={shop || undefined}>
        <section className="intro">
          <div>
            <small>{p.title}　/　KVM OVER IP</small>
            <h1>{info.title}</h1>
            <p>{info.intro}</p>
            <p className={s.fit}>{info.fit}</p>
            {actions}
          </div>
          <figure>
            <ProductMedia shop={shop} hero src={p.img} alt={p.title} />
          </figure>
          <footer>
            {info.tags.map((tag) => (
              <b key={tag}>{tag}</b>
            ))}
          </footer>
        </section>
        {sections.map(({ id, label, title, body, note, link, visual, dark, wide }, i) => (
          <section
            key={label}
            id={id}
            className={[dark && s.dark, wide && s.wide].filter(Boolean).join(' ')}
          >
            <div>
              <small>
                {String(i + 1).padStart(2, '0')}　/　{label}
              </small>
              <h2>{title}</h2>
              {body && <p>{body}</p>}
              {note && <aside>{note}</aside>}
              {link}
            </div>
            <div className={s.visual}>{visual}</div>
          </section>
        ))}
        {!shop && (
          <section className="end">
            <div>
              <small>
                <Link to={base + '/products#blikvm'}>
                  ← {t('对比全系列', 'Compare all models')}
                </Link>
              </small>
              <h2>{info.closing}</h2>
              <p>
                {t(
                  '在线演示使用模拟数据，可先试试键鼠操作和挂载镜像。',
                  'Try keyboard input and virtual media with simulated data in the demo.',
                )}
              </p>
              {actions}
            </div>
          </section>
        )}
        {!shop && (
          <dialog
            className={s.dialog}
            aria-label={t('查看大图', 'Enlarged image')}
            ref={dialog}
            onClick={() => dialog.current.close()}
          >
            <button aria-label={t('关闭', 'Close')} type="button">
              ×
            </button>
            {zoom && <img src={zoom.src} alt={zoom.alt} />}
          </dialog>
        )}
      </main>
    </Layout>
  );
}
