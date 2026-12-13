import {SITE,EMAIL,VERSION,LOCALES,CONTENT_LOCALES,UI} from './data.js';
import {STYLESHEET_PATH} from './stylesheet.js';
import {medicineUse,medicinePhotos} from './medicine-info.js';

export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
// Shared WhatsApp contact; do not prefill or transmit inquiry/patient data.
export const WHATSAPP_NUMBER='+81 90-4739-0207';
export const WHATSAPP_URL='https://wa.me/'+WHATSAPP_NUMBER.replace(/\D/g,'');
export function whatsappLink(className=''){
 return `<a class="whatsappContact ${esc(className)}" href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"><span dir="ltr">WhatsApp: <bdi dir="ltr" style="white-space:nowrap">${WHATSAPP_NUMBER}</bdi></span></a>`;
}
export const p=(l,s='')=>`/${l}${s?'/'+s:''}`;
export const searchText=v=>String(v??'').normalize('NFKC').toLocaleLowerCase().replace(/[µμ]/g,'u').replace(/(\d)\s+(mg|mcg|ug|g|ml|iu)\b/g,'$1$2');
export const matchesSearch=(value,query)=>{const text=searchText(value);return searchText(query).trim().split(/\s+/).filter(Boolean).every(term=>text.includes(term));};
export const contentLang=l=>['zh-hans','ja'].includes(l)?htmlLang(l):'en';
export const labelArea=(l,a)=>UI[l].filters[a]||a;
const dosageForms={
 'tablet / OD tablet':{'zh-hans':'片剂 / 口崩片',ja:'錠剤 / OD錠'},
 'IV infusion':{'zh-hans':'静脉输注剂',ja:'点滴静注剤'},
 tablet:{'zh-hans':'片剂',ja:'錠剤'},
 'tablet / pediatric granule tablet':{'zh-hans':'片剂 / 儿童用颗粒片',ja:'錠剤 / 小児用粒状錠'},
 'oral tablet':{'zh-hans':'口服片剂',ja:'経口錠剤'},
 'OD tablet / granules':{'zh-hans':'口崩片 / 颗粒剂',ja:'OD錠 / 顆粒'},
 'SC pen / syringe':{'zh-hans':'皮下注射笔 / 预充式注射器',ja:'皮下注ペン / シリンジ'},
 'tablet / oral solution':{'zh-hans':'片剂 / 口服液',ja:'錠剤 / 内用液'},
 'SC syringe / pen':{'zh-hans':'预充式注射器 / 皮下注射笔',ja:'皮下注シリンジ / ペン'}
};
export const localizedForm=(l,form)=>dosageForms[form]?.[l]||form;
export const htmlLang=l=>l==='zh-hans'?'zh-Hans':l;
export const htmlDir=l=>['ar','ur'].includes(l)?'rtl':'ltr';
const localeName={en:'English','zh-hans':'简体中文',hi:'हिन्दी',es:'Español',ar:'العربية',fr:'Français',bn:'বাংলা',pt:'Português',id:'Bahasa Indonesia',ur:'اردو',ru:'Русский',de:'Deutsch',ja:'日本語',pcm:'Nigerian Pidgin',mr:'मराठी',vi:'Tiếng Việt',te:'తెలుగు',sw:'Kiswahili',ha:'Hausa',tr:'Türkçe'};
const ogLocale={en:'en_US','zh-hans':'zh_CN',hi:'hi_IN',es:'es_ES',ar:'ar_SA',fr:'fr_FR',bn:'bn_BD',pt:'pt_BR',id:'id_ID',ur:'ur_PK',ru:'ru_RU',de:'de_DE',ja:'ja_JP',pcm:'en_NG',mr:'mr_IN',vi:'vi_VN',te:'te_IN',sw:'sw_KE',ha:'ha_NG',tr:'tr_TR'};
export function swapLocale(pathname,l){const parts=pathname.split('/').filter(Boolean); if(parts.length&&LOCALES.includes(parts[0]))parts[0]=l; else parts.unshift(l); return '/'+parts.join('/');}
function pageTitle(l,title){return title==='TOKYO MEDI'?'TOKYO MEDI':`${title} | TOKYO MEDI`;}
function brandLogo(){
 return `<span class="brandSymbol" aria-hidden="true"><svg viewBox="0 0 48 48" role="img"><path d="M5 12.5H31M18 12.5V39M6.5 37V23.5L18 31.5L29.5 23.5V37" class="logoLine"/><circle cx="38" cy="10" r="3.2" class="logoDot"/></svg></span><span class="wordmark"><span class="wordTop"><b>TOKYO</b><b>MEDI</b></span><small>JAPAN MEDICAL REFERENCE</small></span>`;
}
export function jsonLd(obj){return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g,'\\u003c')}</script>`;}
export function breadcrumbLd(l,items){
 return jsonLd({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[0],item:SITE+(x[1]||p(l))}))});
}
function siteGraph(l){
 return {
  '@context':'https://schema.org',
  '@graph':[
   {'@type':'WebSite','@id':SITE+'/#website',name:'TOKYO MEDI',url:SITE+'/en',inLanguage:htmlLang(l),publisher:{'@id':SITE+'/#organization'}},
   {'@type':'Organization','@id':SITE+'/#organization',name:'TOKYO MEDI',url:SITE+'/en',logo:{'@type':'ImageObject',url:SITE+'/logo.svg'},email:EMAIL,description:l==='zh-hans'?'日本医药品、健康与营养产品、官方来源、医疗指南与赴日医疗资讯平台。':l==='ja'?'日本の医薬品、健康食品・サプリメント、一次情報、医療ガイド、医療渡航情報を整理する情報プラットフォーム。':'Reference platform for Japanese medicines, health and nutrition products, primary sources, medical guides and medical travel.',knowsAbout:['Japanese medicines','PMDA medicine information','Japanese health foods and supplements','Medical travel in Japan']}
  ]
 };
}
function speculationRules(){
 const rules={prefetch:[{where:{and:[{href_matches:"/*"},{not:{selector_matches:"a[target='_blank'],a[href^='mailto:'],a[href*='?'],.no-prefetch"}}]},eagerness:"moderate"}]};
 return `<script type="speculationrules">${JSON.stringify(rules).replace(/</g,'\\u003c')}</script>`;
}
function localeSwitchQuery(url,active,l){
 const params=new URLSearchParams();
 if(active==='medicines'||active==='health'){
  const q=(url.searchParams.get('q')||'').trim().slice(0,120);
  if(q)params.set('q',q);
 }
 if(active==='medicines'){
  const area=url.searchParams.get('area')||'';
  if(area&&Object.hasOwn(UI[l].filters,area))params.set('area',area);
  if(url.searchParams.get('status')==='rx')params.set('status','rx');
 }
 if(active==='health'&&['food','functional-food','nutrient-food'].includes(url.searchParams.get('kind')))params.set('kind',url.searchParams.get('kind'));
 if(active==='travel'){
  const area=(url.searchParams.get('area')||'').slice(0,40);
  if(/^[a-z-]+$/.test(area))params.set('area',area);
 }
 if(active==='inquiry'){
  const medicine=(url.searchParams.get('medicine')||'').slice(0,200);
  if(medicine)params.set('medicine',medicine);
  if(url.searchParams.get('type')==='institution')params.set('type','institution');
 }
 const query=params.toString();
 return query?'?'+query:'';
}
export function shell(l,req,title,description,active,body,extraLd=''){
 const url=new URL(req.url); const complete=CONTENT_LOCALES.includes(l); const canonical=SITE+(complete?url.pathname:swapLocale(url.pathname,'en')); const currentLang=htmlLang(l); const robots=active==='404'||url.search||!complete?'noindex,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
 const alts=active==='404'?'':CONTENT_LOCALES.map(x=>`<link rel="alternate" hreflang="${htmlLang(x)}" href="${SITE+swapLocale(url.pathname,x)}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${SITE+swapLocale(url.pathname,'en')}">`;
 const ogAlts=CONTENT_LOCALES.filter(x=>x!==(complete?l:'en')).map(x=>`<meta property="og:locale:alternate" content="${ogLocale[x]}">`).join('');
 const t=UI[l]; const switchQuery=localeSwitchQuery(url,active,l);
 const nav=['medicines','health','guides','travel','sources','about'];
 const fullTitle=pageTitle(l,title);
 const tr=(zh,en,ja)=>l==='zh-hans'?zh:l==='ja'?ja:en;
 const policyLinks=`<a href="${p(l,'privacy')}">${tr('隐私政策','Privacy policy','プライバシーポリシー')}</a><a href="${p(l,'terms')}">${tr('使用条款','Terms of use','利用規約')}</a>`;
 const segments=url.pathname.split('/').filter(Boolean);
 const crumbs=active&&active!=='404'?`<nav class="breadcrumbs wrap" aria-label="${tr('当前位置','Breadcrumb','現在位置')}"><a href="${p(l)}">${tr('首页','Home','ホーム')}</a><span aria-hidden="true">/</span>${segments.length>2?`<a href="${p(l,active)}">${esc(t.nav[active]||title)}</a><span aria-hidden="true">/</span>`:''}<span aria-current="page">${esc(segments.length>2?title:t.nav[active]||title)}</span></nav>`:'';
 const fallback=['zh-hans','ja','en'].includes(l)?'':`<div class="contentLanguage wrap" lang="en" dir="ltr">Detailed reference content is available in English, Chinese and Japanese. <a href="${swapLocale(url.pathname,'en')}${switchQuery}" lang="en">English</a> · <a href="${swapLocale(url.pathname,'zh-hans')}${switchQuery}" lang="zh-Hans">中文</a> · <a href="${swapLocale(url.pathname,'ja')}${switchQuery}" lang="ja">日本語</a></div>`;
 const pageBody=body.replace(/<main([^>]*)>/,`<main$1 id="main-content" tabindex="-1" lang="${contentLang(l)}"${contentLang(l)==='en'?' dir="ltr"':''}>${crumbs}${fallback}`);
 const skip=tr('跳至主要内容','Skip to main content','本文へ移動');
 return `<!doctype html><html lang="${currentLang}" dir="${htmlDir(l)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(fullTitle)}</title><meta name="description" content="${esc(description)}"><meta name="author" content="TOKYO MEDI"><meta name="robots" content="${robots}"><meta name="theme-color" content="#26363a"><meta name="color-scheme" content="light"><meta name="format-detection" content="telephone=no"><link rel="preconnect" href="https://images.unsplash.com" crossorigin><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="sitemap" type="application/xml" href="/sitemap.xml"><link rel="canonical" href="${canonical}">${alts}<meta property="og:type" content="website"><meta property="og:site_name" content="TOKYO MEDI"><meta property="og:title" content="${esc(fullTitle)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="${ogLocale[complete?l:'en']}"><meta property="og:image" content="${SITE}/og-cover.png"><meta property="og:image:secure_url" content="${SITE}/og-cover.png"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="TOKYO MEDI — Japanese medicine, health and medical travel reference"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(fullTitle)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${SITE}/og-cover.png"><meta name="twitter:image:alt" content="TOKYO MEDI — Japanese medicine, health and medical travel reference">${ogAlts}${jsonLd(siteGraph(l))}${extraLd}${speculationRules()}<link rel="stylesheet" href="${STYLESHEET_PATH}"></head><body>
 <a class="skipLink" href="#main-content">${skip}</a><header class="top"><div class="wrap bar"><a class="brand" href="${p(l)}">${brandLogo()}</a><nav class="nav" id="primary-nav" aria-label="${tr('主导航','Primary navigation','メインナビゲーション')}">${nav.map(n=>`<a class="${active===n?'on':''}" ${active===n?'aria-current="page"':''} href="${p(l,n)}">${esc(t.nav[n])}</a>`).join('')}</nav><div class="headTools"><select class="lang" aria-label="Language" onchange="location.href=this.value">${LOCALES.map(x=>`<option value="${swapLocale(url.pathname,x)}${switchQuery}" ${x===l?'selected':''}>${localeName[x]}</option>`).join('')}</select><button class="menuButton" type="button" hidden aria-controls="primary-nav" aria-expanded="false" aria-label="${tr('菜单','Menu','メニュー')}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" stroke="currentColor" stroke-width="1.8"><path d="M2 6h20M2 12h20M2 18h20"/></svg></button></div></div></header>
 <script>
 const menu=document.querySelector('.menuButton'), nav=document.getElementById('primary-nav');
 const small=matchMedia('(max-width: 1020px)');
 function setMenu(open){
   menu.hidden=!small.matches;
   menu.setAttribute('aria-expanded',String(open));
   nav.hidden=small.matches&&!open;
 }
 setMenu(false);
 small.addEventListener('change',()=>setMenu(false));
 menu.onclick=()=>{setMenu(nav.hidden);if(!nav.hidden)nav.querySelector('a').focus()};
 document.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&small.matches&&!nav.hidden){setMenu(false);menu.focus()}
 });
 document.querySelector('.top').addEventListener('focusout',event=>{
   if(event.relatedTarget&&!event.currentTarget.contains(event.relatedTarget))setMenu(false);
 });
 document.addEventListener('click',event=>{if(!event.target.closest('.top'))setMenu(false)});
 window.addEventListener('pageshow',()=>setMenu(false));
 </script>
 ${pageBody}
 <footer class="foot"><div class="wrap footGrid"><div><div class="brand footBrand">${brandLogo()}</div><p>${esc(t.footer)}</p><p>${esc(t.rxNotice)}</p></div><div class="footLinks"><div>${['medicines','health','guides','travel'].map(n=>`<a href="${p(l,n)}">${esc(t.nav[n])}</a>`).join('')}</div><div>${['sources','about','inquiry'].map(n=>`<a href="${p(l,n)}">${esc(t.nav[n])}</a>`).join('')}<a href="mailto:${EMAIL}">${EMAIL}</a>${whatsappLink()}${policyLinks}</div></div></div><div class="wrap footBottom"><span>© ${new Date().getUTCFullYear()} TOKYO MEDI</span><span>TOKYO MEDI · ${VERSION}</span></div></footer><script>const readingMedia=matchMedia('(max-width:820px)');function fitReadingMenu(){document.querySelectorAll('.readingMenu').forEach(menu=>menu.open=!readingMedia.matches)}fitReadingMenu();readingMedia.addEventListener('change',fitReadingMenu);document.querySelectorAll('.readingMenu a').forEach(a=>a.addEventListener('click',()=>{if(readingMedia.matches)a.closest('details').open=false}));</script></body></html>`;
}

export function notFoundPage(l,req){
 const tr=(zh,en,ja)=>l==='zh-hans'?zh:l==='ja'?ja:en;
 const title=tr('页面未找到','Page not found','ページが見つかりません');
 return shell(l,req,title,title,'404',`<main><section class="pageHero"><div class="wrap"><div class="eyebrow">404</div><h1>${title}</h1><p>${tr('链接可能已更改，请从资料库查找产品。','The link may have changed. Find the product in our catalogs.','リンクが変更された可能性があります。製品一覧からお探しください。')}</p><div class="sourceButtons"><a class="btn teal" href="${p(l,'medicines')}">${esc(UI[l].nav.medicines)}</a><a class="btn ghost" href="${p(l,'health')}">${esc(UI[l].nav.health)}</a><a class="textLink" href="${p(l)}">${tr('返回首页','Return home','ホームへ')}</a></div></div></section></main>`);
}
export function medicineName(l,m){
 if(l==='ja') return m.productJa||m.ja;
 if(l==='zh-hans') return m.brandEn?`${m.brandEn}｜${m.zh}`:m.zh;
 return m.brandEn?`${m.brandEn} (${m.en})`:m.en;
}
export function medicineProductName(m){return m.productJa||m.ja||m.en;}
function medicineListPrimary(l,m){
 if(l==='zh-hans') return [m.zh,m.brandEn].filter(Boolean).join(' · ');
 if(l==='ja') return m.productJa||m.ja;
 return m.brandEn?[m.brandEn,m.en].filter(Boolean).join(' · '):m.en;
}
function medicineListSecondary(l,m){
 if(l==='zh-hans') return [m.productJa,m.manufacturerJa].filter(Boolean).join(' · ');
 if(l==='ja') return [m.en,m.brandEn,m.manufacturerJa].filter(Boolean).join(' · ');
 return [m.productJa,m.manufacturerJa].filter(Boolean).join(' · ');
}
export function medicineRows(l,items,limit=Infinity){return items.slice(0,limit).map(m=>{
 const photo=medicinePhotos[m.slug];
 const thumb=photo?`<img src="${esc(photo.path)}" loading="lazy" decoding="async" alt="">`:`<span aria-hidden="true" class="referenceMark">TM</span>`;
 return `<a class="medicineRow" href="${p(l,'medicines/'+m.slug)}"><div class="medicineRowThumb">${thumb}</div><div><strong>${esc(medicineListPrimary(l,m))}</strong><small>${esc(medicineListSecondary(l,m))}</small><small class="medicineRowUse">${esc(medicineUse(l,m))}</small></div><span class="area">${esc(labelArea(l,m.area))}</span><span class="rxTag">${esc(m.status)}</span><b>→</b></a>`;
 }).join('');}
export function rxRows(l,items,limit=8){return items.slice(0,limit).map(m=>{
 const photo=medicinePhotos[m.slug];
 const thumb=photo?`<img src="${esc(photo.path)}" loading="lazy" decoding="async" alt="">`:`<span aria-hidden="true" class="referenceMark">TM</span>`;
 return `<a class="rxItem" href="${p(l,'medicines/'+m.slug)}"><div class="rxThumb">${thumb}</div><div><strong>${esc(medicineListPrimary(l,m))}</strong><small>${esc(medicineListSecondary(l,m))}</small><small class="medicineRowUse">${esc(medicineUse(l,m))}</small></div><span class="area">${esc(labelArea(l,m.area))}</span><span class="rxTag">${esc(m.status)}</span><b>→</b></a>`;
 }).join('');}
export function guideTitle(l,g){return g.title[l]||g.title.en} export function guideExcerpt(l,g){return g.excerpt[l]||g.excerpt.en}

export function securityHeaders(extra={}){return {'x-content-type-options':'nosniff','x-frame-options':'SAMEORIGIN','referrer-policy':'strict-origin-when-cross-origin','permissions-policy':'camera=(), microphone=(), geolocation=()','content-security-policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' 'inline-speculation-rules' https://static.cloudflareinsights.com; img-src 'self' data: https://images.unsplash.com; connect-src 'self' https://cloudflareinsights.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self' mailto:",'cross-origin-opener-policy':'same-origin','cross-origin-resource-policy':'same-origin',...extra};}

