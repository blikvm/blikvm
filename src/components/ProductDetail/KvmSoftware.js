import React from 'react';
import Link from '@docusaurus/Link';
import useSiteLanguage from '../useSiteLanguage';
import ProductMedia from '../ProductMedia';
import s from './software.module.css';

export function SoftwareJump({ shop }) {
  const { t } = useSiteLanguage();
  return shop ? (
    <b className={s.jump}>{t('应用中心 · VPN 组网与多机管理', 'App Center · VPN & Manager')}</b>
  ) : (
    <a className={s.jump} href="#app-center">
      {t('应用中心 · VPN 组网与多机管理', 'App Center · VPN & Manager')} ↓
    </a>
  );
}

const internet = 'network/internet-access/';

function extensions(t) {
  const vpn = [
    [
      'wireguard',
      'WireGuard',
      t('已有 VPN 配置文件', 'Existing VPN profile'),
      t(
        '把管理员提供的 wg0.conf 导入 BliKVM，启用隧道。从同一专网的笔记本打开隧道 IP。',
        'Import wg0.conf from your administrator, enable the tunnel and open its IP from a laptop on the same VPN.',
      ),
      internet + 'wireguard',
    ],
    [
      'tailscale',
      'Tailscale',
      t('给自己的几台设备组网', 'Your own devices'),
      t(
        '用 Auth key 让 BliKVM 加入你的 Tailnet。出差时，在同一网络中获授权的电脑上打开分配的地址。',
        'Join your tailnet with an auth key. Allow your laptop through the access policy and use the assigned address when traveling.',
      ),
      internet + 'tailscale',
    ],
    [
      'zerotier',
      'ZeroTier',
      t('跨地点共用虚拟网络', 'Sites on one virtual network'),
      t(
        '填写 Network ID，在控制器核对并授权这台设备。拿到虚拟地址后，就能从获准的成员电脑访问。',
        'Enter the network ID and approve the matching node in your controller. Connect from an authorized member using the assigned IP.',
      ),
      internet + 'zerotier',
    ],
    [
      'netbird',
      'NetBird',
      t('团队统一管理设备', 'Team access policies'),
      t(
        '用 Setup Key 把设备加入团队网络。使用 NetBird Cloud，或填写自建管理服务地址，再按组开放访问。',
        'Enroll with a setup key using NetBird Cloud or your own management server. Grant the right groups access to the new peer.',
      ),
      internet + 'netbird',
    ],
  ];
  const domains = [
    [
      'cloudflared',
      'Cloudflare',
      t('用域名打开控制台', 'A domain for the console'),
      t(
        '没有可入站的公网 IP 时，通过 Tunnel 提供网页入口，配合 Access 限定访问者。如需中继 WebRTC 音视频，还可单独配置 Realtime TURN。',
        'Use Tunnel for web access and Access policies to restrict sign-in. If the page loads but video cannot connect directly, configure Realtime TURN separately to relay WebRTC media.',
      ),
      internet + 'cloudflare-tunnels',
    ],
    [
      'ddns-go',
      'DDNS-Go',
      t('公网 IP 经常变化', 'A changing public IP'),
      t(
        '已有公网访问路径时，让 DDNS-Go 随地址变化更新 DNS 记录，继续用熟悉的域名访问。动态 DNS 本身不提供内网穿透或视频中继。',
        'Keep using the same hostname when your public IP changes. DDNS-Go updates DNS records. You still need a reachable network path, since DNS cannot traverse NAT or relay video.',
      ),
      'function/ddns-go',
    ],
  ];
  const manager = [
    'blikvm-manager',
    'BliKVM Manager',
    t('把多台 BliKVM 放进同一个设备目录', 'One directory for your BliKVM devices'),
    t(
      '把办公室的工作站、机房的服务器和实验室的测试台按地点分组。打开目录，搜索别名，查看哪台 BliKVM 在线，再选择局域网或 VPN 地址，进入对应控制台登录。',
      'Group office workstations, rack servers and lab benches by location. Search by alias, check which BliKVM is reachable and choose its LAN or VPN address to sign in directly.',
    ),
    'function/manager',
  ];
  return { vpn, domains, manager };
}

