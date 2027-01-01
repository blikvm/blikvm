import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useLocation} from '@docusaurus/router';
import qrcode from 'qrcode-generator';
import useSiteLanguage from '@site/src/components/useSiteLanguage';
import styles from './styles.module.css';

/** Hidden pages such as the workbench capture variants must not show share controls. */
export function shouldShowShare(pathname, search) {
  const params = new URLSearchParams(search || '');
  if (params.has('shop') || params.has('main')) return false;
  const path = (pathname || '/').replace(/^\/zh-CN(?=\/|$)/, '') || '/';
  if (/^\/docs\/.+/.test(path)) return true;
  if (/^\/product\/.+/.test(path)) return true;
  if (/^\/cases\/.+/.test(path)) return true;
  if (/^\/blog\/[^/]+\/?$/.test(path)) return true;
  return ['/products', '/products/', '/features', '/features/', '/api-reference', '/api-reference/'].includes(path);
}

function metaContent(key) {
  if (typeof document === 'undefined') return '';
  const el = document.querySelector(`meta[property="${key}"], meta[name="${key}"]`);
  return (el && el.getAttribute('content')) || '';
}

function readShareInfo() {
  if (typeof window === 'undefined') return null;
  const canonical = document.querySelector('link[rel="canonical"]');
  const rawUrl = (canonical && canonical.href) || window.location.href;
  const url = rawUrl.split('#')[0];
  const title = (metaContent('og:title') || document.title || '').trim();
  const description = (metaContent('og:description') || metaContent('description') || '').trim();
  let image = metaContent('og:image');
  if (image) {
    try {
      image = new URL(image, window.location.href).href;
    } catch (err) {
      image = '';
    }
  }
  return {url, title, description, image};
}

/** The dialog can preview the site's own image from the local dev server instead of production. */
function previewImage(image) {
  if (!image) return '';
  try {
    const parsed = new URL(image, window.location.href);
    const pageHost = window.location.hostname;
    const sameSitePage = ['localhost', '127.0.0.1', '[::1]'].includes(pageHost)
      || /(^|\.)blikvm\.com$/.test(pageHost);
    const sameSiteHost = ['blikvm.com', 'www.blikvm.com'].includes(parsed.hostname);
    return sameSitePage && sameSiteHost ? parsed.pathname + parsed.search : image;
  } catch (err) {
    return image;
  }
}

function shareTargets(info) {
  const url = encodeURIComponent(info.url);
  const title = encodeURIComponent(info.title);
  const body = encodeURIComponent(`${info.description ? `${info.description}\n\n` : ''}${info.url}`);
  return {
    x: `https://x.com/intent/post?text=${title}&url=${url}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    telegram: `https://t.me/share/url?url=${url}&text=${title}`,
    email: `mailto:?subject=${title}&body=${body}`,
  };
}

function qrSvg(text, label) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  return qr.createSvgTag({cellSize: 4, margin: 2, scalable: true, alt: label, title: label});
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    /* fall back to the selection based copy below */
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (err) {
    ok = false;
  }
  area.remove();
  return ok;
}

