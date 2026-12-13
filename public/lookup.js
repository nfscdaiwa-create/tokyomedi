// Use the same matching rules in the Worker and the local name picker.
export function normalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[µμ]/g,'u')
    .replace(/毫克|ミリグラム/g,'mg').replace(/微克/g,'ug')
    .replace(/(\d)\s+(?=mg|mcg|ug|g|ml|iu|%)/g,'$1')
    .replace(/(\d)mcg/g,'$1ug');
}
export function lookup(query) {
  const unit = /\d+(?:\.\d+)?(?:mg|ug|g|ml|iu|%)(?![a-z])/g;
  const requested = [];
  const words = normalize(query).replace(unit, value => {
    requested.push(value);
    return ' ';
  }).split(/[\s,、/·]+/).filter(Boolean);
  return (text, strengths) => {
    const listed = normalize(strengths).match(unit) || [];
    return requested.every(value => listed.includes(value)) && words.every(word => text.includes(word));
  };
}
