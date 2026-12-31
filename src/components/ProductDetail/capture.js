import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useSiteLanguage from '../useSiteLanguage';
import { useShopMode } from '../ProductMedia';
import { Photo, Specifications, Signal, Banner } from './captureParts';
import s from './capture.module.css';

function modules(t) {
  const pin = t(' 针', '-pin');
  const i2s = t('独立 I²S 数字音频', 'Separate I²S digital audio');
  const two = t('15 针 · 2 通道 · 最高 1080p50', '15-pin · 2 lanes · up to 1080p50');
  const four = t('22 针 · 4 通道 · 最高 1080p60', '22-pin · 4 lanes · up to 1080p60');
  const video = t('CSI-2 视频', 'CSI-2 video');
  const audio = t('音频', 'Audio');
  const drawing = t('安装尺寸', 'Mounting dimensions');
  const folder = '/assets/images/hdmi-csi-i2s/';
  return {
    c779: {
      rate: '1080p50',
      chip: 'TC358743XBG',
      subtitle: t('HDMI 转双通道 CSI-2', 'HDMI to 2-lane CSI-2'),
      profile: t('15 针排线　/　纯视频采集', '15-pin ribbon　/　Video only'),
      highlights: [
        ['15' + pin, '1.0 mm FPC'],
        ['35 × 50 mm', t('四孔固定', 'Four mounting holes')],
      ],
      specs: [
        [video, two],
        [audio, t('仅采集视频', 'Video only')],
        [t('供电', 'Supply'), '3.3 V'],
        [drawing, '35 × 50 mm · 4 × M2.5 · 10 g'],
      ],
      outputs: [['CSI-2', '1080p50']],
      summary: t(
        '给带 15 针 CSI 接口的树莓派接入一路 HDMI 画面。C779 通过一条排线传输视频，适合查看开机画面或采集测试台上的显示输出。',
        'Bring HDMI video into a Raspberry Pi with a 15-pin CSI port. A single ribbon carries video for tasks such as watching a system boot or recording a test bench display.',
      ),
      examples: [
        [
          'Raspberry Pi 4B',
          t(
            '连接 1.0 mm 间距的 15 针排线。先把电脑设为 720p，确认图像后再尝试 1080p50。',
            'Use a 15-pin ribbon with a 1.0 mm pitch. Start the source at 720p, verify the picture, then try 1080p50.',
          ),
        ],
        [
          t('需要声音或 60 Hz？', 'Need audio or 60 Hz?'),
          t(
            '如需 I²S 音频可选 C790。采集 1080p60 还需要四通道 CSI 主机，更换排线无法增加 Pi 4B 的通道数。',
            'Choose C790 for I²S audio. Capturing 1080p60 also requires a four-lane host. A different ribbon cannot add lanes to a Pi 4B.',
          ),
        ],
      ],
      figures: [
        [folder + 'c779-1thpin.png', t('15 针接口与第 1 脚', '15-pin connector and pin 1')],
        [folder + 'c779-size.png', drawing],
      ],
    },
    c790: {
      rate: '1080p60',
      chip: 'TC358743XBG',
      subtitle: t('HDMI 转 MIPI CSI-2', 'HDMI to MIPI CSI-2'),
      profile: t('15 / 22 针可选　/　I²S 音频', '15 or 22 pins　/　I²S audio'),
      highlights: [
        ['15 / 22' + pin, t('正反两面接口', 'Front and rear FPC')],
        ['I²S', t('数字音频输出', 'Digital audio out')],
      ],
      specs: [
        [t('正面', 'Front'), two + ' · 1.0 mm'],
        [t('背面', 'Rear'), four + ' · 0.5 mm'],
        [audio, i2s],
        [t('供电', 'Supply'), '3.3 V'],
        [drawing, '30 × 45 mm · 4 × M2.5 · 10 g'],
      ],
      outputs: [
        ['CSI-2', '1080p60'],
        ['I²S', audio],
      ],
      summary: t(
        '同一块模块可以用在 Pi 4B 和带四通道 CSI 的 CM4 载板上。按主板选用正面或背面的一个接口。采集 HDMI 声音时，另接 I²S 线并配置音频驱动。',
        'Use one module across Pi 4B and compatible CM4 carriers. Choose the front or rear connector to suit the host. For HDMI audio, connect the separate I²S cable and configure the audio driver.',
      ),
      examples: [
        [
          'Pi 4B · 1080p50',
          t(
            '使用正面 15 针接口，树莓派 4B 的两个 CSI 数据通道支持最高 1080p50。',
            'Use the front 15-pin connector. The two CSI lanes on Pi 4B support up to 1080p50.',
          ),
        ],
        [
          'CM4 · 1080p60',
          t(
            '用背面 22 针接口接入支持四通道的载板，并在设备树启用四通道配置。',
            'Connect the rear 22-pin port to a four-lane carrier and enable four lanes in the device tree.',
          ),
        ],
      ],
      figures: [
        [folder + 'c790-interface.png', t('正面与背面接口', 'Front and rear connectors')],
        [folder + 'c790-size.png', drawing],
        [folder + 'install_c790_pi4b.png', t('Pi 4B 安装示例', 'Pi 4B installation')],
        [folder + 'c790-i2s-connect.png', t('独立 I²S 接线', 'Separate I²S wiring')],
      ],
    },
    c792: {
      rate: '4K60',
      chip: 'GSV2001 + TC358743',
      subtitle: t('HDMI 环出与 CSI-2 采集', 'HDMI loop-out and CSI-2'),
      profile: t('1080p60 采集　/　I²S 音频', '1080p60 capture　/　I²S audio'),
      highlights: [
        ['1080p60', video],
        ['I²S', t('数字音频输出', 'Digital audio out')],
      ],
      specs: [
        [
          t('HDMI 环出', 'HDMI loop-out'),
          t('保留输入画面，接本地显示器', 'Original signal to a local display'),
        ],
        [t('双通道', 'Two lanes'), two],
        [t('四通道', 'Four lanes'), four],
        [audio, i2s],
        [t('供电', 'Supply'), t('建议独立 5 V 供电', 'Separate 5 V supply recommended')],
      ],
      outputs: [
        ['CSI-2', '1080p60'],
        ['I²S', audio],
      ],
      summary: t(
        '让本地显示器继续显示 4K 画面，同时把视频送到开发板。4K 输入在采集路径上缩放到 1080p，保留刷新率。四通道配置下，4K60 输入对应最高 1080p60 采集。',
        'Keep the 4K picture on a local monitor while feeding a development board. The capture path scales 4K to 1080p at the same refresh rate. A four-lane setup can capture up to 1080p60 from a 4K60 source.',
      ),
      examples: [
        [
          t('接入显示器', 'With a monitor'),
          t(
            '接好 HDMI OUT 后，信号源会读取显示器的 EDID。用 Pi 4B 采集时，请将视频源设到双通道支持的时序。',
            'With HDMI OUT connected, the source reads the display EDID. On Pi 4B, select a timing the two-lane connection can handle.',
          ),
        ],
        [
          t('独立采集', 'Without a monitor'),
          t(
            '拔下显示器后，信号源会识别 TC358743 模拟的显示器。重新确认分辨率和刷新率。CM4、CM5 或 Pi 5 使用匹配的四通道配置可采集 1080p60。',
            'The source sees the display emulated by the TC358743. Recheck resolution and refresh rate. A properly configured four-lane CM4, CM5 or Pi 5 can capture 1080p60.',
          ),
        ],
      ],
      figures: [
        [
          '/assets/images/C792/image-20250520101420516.png',
          t('视频输入、环出与排线接口', 'HDMI input, loop-out and ribbon ports'),
        ],
        ['/assets/images/C792/image-20250518114311398.png', drawing],
        ['/img/product/C792/C792&Pi-2.png', t('树莓派安装实拍', 'Raspberry Pi installation')],
        [
          '/img/product/C792/C792-UserCase.png',
          t('HDMI 环出与采集接线', 'Loop-out and capture wiring'),
        ],
      ],
      kit: t(
        'C792 模块、5 V 电源线、15 针与 22 针排线（各 15 cm）、I²S 线各一件。',
        'One C792, a 5 V power cable, one 15-pin and one 22-pin ribbon (15 cm each), and an I²S cable.',
      ),
    },
  };
}