function Icon({name}) {
  const common = {
    width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
  };
  if (name === 'link') {
    return <svg {...common}><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></svg>;
  }
  if (name === 'share') {
    return <svg {...common}><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>;
  }
  if (name === 'wechat') {
    return <svg {...common}><path d="M9.5 4C5.9 4 3 6.4 3 9.4c0 1.7.9 3.1 2.4 4.1l-.7 2 2.4-1.2c.7.2 1.5.3 2.4.3"/><path d="M21 13.2c0-2.7-2.4-4.9-5.4-4.9s-5.4 2.2-5.4 4.9 2.4 4.9 5.4 4.9c.8 0 1.5-.1 2.2-.4l2.2 1.1-.6-1.9c1-.9 1.6-2.2 1.6-3.7Z"/><circle cx="7.6" cy="8.6" r=".8" fill="currentColor" stroke="none"/><circle cx="11.4" cy="8.6" r=".8" fill="currentColor" stroke="none"/></svg>;
  }
  if (name === 'x') {
    return <svg {...common}><path d="M4 4l16 16"/><path d="M20 4 4 20"/></svg>;
  }
  if (name === 'facebook') {
    return <svg {...common}><path d="M14 8h2V5h-2c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2l.5-3H14V8Z"/></svg>;
  }
  if (name === 'linkedin') {
    return <svg {...common}><path d="M6 9v10"/><path d="M6 5v.01"/><path d="M11 19v-6a3 3 0 0 1 6 0v6"/><path d="M11 9v10"/></svg>;
  }
  if (name === 'telegram') {
    return <svg {...common}><path d="M21 3 3 10l6 2 2 6 4-5 5-3Z"/></svg>;
  }
  if (name === 'email') {
    return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
  }
  if (name === 'xiaohongshu') {
    return <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="#ff2442"/><text x="12" y="16.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">红</text></svg>;
  }
  if (name === 'qq') {
    return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c-3 0-5 2.3-5 5.5v.8C5.8 9.6 5 11.4 5 13.2c0 .8.3 1.4.7 1.8-.4.9-.7 1.9-.7 2.7 0 1.4.8 2.3 2 2.3.7 0 1.4-.3 2-.8.6.2 1.3.3 2 .3h2c.7 0 1.4-.1 2-.3.6.5 1.3.8 2 .8 1.2 0 2-.9 2-2.3 0-.8-.3-1.8-.7-2.7.4-.4.7-1 .7-1.8 0-1.8-.8-3.6-2-4.9v-.8C17 4.3 15 2 12 2Zm-2.2 8.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm4.4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/></svg>;
  }
  if (name === 'discord') {
    return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.3 4.4a19.8 19.8 0 0 0-4.9-1.5.07.07 0 0 0-.1 0c-.2.4-.4.9-.6 1.3-1.8-.3-3.7-.3-5.5 0-.2-.4-.4-.9-.6-1.3a.08.08 0 0 0-.1 0 19.7 19.7 0 0 0-4.9 1.5.07.07 0 0 0 0 0C.5 9-.3 13.6.1 18.1a.08.08 0 0 0 0 0 19.9 19.9 0 0 0 6 3 .08.08 0 0 0 .1 0c.4-.5.7-1.1 1-1.7a.08.08 0 0 0 0-.1c-.6-.2-1.1-.5-1.6-.8a.08.08 0 0 1 0-.1c.1-.1.2-.2.3-.2a.07.07 0 0 1 .1 0c3.3 1.5 7 1.5 10.3 0a.07.07 0 0 1 .1 0l.3.2a.08.08 0 0 1 0 .1c-.5.3-1 .6-1.6.8a.08.08 0 0 0 0 .1c.3.6.6 1.2 1 1.7a.08.08 0 0 0 .1 0 19.9 19.9 0 0 0 6-3 .08.08 0 0 0 0 0c.5-5.2-.8-9.7-3.2-13.7a.06.06 0 0 0 0 0ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-.9 2.4-2.2 2.4Z"/></svg>;
  }
  return <svg {...common}><path d="M6 6l12 12"/><path d="M18 6 6 18"/></svg>;
}