function consoleTools(t, model) {
  const v4 = model === 'blikvm-v4';
  const cellular = v4 || model === 'blikvm-v3';
  return [
    [
      t('远程画面与录制', 'Video and recording'),
      [
        [
          'WebRTC · H.264',
          t(
            '远程操作时按带宽调整画质，兼容的浏览器可截图、录制 WebM。排障时可切到 MJPEG 对照画面。',
            'Tune quality for the connection. Save screenshots or record WebM in a supported browser. Try MJPEG to diagnose a missing picture.',
          ),
          'video/video-modes',
        ],
        v4
          ? [
              t('HDMI 本地环出', 'HDMI loop-out'),
              t(
                '现场保留显示器，远端继续看浏览器。检查输入信号和本地输出，排查开机黑屏。',
                'Keep the local display connected and compare it with the browser view when diagnosing a blank screen.',
              ),
              'video/hdmi-passthrough',
            ]
          : [
              'HDMI EDID',
              t(
                '在支持写入的采集硬件上选择 EDID 预设，让电脑识别可用的分辨率和刷新率。',
                'On capture hardware with EDID write support, choose a preset to advertise compatible resolutions and refresh rates.',
              ),
              'video/edid',
            ],
        [
          'VNC',
          t(
            '习惯用桌面客户端？开启 VNC，用兼容 H.264 的查看器收看画面、操作键鼠。被控电脑无需安装 VNC 服务。',
            'Use a compatible H.264 viewer for video and input. Only BliKVM needs the VNC service enabled.',
          ),
          'function/vnc',
        ],
      ],
    ],
    [
      t('开机与网络恢复', 'Power and connectivity'),
      [
        [
          'Wake-on-LAN',
          t(
            '主板、网卡和待机供电支持时，用网络唤醒休眠或关机的电脑。需要强制复位时仍要接 ATX。',
            'Wake a compatible PC over the LAN when its firmware, network adapter and standby power allow it. A forced reset still needs ATX wiring.',
          ),
          'function/wake-on-lan',
        ],
        [
          t('USB 虚拟网卡', 'USB networking'),
          t(
            '重装后网卡驱动还没装好？主机支持 RNDIS 或 NCM 时，可按需启用 DHCP 和网络共享，联网下载驱动。',
            'If the new OS recognizes RNDIS or NCM, share the KVM uplink with DHCP so the computer can download its network drivers.',
          ),
          'peripheral-devices/usb',
        ],
        cellular
          ? [
              t('USB 4G 备用网络', 'USB 4G backup'),
              t(
                '另配兼容的 USB 4G 网卡和 SIM 卡。当首选 IPv4 默认路由移除时，可改走移动网络。需提前测试 VPN。',
                'Add a compatible USB modem and SIM. Mobile data can take over when the preferred IPv4 default route is removed. Test VPN connectivity first.',
              ),
              'network/usb-4g',
            ]
          : [
              t('局域网发现', 'LAN discovery'),
              t(
                '用支持 mDNS 的设备通过 .local 主机名找到 BliKVM，路由器重新分配地址后也能再次访问。',
                'Enable mDNS to find BliKVM by its .local hostname from a compatible client after a DHCP address change.',
              ),
              'getting-started/web-interface',
            ],
      ],
    ],
    [
      t('家庭自动化与机房运维', 'Home and data center integrations'),
      [
        [
          'Home Assistant · MQTT',
          t(
            '在家庭面板查看在线、HDMI 和 USB 键鼠状态。连接 MQTT、接好 ATX 并授权后，还能控制电源。',
            'See availability, HDMI signal and USB input status on a dashboard. Connect an MQTT broker, wire ATX and allow remote control for power actions.',
          ),
          'getting-started/web-interface#home-assistant',
        ],
        [
          'IPMI · Redfish · SoL',
          t(
            '接好 ATX 后从运维工具查电源、远程重启。Redfish 可挂载已上传的 ISO，SoL 可连接已配置的主机串口。',
            'Use ATX for power status and restarts. Redfish can mount a stored ISO. Serial over LAN opens a configured host serial console.',
          ),
          'function/ipmi-redfish',
        ],
        [
          'Prometheus · Zabbix',
          t(
            '启用 Prometheus 指标，或让 Zabbix 通过 HTTPS API 采集温度、存储和运行时间，提前发现资源不足。',
            'Enable Prometheus metrics or poll temperature, storage and uptime from Zabbix over the HTTPS API to spot resource pressure.',
          ),
          'function/monitoring',
        ],
      ],
    ],
  ];
}

