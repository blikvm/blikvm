import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useLocation, useHistory} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import useSiteLanguage from '../useSiteLanguage';
import s from './style.module.css';

export default function BlogIndex({items}) {
  const {zh,t,base}=useSiteLanguage();
  const history=useHistory(), location=useLocation();
  const params=new URLSearchParams(useIsBrowser()?location.search:'');
  const type=params.get('type')||'all', topic=params.get('topic')||'';
  const posts=items.map(i=>i.content.metadata).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  const labels={usb:'USB',media:t('虚拟介质','Virtual media'),video:t('影音','Video & audio'),network:t('网络','Network'),console:t('控制台','Console'),apps:t('应用与集成','Apps'),security:t('安全','Security'),update:t('升级','Updates')};
  const choices={all:t('全部','All'),releases:t('版本日志','Releases'),stable:t('正式版','Stable'),beta:t('预发布','Pre-release'),stories:t('专题文章','Stories')};
  const matches=(m,key)=>key==='all'||(key==='stories'?!m.frontMatter.version:key==='releases'?!!m.frontMatter.version:m.frontMatter.channel===key);
  const shown=posts.filter(m=>matches(m,type)&&(!topic||m.frontMatter.topics?.includes(topic)));
  function change(key,value) {
    if(key==='type')params.delete('topic');
    if(value&&value!=='all')params.set(key,value);else params.delete(key);
    history.push({pathname:location.pathname,search:params.toString()});
  }
  const fmt=new Intl.DateTimeFormat(zh?'zh-CN':'en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
  const title=t('BliKVM 博客','BliKVM Blog');
  return <Layout title={title} description={t('软件版本日志、升级说明与产品专题。','Software releases, upgrade notes and product stories.')}>
    <main className={s.page}>
      <div className={s.intro}>
        <h1>{title}</h1>
        <a href={base+'/blog/rss.xml'}><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><circle cx="4" cy="16" r="1.3"/><path d="M3 9a8 8 0 018 8M3 3a14 14 0 0114 14"/></svg> RSS</a>
      </div>
      <div className={s.tools}>
        <div className={s.tabs}>{Object.entries(choices).map(([key,value])=><button type="button" key={key} aria-pressed={type===key} onClick={()=>change('type',key)}>{value} <small>{posts.filter(m=>matches(m,key)).length}</small></button>)}</div>
        {type!=='stories'&&<select aria-label={t('按主题筛选','Filter by topic')} value={topic} onChange={e=>change('topic',e.target.value)}><option value="">{t('全部主题','All topics')}</option>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>}
      </div>
      {shown.map(m=>{
        const f=m.frontMatter;
        const story=!f.version;
        const heading=story&&zh&&m.title.startsWith('C792')?'C792 发布：保留 4K 环出，同时采集 1080p60 视频':f.headline||m.title;
        const summary=story&&zh&&m.title.startsWith('C792')?'了解 C792 如何连接树莓派与 Jetson 开发板，以及 HDMI 环出、CSI-2 视频采集和 I²S 音频的接线方式。':m.description;
        return <article className={s.entry} key={m.permalink}>
          <div className={s.info}><time dateTime={m.date}>{fmt.format(new Date(m.date))}</time><span className={story?s.story:f.channel==='beta'?s.beta:s.stable}>{story?choices.stories:choices[f.channel]}</span></div>
          <div className={s.copy}>
            <h2><Link to={m.permalink}>{f.version&&<b>v{f.version}</b>}{heading}</Link></h2>
            <p>{summary}</p>
            {f.topics?.map(k=><button key={k} className={s.tag} type="button" aria-pressed={k===topic} onClick={()=>change('topic',topic===k?'':k)}>{labels[k]}</button>)}
          </div>
          <Link className={s.arrow} aria-label={heading} to={m.permalink}>→</Link>
        </article>
      })}
      {!shown.length&&<button type="button" className={s.tag} onClick={()=>change('type','all')}>{t('此分类暂无匹配文章，查看全部','No matches. Show all posts')}</button>}
    </main>
  </Layout>
}
