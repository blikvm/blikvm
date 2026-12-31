import React from 'react';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { useLocation } from '@docusaurus/router';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useSiteLanguage from '../useSiteLanguage';
import ProductMedia, { useShopMode } from '../ProductMedia';
import { getProducts } from '../ChineseProductCatalog/data';
import Capture from './capture';
import KvmDetail from './KvmDetail';
import accessories from './accessories';
import './console.css';

function AccessoryDetail({ product, language }) {
  const { t, base } = language;
  const shop = useShopMode();
  const info = accessories(product.id, language);
  const manual = base + '/docs/' + product.manual + '/';
  const actions = !shop && (
    <nav>
      <a href={product.buy}>{t('查看购买选项', 'Shop on AliExpress')} ↗</a>
      <Link to={manual}>{t('查看接线手册', 'Wiring guide')}</Link>
    </nav>
  );
  return (
    <Layout title={product.title + ' · ' + product.description} description={info.intro} image={`/img/share/${product.id}.jpg`}>
      <main className="bliv4 productDetail" data-shop={shop || undefined}>
        <section className="intro">
          <div>
            <small>
              {product.title}　/　{info.family}
            </small>
            <h1>{info.title}</h1>
            <p>{info.intro}</p>
            {actions}
          </div>
          <figure className={product.id === 'atx' ? 'atxKit' : undefined}>
            <ProductMedia
              shop={shop}
              hero
              src={product.img}
              alt={product.id === 'atx' ? t('控制器端 A 板', 'Controller board A') : product.title}
            />
            {product.id === 'atx' && (
              <ProductMedia
                hero
                shop={shop}
                src="/assets/images/atx/ATXA_B.png"
                alt={t('主板端 B 板', 'Board B for motherboard headers')}
              />
            )}
          </figure>
          <footer>
            {info.tags.map((tag) => (
              <b key={tag}>{tag}</b>
            ))}
          </footer>
        </section>
        {info.sections.map(([label, title, body, visual, note], index) => {
          const number = String(index + 1).padStart(2, '0');
          return (
            <section key={label} className={'u' + number}>
              <div>
                <small>
                  {number}　/　{label}
                </small>
                <h2>{title}</h2>
                <p>{body}</p>
                {note && <aside>{note}</aside>}
              </div>
              <figure>
                {Array.isArray(visual) ? (
                  <div className="flows">
                    {visual.map(([a, b]) => (
                      <div key={a}>
                        <b>{a}</b>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ProductMedia shop={shop} src={'/assets/images/' + visual} alt={title} />
                )}
              </figure>
            </section>
          );
        })}
        <section className="spec" id="spec">
          <div>
            <small>{t('硬件参数', 'SPECIFICATIONS')}</small>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            {!shop && (
              <aside>
                <Link to={base + '/docs/' + info.guide + '/'}>{info.guideName} →</Link>
              </aside>
            )}
          </div>
          <dl>
            {info.specs.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        {!shop && (
          <section className="end">
            <div>
              <small>
                <Link to={base + '/products#' + product.group}>
                  ← {t('产品目录', 'Product catalog')}
                </Link>
              </small>
              <h2>{t('选购前，先核对接线', 'Check the wiring before you buy')}</h2>
              <p>
                {t(
                  '按手册确认接口、供电和线缆要求。具体配件以所选套餐为准。',
                  'Check connectors, power and cables in the guide. Included accessories vary by kit.',
                )}
              </p>
              {actions}
            </div>
          </section>
        )}
      </main>
    </Layout>
  );
}

const galleryItems = [
  ['01', '产品封面', 'Product overview'],
  ['02', '功能亮点', 'Features'],
  ['03', '连接指南', 'Connections'],
  ['04', '应用与安装', 'Installation'],
  ['05', '白底产品图', 'Product on white'],
];

function MainImages({ product, language: { base, t } }) {
  const title = product.title + t(' 淘宝主图', ' AliExpress images');
  return (
    <Layout title={title} noFooter>
      <main className="productDetail" data-shop="true" aria-label={title}>
        {galleryItems.map(([number, cn, en]) => {
          const folder = number === '05' ? '' : t('zh/', 'en/');
          const src = base + '/assets/images/main/' + product.id + '/' + folder + number + '.jpg';
          const alt = product.title + ' ' + t(cn, en);
          return (
            <a
              key={number}
              href={src}
              download={product.id + '-' + number + '.jpg'}
              title={t('下载', 'Download ') + alt}
            >
              <img src={src} alt={alt} width="1600" height="1600" style={{ display: 'block', width: '100%' }} />
            </a>
          );
        })}
      </main>
    </Layout>
  );
}

export default function ProductDetail({ id }) {
  const language = useSiteLanguage();
  const product = getProducts(language.zh).find((p) => p.id === id);
  const { search } = useLocation();
  const isBrowser = useIsBrowser();
  if (isBrowser && new URLSearchParams(search).has('main')) {
    return <MainImages product={product} language={language} />;
  }
  if (product.group === 'blikvm') return <KvmDetail product={product} language={language} />;
  return product.group === 'capture' ? (
    <Capture product={product} />
  ) : (
    <AccessoryDetail product={product} language={language} />
  );
}