export default function ShareBar() {
  const {t, zh} = useSiteLanguage();
  const location = useLocation();
  const [info, setInfo] = useState(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState('idle');
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [isWeChat, setIsWeChat] = useState(false);
  const closeRef = useRef(null);
  const copyTimer = useRef(null);
  const routeKey = `${location.pathname}${location.search || ''}`;

  useEffect(() => {
    let active = true;
    setOpen(false);
    const update = () => {
      if (active) setInfo(readShareInfo());
    };
    update();
    const frame = requestAnimationFrame(update);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [routeKey]);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
    setIsWeChat(typeof navigator !== 'undefined' && /MicroMessenger/i.test(navigator.userAgent || ''));
    return () => clearTimeout(copyTimer.current);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const copyLink = useCallback(async (url) => {
    const ok = await copyText(url);
    setCopied(ok ? 'copied' : 'failed');
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied('idle'), 2000);
  }, []);

  const openPreview = useCallback(() => {
    const current = readShareInfo();
    if (!current) return;
    setInfo(current);
    setCopied('idle');
    setOpen(true);
  }, []);

  const shareNative = useCallback(async ({fallbackToPreview = true} = {}) => {
    const current = readShareInfo();
    if (!current) return;
    try {
      if (current.image) {
        try {
          const response = await fetch(previewImage(current.image), {mode: 'cors', credentials: 'omit'});
          if (response.ok) {
            const blob = await response.blob();
            const type = blob.type || 'image/jpeg';
            const ext = type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg';
            const file = new File([blob], `blikvm-share.${ext}`, {type});
            if (navigator.canShare && navigator.canShare({files: [file]})) {
              await navigator.share({
                title: current.title,
                text: current.description || current.title,
                url: current.url,
                files: [file],
              });
              return;
            }
          }
        } catch (err) {
          if (err && err.name === 'AbortError') return;
          /* image fetch or file share is unsupported; fall back to sharing the link */
        }
      }
      await navigator.share({title: current.title, text: current.description || current.title, url: current.url});
    } catch (err) {
      if (fallbackToPreview && (!err || err.name !== 'AbortError')) {
        setInfo(current);
        setOpen(true);
      }
    }
  }, []);

  const shareDiscord = useCallback(() => {
    const current = readShareInfo();
    if (!current) return;
    window.open('https://discord.com/channels/@me', '_blank', 'noopener,noreferrer');
    copyText(current.url).then((ok) => {
      setCopied(ok ? 'copied' : 'failed');
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied('idle'), 2500);
    });
  }, []);

  const copyWithFeedback = useCallback((text) => {
    copyText(text).then((ok) => {
      setCopied(ok ? 'copied' : 'failed');
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied('idle'), 2500);
    });
  }, []);

  const shareXiaohongshu = useCallback(() => {
    const current = readShareInfo();
    if (!current) return;
    window.open('https://www.xiaohongshu.com/explore', '_blank', 'noopener,noreferrer');
    copyWithFeedback(`${current.title}\n${current.url}`);
  }, [copyWithFeedback]);

  const shareQQ = useCallback(() => {
    const current = readShareInfo();
    if (!current) return;
    const params = new URLSearchParams({
      url: current.url,
      title: current.title,
      summary: current.description || '',
      pics: current.image || '',
    });
    window.open(`https://connect.qq.com/widget/shareqq/index.html?${params.toString()}`, '_blank', 'noopener,noreferrer');
  }, []);

  const links = info ? shareTargets(info) : null;
  const networks = zh
    ? ['x', 'facebook', 'linkedin', 'telegram', 'email']
    : ['x', 'facebook', 'discord', 'email'];
  const networkLabels = {
    x: 'X', facebook: 'Facebook', linkedin: 'LinkedIn', telegram: 'Telegram',
    discord: 'Discord', email: t('邮件', 'Email'),
  };

  return (
    <>
    <section className={styles.shareBar} aria-label={t('分享本页', 'Share this page')}>
      <div className={styles.inner}>
        <span className={styles.label}>{t('分享本页', 'Share')}</span>
        <div className={styles.actions}>
          {zh ? (
            <button type="button" className={styles.primaryBtn} onClick={openPreview}>
              <Icon name="wechat" />
              {t('微信 / 分享预览', 'WeChat / Preview')}
            </button>
          ) : null}
          <button
            type="button"
            className={styles.btn}
            onClick={() => {
              const current = readShareInfo();
              if (current) copyLink(current.url);
            }}
          >
            <Icon name="link" />
            {copied === 'copied' ? t('已复制', 'Copied') : t('复制链接', 'Copy link')}
          </button>
          {canNativeShare ? (
            <button type="button" className={styles.btn} onClick={() => shareNative()}>
              <Icon name="share" />
              {t('系统分享', 'Share')}
            </button>
          ) : null}
          {zh && links ? (
            <>
              <button type="button" className={styles.btn} onClick={shareXiaohongshu}>
                <Icon name="xiaohongshu" />
                {t('小红书', 'Xiaohongshu')}
              </button>
              <button type="button" className={styles.btn} onClick={shareQQ}>
                <Icon name="qq" />
                QQ
              </button>
            </>
          ) : null}
          {links ? <span className={styles.divider} aria-hidden="true" /> : null}
          {links ? networks.map((name) => (name === 'discord' ? (
            <button
              key={name}
              type="button"
              className={styles.iconBtn}
              onClick={shareDiscord}
              title={networkLabels[name]}
              aria-label={`${t('分享到', 'Share on')} ${networkLabels[name]}`}
            >
              <Icon name={name} />
            </button>
          ) : (
            <a
              key={name}
              className={styles.iconBtn}
              href={links[name]}
              target="_blank"
              rel="noopener noreferrer"
              title={networkLabels[name]}
              aria-label={`${t('分享到', 'Share on')} ${networkLabels[name]}`}
            >
              <Icon name={name} />
            </a>
          ))) : null}
        </div>
      </div>
      {open && info ? createPortal(
        <div
          className={styles.overlay}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="share-preview-title">
            <div className={styles.modalHeader}>
              <h2 id="share-preview-title">{t('分享预览', 'Share preview')}</h2>
              <button
                ref={closeRef}
                type="button"
                className={styles.closeBtn}
                onClick={() => setOpen(false)}
                aria-label={t('关闭', 'Close')}
              >
                <Icon name="close" />
              </button>
            </div>
            <div className={styles.card}>
              {info.image ? (
                <div className={styles.cardMedia}>
                  <img src={previewImage(info.image)} alt="" loading="lazy" />
                </div>
              ) : null}
              <div className={styles.cardBody}>
                <strong className={styles.cardTitle}>{info.title}</strong>
                {info.description ? <p className={styles.cardDesc}>{info.description}</p> : null}
                <span className={styles.cardHost}>{new URL(info.url).host}</span>
              </div>
            </div>
            <p className={styles.note}>
              {t(
                '以上为网页根据当前页面标题、描述和分享图生成的近似预览，微信等平台的最终卡片样式以平台实际显示为准。',
                'This is an approximate preview built from the page title, description and share image. The final card on social platforms is controlled by the platform.',
              )}
            </p>
            {zh ? (
              <>
              <div className={styles.qrArea}>
                <div
                  className={styles.qrBox}
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{__html: qrSvg(info.url, t('当前页面链接二维码', 'QR code for this page'))}}
                />
                <div className={styles.qrText}>
                  <p>
                    {isWeChat
                      ? t(
                        '当前在微信内打开：点击右上角「···」选择「发送给朋友」或「分享到朋友圈」。',
                        'You are viewing this in WeChat: tap “···” in the top-right corner to send to a friend or share to Moments.',
                      )
                      : t(
                        '打开微信「扫一扫」，扫描二维码后在微信中打开本页，再点击右上角「···」发送给朋友或分享到朋友圈。',
                        'Scan the QR code with WeChat to open this page, then tap “···” to share it with friends or Moments.',
                      )}
                  </p>
                  <div className={styles.modalActions}>
                    <button type="button" className={styles.primaryBtn} onClick={() => copyLink(info.url)}>
                      {copied === 'copied' ? t('已复制链接', 'Link copied') : t('复制页面链接', 'Copy page link')}
                    </button>
                    <a className={styles.btn} href={info.url} target="_blank" rel="noopener noreferrer">
                      {t('在新窗口打开', 'Open in new tab')}
                    </a>
                  </div>
                  {copied === 'failed' ? (
                    <p role="alert" className={styles.error}>
                      {t('复制失败，请手动复制地址栏链接。', 'Copy failed. Please copy the address from the address bar.')}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className={styles.enActions}>
                <button type="button" className={styles.btn} onClick={shareXiaohongshu}>
                  <Icon name="xiaohongshu" />
                  {t('分享到小红书', 'Share to Xiaohongshu')}
                </button>
                <button type="button" className={styles.btn} onClick={shareQQ}>
                  <Icon name="qq" />
                  {t('分享到 QQ', 'Share to QQ')}
                </button>
              </div>
              </>
            ) : (
              <div className={styles.enActions}>
                <button type="button" className={styles.primaryBtn} onClick={() => copyLink(info.url)}>
                  {copied === 'copied' ? t('已复制链接', 'Link copied') : t('复制页面链接', 'Copy page link')}
                </button>
                {links ? (
                  <>
                    <a className={styles.btn} href={links.x} target="_blank" rel="noopener noreferrer">
                      <Icon name="x" /> X
                    </a>
                    <a className={styles.btn} href={links.facebook} target="_blank" rel="noopener noreferrer">
                      <Icon name="facebook" /> Facebook
                    </a>
                    <button type="button" className={styles.btn} onClick={shareDiscord}>
                      <Icon name="discord" /> Discord
                    </button>
                    <a className={styles.btn} href={links.email}>
                      <Icon name="email" /> {t('邮件', 'Email')}
                    </a>
                  </>
                ) : null}
              </div>
            )}
            {!zh && copied === 'failed' ? (
              <p role="alert" className={styles.error}>
                {t('复制失败，请手动复制地址栏链接。', 'Copy failed. Please copy the address from the address bar.')}
              </p>
            ) : null}
          </div>
        </div>,
        document.body,
      ) : null}
    </section>
    {canNativeShare ? (
      <button
        type="button"
        className={styles.floatingBtn}
        onClick={() => shareNative({fallbackToPreview: false})}
        aria-label={t('系统分享', 'Share via system')}
        title={t('系统分享', 'Share via system')}
      >
        <Icon name="share" />
        <span>{t('分享', 'Share')}</span>
      </button>
    ) : null}
    </>
  );
}
