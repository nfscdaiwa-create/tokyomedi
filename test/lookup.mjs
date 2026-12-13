import assert from 'node:assert/strict';
import {findMedicines} from '../src/discovery.js';
import {medicines} from '../src/data.js';
import worker from '../src/index.js';
const slugs = q => findMedicines(q,false).map(m=>m.slug);
for(const q of ['5mg','５ ｍｇ','5 毫克','5 ミリグラム','Norvasc 5mg','氨氯地平５ｍｇ']){
  assert.deepEqual(slugs(q),['amlodipine'],q);
}
assert.deepEqual(slugs('EGFR 80 mg'),['osimertinib']);
assert.deepEqual(slugs('Tagrisso 8 mg'),[]);
assert.deepEqual(slugs('0.1%'),['upadacitinib']);
assert.deepEqual(slugs('Tagrisso ８０ｍｇ 40mg'),['osimertinib']);
assert.deepEqual(slugs('7.5 mg'),['tolvaptan','upadacitinib']);
assert.deepEqual(slugs('5 mg 15 mg'),[]);
assert.deepEqual(slugs('0.5 mg'),[]);
assert.deepEqual(slugs('80 mg 5 mg'),[]);
for(const m of medicines){
  for (const term of [m.brandEn,m.en,m.ja,m.zh,m.productJa]) assert(slugs(term).includes(m.slug),term);
  const html=await (await worker.fetch(new Request('https://tokyomedi.com/en/medicines/'+m.slug))).text();
  const links=html.split('class="quickSources">')[1].split('</div>')[0];
  assert(links.includes(m.source));
  if(m.patientSource)assert(links.includes(m.patientSource));
}
console.log('PASS: exact strengths, cross-language names, mixed units and PMDA shortcuts for all medicine records');