export default function KvmSoftware({ model, number, shop, noWifi = false }) {
  const { t, base, zh } = useSiteLanguage();
  const { vpn, domains, manager } = extensions(t);
  const apps = [...vpn, ...domains, manager];
  const guide = (path, label) => {
    const [page, anchor] = path.split('#');
    return (
      !shop && (
        <Link className={s.guide} to={base + '/docs/' + page + '/' + (anchor ? '#' + anchor : '')}>
          {label} →
        </Link>
      )
    );
  };
  const tile = ([id, name, who, body, path]) => (
    <article key={id} id={'app-' + id} className={s.card}>
      <h3>{name}</h3>
      <b>{who}</b>
      <p>{body}</p>
      {id === 'cloudflared' && (
        <p className={s.version}>System ≥ 3.1.3 · App ≥ 3.1.4-dev.2026121981</p>
      )}
      {guide(path, t('查看配置步骤', 'Setup guide'))}
    </article>
  );
  return (
    <>
      <section className={s.center} id="app-center">
        <div>
          <small>
            {number}　/　{t('应用中心 · APP CENTER', 'APP CENTER')}
          </small>
          <h2>{t('电脑正在重装，你还能从外地连回来', 'Stay connected through a reinstall')}</h2>
          <p>
            {t(
              '把组网应用装在独立供电、联网的 BliKVM 上。即使被控电脑还没装系统，你也能从获授权的电脑连回控制台，看启动画面、改 BIOS、挂载镜像。',
              'Install networking apps on BliKVM and keep it powered and connected. Even with no OS on the target computer, an authorized laptop can reach the console, enter BIOS and mount an installer.',
            )}
          </p>
          <aside>
            {t(
              '管理员在「设置 → 应用中心 → 商店」安装应用，在「已安装」里打开、更新或卸载。首次连接需完成组网配置和授权。',
              'As an administrator, go to Settings → App Center → Store. Open, update or remove apps under Installed. Configure and authorize access before connecting.',
            )}
          </aside>
          {!shop && (
            <div className={s.links}>
              {guide('function/app-center', t('应用中心使用指南', 'App Center guide'))}
              <a className={s.guide} href="#console-tools">
                {t('查看内置功能', 'Built-in tools')} ↓
              </a>
            </div>
          )}
        </div>
        {!shop ? (
          <figure>
            <video
              controls
              playsInline
              preload="none"
              poster="/videos/app-center-zh.jpg"
              src="/videos/app-center-zh.mp4"
              aria-label={t(
                '应用中心安装 WireGuard 演示',
                'WireGuard installation demo in Chinese',
              )}
            />
            <figcaption>
              {t(
                '17 秒看完 WireGuard 安装演示。视频为模拟商店，应用以设备实际目录为准。',
                '17-second WireGuard install demo in Chinese. The simulated store differs from the device catalog.',
              )}
            </figcaption>
          </figure>
        ) : (
          <div className={s.route}>
            {[
              t('获授权的电脑', 'Authorized laptop'),
              t('VPN 专网', 'Private network'),
              'BliKVM',
              t('HDMI + USB 接入被控电脑', 'HDMI + USB to the target PC'),
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}
        <div className={s.shortcuts}>
          {apps.map(([id, name]) =>
            shop ? (
              <span key={id}>{name}</span>
            ) : (
              <a key={id} href={'#app-' + id}>
                {name} ↓
              </a>
            ),
          )}
        </div>
      </section>
      <section className={s.network}>
        <div>
          <small>{t('专网接入', 'PRIVATE NETWORKS')}</small>
          <h2>{t('四种组网工具，哪种适合你？', 'Which private network fits your setup?')}</h2>
          <p>
            {noWifi ? t(
              '在局域网直接打开设备 IP 即可。异地访问时，可选下方一种工具，让 BliKVM 和笔记本加入同一专网，再测试登录、画面和键鼠。',
              'On the LAN, open the device IP directly. For remote access, join BliKVM and your laptop to the same private network and test sign-in, video and input.',
            ) : t(
              '在局域网直接打开设备 IP 即可。异地访问时，可选下方一种工具，让 BliKVM 和笔记本加入同一专网。出门前用手机热点测试登录、画面和键鼠。',
              'On the LAN, open the device IP directly. For remote access, use one of these apps to join BliKVM and your laptop to the same private network. Test sign-in, video and typing over a phone hotspot.',
            )}
          </p>
        </div>
        <div className={s.grid}>{vpn.map(tile)}</div>
        <div>
          <small>{t('域名访问与视频中继', 'DOMAINS AND MEDIA RELAY')}</small>
          <h2>{t('想用固定域名访问？先看公网条件', 'Want to use the same domain every time?')}</h2>
        </div>
        <div className={s.domains}>{domains.map(tile)}</div>
      </section>
      <section id={'app-' + manager[0]} className={s.manager}>
        <div>
          <small>{manager[1]}</small>
          <h2>{manager[2]}</h2>
          <p>{manager[3]}</p>
          <aside>
            {t(
              '只需在一台 BliKVM 上安装 Manager，最多保存 100 条记录。浏览器需能直达目标设备。管理端要求 System ≥ 3.1.3、App ≥ 3.1.4-dev.2026122105。',
              'Install on one BliKVM for up to 100 entries. Your browser must be able to reach the target. Manager requires System ≥ 3.1.3 and App ≥ 3.1.4-dev.2026122105.',
            )}
          </aside>
          {guide(manager[4], t('配置多机管理', 'Set up Manager'))}
        </div>
        <figure>
          <ProductMedia
            shop={shop}
            width={1373}
            height={531}
            src={'/assets/images/software-current/manager-' + (zh ? 'zh' : 'en') + '.png'}
            alt={t(
              'BliKVM Manager 设备分组、访问地址与在线状态示例',
              'Example directory with groups, addresses and reachability',
            )}
          />
          <figcaption>
            {t(
              '示例数据。在线表示管理端能访问该 BliKVM 服务，主机电源状态需另查。',
              'Sample data. Online indicates that Manager can reach BliKVM. Check PC power separately.',
            )}
          </figcaption>
        </figure>
      </section>
      <section id="console-tools" className={s.tools}>
        <div>
          <small>
            {t('控制台内置功能 · 按设备版本提供', 'BUILT-IN TOOLS · AVAILABILITY VARIES')}
          </small>
          <h2>{t('从叫醒一台电脑，到巡检整个机房', 'From waking one PC to monitoring a rack')}</h2>
        </div>
        <div className={s.toolsGrid}>
          {consoleTools(t, model).map(([title, items]) => (
            <article key={title}>
              <h3>{title}</h3>
              {items.map(([name, body, path]) => (
                <div key={name}>
                  <b>{shop ? name : guide(path, name)}</b>
                  <p>{body}</p>
                </div>
              ))}
            </article>
          ))}
        </div>
        {!shop && (
          <Link className={s.guide} to={base + '/features/'}>
            {t('查看完整软件功能清单', 'Explore all software features')} →
          </Link>
        )}
      </section>
    </>
  );
}
