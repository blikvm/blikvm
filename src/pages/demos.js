import React from 'react';
import Layout from '@theme/Layout';
import useSiteLanguage from '@site/src/components/useSiteLanguage';
import piPreview from '@site/images/demo-console-pi.webp';
import v4Preview from '@site/images/demo-console-v4.webp';
import homeStyles from './index.module.css';
import styles from './demos.module.css';

const demos = [
  {id: 'pi-pc', platform: 'pi', preview: piPreview, title: 'BliKVM v1 / v2 / v3 Demo', controller: 'PC', target: 'PC'},
  {id: 'v4-pc', platform: 'v4', preview: v4Preview, title: 'BliKVM v4 Demo', controller: 'PC', target: 'PC'},
  {id: 'iphone-pc', platform: 'pi', preview: '/img/demo-previews/iphone-pc.webp', title: 'BliKVM v1 / v2 / v3 Demo', controller: 'iPhone', target: 'PC'},
  {id: 'iphone-iphone', platform: 'pi', preview: '/img/demo-previews/iphone-iphone.webp', title: 'BliKVM v1 / v2 / v3 Demo', controller: 'iPhone', target: 'iPhone'},
];

export default function Demos() {
  const {base, t} = useSiteLanguage();
  const title = t('在线演示', 'Interactive demos');
  const description = t(
    '在浏览器中体验 BliKVM 远程控制。演示使用模拟设备，无需连接硬件。',
    'Try BliKVM remote control in your browser with simulated devices. No hardware required.',
  );

  return (
    <Layout title={title} description={description}>
      <main className={homeStyles.demoShowcase}>
        <div className={homeStyles.demoShowcaseInner}>
          <header className={styles.intro}>
            <h1>{title}</h1>
            <p className={homeStyles.demoIntro}>{description}</p>
          </header>
          <div className={styles.grid}>
            {demos.map(({id, platform, preview, title: name, controller, target}) => {
              const mobile = controller === 'iPhone';
              const href = mobile
                ? `${base}/demos/mobile/?target=${target.toLowerCase()}`
                : `/demo/?platform=${platform}`;
              return (
                <article className={styles.card} key={id}>
                  <div className={styles.details}>
                    <h2>{name}</h2>
                    <dl className={styles.devices}>
                      <div>
                        <dt>{t('控制端', 'Controller')}</dt>
                        <dd>{controller}</dd>
                      </div>
                      <div>
                        <dt>{t('被控端', 'Target')}</dt>
                        <dd>{target}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className={`${homeStyles.demoScreen} ${mobile ? styles.mobilePreview : ''}`}>
                    <img
                      src={preview}
                      alt=""
                      width={mobile ? 440 : 1440}
                      height={mobile ? 956 : 942}
                      decoding="async"
                    />
                    <div className={homeStyles.demoAction}>
                      <a
                        className={homeStyles.demoLaunch}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t(
                          `启动 ${name}，${controller} 控制 ${target}（新标签页）`,
                          `Launch ${name}, ${controller} controlling ${target} (new tab)`,
                        )}
                      >
                        {t('启动演示', 'Launch demo')} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
    </Layout>
  );
}
