import { useShopMode } from '@site/src/components/ProductMedia';
import React from 'react';
import { useLocation } from '@docusaurus/router';
import { c778BuyUrl } from '@site/src/components/ChineseProductCatalog/data';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useSiteLanguage from '@site/src/components/useSiteLanguage';
import s from '../../components/ProductDetail/capture.module.css';
import { Banner, Specifications, Signal, Photo } from '../../components/ProductDetail/captureParts';
function Frame({ side = 'LR' }) {
  return (
    <div className={s.screen}>
      {[...side].map((letter) => (
        <b key={letter}>{letter}</b>
      ))}
    </div>
  );
}
function Mode({ split }) {
  const { t } = useSiteLanguage();
  return (
    <div className={split ? s.mode + ' ' + s.half : s.mode}>
      <h3>
        <span>{split ? t('可选', 'Optional') : t('默认', 'Default')}</span>
        {split ? t('左右半幅输出', 'Left/right split') : t('复制输出', 'Duplicate output')}
      </h3>
      <p>
        {split
          ? t(
              '两路分别输出左、右半幅，由主机配对拼接。',
              'Each port sends one half of the frame. The host pairs and stitches the two halves.',
            )
          : t(
              '两个接口输出相同的完整画面，可单独或同时采集。',
              'Both ports send the same full frame. Capture from either port or both at once.',
            )}
      </p>
      <div className={s.flow}>
        {t('HDMI 输入', 'HDMI input')}
        <Frame />
        <small>1920 × 1080</small>
        <div className={s.chip}>C778</div>
        <div className={s.out}>
          {['L', 'R'].map((side, i) => (
            <div key={side}>
              {split ? [t('左半幅', 'Left half'), t('右半幅', 'Right half')][i] : 'MIPI' + i}
              <Frame side={split ? side : undefined} />
              <small>{split ? 960 : 1920} × 1080</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function SignalOverview({ photo }) {
  const { t, zh } = useSiteLanguage();
  return (
    <section className={s.block} id="overview">
      <h2>{t('C778 信号传输示意图', 'C778 signal flow')}</h2>
      <p>
        {zh ? (
          <>
            C778 通过龙迅 <b>LT6911UXE</b> 将 HDMI 视频转换为双路 MIPI CSI-2 信号，并通过独立的 I²S
            接口输出数字音频。
          </>
        ) : (
          <>
            The C778 uses a <b>Lontium LT6911UXE</b> to convert HDMI video to two MIPI CSI-2 streams
            and output digital audio over a separate I²S interface.
          </>
        )}
      </p>
      <Signal
        model="C778"
        input="4K60 / 1080p240"
        image={photo('c778-front-cutout-v1.png', t('C778 桥接模块', 'C778 bridge module'))}
        outputs={[
          ['MIPI0', t('视频', 'Video')],
          ['MIPI1', t('视频', 'Video')],
          ['I²S', t('数字音频', 'Digital audio')],
        ]}
      />
      <p className={s.note}>
        {t(
          '两个 MIPI 接口均采用树莓派 22Pin CSI 线序。1080p240 需信号源和 EDID 支持对应时序，实际采集帧率取决于固件和主机配置。',
          'Both MIPI ports follow the Raspberry Pi 22-pin CSI pinout. For 1080p240, the source and EDID must support the timing. Actual capture rates depend on the firmware and host configuration.',
        )}
      </p>
      <h3>{t('典型应用', 'Typical applications')}</h3>
      <div className={s.applications}>
        <div>
          <svg aria-hidden="true" viewBox="0 0 40 40">
            <rect x="2" y="9" width="25" height="22" rx="4" />
            <path d="M27 16l10-5v18l-10-5Z" />
            <circle cx="10" cy="16" r="2" fill="currentColor" />
          </svg>
          {t('HDMI 视频采集', 'HDMI capture')}
        </div>
        <div>
          <svg aria-hidden="true" viewBox="0 0 40 40">
            <path d="M4 12V5h8m16 0h8v7M4 28v7h8m16 0h8v-7M4 20Q20 1 36 20Q20 39 4 20Z" />
            <circle cx="20" cy="20" r="5" />
          </svg>
          {t('嵌入式视觉', 'Embedded vision')}
        </div>
        <div>
          <svg aria-hidden="true" viewBox="0 0 40 40">
            <rect x="4" y="5" width="32" height="24" rx="3" />
            <path d="M17 11v12l10-6zM4 35h7m6 0h19" />
            <circle cx="14" cy="35" r="3" />
          </svg>
          {t('视频处理', 'Video processing')}
        </div>
        <div>
          <svg aria-hidden="true" viewBox="0 0 40 40">
            <rect x="3" y="5" width="34" height="23" rx="3" />
            <path d="M14 35h10m-5-7v7" />
            <path fill="#fff" d="M21 17l5 17 3-6 6 8 3-3-6-7 6-2Z" />
          </svg>
          {t('KVM 远程控制', 'Remote KVM')}
        </div>
      </div>
    </section>
  );
}

const mainImages = [
  ['01-cover', 'C778 视频采集卡', 'C778 video capture card'],
  ['02-dual', '复制与左右分割输出', 'Duplicate and split output modes'],
  ['03-pi', '树莓派 5B 安装示例', 'Raspberry Pi 5 installation example'],
  ['04-kit', '包装清单', 'Package contents'],
  ['05-white', 'C778 正面白底图', 'C778 front view on white'],
];

function MainImages() {
  const { base, t, zh } = useSiteLanguage();
  const title = t('C778 淘宝主图', 'C778 AliExpress images');
  return (
    <Layout title={title} noFooter>
      <main className="productDetail" data-shop="true" aria-label={title}>
        {mainImages.map(([name, zhAlt, enAlt]) => {
          const alt = t(zhAlt, enAlt);
          const folder = zh || name === '05-white' ? 'taobao' : 'aliexpress';
          const src = base + '/assets/images/c778/' + folder + '/' + name + '.jpg';
          return (
            <a key={name} href={src} download={'C778-' + name + '.jpg'} title={t('下载', 'Download ') + alt}>
              <img src={src} alt={alt} width="1600" height="1600" style={{ display: 'block', width: '100%' }} />
            </a>
          );
        })}
      </main>
    </Layout>
  );
}

export default function C778() {
  const { base, t, zh } = useSiteLanguage();
  const shop = useShopMode();
  const { search } = useLocation();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (mounted && new URLSearchParams(search).has('main')) {
    return <MainImages />;
  }
  function photo(file, alt, hero = false) {
    const src = base + '/assets/images/c778/' + file;
    return (
      <Photo
        src={src}
        preview={file === 'interfaces-en.svg' ? '/assets/images/detail/interfaces-en.svg' : src}
        alt={alt}
        hero={hero}
        shop={shop}
      />
    );
  }
  const specs = [
    [t('型号', 'Model'), 'C778'],
    [t('主芯片', 'Bridge chip'), t('龙迅 LT6911UXE', 'Lontium LT6911UXE')],
    [
      t('HDMI 输入', 'HDMI input'),
      t('HDMI 2.0，最高 3840 × 2160 @ 60 Hz', 'HDMI 2.0, up to 3840 × 2160 at 60 Hz'),
    ],
    [t('视频输出', 'Video output'), t('双路 MIPI CSI-2，2 × 22Pin', 'Dual MIPI CSI-2, 2 × 22-pin')],
    [
      t('输出模式', 'Output modes'),
      t('默认复制输出，可选左右半幅输出', 'Duplicate (default) or left/right split'),
    ],
    [t('单 Lane 速率上限', 'Maximum rate per lane'), '2.5 Gbit/s'],
    [t('音频输出', 'Audio output'), t('独立 I²S 接口', 'Separate I²S interface')],
    [t('供电', 'Power input'), t('独立 5V 输入', 'Dedicated 5V input')],
    [
      t('PCB 尺寸', 'PCB dimensions'),
      t('56 × 56 mm，4 个 Φ2.75 mm 安装孔', '56 × 56 mm, 4 × Ø2.75 mm mounting holes'),
    ],
  ];
  return (
    <Layout
      title={t('C778 · LT6911UXE HDMI 转 CSI-2', 'C778 · LT6911UXE HDMI to CSI-2')}
      description={t(
        'C778 HDMI 转双路 MIPI CSI-2 模块，含 I²S 音频接口、Pi 5 与 RV1126B 接入指南。',
        'C778 HDMI-to-MIPI CSI-2 module with I²S audio and platform integration guides.',
      )}
      image="/img/share/c778.jpg"
    >
      <main
        data-shop={shop || undefined}
        className={['productDetail', s.page, shop && s.shop, !zh && s.english]
          .filter(Boolean)
          .join(' ')}
      >
        {!shop && (
          <nav aria-label={t('产品导航', 'Product navigation')}>
            <Link to={base + '/products'}>← C778</Link>
            <div>
              {[
                ['spec', t('规格参数', 'Specifications')],
                ['mode', t('输出模式', 'Outputs')],
                ['platforms', t('安装示例', 'Examples')],
                ['size', t('接口与尺寸', 'Dimensions')],
                ['box', t('包装清单', 'Package')],
              ].map(([id, label]) => (
                <a key={id} href={'#' + id}>
                  {label}
                </a>
              ))}
            </div>
            {!zh && <a href={c778BuyUrl}>Buy ↗</a>}
            <Link className={s.manual} to={base + '/docs/device-guides/C778'}>
              {t('使用手册', 'Manual')} ↗
            </Link>
          </nav>
        )}
        <Banner
          model="C778"
          chip="LT6911UXE"
          rate="4K60"
          subtitle={t('HDMI 转双路 MIPI CSI-2', 'HDMI to Dual MIPI CSI-2')}
          profile={t('复制输出　/　左右分割　/　I²S 音频', 'Duplicate　/　Split　/　I²S Audio')}
          image={photo('c778-front-cutout-v1.png', t('C778 模块正面', 'C778 front view'), true)}
          features={[
            ['4K60', t('HDMI 2.0 输入', 'HDMI 2.0 input')],
            ['LT6911UXE', t('龙迅桥接芯片', 'Lontium bridge')],
            [t('双路 MIPI', 'Dual MIPI'), t('2 × 22Pin CSI-2', '2 × 22-pin CSI-2')],
            [t('I²S 音频', 'I²S audio'), t('独立数字音频输出', 'Digital audio out')],
          ]}
        />
        <Specifications specs={specs} />
        <SignalOverview photo={photo} />
        <section className={s.block} id="mode">
          <h2>{t('MIPI0 / MIPI1 的两种输出模式', 'MIPI0 and MIPI1 output modes')}</h2>
          <div className={s.grid}>
            <Mode split={false} />
            <Mode split />
          </div>
          <p className={s.note}>
            {t(
              '以 1920 × 1080 输入为例。左右半幅与接口的对应关系以固件为准。',
              'Example with a 1920 × 1080 input. Firmware determines which port carries each half.',
            )}
          </p>
        </section>
        <section className={s.block} id="platforms">
          <h2 id="use-cases">{t('常见开发板安装示例', 'Development board examples')}</h2>
          <div className={s.grid}>
            <figure>
              {photo('c778-pi5-case-v1.png', t('树莓派 5B 安装示例', 'Raspberry Pi 5B assembly'))}
              <figcaption>C778 + Raspberry Pi 5B</figcaption>
              {!shop && (
                <Link to={base + '/docs/capture/c778-raspberry-pi-5'}>
                  {t('查看接入指南 →', 'Read integration guide →')}
                </Link>
              )}
            </figure>
            <figure>
              {photo('c778-rv1126b-case-v1.png', t('幸狐安装示例', 'Luckfox RV1126B assembly'))}
              <figcaption>{t('C778 + 幸狐 RV1126B', 'C778 + Luckfox RV1126B')}</figcaption>
              {!shop && (
                <Link to={base + '/docs/capture/c778-rv1126b'}>
                  {t('查看接入指南 →', 'Read integration guide →')}
                </Link>
              )}
            </figure>
          </div>
          <p className={s.note}>
            {t(
              '安装图仅供参考。树莓派 5B 需匹配内核与驱动版本，RV1126B 仍在适配中。接线前请核对接口定义和开发板配置。',
              'The Raspberry Pi 5B requires matching kernel and driver versions. RV1126B integration is in progress. Check the pinout and board configuration before wiring.',
            )}
          </p>
        </section>
        {!shop && (
          <section className={s.block}>
            <h2>{t('通过 CSI 排线更新固件', 'Firmware updates over CSI')}</h2>
            <p className={s.note}>
              {t(
                '树莓派 5B 的 CAM/DISP 0 已验证可通过 CSI 排线上的 I²C 更新固件。烧录前暂停采集，回读校验通过后复位 C778。',
                'On Raspberry Pi 5B CAM/DISP 0, the updater uses the I²C lines in the CSI cable. Stop capture before programming and reset C778 after readback verification.',
              )}
            </p>
            <Link to={base + '/docs/capture/c778-raspberry-pi-5#csi-firmware-update'}>
              {t('查看固件更新步骤 →', 'Read the firmware update procedure →')}
            </Link>
          </section>
        )}
        <section className={s.block} id="size">
          <h2>{t('接口与安装尺寸', 'Connectors and mounting dimensions')}</h2>
          <div className={s.grid}>
            <figure>
              <div className={s.board + ' ' + s.ports}>
                {photo(
                  zh ? 'interfaces-zh.png' : 'interfaces-en.svg',
                  t('接口位置', 'C778 connectors'),
                )}
              </div>
              <figcaption>
                {t('HDMI、双 MIPI、5V 与 I²S 接口', 'HDMI, dual MIPI, 5V and I²S connectors')}
              </figcaption>
            </figure>
            <figure>
              <div className={s.board + ' ' + s.drawing}>
                {photo('dimensions.png', t('PCB 尺寸图', 'PCB dimensions'))}
              </div>
              <figcaption>56 × 56 mm · 4 × Φ2.75 mm</figcaption>
            </figure>
          </div>
        </section>
        <section className={s.block}>
          <h2>{t('接口定义', 'Connector pinouts')}</h2>
          <div className={s.grid}>
            <figure>
              {photo('pin.png', t('连接器第一脚位置', 'Pin 1 locations'))}
              <figcaption>
                {t('MIPI0 / MIPI1 的 Pin 1 位置', 'Pin 1 on MIPI0 and MIPI1')}
              </figcaption>
            </figure>
            <figure>
              {photo('schematic.png', t('引脚定义图', 'Pin assignments'))}
              <figcaption>{t('连接器引脚定义', 'Connector pin assignments')}</figcaption>
            </figure>
          </div>
        </section>
        <section className={s.block} id="box">
          <h2>{t('包装清单', 'Package contents')}</h2>
          <div className={s.grid} style={{ alignItems: 'center' }}>
            <div>
              <ul>
                <li>{t('C778 模块 × 1', 'C778 module × 1')}</li>
                <li>{t('5V 电源线，15 cm × 1', '5V power cable, 15 cm × 1')}</li>
                <li>{t('22Pin FPC 排线，15 cm × 2', '22-pin FPC cable, 15 cm × 2')}</li>
                <li>
                  {t('I²S 连接线，5Pin / 4 线，15 cm × 1', 'I²S cable, 5-pin / 4-wire, 15 cm × 1')}
                </li>
              </ul>
              <p className={s.note}>
                {t(
                  '主机和 HDMI 线需另备，具体配件以所选套餐为准。',
                  'The host and HDMI cable are sold separately. Accessories depend on the selected kit.',
                )}
              </p>
            </div>
            {photo(
              zh ? 'c778-package-contents-v3.png' : 'c778-package-contents-en-v2.png',
              t('包装配件实拍', 'C778 package contents'),
            )}
          </div>
        </section>
      </main>
    </Layout>
  );
}
