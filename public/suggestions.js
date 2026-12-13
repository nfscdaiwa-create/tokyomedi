import {lookup,normalize} from './lookup.js';

for (const form of document.querySelectorAll('[data-picker]')) {
  const field = form.elements.q;
  const list = form.querySelector('[role=listbox]');
  const records = JSON.parse(form.dataset.picker);
  const count = form.querySelector('[role=status]');
  let selected = -1;
  let matches = [];
  field.setAttribute('role','combobox');
  field.setAttribute('aria-autocomplete','list');
  field.setAttribute('aria-controls',list.id);
  function close() {
    selected = -1;
    field.setAttribute('aria-expanded','false');
    field.removeAttribute('aria-activedescendant');
    list.hidden = true;
    count.textContent = '';
  }
  function show() {
    close();
    if (!field.value.trim()) return;
    const match = lookup(field.value);
    matches = records.filter(([name,aliases,strength]) => match(normalize(name+' '+aliases),strength)).slice(0,5);
    if (!matches.length) return;
    list.replaceChildren();
    matches.forEach(([name,aliases,strength,slug,brand],i) => {
      const option = document.createElement('li');
      option.id = list.id+'-'+i;
      option.setAttribute('role','option');
      option.setAttribute('aria-selected','false');
      const label = document.createElement('strong');
      label.textContent = name;
      const subtitle = document.createElement('span');
      subtitle.textContent = brand+' · '+strength;
      option.append(label,subtitle);
      option.addEventListener('mousedown',event => event.preventDefault());
      option.addEventListener('click',() => location.assign(form.action+'/'+slug));
      list.append(option);
    });
    field.setAttribute('aria-expanded','true');
    list.hidden = false;
    count.textContent = list.getAttribute('aria-label')+' '+matches.length;
  }
  close();
  field.addEventListener('input',e => { if (!e.isComposing) show(); });
  field.addEventListener('compositionend',show);
  field.addEventListener('click',show);
  field.addEventListener('keydown',e => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Escape' && !list.hidden) {
      e.preventDefault();
      close();
    } else if (e.key === 'Enter' && selected >= 0) {
      e.preventDefault();
      list.children[selected].click();
    } else if (['ArrowDown','ArrowUp'].includes(e.key)) {
      if (list.hidden) show();
      if (list.hidden) return;
      e.preventDefault();
      const n = matches.length;
      selected = e.key === 'ArrowDown' ? (selected+1)%n : selected <= 0 ? n-1 : selected-1;
      Array.from(list.children).forEach((el,i) => el.setAttribute('aria-selected',String(i===selected)));
      const active = list.children[selected];
      field.setAttribute('aria-activedescendant',active.id);
      active.scrollIntoView({block:'nearest'});
    } else if (e.key === 'Tab') close();
  });
  document.addEventListener('pointerdown',e => { if (!form.contains(e.target)) close(); });
  form.addEventListener('submit',close);
  window.addEventListener('pageshow',close);
}
