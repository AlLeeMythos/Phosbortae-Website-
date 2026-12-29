(()=>{
'use strict';
const langs=['de','ru','uk','en','es'], pick=(a,l)=>Array.isArray(a)?a[langs.indexOf(l)]||a[0]:a;
const labels={
 start:['Universum','Вселенная','Всесвіт','Universe','Universo'],
 zwischenraum:['Welt 1 – Zwischenraum','Мир 1 – Между мирами','Світ 1 – Між світами','World 1 – In Between','Mundo 1 – Entre mundos'],
 frieden:['Welt 2 – Friedensbrücke','Мир 2 – Мост мира','Світ 2 – Міст миру','World 2 – Bridge of Peace','Mundo 2 – Puente de paz'],
 resonanz:['Welt 3 – Klangraum','Мир 3 – Звуковое пространство','Світ 3 – Звуковий простір','World 3 – Sound Space','Mundo 3 – Espacio sonoro'],
 impressum:['Impressum','Правовая информация','Правова інформація','Legal notice','Aviso legal'],
 datenschutz:['Datenschutz','Конфиденциальность','Конфіденційність','Privacy','Privacidad'],
 kontakt:['Kontakt','Контакт','Контакт','Contact','Contacto'],
 ueber:['Projekt','Проект','Проєкт','Project','Proyecto'],
 bibliothek:['Bibliothek','Библиотека','Бібліотека','Library','Biblioteca'],
 orakel:['Orakel','Оракул','Оракул','Oracle','Oráculo'],
 mitmachen:['Mitmachen / Kontakt','Участие / Контакт','Участь / Контакт','Get involved / Contact','Participa / Contacto'],
 shop:['Shop / Kollektion','Магазин / Коллекция','Магазин / Колекція','Shop / Collection','Tienda / Colección'],
 hilfe:['Hilfe','Помощь','Допомога','Help','Ayuda'],
 music:['Musik','Музыка','Музика','Music','Música'],
 booklet:['Songbooklet','Буклет песни','Буклет пісні','Song booklet','Cuadernillo de canción'],
 resource:['Angebot anderer Einrichtungen','Предложения других организаций','Пропозиції інших установ','Other organisations’ offers','Ofertas de otras entidades'],
 design:['Entwurf','Дизайн','Дизайн','Design','Diseño'],
 pending:['Dieser Inhaltsraum entsteht noch','Раздел ещё создаётся','Розділ ще створюється','This content area is still being developed','Este espacio todavía está en desarrollo'],
 pdf:['PDF / Druckausgabe','PDF / Печатная версия','PDF / Друкована версія','PDF / Print edition','PDF / Versión para imprimir']
};
const ui={
 de:['Suche','Gesamte Website durchsuchen','Suchbegriff eingeben','Schließen','Suche in den öffentlichen Inhalten dieser Website.','Keine passenden Inhalte gefunden.','Treffer','Weitere Treffer'],
 ru:['Поиск','Поиск по всему сайту','Введите запрос','Закрыть','Поиск по общедоступному содержимому сайта.','Ничего не найдено.','Результаты','Ещё результаты'],
 uk:['Пошук','Пошук на всьому сайті','Введіть запит','Закрити','Пошук у відкритому вмісті сайту.','Нічого не знайдено.','Результати','Більше результатів'],
 en:['Search','Search the entire website','Enter a search term','Close','Search public content on this website.','No matching content found.','Results','More results'],
 es:['Buscar','Buscar en todo el sitio web','Introduce un término','Cerrar','Busca en el contenido público del sitio web.','No se encontró contenido.','Resultados','Más resultados']
};
const normalize=s=>String(s??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/ß/g,'ss').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const flatten=v=>Array.isArray(v)?v.flat(Infinity).filter(x=>typeof x==='string').join(' '):typeof v==='string'?v:'';
function buildIndex(lang='de',skySongs=[]){
  const entries=[], text=k=>pick(labels[k],lang);
  const add=(title,href,kind,keywords=[],extra={})=>{
    if(!title||!href)return;
    const context=text(kind)||kind;
    entries.push({title,href,context,terms:normalize([title,context,flatten(keywords)].join(' ')),...extra});
  };
  Object.keys(labels).filter(k=>['start','zwischenraum','frieden','resonanz','ueber','bibliothek','orakel','mitmachen','shop','hilfe','impressum','datenschutz','kontakt'].includes(k))
  .forEach(k=>add(text(k),'#'+k,k,[labels[k],k==='mitmachen'?'info@phosbortae.com E-Mail Mail Kontakt Contact':k==='bibliothek'?'Download Bücher PDF':k==='shop'?'Katalog Kleidung Produkte Collection':[]]));
  const w1=window.zwischenraumDaten||{}, loc=window.zwischenraumLocales||{};
  const rootEntry=entries.find(x=>x.href==='#zwischenraum');
  if(rootEntry)rootEntry.terms=normalize(rootEntry.terms+' '+flatten([w1.welt1?.description||'',Object.values(loc).map(x=>x.world)]));
  const roomBase='welt1/inhaltsraeume',cycle=roomBase+'/5/zyklus1',help='welt1/hilfe';
  const w1ui=k=>({[roomBase]:12,[cycle+'/musik']:13,[cycle+'/songbooklets']:14,[cycle+'/begleitheft']:15,[help]:9,[help+'/einfach']:36})[k];
  const localized=(k,d,l)=>{
    const x=loc[l], num=k.match(/^welt1\/inhaltsraeume\/([1-5])$/);
    if(k==='welt1')return pick(labels.zwischenraum,l);
    if(num&&x)return x.rooms[Number(num[1])-1][0];
    if(k===cycle&&x)return x.cycle;
    const i=w1ui(k);return i!==undefined&&x?x.ui[i]:d.title;
  };
  const roomNum=k=>k.match(/^welt1\/inhaltsraeume\/([1-5])$/)?.[1];
  const resourceStart={[roomBase+'/5']:0,[help+'/einfach']:2,[roomBase+'/1']:6,[roomBase+'/2']:9,[roomBase+'/3']:12,[roomBase+'/4']:15};
  for(const [k,d] of Object.entries(w1)){
    if(k==='welt1')continue;
    const href='#zwischenraum'+k.slice(5),rn=roomNum(k),titles=langs.map(l=>localized(k,d,l));
    const descriptions=[d.description||'',...Object.values(loc).map(x=>rn?x.rooms[Number(rn)-1][1]:'')];
    const children=d.children?.map(([title])=>title)||[];
    const kind=d.kind==='audio'?'music':d.kind==='booklet'?'booklet':'zwischenraum';
    let extras=[titles,descriptions,children];
    if(k===help)extras.push(['112','116 123','116123','116 117','116117','0800 111 0 111','TelefonSeelsorge','Suizid Hilfe Krise Notfall','suicide help emergency','помощь кризис','допомога криза','ayuda crisis']);
    if(d.kind==='audio'||d.kind==='booklet')extras.push(['Die Bleibenden','Zyklus 1',labels[kind]]);
    add(localized(k,d,lang),href,kind,extras,{note:d.kind==='empty'?text('pending'):undefined});
    (d.resources||[]).forEach((r,i)=>{
      const idx=(resourceStart[k]??0)+i, translated=Object.values(loc).map(x=>x.resources[idx]||[]);
      const title=loc[lang]?.resources[idx]?.[0]||r.title;
      add(title,href,'resource',[r.title,r.provider,r.summary,r.kind,translated],{note:r.provider,resource:i});
    });
  }
  for(const [k,articles] of Object.entries(window.worlds||{})){
    if(k==='zwischenraum')continue; // old duplicate data are not displayed in the live route
    articles.forEach((a,i)=>{
      add(pick(a.title,lang),'#'+k,k,[a.title,a.body,a.impuls],{section:i});
      (a.links||[]).forEach((link,j)=>{
        if(link.url?.startsWith('tel:'))return;
        if(!link.url?.startsWith('https://'))return;
        add(pick(link.label,lang),'#'+k,k,[link.label],{section:i,link:j});
      });
    });
  }
  skySongs.forEach((title,i)=>add(title,'#frieden','music',['ONE SKY',labels.frieden],{section:3,song:i+1}));
  for(const book of window.library||[]){
    const href='#bibliothek'+(book.key?'/'+book.key:'');
    add(pick(book.title,lang),href,'bibliothek',[book.title,labels.pdf],{book:book.color});
  }
  for(const row of window.PHOSBORTAE_KATALOG_SEARCH||[]){
    const category=pick(row.category,lang), collection=pick(row.collection,lang);
    add(row.title,'#shop','design',[row.id,row.category,row.collection],{design:row.id,note:[collection,category,row.id].filter(Boolean).join(' · ')});
  }
  return entries;
}
function find(index,query){
  const q=normalize(query);if(!q)return [];
  const exactWorld=q.match(/^(?:welt|world|mundo|мир|світ) ([1-4])$/u);
  if(exactWorld){const href=['#zwischenraum','#frieden','#resonanz'][Number(exactWorld[1])-1];return href?index.filter(r=>r.href===href&&!('section' in r)&&!('design' in r)):[];}
  const tokens=q.split(' ');
  return index.map((r,i)=>{
    const title=normalize(r.title),ctx=normalize(r.context);
    if(!tokens.every(t=>/^\d+$/.test(t)?r.terms.split(' ').includes(t):r.terms.includes(t)))return null;
    const score=(title===q?1000:title.includes(q)?150:0)+tokens.reduce((n,t)=>n+(title.includes(t)?40:ctx.includes(t)?8:1),0)+(r.design?0:1);
    return {r,score,i};
  }).filter(Boolean).sort((a,b)=>b.score-a.score||a.i-b.i).map(x=>x.r);
}
const create=(tag,cls,name)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(name!==undefined)el.textContent=name;return el;};
function focusItem(item){
  if(item.design){if(window.oeffneKatalogEntwurf?.(item.design))return;}
  let target=null;
  const main=document.querySelector('main');
  if(item.song){
    target=[...main.querySelectorAll('[data-song]')].find(x=>x.dataset.song===String(item.song));
  } else if(item.book){
    target=[...main.querySelectorAll('.library-work')].find(x=>[...x.querySelectorAll('a[href]')].some(a=>a.getAttribute('href')===item.book))?.querySelector('h4');
  } else if(item.resource!==undefined){
    target=main.querySelectorAll('.w1-resource')[item.resource]?.querySelector('a');
  } else if(item.section!==undefined){
    const sec=main.querySelectorAll('.read > section')[item.section];
    if(sec){target=item.link!==undefined?sec.querySelectorAll('a')[item.link]:sec.querySelector('summary,h2');}
  }
  if(!target){main?.focus({preventScroll:true});return;}
  for(let parent=target.parentElement;parent&&parent!==main;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
  if(!target.matches('a,button,summary,[tabindex]'))target.tabIndex=-1;
  target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:'instant'});
}
window.PortalSuche={buildIndex,find};
window.renderPortalSuche=(tools,id,lang,skySongs=[])=>{
  if(!tools||tools.querySelector('.pb-search-trigger'))return;
  const L=ui[lang]||ui.de, trigger=create('button','pb-search-trigger');
  trigger.type='button';trigger.title=L[0];trigger.setAttribute('aria-label',L[0]);trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');
  trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.8"/><path stroke-linecap="round" d="m16 16 6 6"/></svg>';
  const shell=create('div','pb-search-shell');shell.append(trigger);
  const dialog=create('dialog','pb-search-dialog');dialog.id='pb-search-dialog';dialog.setAttribute('aria-labelledby','pb-search-title');trigger.setAttribute('aria-controls',dialog.id);
  const title=create('h2','pb-search-title',L[1]);title.id='pb-search-title';
  const close=create('button','pb-search-close','×');close.type='button';close.setAttribute('aria-label',L[3]);close.title=L[3];
  const head=create('div','pb-search-head');head.append(title,close);
  const label=create('label','pb-search-label',L[2]);label.htmlFor='pb-search-input';
  const input=create('input','pb-search-input');input.id=label.htmlFor;input.type='search';input.autocomplete='off';input.spellcheck=false;input.maxLength=160;
  const message=create('p','pb-search-status',L[4]);message.setAttribute('role','status');message.setAttribute('aria-live','polite');
  const list=create('ul','pb-search-results');
  const more=create('button','pb-search-more',L[7]);more.type='button';more.hidden=true;
  dialog.append(head,label,input,message,list,more);shell.append(dialog);
  const globe=tools.querySelector('.pb-language');if(globe)globe.after(shell);else tools.prepend(shell);
  const index=buildIndex(lang,skySongs);let found=[],shown=0,going=false;
  function paint(){
    const next=found.slice(shown,shown+12);
    for(const result of next){
      const li=create('li'), a=create('a','pb-search-result');
      a.href=result.href;
      if(result.design){const u=new URL(location.href);u.searchParams.set('shopDesign',result.design);u.hash='#shop';a.href=u.pathname+u.search+u.hash;}
      a.append(create('strong','',result.title),create('span','',result.context+(result.note?' · '+result.note:'')));
      a.addEventListener('click',e=>{
        if(e.button!==0||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
        e.preventDefault();e.stopPropagation();going=true;dialog.close();
        const move=()=>requestAnimationFrame(()=>focusItem(result));
        if(location.hash===result.href)move();
        else if(window.navigatePortal?.(result.href,trigger))move();
        else {window.addEventListener('hashchange',move,{once:true});location.hash=result.href;}
      });
      li.append(a);list.append(li);
    }
    shown+=next.length;more.hidden=shown>=found.length;
  }
  function search(){
    found=find(index,input.value);shown=0;list.replaceChildren();
    message.textContent=normalize(input.value)?(found.length?L[6]+': '+found.length:L[5]):L[4];
    paint();
  }
  input.addEventListener('input',search);
  input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){const a=list.querySelector('a');if(a){e.preventDefault();a.focus();}}else if(e.key==='Enter'){const a=list.querySelector('a');if(a){e.preventDefault();a.click();}}});
  more.addEventListener('click',()=>{const old=shown;paint();list.children[old]?.querySelector('a')?.focus();});
  const clear=()=>{input.value='';found=[];shown=0;list.replaceChildren();more.hidden=true;message.textContent=L[4];};
  trigger.onclick=()=>{going=false;clear();dialog.showModal();trigger.setAttribute('aria-expanded','true');input.focus();};
  close.onclick=()=>dialog.close();
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dialog.close();}},true);
  dialog.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');clear();if(!going&&trigger.isConnected)trigger.focus({preventScroll:true});});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});
};
})();