export default function Capture({ product: p }) {
  const { zh, base, t } = useSiteLanguage();
  const shop = useShopMode();
  const m = modules(t)[p.id];
  const manual = base + '/docs/' + p.manual + '/';
  const input = t('HDMI 输入', 'HDMI input');
  const bridge = t('桥接芯片', 'Bridge');
  const spec = t('规格参数', 'Specifications');
  const view = t('信号路径', 'Signal flow');
  const size = t('接口与尺寸', 'Connectors and dimensions');
  const photo = (src, alt, hero = false) => <Photo {...{ src, alt, hero, shop }} />;
  return (
    <Layout title={p.title + ' · ' + m.subtitle} description={m.summary} image={`/img/share/${p.id}.jpg`}>
      <main
        data-shop={shop || undefined}
        className={['productDetail', s.page, shop && s.shop, !zh && s.english]
          .filter(Boolean)
          .join(' ')}
      >
        {!shop && (
          <nav aria-label={p.title}>
            <Link to={base + '/products#capture'}>← {p.title}</Link>
            <div>
              <a href="#spec">{spec}</a>
              <a href="#overview">{view}</a>
              <a href="#size">{size}</a>
              <Link to={manual}>{t('使用手册', 'Manual')}</Link>
            </div>
            <a className={s.manual} href={p.buy}>
              {t('查看套餐', 'Shop')} ↗
            </a>
          </nav>
        )}
        <Banner
          model={p.title}
          rate={m.rate}
          chip={m.chip}
          subtitle={m.subtitle}
          profile={m.profile}
          image={photo(p.img, p.title, true)}
          features={[[m.rate, input], ['TC358743', bridge], ...m.highlights]}
        />
        <Specifications
          specs={[
            [t('型号', 'Model'), p.title],
            [bridge, m.chip],
            [input, t('最高 ', 'Up to ') + m.rate],
            ...m.specs,
          ]}
        />
        <section className={s.block} id="overview">
          <h2>
            {p.title} · {view}
          </h2>
          <p>{m.summary}</p>
          <Signal
            model={p.title}
            image={photo(p.img, p.title)}
            input={m.rate}
            outputs={m.outputs}
          />
          {p.id === 'c792' && (
            <p className={s.note}>
              {t(
                '图示为采集路径。独立的 HDMI OUT 将原始信号送到本地显示器。',
                'Capture path shown. The separate HDMI OUT sends the original signal to the local monitor.',
              )}
            </p>
          )}
        </section>
        <section className={s.block}>
          <h2>{t('接入示例', 'Example setups')}</h2>
          <div className={s.grid}>
            {m.examples.map(([title, body]) => (
              <div className={s.mode} key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className={s.block} id="size">
          <h2>{size}</h2>
          <div className={s.grid}>
            {m.figures.map(([src, label]) => (
              <figure key={src}>
                {photo(src, label)}
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        {m.kit && (
          <section className={s.block}>
            <h2>{t('包装清单', 'Package contents')}</h2>
            <p>{m.kit}</p>
          </section>
        )}
        <section className={s.block}>
          <h2>{t('首次采集', 'First capture')}</h2>
          <ol>
            <li>
              {t(
                '断电后核对排线间距、触点方向和第 1 脚位置。接好排线、HDMI 和电源。',
                'Power off and check ribbon pitch, contact orientation and pin 1. Connect the ribbon, HDMI and power.',
              )}
            </li>
            <li>
              {t(
                '在 Linux 中启用 TC358743 驱动及匹配的设备树，确认 CSI 通道数和视频节点。',
                'Enable the TC358743 driver and matching device tree in Linux. Verify the CSI lane count and video node.',
              )}
            </li>
            <li>
              {t(
                '用普通桌面信号测试，核对检测到的输入时序，再检查连续采集是否丢帧。',
                'Try a desktop signal, check the detected input timing and monitor a continuous capture for dropped frames.',
              )}
            </li>
          </ol>
          {!shop && (
            <p>
              <Link to={manual}>
                {p.title} {t('手册', 'manual')} →
              </Link>
              　
              <Link to={base + '/docs/capture/linux-integration/'}>
                {t('Linux 接入与排障', 'Linux integration and troubleshooting')} →
              </Link>
              　<a href={p.buy}>{t('购买', 'Shop')} ↗</a>
            </p>
          )}
        </section>
      </main>
    </Layout>
  );
}
