import React from 'react';
import useSiteLanguage from '../useSiteLanguage';
import styles from './style.module.css';

const release = 'https://github.com/blikvm/blikvm/releases/tag/';

export function Figures() {
  const {t, base} = useSiteLanguage();
  const items = [
    ['11', t('3.x 公开版本','public 3.x releases'), 'https://github.com/blikvm/blikvm/releases'],
    ['3', t('硬件平台系列','platform families'), release+'v3.1.3'],
    ['75', t('官网功能条目','feature guide entries'), 'https://blikvm.com'+base+'/features/']
  ];
  return <div className={styles.figures}>
    {items.map(([n, label, path]) => <a href={path} key={label}><b>{n}</b><span>{label}</span></a>)}
  </div>;
}

export function ConsoleTour() {
  const {zh, base, t} = useSiteLanguage();
  const lang = zh ? 'zh' : 'en';
  const pictures = [
    ['settings-'+lang, t('3.1 控制台','3.1 console'),t('3.1.3 在线演示。工具栏留给常用操作，设置可以按关键词搜索。','The 3.1.3 demo keeps common actions on the toolbar and puts a search box in Settings.')],
    ['matrix-2.0.0-alpha',t('2.0 旧版','2.0 archive'),t('早期 BliKVM Matrix 2.0.0-alpha 官方存档。左侧是设备管理，屏幕键盘在画面下方。','The original Matrix 2.0.0-alpha screenshot from our Chinese archive. Device controls sit on the left, with the keyboard below the picture.')],
    ['hdmi-'+lang,t('画面','Video'),t('3.1.3 演示。调整画面方向和色彩时，可以同时看到画面。','3.1.3 demo. Picture controls sit next to the video so you can see the effect of each adjustment.')],
    ['new-run-'+lang,t('键盘宏','Macros'),t('3.1.3 演示。把组合键、等待和文字输入排成一组可以重复执行的动作。','3.1.3 demo. Combine shortcuts, pauses and text into a sequence you can replay.')],
    ['operator-'+lang,t('权限','Access'),t('3.1.3 演示。分别授权键鼠、电源、虚拟介质等操作。','3.1.3 demo. Grant input, power and virtual media permissions separately.')],
  ];
  return <fieldset className={styles.gallery}>
    <legend>{t('切换图片，对照两代控制台','Compare the two generations')}</legend>
    {pictures.map(([file,label,caption], i) => <React.Fragment key={file}>
      <input type="radio" id={'screen-'+i} name="software-console" defaultChecked={i===0} />
      <label htmlFor={'screen-'+i}>{label}</label>
      <figure>
        <img src={base+'/assets/images/software-story/'+file+'.webp'} alt={caption} loading={i===0?'eager':'lazy'} />
        <figcaption>{caption}</figcaption>
      </figure>
    </React.Fragment>)}
  </fieldset>;
}

const versions = [
  ['10.23','3.0.0-beta','按 Pi 板型匹配视频时序，提供三平台镜像、系统包和 App 包。','Board-specific video timing on Pi. Images, System bundles and App packages for all three platform families.'],
  ['10.27','3.0.1','键鼠分别报告状态，系统与应用分别检查版本。','Separate keyboard and mouse status, with independent System and App update checks.'],
  ['10.30','3.0.2','统一 USB 配置流程，检查麦克风驱动，改进 HDMI 音频恢复。','Coordinated USB changes, microphone driver checks and HDMI audio recovery.'],
  ['11.03','3.0.3','加入 VNC 和证书管理，改善 RV1126B 的 BIOS 画面。','VNC, certificate management and better BIOS capture on RV1126B.'],
  ['11.06','3.0.4','输入与状态改走 WebRTC，完善虚拟 U 盘空间预留和系统回退。','Input and status over WebRTC, reserved virtual drive space and improvements to rollback.'],
  ['11.17','3.0.5','中英文搜索、游戏手柄、升级断点续传与 Home Assistant。','Bilingual search, gamepads, resumable downloads and Home Assistant.'],
  ['11.25','3.0.6','远程 ISO 直挂、自定义 BIOS 键、IPMI 和 Redfish。','Remote ISO mounting, custom BIOS keys, IPMI and Redfish.'],
  ['11.29','3.1.0','重整控制台、窄屏键盘及 v4 前面板，修复 Pi 4B 空闲抓图。','Updated console, narrow-screen keyboard and v4 display. Fixed idle snapshots on Pi 4B.'],
  ['12.07','3.1.1','加入签名应用目录、多语言粘贴、通道回读和延迟图。','Signed app catalog, multilingual paste, switch feedback and latency graphs.'],
  ['12.13','3.1.2','v4 可选采集分辨率，三平台应用中心提供四款网络扩展。','Selectable v4 capture resolutions and four network extensions across all three platforms.'],
  ['12.13','3.1.3','修复虚拟介质故障对键鼠的影响，改善 Windows 复合 USB 设备识别。','Kept input available after a failed media mount and fixed USB device detection on Windows.']
];

export function History() {
  const {t} = useSiteLanguage();
  return <ol className={styles.history}>
    {versions.map(([date, v, cn, en]) => <li key={v}>
      <div><time dateTime={'2026-'+date.replace('.','-')}>{date}</time><a href={release+'v'+v}>{v}</a></div>
      <span>{t(cn,en)}</span>
    </li>)}
  </ol>;
}

export function UpgradeFilm() {
  const {zh, t, base} = useSiteLanguage();
  const url = base+'/videos/software-story/updates-'+(zh?'CN':'EN');
  return <figure className={styles.film}>
    <video controls playsInline preload="none" poster={url+'.jpg'} src={url+'.mp4'} aria-label={t('如何判断 BliKVM 的升级与回退结果','How to check a BliKVM update or rollback')}>
      <track kind="captions" label={t('简体中文','English')} srcLang={t('zh-CN','en')} src={url+'.vtt'} />
    </video>
    <figcaption>{t('视频用 3.x 演示环境讲解应用升级和系统回退。旧版 2.x 迁移请先看下文的烧录说明。','This walkthrough uses a simulated 3.x device. For a 2.x migration, see the flashing instructions below.')}</figcaption>
  </figure>;
}

export function VideoPath() {
  const {t} = useSiteLanguage();
  return <figure className={styles.media}>
    <div className={styles.flow}>
      <div><b>HDMI</b><small>{t('来自被控电脑','From the host')}</small></div>
      <i aria-hidden="true">→</i>
      <div><b>{t('共享视频源','Shared video source')}</b><small>{t('按硬件选择采集与编码方式','Platform-specific capture and encoding')}</small></div>
      <i aria-hidden="true">→</i>
      <div><b>WebRTC · VNC</b><small>{t('MJPEG · JPEG 截图','MJPEG · JPEG snapshots')}</small></div>
    </div>
    <figcaption>{t('3.x 视频路径示意。不同客户端可以复用同一采集源，输出方式取决于机型和配置。','Video in 3.x. Several clients can share the capture source. Output options vary by hardware and configuration.')}</figcaption>
  </figure>;
}
