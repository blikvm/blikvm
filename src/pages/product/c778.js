import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useSiteLanguage from '@site/src/components/useSiteLanguage';
import s from './c778.module.css';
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
        {split
          ? t('左右半幅输出', 'Left/right split')
          : t('复制输出', 'Duplicate output')}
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
              {split
                ? [t('左半幅', 'Left half'), t('右半幅', 'Right half')][i]
                : 'MIPI' + i}
              <Frame side={split ? side : undefined} />
              <small>{split ? 960 : 1920} × 1080</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default function C778() {
  const { base, t, zh } = useSiteLanguage();
  const [shop, setShop] = React.useState(false);
  const [zoom, setZoom] = React.useState(null);
  const dialog = React.useRef(null);
  React.useEffect(() => {
    setShop(new URLSearchParams(window.location.search).has('shop'));
  }, []);
  function photo(file, alt) {
    const src = base + '/assets/images/c778/' + file;
    const image = <img src={src} alt={alt} />;
    return shop ? (
      image
    ) : (
      <button
        type="button"
        className={s.zoom}
        onClick={() => {
          setZoom({ src, alt });
          dialog.current.showModal();
        }}
      >
        {image}
      </button>
    );
  }
  const specs = [
    [t('型号', 'Model'), 'C778'],
    [t('主芯片', 'Bridge chip'), t('龙迅 LT6911UXE', 'Lontium LT6911UXE')],
    [
      t('HDMI 输入', 'HDMI input'),
      t(
        'HDMI 2.0，最高 3840 × 2160 @ 60 Hz',
        'HDMI 2.0, up to 3840 × 2160 at 60 Hz',
      ),
    ],
    [
      t('视频输出', 'Video output'),
      t('双路 MIPI CSI-2，2 × 22Pin', 'Dual MIPI CSI-2, 2 × 22-pin'),
    ],
    [
      t('输出模式', 'Output modes'),
      t(
        '默认复制输出，可选左右半幅输出',
        'Duplicate (default) or left/right split',
      ),
    ],
    [t('单 Lane 速率上限', 'Maximum rate per lane'), '2.5 Gbit/s'],
    [
      t('音频输出', 'Audio output'),
      t('独立 I²S 接口', 'Separate I²S interface'),
    ],
    [t('供电', 'Power input'), t('独立 5V 输入', 'Dedicated 5V input')],
    [
      t('PCB 尺寸', 'PCB dimensions'),
      t(
        '56 × 56 mm，4 个 Φ2.75 mm 安装孔',
        '56 × 56 mm, 4 × Ø2.75 mm mounting holes',
      ),
    ],
  ];
  return (
    <Layout
      title={t(
        'C778 · LT6911UXE HDMI 转 CSI-2',
        'C778 · LT6911UXE HDMI to CSI-2',
      )}
      description={t(
        'C778 HDMI 转双路 MIPI CSI-2 模块，含 I²S 音频接口、Pi 5 与 RV1126B 接入指南。',
        'C778 HDMI-to-MIPI CSI-2 module with I²S audio and platform integration guides.',
      )}
    >
      <main
        className={[s.page, shop && s.shop, !zh && s.english]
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
            <Link className={s.manual} to={base + '/docs/device-guides/C778'}>
              {t('使用手册', 'Manual')} ↗
            </Link>
          </nav>
        )}
        <div className={s.banner}>
          <div className={s.hero}>
            <div className={s.intro}>
              <h1>
                <span>C778</span>
                {t('4K60 HDMI 转 MIPI CSI-2', '4K60 HDMI to MIPI CSI-2')}
                <small>
                  {t('双路视频采集模块', 'Dual-output video capture module')}
                </small>
              </h1>
              <p>
                {t(
                  '龙迅 LT6911UXE 将一路 HDMI 输入转换为双路 MIPI CSI-2 输出，可复制完整画面，也可分左右半幅传输。',
                  'The Lontium LT6911UXE converts one HDMI input into two MIPI CSI-2 outputs. Send a full frame to each port or split it into left and right halves.',
                )}
              </p>
            </div>
            <div className={s.photo}>
              {photo(
                'c778-front-cutout-v1.png',
                t('C778 模块正面', 'C778 front view'),
              )}
            </div>
          </div>
        </div>
        <section className={s.features}>
          <article>
            <svg viewBox="0 0 32 32">
              <rect x="2" y="5" width="28" height="19" rx="2" />
              <path d="M16 24v4m-6 0h12M7 15l4-5v9m-5-4h7m4-5v9m7-9-7 5 7 4" />
            </svg>
            <div>
              <strong>4K60</strong>
              <span>{t('HDMI 2.0 输入', 'HDMI 2.0 input')}</span>
            </div>
          </article>
          <article>
            <svg viewBox="0 0 32 32">
              <rect x="6" y="6" width="20" height="20" rx="2" />
              <path d="M11 11h10v10H11zM11 2v4m5-4v4m5-4v4M11 26v4m5-4v4m5-4v4M2 11h4m-4 5h4m-4 5h4m20-10h4m-4 5h4m-4 5h4" />
            </svg>
            <div>
              <strong>LT6911UXE</strong>
              <span>{t('龙迅桥接芯片', 'Lontium bridge')}</span>
            </div>
          </article>
          <article>
            <svg viewBox="0 0 32 32">
              <path d="M3 16h8V8h17m-5-5 5 5-5 5M11 16v8h17m-5-5 5 5-5 5" />
            </svg>
            <div>
              <strong>{t('双路 MIPI', 'Dual MIPI')}</strong>
              <span>{t('2 × 22Pin CSI-2', '2 × 22-pin CSI-2')}</span>
            </div>
          </article>
          <article>
            <svg viewBox="0 0 32 32">
              <path d="M3 14v4m5-9v14m5-20v26m5-20v14m5-17v20m5-13v6" />
            </svg>
            <div>
              <strong>{t('I²S 音频', 'I²S audio')}</strong>
              <span>{t('独立数字音频输出', 'Digital audio out')}</span>
            </div>
          </article>
        </section>
        <section className={s.block} id="spec">
          <h2>{t('规格参数', 'Specifications')}</h2>
          <table>
            <thead>
              <tr>
                <th>{t('项目', 'Parameter')}</th>
                <th>{t('说明', 'Details')}</th>
              </tr>
            </thead>
            <tbody>
              {specs.map(([key, value]) => (
                <tr key={key}>
                  <th scope="row">{key}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className={s.block} id="overview">
          <h2>
            {t(
              'C778 4K60 HDMI 转 MIPI CSI-2 模块',
              'C778 4K60 HDMI to MIPI CSI-2 module',
            )}
          </h2>
          {zh ? (
            <>
              <p>
                C778 采用<b>龙迅半导体（Lontium）LT6911UXE</b>{' '}
                桥接芯片，接收电脑、游戏主机等设备的 HDMI 视频，通过{' '}
                <b>MIPI0 和 MIPI1 两个 CSI-2 接口</b>
                将视频传输到树莓派或其他嵌入式主机，并通过独立的 <b>I²S 接口</b>
                输出数字音频。
              </p>
              <p>
                C778 最高支持 <b>4K（3840 × 2160）60&nbsp;Hz</b> HDMI
                输入，也支持 <b>1080p（1920 × 1080）240&nbsp;Hz</b>{' '}
                高刷新率输入。两个 MIPI 接口均采用<b>树莓派 22Pin CSI 线序</b>
                ，默认输出两路相同的完整画面，也可切换为左右半幅输出。适用于
                HDMI 视频采集、嵌入式视觉、视频处理和 KVM 集成项目。
              </p>
            </>
          ) : (
            <>
              <p>
                The C778 uses a <b>Lontium LT6911UXE</b> bridge to route HDMI
                video from a computer, game console or other source to a
                Raspberry Pi or another embedded host. Video travels over the
                two CSI-2 ports, <b>MIPI0 and MIPI1</b>. A separate{' '}
                <b>I²S interface</b> carries digital audio.
              </p>
              <p>
                The module accepts HDMI input at up to{' '}
                <b>4K (3840 × 2160) at 60 Hz</b> or{' '}
                <b>1080p (1920 × 1080) at 240 Hz</b>. Both ports follow the{' '}
                <b>Raspberry Pi 22-pin CSI pinout</b>. They duplicate the full
                frame by default or split it into left and right halves for
                video capture, embedded vision, video processing and KVM
                applications.
              </p>
            </>
          )}
        </section>
        <section className={s.block} id="mode">
          <h2>
            {t('MIPI0 / MIPI1 的两种输出模式', 'MIPI0 and MIPI1 output modes')}
          </h2>
          <div className={s.grid}>
            <Mode split={false} />
            <Mode split />
          </div>
          <p className={s.note}>
            {t(
              '以 1920 × 1080 输入为例。左右半幅与接口的对应关系以固件为准。1080p240 需要信号源和 EDID 支持相应时序，实际采集帧率取决于固件和主机配置。',
              'Example with a 1920 × 1080 input. Firmware determines which port carries each half. For 1080p240, the source and EDID must support the timing. Actual capture rates depend on the firmware and host configuration.',
            )}
          </p>
        </section>
        <section className={s.block} id="platforms">
          <h2 id="use-cases">
            {t('常见开发板安装示例', 'Development board examples')}
          </h2>
          <div className={s.grid}>
            <figure>
              {photo(
                'c778-pi5-case-v1.png',
                t('树莓派 5B 安装示例', 'Raspberry Pi 5B assembly'),
              )}
              <figcaption>C778 + Raspberry Pi 5B</figcaption>
              {!shop && (
                <Link to={base + '/docs/capture/c778-raspberry-pi-5'}>
                  {t('查看接入指南 →', 'Read integration guide →')}
                </Link>
              )}
            </figure>
            <figure>
              {photo(
                'c778-rv1126b-case-v1.png',
                t('幸狐安装示例', 'Luckfox RV1126B assembly'),
              )}
              <figcaption>
                {t('C778 + 幸狐 RV1126B', 'C778 + Luckfox RV1126B')}
              </figcaption>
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
                {t(
                  'HDMI、双 MIPI、5V 与 I²S 接口',
                  'HDMI, dual MIPI, 5V and I²S connectors',
                )}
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
              <figcaption>
                {t('连接器引脚定义', 'Connector pin assignments')}
              </figcaption>
            </figure>
          </div>
        </section>
        <section className={s.block} id="box">
          <h2>{t('包装清单', 'Package contents')}</h2>
          <div className={s.grid} style={{ alignItems: 'center' }}>
            <div>
              <ul>
                <li>{t('C778 模块 × 1', 'C778 module × 1')}</li>
                <li>
                  {t('5V 电源线，15 cm × 1', '5V power cable, 15 cm × 1')}
                </li>
                <li>
                  {t(
                    '22Pin FPC 排线，15 cm × 2',
                    '22-pin FPC cable, 15 cm × 2',
                  )}
                </li>
                <li>
                  {t(
                    'I²S 连接线，5Pin / 4 线，15 cm × 1',
                    'I²S cable, 5-pin / 4-wire, 15 cm × 1',
                  )}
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
              zh
                ? 'c778-package-contents-v3.png'
                : 'c778-package-contents-en-v2.png',
              t('包装配件实拍', 'C778 package contents'),
            )}
          </div>
        </section>
        <dialog
          ref={dialog}
          aria-label={t('查看大图', 'Enlarged image')}
          onClick={() => dialog.current.close()}
        >
          <button type="button" aria-label={t('关闭', 'Close')}>
            ×
          </button>
          {zoom && <img src={zoom.src} alt={zoom.alt} />}
        </dialog>
      </main>
    </Layout>
  );
}
