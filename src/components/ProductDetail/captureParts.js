import React from 'react';
import ProductMedia from '../ProductMedia';
import useSiteLanguage from '../useSiteLanguage';
import s from './capture.module.css';

export function Photo({ src, preview = src, alt, hero = false, shop }) {
  const { t } = useSiteLanguage();
  const [open, setOpen] = React.useState(false);
  const dialog = React.useRef(null);
  const image = <ProductMedia src={preview} alt={alt} hero={hero} shop={shop} />;
  if (shop) return image;
  return (
    <>
      <button
        type="button"
        className={s.zoom}
        onClick={() => {
          setOpen(true);
          dialog.current.showModal();
        }}
      >
        {image}
      </button>
      <dialog
        ref={dialog}
        aria-label={t('查看大图', 'Enlarged image')}
        onClick={() => dialog.current.close()}
      >
        <button type="button" aria-label={t('关闭', 'Close')}>
          ×
        </button>
        {open && <img src={src} alt={alt} />}
      </dialog>
    </>
  );
}
export function Signal({ model, image, input, outputs }) {
  const { t } = useSiteLanguage();
  return (
    <div className={s.signal}>
      <div className={s.source}>
        <div>
          <svg aria-hidden="true" viewBox="0 0 48 40">
            <rect x="6" y="4" width="36" height="25" rx="2" />
            <path d="M6 29l-4 5q0 2 3 2h38q3 0 3-2l-4-5M20 32h8" />
          </svg>
          {t('电脑', 'Computer')}
        </div>
        <div>
          <svg aria-hidden="true" viewBox="0 0 48 40">
            <path d="M16 9h16q8 0 10 10l3 12q-1 9-9 2l-6-6H18l-6 6q-8 7-9-2l3-12Q8 9 16 9Z M11 18h9m-4.5-4.5v9" />
            <circle cx="31" cy="20" r="1.4" />
            <circle cx="36" cy="16" r="1.4" />
          </svg>
          {t('游戏主机', 'Game console')}
        </div>
      </div>
      <div className={s.wire + ' ' + s.input}>
        <b>{t('HDMI 输入', 'HDMI input')}</b>
        <i></i>
        <small>{input}</small>
      </div>
      <div className={s.unit}>
        {image}
        <strong>{model}</strong>
      </div>
      <div className={s.outputs}>
        {outputs.map(([port, label]) => (
          <div className={s.wire} key={port}>
            <b>{port}</b>
            <i />
            <small>{label}</small>
          </div>
        ))}
      </div>
      <div className={s.host}>
        <svg aria-hidden="true" viewBox="0 0 84 64">
          <rect x="4" y="4" width="74" height="56" rx="6" />
          <path d="M12 11h44v7H12zM17 11v7m6-7v7m6-7v7m6-7v7m6-7v7m6-7v7m6-7v7M66 12h15v16H66zM66 35h15v16H66zM12 28h5v20h-5zM26 50h13v11H26zM46 50h13v11H46z" />
          <rect x="31" y="25" width="18" height="17" rx="2" />
          <path d="M35 22v3m5-3v3m5-3v3M35 42v3m5-3v3m5-3v3M28 29h3m-3 5h3m-3 5h3m18-10h3m-3 5h3m-3 5h3" />
        </svg>
        {t('树莓派或其他嵌入式主机', 'Raspberry Pi or another embedded host')}
      </div>
    </div>
  );
}
export function Specifications({ specs }) {
  const { t } = useSiteLanguage();
  return (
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
  );
}
const icons = [
  <svg aria-hidden="true" viewBox="0 0 32 32">
    <rect x="2" y="5" width="28" height="19" rx="2" />
    <path d="M16 24v4m-6 0h12M8 14h16m-6-6 6 6-6 6" />
  </svg>,
  <svg aria-hidden="true" viewBox="0 0 32 32">
    <rect x="6" y="6" width="20" height="20" rx="2" />
    <path d="M11 11h10v10H11zM11 2v4m5-4v4m5-4v4M11 26v4m5-4v4m5-4v4M2 11h4m-4 5h4m-4 5h4m20-10h4m-4 5h4m-4 5h4" />
  </svg>,
  <svg aria-hidden="true" viewBox="0 0 32 32">
    <path d="M3 16h8V8h17m-5-5 5 5-5 5M11 16v8h17m-5-5 5 5-5 5" />
  </svg>,
  <svg aria-hidden="true" viewBox="0 0 32 32">
    <path d="M3 14v4m5-9v14m5-20v26m5-20v14m5-17v20m5-13v6" />
  </svg>,
];
export function Banner({ model, rate, chip, subtitle, profile, image, features }) {
  const { t } = useSiteLanguage();
  return (
    <>
      <div className={s.banner}>
        <div className={s.hero}>
          <div className={s.intro}>
            <div className={s.brand}>
              <b>blicube</b> {chip}
            </div>
            <h1>
              <span>{model}</span>
              <span className={rate.length > 5 ? s.wideRate : undefined}>{rate}</span>
              <strong>{t('视频采集卡', 'Video Capture Card')}</strong>
            </h1>
            <div className={s.coverSignal}>{subtitle}</div>
            <div className={s.profiles}>{profile}</div>
          </div>
          <div className={s.photo}>{image}</div>
        </div>
      </div>
      <section className={s.features}>
        {features.map(([value, label], i) => (
          <article key={label}>
            {icons[i]}
            <div>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
