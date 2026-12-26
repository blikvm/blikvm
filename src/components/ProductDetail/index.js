import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useSiteLanguage from '../useSiteLanguage';
import ProductMedia, { useShopMode } from '../ProductMedia';
import { getProducts } from '../ChineseProductCatalog/data';
import Capture from './capture';
import kvm from './kvm';
import accessories from './accessories';
import './console.css';

function ConsoleDetail({ product, language }) {
  const { t, base } = language;
  const shop = useShopMode();
  const isKvm = product.group === 'blikvm';
  const info = (isKvm ? kvm : accessories)(product.id, language);
  const manual = base + '/docs/' + product.manual + '/';
  const actions = !shop && (
    <nav>
      <a href={product.buy}>{t('查看购买选项', 'Shop on AliExpress')} ↗</a>
      {isKvm && <a href="/demo/?platform=pi">{t('试用网页控制台', 'Try the web demo')}</a>}
      <Link to={manual}>{t('查看接线手册', 'Wiring guide')}</Link>
    </nav>
  );
  return (
    <Layout title={product.title + ' · ' + product.description} description={info.intro}>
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
              <h2>
                {isKvm
                  ? t('先体验控制台，再选套件', 'Explore the console before you buy')
                  : t('选购前，先核对接线', 'Check the wiring before you buy')}
              </h2>
              <p>
                {isKvm
                  ? t(
                      '在线演示使用模拟数据。套件包含的主板、存储和配件以购买页为准。',
                      'The demo uses simulated data. Check which board, storage and accessories your kit includes.',
                    )
                  : t(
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

export default function ProductDetail({ id }) {
  const language = useSiteLanguage();
  const product = getProducts(language.zh).find((p) => p.id === id);
  return product.group === 'capture' ? (
    <Capture product={product} />
  ) : (
    <ConsoleDetail product={product} language={language} />
  );
}
