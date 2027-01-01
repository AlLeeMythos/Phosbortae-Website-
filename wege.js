(()=>{
const langs=['de','ru','uk','en','es'], $=s=>document.querySelector(s),main=$('main');
const kopf=$('header');
function messeKopf(){
 main.style.setProperty('--kopfhoehe',kopf.getBoundingClientRect().height+'px');
}
if(window.ResizeObserver)new ResizeObserver(messeKopf).observe(kopf);
else window.addEventListener('resize',messeKopf);
let lang=new URLSearchParams(location.search).get('lang')||'de';if(!langs.includes(lang))lang='de';
function keepLanguage(){
 const u=new URL(location.href);
 if((u.searchParams.get('lang')||'de')===lang)return;
 u.searchParams.set('lang',lang);
 try{history.replaceState(history.state,'',u.href)}catch{}
}
let stop=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const t=a=>a[langs.indexOf(lang)],tr=(...a)=>t(a),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const names={impressum:["Impressum","Правовая информация","Правова інформація","Legal notice","Aviso legal"],datenschutz:["Datenschutz","Конфиденциальность","Конфіденційність","Privacy","Privacidad"],kontakt:["Kontakt","Контакт","Контакт","Contact","Contacto"],shop:['Shop','Магазин','Крамниця','Shop','Tienda'],start:['Universum','Вселенная','Всесвіт','Universe','Universo'],zwischenraum:['Zwischenraum','Между мирами','Між світами','In Between','Entre mundos'],frieden:['Friedensbrücke','Мост мира','Міст миру','Bridge of Peace','Puente de paz'],resonanz:['Klangraum','Пространство звука','Простір звуку','Sound Space','Espacio sonoro'],ueber:['Projekt','Проект','Проєкт','Project','Proyecto'],mitmachen:['Mitmachen','Участвовать','Долучитися','Get involved','Participa'],bibliothek:['Bibliothek','Библиотека','Бібліотека','Library','Biblioteca'],orakel:['Orakel','Оракул','Оракул','Oracle','Oráculo'],hilfe:['Hilfe','Помощь','Допомога','Help','Ayuda']};
const ids=['zwischenraum','frieden','resonanz'],captions=[['Eine Welt für ungehörte Sätze','Мир для неуслышанных слов','Світ для непочутих слів','A world for words that go unheard','Un mundo para las palabras que nadie escucha'],['Frieden fördern. Frieden gestalten.','Поддерживать мир. Создавать мир.','Підтримувати мир. Творити мир.','Foster peace. Shape peace.','Fomentar la paz. Construir la paz.']];
const number=n=>tr('Welt ','Мир ','Світ ','World ','Mundo ')+(n+1);
const label=id=>(ids.includes(id)?number(ids.indexOf(id))+' – ':'')+t(names[id]);
const orb=i=>i===3?'<span class="orb new" aria-hidden="true"></span>':'<span class="orb" aria-hidden="true" style="--pos:'+i*50+'%"></span>';
const bookFor=hash=>window.library.find(item=>item.key&&hash==='#bibliothek/'+item.key);
const worldRoute=h=>h==='#zwischenraum'||h.startsWith('#zwischenraum/');
 const route=()=>worldRoute(location.hash)?'zwischenraum':bookFor(location.hash)?'bibliothek':Object.hasOwn(names,location.hash.slice(1))?location.hash.slice(1):'start';
const nav=id=>'<a href="#'+id+'" '+(route()===id?'aria-current="page"':'')+'>'+label(id)+'</a>';
const motto=()=>tr('Wir schaffen ein Universum, das neue Welten hervorbringt.','Мы создаём вселенную, в которой рождаются новые миры.','Ми створюємо всесвіт, у якому народжуються нові світи.','We create a universe that gives rise to new worlds.','Creamos un universo que da origen a nuevos mundos.');
function ext(l){
 let url=esc(l.url),web=url.startsWith('https://'),album=['lichtblick','lichtfrequenz','schmerzlicht'].find(a=>url.endsWith('/'+a));
 return '<a '+(album?'class="album" ':'')+'href="'+url+'" '+(web?'target="_blank" rel="noopener noreferrer"':'')+'>'+(album?'<img class="cover" src="art/'+album+'.webp" alt="">':'')+esc(t(l.label))+(web?' ↗<span class="sr"> ('+tr('neuer Tab','новая вкладка','нова вкладка','new tab','nueva pestaña')+')</span>':'')+'</a>'
}
const songs=['Не стріляй','Дві колискові','Ріка не ділить наші голоси','Я хочу жити','Ще один ранок','A Whole Sky','When the Sirens Learn to Sing','Будуймо ранок'];
function sky(){return '<div class="songs">'+songs.map((s,i)=>'<button type="button" lang="'+([5,6].includes(i)?'en':'uk')+'" aria-pressed="false" data-song="'+(i+1)+'">'+s+'</button>').join('')+'</div><audio controls hidden preload="none"></audio><p role="status"></p>'}
function join(){return '<h2>'+tr('Was möchtest Du beitragen?','Чем ты хочешь поделиться?','Чим ти хочеш поділитися?','What would you like to contribute?','¿Qué te gustaría aportar?')+'</h2><p>'+tr('Vielleicht möchtest Du einen Liedtext übersetzen oder eine Lesung organisieren. Schreib uns, was Du vorhast und wobei Du Unterstützung brauchst.','Может быть, ты хочешь перевести песню или организовать чтение. Напиши нам о своей идее и о том, какая помощь тебе нужна.','Можливо, ти хочеш перекласти пісню або організувати читання. Напиши нам про свій задум і про те, яка допомога тобі потрібна.','You might want to translate a song or organise a reading. Tell us what you have in mind and where you could use a hand.','Quizás quieras traducir una canción u organizar una lectura. Cuéntanos tu idea y qué apoyo necesitas.')+'</p><a href="mailto:info@phosbortae.com?subject='+encodeURIComponent(t(names.mitmachen))+'">info@phosbortae.com</a><p>'+tr('Der Link öffnet Dein Mailprogramm. Du sendest die Nachricht dort selbst.','Ссылка откроет почтовое приложение. Отправь письмо в нём.','Посилання відкриє поштову програму. Надішли лист у ній.','The link opens your email app. Send the message from there.','El enlace abre tu aplicación de correo. Envía el mensaje desde allí.')+'</p>'+
 '<button type="button" id="copy-email">'+tr('E-Mail-Adresse kopieren','Скопировать адрес эл. почты','Скопіювати адресу ел. пошти','Copy email address','Copiar correo electrónico')+'</button>'+
 '<p role="status" id="copy-result"></p><input hidden readonly id="manual-email" aria-label="'+tr('E-Mail-Adresse','Электронная почта','Електронна пошта','Email address','Correo electrónico')+'">'}
document.addEventListener('click',async e=>{
 if(e.target.id!=='copy-email')return;
 const status=$('#copy-result'),field=$('#manual-email');
 const address=$('main a[href^="mailto:"]').textContent.trim();
 field.hidden=true;
 try{
  await navigator.clipboard.writeText(address);
  status.textContent=tr('Adresse kopiert.','Адрес скопирован.','Адресу скопійовано.','Address copied.','Dirección copiada.');
 }catch{
  if(!field.isConnected)return;
  status.textContent=tr('Bitte kopiere die markierte Adresse selbst.','Скопируй выделенный адрес вручную.','Скопіюй виділену адресу вручну.','Please copy the selected address manually.','Copia la dirección seleccionada manualmente.');
  field.value=address;
  field.hidden=false;
  field.focus();
  field.select();
 }
});
function article(a,j,id){
 let title=esc(t(a.title)),body=t(a.body),bodyHtml=esc(body);
 if(id==='ueber'&&a.title[0]==='Wie PHOSBORTAE entstand'){
  const mention=tr('Band 0','том 0','том 0','Volume 0','El volumen 0');
  bodyHtml=bodyHtml.replace(mention,'<a class="portal-inline-link" href="#bibliothek/band-0">'+mention+'</a>');
 }
 let content=(body?'<p>'+bodyHtml+'</p>':'')+(a.links||[]).map(ext).join(' ')+(a.impuls?'<p class="impuls">'+esc(t(a.impuls))+'</p>':'')+(title==='ONE SKY'?sky():'');
 if(j===0&&id==='zwischenraum'){title=t(captions[0]);if(!body.includes(tr('Würde','Достоинство','Гідність','Dignity','Dignidad')))content='<p class="values">'+tr('Würde · Wahrhaftigkeit · Unterstützung · Selbstbestimmung','Достоинство · Искренность · Поддержка · Самоопределение','Гідність · Щирість · Підтримка · Самовизначення','Dignity · Truthfulness · Support · Self-determination','Dignidad · Sinceridad · Apoyo · Autodeterminación')+'</p>'+content}
 if(j===4&&id==='zwischenraum')content+=nav('hilfe');
 const book=window.library.find(item=>item.key&&item.world===id&&item.area===a.title[0]);
 if(book)content+='<div><a data-werk="'+book.key+'" href="#bibliothek/'+book.key+'">'+esc(t(book.title))+' · '+label('bibliothek')+' →</a></div>';
 return '<section>'+((j&&ids.includes(id))?'<details class="area"><summary>'+title+'</summary>'+content+'</details>':'<h2>'+title+'</h2>'+content)+'</section>'
}
const wortmarke='<img class="mini" src="art/PHOSBORTAE.svg" alt="PHOSBORTAE">';
const markenbild='<img alt="" src="art/Wappen.png">'+wortmarke;
const markenlink=(id,klasse,bild)=>'<a class="'+klasse+'" href="#'+id+'" aria-label="PHOSBORTAE · '+esc(label(id))+'">'+bild+'</a>';
const missing=()=>tr('Noch nicht entstanden','Ещё не возник','Ще не виник','Not yet formed','Aún no ha surgido');
const home=()=>{
 const tiles=[...ids,null].map((id,i)=>{
  const title='<span class="welt-titel"><strong>'+number(i)+'</strong> <span class="worldname">'+(id?t(names[id]):missing())+'</span></span>';
  return id?'<a class="planet" href="#'+id+'">'+orb(i)+title+(id==='zwischenraum'?'<span class="values" style="display:block;margin-top:.5em">'+esc(t(captions[0]))+'</span>':'')+'</a>' :'<div class="planet">'+orb(i)+title+'</div>';
 }).join('');
 const intro='<div class="intro"><h1>'+markenlink('ueber','intro-marke',wortmarke)+'</h1><p class="motto">'+motto()+'</p></div>';
 const orakel='<a class="gate orakel-abschluss" href="#orakel"><strong>'+tr('Das Orakel','Оракул','Оракул','The Oracle','El Oráculo')+'</strong><span>'+window.oracleStatus(langs.indexOf(lang))+'</span></a>';
 return '<div class="auftakt">'+intro+orakel+'</div><div class="atlas">'+tiles+'</div>';
};
function returnBar(id){
 const back=tr('Zurück','Назад','Назад','Back','Volver');
 const home=tr('Startseite','Главная','Головна','Home','Inicio');
 return '<div class="return"><a data-zurueck href="#start">← '+back+'</a><a data-startseite href="#start">'+home+'</a></div>';
}
function render(){
 const id=route(),i=ids.indexOf(id),li=langs.indexOf(lang);
 if(main.dataset.page==='zwischenraum')main.querySelectorAll('audio').forEach(a=>a.pause());
 $('audio')?.pause();main.dataset.page=id;document.documentElement.lang=lang;document.title=label(id)+' · PHOSBORTAE';
 $('#skip').textContent=tr('Zum Inhalt','К содержанию','До змісту','Skip to content','Ir al contenido');
 const brand=(cls,img)=>id==='start'?'<span class="'+cls+'">'+img+'</span>':markenlink('start',cls,img);
 $('header').innerHTML=markenlink('start','logo',markenbild)+'<nav>'+(id==='zwischenraum'?['ueber','bibliothek']:['ueber','bibliothek','orakel','mitmachen','shop']).map(nav).join('')+'</nav><div class="tools"><div class="pb-language"><span aria-hidden="true">&#127760; DE · РУ · УК · EN · ES</span><select id="portal-language" aria-label="'+tr('Sprache','Язык','Мова','Language','Idioma')+'">'+langs.map((l,n)=>'<option value="'+l+'" lang="'+l+'" '+(lang===l?'selected':'')+'>'+['Deutsch','Русский','Українська','English','Español'][n]+'</option>').join('')+'</select></div><button class="motion" type="button"></button></div>';
 if(window.renderBarrierefreiheit)window.renderBarrierefreiheit(document.querySelector('header .tools'),id,lang);
 if(window.renderPortalSuche)window.renderPortalSuche(document.querySelector('header .tools'),id,lang,songs);
 const motion=()=>{
  document.body.classList.toggle('still',stop);
  const b=$('.motion'),name=stop?tr('Animation starten','Включить анимацию','Увімкнути анімацію','Start animation','Iniciar animación'):tr('Animation pausieren','Остановить анимацию','Призупинити анімацію','Pause animation','Pausar animación');
  b.innerHTML='<i aria-hidden="true">'+(stop?'▶':'Ⅱ')+'</i> <span>'+name+'</span>';b.title=name;b.setAttribute('aria-label',name);
 };
 motion();$('.motion').onclick=()=>{stop=!stop;motion()};
 $('header select').onchange=e=>{
  const y=scrollY,open=snapshot().open;
  lang=e.target.value;keepLanguage();
  render();reopen(open);$('header select').focus({preventScroll:true});scrollTo({top:y,behavior:'instant'});
 };
 $('footer').innerHTML='<div>'+tr('Für mehr Menschlichkeit.<br>Für die Menschheit.','За человечность.<br>Для человечества.','За людяність.<br>Для людства.','For more humanity.<br>For humankind.','Por más humanidad.<br>Por la humanidad.')+brand('footer-marke',wortmarke)+'<small>'+motto()+'</small></div><nav>'+(id==='start'?'':nav('start'))+(id==='hilfe'?'':nav('hilfe'))+nav('kontakt')+nav('impressum')+nav('datenschutz')+'</nav>';
 $('header nav').setAttribute('aria-label',tr('Hauptnavigation','Основная навигация','Основна навігація','Main navigation','Navegación principal'));
 $('footer nav').setAttribute('aria-label',tr('Fußnavigation','Навигация внизу страницы','Навігація внизу сторінки','Footer navigation','Navegación al pie'));
 if(id==='start'){main.innerHTML=home();messeKopf();return}
 if(id==='shop'){
  main.innerHTML=returnBar(id)+'<section id="katalog"></section>';
  window.zeigeKatalog(document.getElementById('katalog'),li);
  return;
 }
 const content=['impressum','datenschutz','kontakt'].includes(id)?window.renderPortalLegal(id,li):id==='zwischenraum'?'<div id="welt1-inhalt"></div>':id==='bibliothek'?'<h2>'+tr('Downloads','Скачать','Завантаження','Downloads','Descargas')+'</h2>'+renderLibrary(li):id==='orakel'?renderOracle(li):id==='mitmachen'?join():(worlds[id]||[]).map((a,j)=>article(a,j,id)).join('');
 const sideImage=i>=0?orb(i):id==='ueber'?wortmarke:'<img alt="" src="art/'+(id==='orakel'?'orakel':'Wappen')+'.png">';
 main.innerHTML=returnBar(id)+'<div class="layout '+(id==='mitmachen'?'mitmachen-block':'')+'"><div class="side">'+sideImage+'<h1>'+(i<0?label(id):'<span class="welt-titel"><strong>'+number(i)+'</strong> <span class="worldname">'+t(names[id])+'</span></span>')+'</h1>'+(id==='zwischenraum'?nav('hilfe'):'')+'</div><div class="read">'+content+'</div></div>';

 if(id==='zwischenraum'){window.renderZwischenraum(document.getElementById('welt1-inhalt'),lang);messeKopf();return}
 let player=$('audio');if(player){
 const status=player.nextElementSibling;
 document.querySelectorAll('[data-song]').forEach(b=>b.onclick=async()=>{
 if(player.dataset.song===b.dataset.song&&!player.paused){player.pause();return}
 if(player.dataset.song!==b.dataset.song){player.src='art/one-sky/'+b.dataset.song+'.mp3';player.dataset.song=b.dataset.song}
 player.hidden=false;player.setAttribute('aria-label',b.textContent);status.textContent=b.textContent;
 try{await player.play()}catch(e){if(e.name!=='AbortError')status.textContent=tr('Wiedergabe nicht möglich','Не удалось воспроизвести','Не вдалося відтворити','Playback unavailable','No se puede reproducir')}
 });
 for(let event of ['play','pause','ended'])player.addEventListener(event,()=>document.querySelectorAll('[data-song]').forEach(b=>b.setAttribute('aria-pressed',String(!player.paused&&player.dataset.song===b.dataset.song))));
 player.closest('details').ontoggle=e=>{if(!e.target.open)player.pause()}
 }
}
function focusStart(){
 let target=main;
 if(['#zwischenraum','#frieden','#resonanz'].includes(location.hash)){
  target=document.querySelector('.side h1')||main;
  target.tabIndex=-1;
 }else if(route()==='zwischenraum'){
  target=document.querySelector('#welt1-inhalt section h2')||main;
  target.tabIndex=-1;
 }
 target.focus({preventScroll:true});
 scrollTo({top:0,behavior:'instant'});
}
$('#skip').onclick=e=>{e.preventDefault();focusStart()};let lastHash=location.hash;
if('scrollRestoration' in history)history.scrollRestoration='manual';
const anchors=()=>[...document.querySelectorAll('a[href]')];
const details=()=>[...main.querySelectorAll('details')];
function snapshot(){
 return {y:scrollY,focus:anchors().indexOf(document.activeElement),open:details().map((d,i)=>d.open?i:-1).filter(i=>i>=0)};
}
function reopen(open=[]){const items=details();for(const i of open)if(items[i])items[i].open=true}
function remember(anchor){
 const view=snapshot();if(anchor)view.focus=anchors().indexOf(anchor);
 try{history.replaceState({...history.state,portalRoute:route(),view},'')}catch{}
}
function showRoute(){
 const state=history.state||{},id=route();lastHash=location.hash;
 keepLanguage();
 render();
 const view=state.portalRoute===id?state.view:null;
 const book=bookFor(location.hash);
 if(view){
  reopen(view.open);
  const origin=anchors()[view.focus]||main;
  origin.focus({preventScroll:true});
  scrollTo({top:view.y,behavior:'instant'});
  if(origin!==main&&main.contains(origin))origin.scrollIntoView({block:'nearest',behavior:'instant'});
 }else if(book){
  const heading=document.getElementById('werk-'+book.key);
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start',behavior:'instant'});
 }else{
  focusStart();
 }
}
function navigatePortal(href,anchor){
 const id=worldRoute(href)?'zwischenraum':bookFor(href)?'bibliothek':href.slice(1);
 if(!Object.hasOwn(names,id))return false;
 if(href===location.hash||(href==='#start'&&!location.hash)){focusStart();return true}
 const fromHash=location.hash||'#start';
 remember(anchor);
 try{history.pushState({portalRoute:id,portalFrom:route(),portalPreviousHash:fromHash},'',href);showRoute()}
 catch{location.hash=href}
 return true;
}
window.navigatePortal=navigatePortal;
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
 const href=a.getAttribute('href');
 if(!href.startsWith('#')){if(!a.target)remember(a);return}
 const id=worldRoute(href)?'zwischenraum':bookFor(href)?'bibliothek':href.slice(1);
 if(!Object.hasOwn(names,id))return;
 e.preventDefault();
 if(a.hasAttribute('data-zurueck')){
  if(history.state?.portalPreviousHash||history.state?.portalFrom){history.back();return}
  navigatePortal('#start',a);return
 }
 navigatePortal(href,a);
});
window.addEventListener('popstate',showRoute);
window.addEventListener('hashchange',()=>{if(location.hash!==lastHash)showRoute()});
window.addEventListener('pageshow',e=>{if(e.persisted&&history.state?.view)showRoute()});
if(bookFor(location.hash)||(history.state?.portalRoute===route()&&history.state.view))showRoute();else render();
})();
