import React, {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useSiteLanguage from '@site/src/components/useSiteLanguage';
import styles from './mobile.module.css';

const screen = {width: 440, height: 956};
const bezel = 10;

export default function MobileDemo() {
  const {base, t} = useSiteLanguage();
  const {search} = useLocation();
  const target = new URLSearchParams(search).get('target') === 'iphone' ? 'iphone' : 'pc';
  const isPhoneTarget = target === 'iphone';
  const title = isPhoneTarget
    ? t('用 iPhone 控制 iPhone', 'Control an iPhone from an iPhone')
    : t('用 iPhone 控制 PC', 'Control a PC from an iPhone');
  const frame = useRef(null);
  const [scale, setScale] = useState(0.75);
  const width = screen.width + 2 * bezel;
  const height = screen.height + 2 * bezel;

  useEffect(() => {
    const region = frame.current;
    const fit = () => setScale(Math.min(
      1,
      region.clientWidth / width,
      Math.max(540, window.innerHeight - 112) / height,
    ));
    const observer = new ResizeObserver(fit);
    observer.observe(region);
    window.addEventListener('resize', fit);
    fit();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [width, height]);

  return (
    <Layout title={title} description={t('BliKVM v1 / v2 / v3 交互演示', 'BliKVM v1 / v2 / v3 interactive demo')}>
      <main className={styles.experience}>
        <div className={styles.layout}>
          <header className={styles.header}>
            <Link className={styles.back} to={`${base}/demos/`}>
              <span aria-hidden="true">←</span> {t('所有演示', 'All demos')}
            </Link>
            <p className={styles.model}>BliKVM v1 / v2 / v3</p>
            <h1>{title}</h1>
            <p>{isPhoneTarget
              ? t('在模拟 iPhone 上打开应用。试试打开 Notes，再通过工具栏的键盘输入。', 'Open apps on the simulated iPhone. Try opening Notes and typing with the toolbar keyboard.')
              : t('在 iPhone 控制界面里操作模拟 PC。点击桌面图标打开文件或终端。', 'Use the iPhone controls to explore a simulated PC. Click a desktop icon to open Files or the terminal.')}
            </p>
          </header>
          <div className={styles.frameArea} ref={frame}>
            <div className={styles.frameBounds} style={{width: width * scale, height: height * scale}}>
              <div
                className={styles.phone}
                style={{width, height, padding: bezel, transform: `scale(${scale})`}}
              >
                <iframe
                  src={`/demo/?platform=pi&controller=iphone&target=${target}`}
                  title={title}
                  width={screen.width}
                  height={screen.height}
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
