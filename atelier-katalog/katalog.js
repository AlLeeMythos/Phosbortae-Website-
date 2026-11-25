'use strict';
const byId = id => document.getElementById(id);
const categorySelect = byId('category');
const search = byId('search');
const results = byId('items');
const more = byId('more');
const dialog = byId('dialog');
for (const name of new Set(kollektion.map(model => model.bereich))) {
  categorySelect.add(new Option(name, name));
}
const escapeText = text => text.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function drawing(model) {
  const metal = /Silber|Stahl|Aluminium|Porzellan/.test(model.material);
  const line = metal ? '#e4e3cf' : '#e8ca89';
  const ink = metal ? '#809c8e' : '#bfa56f';
  return '<svg viewBox="0 0 100 100" aria-label="Formskizze: '+escapeText(model.artikel)+'" role="img"><path d="'+model.pfad+'" fill="none" stroke="'+line+'" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round"/><path d="'+model.detailpfad+'" fill="none" stroke="'+ink+'" stroke-width=".8" stroke-linecap="round"/></svg><img class="formmarke" src="assets/PHOSBORTAE.svg" alt="PHOSBORTAE">';
}
function norm(text) {
  return text.toLocaleLowerCase('de').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
}
let limit = 24;
const searchable = kollektion.map(item => norm(Object.values(item).slice(0,5).join(' ')));
function render() {
  const terms = norm(search.value.trim()).split(/\s+/).filter(Boolean);
  const found = kollektion.filter((model,i) => (!categorySelect.value || model.bereich === categorySelect.value) && terms.every(t => searchable[i].includes(t)));
  byId('result').textContent = found.length+' von '+kollektion.length+' Artikeln';
  results.innerHTML = found.slice(0,limit).map(model => '<article class="item"><figure>'+drawing(model)+'<span>'+model.nr+'</span></figure><div class="info"><small>'+escapeText(model.bereich)+'</small><h3>'+escapeText(model.artikel)+'</h3><p>'+escapeText(model.material)+'</p><button type="button" data-model="'+model.nr+'" aria-label="Entwurf ansehen: '+escapeText(model.artikel)+'">Entwurf ansehen</button></div></article>').join('');
  more.hidden = found.length <= limit;
  byId('empty').hidden = !!found.length;
}
function reset() { limit = 24; render(); }
search.addEventListener('input',reset);
categorySelect.addEventListener('change',reset);
byId('outerLink').addEventListener('click',() => { categorySelect.value='Jacken, Mäntel & Westen'; search.value=''; reset(); byId('sortiment').scrollIntoView(); });
more.addEventListener('click',() => { const previous=limit; limit+=48; render(); results.querySelectorAll('button')[previous]?.focus(); });
function openProduct(model) {
  const ref = model.nr==='004' ? '<p class="note">Archivvergleich · Kette Gegenbogen, Türkis und Champagner</p><img class="refphoto" src="assets/gegenbogen.webp" alt="Archiviertes Bild der Kette Gegenbogen">' : model.nr==='001' ? '<p class="note">Neuer Entwurf nach der Erinnerung an Herz und Mond. Die Identität der früheren Vorlage ist offen.</p>' : '';
  byId('detail').innerHTML='<small>'+model.nr+' · '+escapeText(model.bereich)+'</small><h3 id="detail-title">'+escapeText(model.artikel)+'</h3><figure>'+drawing(model)+'</figure><p><strong>Materialidee</strong><br>'+escapeText(model.material)+'</p><p><strong>Gestaltung</strong><br>'+escapeText(model.entwurf)+'</p>'+ref;
  const accessories={'129':'Basecap Fünfbahn','139':'Bandana Wurzelkreis','147':'Bauchtasche Halbmond'};
  if(accessories[model.nr]) {
    byId('detail').insertAdjacentHTML('beforeend','<p class="note">Materialstudie für Basecap Fünfbahn, Bandana Wurzelkreis und Bauchtasche Halbmond</p><img class="refphoto" src="assets/Accessoires-Formstudie.png" alt="Gemeinsamer Designvorschlag für die drei Accessoires in Grün und Gold">');
  }
  dialog.showModal(); dialog.scrollTop=0;
}
results.addEventListener('click',e=>{ const b=e.target.closest('[data-model]'); if(b) openProduct(kollektion.find(m=>m.nr===b.dataset.model)); });
dialog.addEventListener('click',e=>{if(e.target===dialog && (e.clientX<dialog.getBoundingClientRect().left || e.clientX>dialog.getBoundingClientRect().right || e.clientY<dialog.getBoundingClientRect().top || e.clientY>dialog.getBoundingClientRect().bottom))dialog.close();});
render();

