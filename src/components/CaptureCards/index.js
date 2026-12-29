import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';
const products = [
  ['C778', '/assets/images/c778/c778-front-cutout-v1.webp', ['最高 4K 60Hz HDMI 输入', '主芯片：龙迅 LT6911UXE', '双路 CSI-2，最高 2.5 Gbit/s/Lane', '高刷集成示例：1080p240', '支持音频采集'], ['Up to 4K 60Hz HDMI input', 'Main chip: Lontium LT6911UXE', 'Dual CSI-2, up to 2.5 Gbit/s per lane', 'High-refresh integration example: 1080p240', 'Audio capture supported']],
  ['C792', '/img/product/C792-transp.webp', ['最高 4K 60Hz 输入与 HDMI 环出', '最高 1080P 60Hz 采集', '主芯片：GSV2001 + TC358743', '支持音频采集'], ['Up to 4K 60Hz input & HDMI loop-through', 'Up to 1080P 60Hz capture', 'Main chips: GSV2001 + TC358743', 'Audio capture supported']],
  ['C790', '/img/product/C790-transp.webp', ['四通道最高 1080p60，双通道最高 1080p50', '主芯片：东芝 TC358743XBG', '支持音频采集'], ['Up to 1080p60 on four lanes or 1080p50 on two', 'Main chip: Toshiba TC358743XBG', 'Audio capture supported']],
  ['C779', '/img/product/C779-transp.webp', ['最高 1080P 50Hz 输入与采集', '主芯片：东芝 TC358743XBG', '不支持音频采集'], ['Up to 1080P 50Hz input & capture', 'Main chip: Toshiba TC358743XBG', 'Audio capture not supported']],
];
function ProductCard({product, zh}) {
  const [model, image, cn, en] = product;
  return <Link className={styles.card} to={`${zh ? '/zh-CN' : ''}/docs/device-guides/${model}`}>
    <div className={styles.image}><img src={useBaseUrl(image)} alt={`${model} ${zh ? 'HDMI 采集模块' : 'HDMI capture module'}`} loading="lazy" /></div>
    <div className={styles.body}><h2>{model}</h2><ul className={styles.specs}>{(zh ? cn : en).map(spec => <li key={spec}>{spec}</li>)}</ul><span>{zh ? '查看使用手册' : 'Read manual'} <span aria-hidden="true">→</span></span></div>
  </Link>;
}
export default function CaptureCards({zh = false}) {
  return <div className={styles.grid}>{products.map(product => <ProductCard key={product[0]} product={product} zh={zh} />)}</div>;
}
