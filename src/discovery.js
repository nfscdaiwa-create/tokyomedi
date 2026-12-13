import {UI,medicines} from './data.js';
import {esc,p,labelArea} from './core.js';
import {medicineUse,medicinePhotos} from './medicine-info.js';
import {medicineDossiers} from './medicine-dossiers.js';
import {normalize,lookup} from '../public/lookup.js';

const copy = l => (zh,en,ja) => l==='zh-hans' ? zh : l==='ja' ? ja : en;
const name = (l,m) => l==='zh-hans' ? m.zh : l==='ja' ? m.ja : m.en;
const aliases = m => [m.en,m.ja,m.zh,m.productJa,m.brandEn,m.manufacturerJa,...(m.alternateProductsJa||[])].join(' ');
const index = medicines.map(m => normalize([
  aliases(m),m.slug,m.area,...['zh-hans','ja','en'].flatMap(l => [medicineUse(l,m),UI[l].filters[m.area]]),
  ...Object.values(medicineDossiers[m.slug]).flatMap(part => Object.values(part))
].join(' ')));
export function findMedicines(q,onlyRx) {
  const match = lookup(q);
  return medicines.filter((m,i) => (!onlyRx || m.status==='Rx') && match(index[i],m.strengths));
}
const icon = path => `<svg width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${path}</svg>`;
const icons = [
 '<path d="M4 12l8-8a5.66 5.66 0 0 1 8 8l-8 8a5.66 5.66 0 0 1-8-8ZM8 8l8 8m-2-9 2-2"/>',
 '<path d="M4 18C1 6 14 7 21 3c0 12-5 18-15 16m-3 3 12-11"/>',
 '<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 0-5-2-10 0zM12 6v14M5 9h4m-4 4h4"/>',
 '<path d="M2 21h20M5 21V4h14v17M9 21v-6h6v6m-3-14v5m-2.5-2.5h5"/>',
 '<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>'
];
export function searchBox(l,q='',area='',onlyRx=false) {
  const tr = copy(l);
  const records = medicines.filter(m=>(!area||m.area===area)&&(!onlyRx||m.status==='Rx'))
    .map(m=>[name(l,m),aliases(m),m.strengths,m.slug,m.brandEn]);
  return `<form class="lookup" role="search" action="${p(l,'medicines')}" method="get" data-picker="${esc(JSON.stringify(records))}">
    ${area?`<input type="hidden" name="area" value="${esc(area)}">`:''}${onlyRx?'<input type="hidden" name="status" value="rx">':''}
    ${icon('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>')}
    <input type="search" name="q" value="${esc(q)}" maxlength="120" autocomplete="off" enterkeyhint="search" spellcheck="false" placeholder="${tr('药名、成分、厂家或规格','Name or strength','販売名・成分・規格')}" aria-label="${esc(UI[l].searchPlaceholder)}">
    <button>${tr('查药','Search','検索')}</button>
    <ul id="name-list" role="listbox" aria-label="${tr('药名匹配','Matching names','候補')}" hidden></ul>
    <span class="srCount" role="status"></span>
  </form><script type="module" src="/suggestions.js"></script>`;
}
export function introduction(l) {
  const tr = copy(l);
  const examples = [tr('氨氯地平','Amlodipine','アムロジピン'),'Tagrisso','EGFR 80 mg'];
  const shortcuts = l==='zh-hans' ? ['药品资料','健康营养','医疗指南','赴日就医','机构询价'] : l==='ja' ? ['医薬品','健康食品','ガイド','医療渡航','機関照会'] : [];
  const gallery = ['dupilumab','lecanemab','empagliflozin'].map(slug=>{
    const m=medicines.find(item=>item.slug===slug), photo=medicinePhotos[slug];
    return `<a class="sample" href="${p(l,'medicines/'+slug)}">
      <img src="${esc(photo.path)}" alt="${esc(m.productJa)}" width="148" height="108" decoding="async">
      <div><span>${esc(labelArea(l,m.area))} · ${esc(m.status)}</span>
        <h3>${esc(name(l,m))}</h3><p>${esc(m.brandEn)} · ${esc(photo.strength)}</p>
        <small>${esc([photo.credit,photo.license].filter(Boolean).join(' / '))}</small>
      </div></a>`;
  }).join('');
  return `<section class="bay"><div class="wrap">
    <div class="folio">TOKYO MEDI &nbsp; / &nbsp; ${tr('日本医药资料','Japan medical reference','日本の医療情報')}</div>
    <h1>${tr('日本药品查询','Japanese medicine lookup','日本の医薬品検索')}</h1>
    <p>${tr('用中文、日文或英文查药名，核对日本药品规格和 PMDA 原文。','Look up names in English, Japanese or Chinese. Check strengths and original PMDA records.','日本語・英語・中国語で医薬品を検索し、規格とPMDAの原文を確認できます。')}</p>
    ${searchBox(l)}
    <div class="examples"><span>${tr('搜索示例','Try','検索例')}</span>${examples.map(x=>`<a href="${p(l,'medicines')}?q=${encodeURIComponent(x)}">${x}</a>`).join('')}</div>
  </div></section>
  <nav class="paths" dir="${['ar','ur'].includes(l)?'rtl':'ltr'}" lang="${l}" aria-label="${esc(UI[l].routeTitle)}"><div class="wrap">
    ${UI[l].routeItems.map(([route,title],i)=>`<a href="${p(l,route)}">${icon(icons[i])}<span>${esc(shortcuts[i]||title)}</span><b aria-hidden="true">↗</b></a>`).join('')}
  </div></nav>
  <section class="showcase wrap"><div class="spread"><h2>${tr('药品资料选览','Inside the directory','医薬品の例')}</h2>
    <a href="${p(l,'medicines')}">${tr('全部药品','All medicines','医薬品一覧')} (${medicines.length}) &nbsp;→</a></div>
    <div class="samples">${gallery}</div>
    <p>${esc(UI[l].rxNotice)}</p>
  </section>`;
}
