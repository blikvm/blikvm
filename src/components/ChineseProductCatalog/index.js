import React from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {getGroups, getProducts} from './data';
import useSiteLanguage from '../useSiteLanguage';
import s from './styles.module.css';

export function ManualCards() {
  const {zh, base, t} = useSiteLanguage();
  const products = getProducts(zh);
  return <div className={s.manualGrid}>{getGroups(zh).map(([id, title, desc]) => {
    const product = products.find(p => p.group === id);
    return <Link className={s.manualCard} key={id} to={`${base}/docs/manuals/${id}/`}>
      <div className={s.manualImage}><img src={`${base}${product.img}`} alt={title} loading="lazy" /></div>
      <div className={s.manualBody}><h3>{title}</h3><p>{desc}</p><span>{t('打开使用手册 →', 'Open manual →')}</span></div>
    </Link>;
  })}</div>;
}
export function SwitchManualCards() {
  const {zh, base, t} = useSiteLanguage();
  return <div className={s.manualGrid}>{getProducts(zh).filter(p => p.group === 'bliswitch').map(product =>
    <Link className={s.manualCard} key={product.id} to={`${base}/docs/${product.manual}`}>
      <div className={s.manualImage}><img src={`${base}${product.img}`} alt={product.title} loading="lazy" /></div>
      <div className={s.manualBody}><h3>{product.title}</h3><p>{product.description}</p><span>{t('打开使用手册 →', 'Open manual →')}</span></div>
    </Link>
  )}</div>;
}
export default function ProductCatalog({family}) {
  const {zh, base, t} = useSiteLanguage();
  return <section className={s.section}>
    <h1>{t('产品目录', 'Product catalog')}</h1>
    <p>{t('先了解产品用途，再进入对应手册完成安装与配置。', 'Choose a product, then follow its manual for installation and configuration. ')}<Link to={`${base}/docs/`}>{t('全部使用手册 →', 'All manuals →')}</Link></p>
    {getGroups(zh).filter(([id]) => !family || family.includes(id)).map(([id, title, desc]) => <section key={id}>
      <Heading as="h2" id={id}>{title}</Heading><p>{desc}</p><div className={s.grid}>{getProducts(zh).filter(p => p.group === id).map(p => <article className={s.card} key={p.id}>
        <Link to={`${base}/product/${p.id}`}><img src={`${base}${p.img}`} alt={p.title} loading="lazy"/></Link><h3>{p.title}</h3><p>{p.description}</p>
        <div className={s.actions}><Link to={`${base}/product/${p.id}`}>{t('产品详情', 'Product details')}</Link><Link to={`${base}/docs/${p.manual}`}>{t('使用手册', 'Manual')}</Link>{p.buy && <a href={p.buy}>{t('购买 ↗', 'Buy ↗')}</a>}</div>
      </article>)}</div>
    </section>)}
  </section>;
}
