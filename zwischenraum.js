(()=>{
const data=window.zwischenraumDaten, locales=window.zwischenraumLocales;
const de=["Barrierefreiheit","Große Schrift","Hoher Kontrast","Seite vorlesen","Vorlesen stoppen","Vorlesen ist auf diesem Gerät in dieser Sprache nicht verfügbar.","Vorlesen beendet.","Die Seite wird vorgelesen.","Zurück zu","Hilfe finden","Einfach erklärt","Achtsam betreten","Inhaltsräume","Musik","Songbooklets","Begleitheft","Songtext mitlesen","Auf SoundCloud anhören","Songbooklet öffnen (PDF)","Original auf Deutsch","Angebote anderer Einrichtungen","Die Links öffnen die Originalangebote, überwiegend auf Deutsch.","Dieser Inhaltsraum entsteht gerade. Unsere eigenen Zyklen und Inhalte werden noch entwickelt. Die folgenden Angebote anderer Einrichtungen sind bereits verfügbar.","Würde · Wahrhaftigkeit · Unterstützung · Selbstbestimmung","Hinweis","Unterstützung in Deutschland","Akute Gefahr","TelefonSeelsorge: kostenfrei, anonym, rund um die Uhr","Ärztlicher Bereitschaftsdienst (nicht lebensbedrohlich)","Weitere Hilfen vor Ort","Bist du in großer Gefahr? Ruf 112 an. Möchtest du mit jemandem reden? Ruf 116 123 an. Du musst kein Formular ausfüllen.","Diese Kurzfassung ist einfach erklärt, aber noch nicht als Leichte Sprache geprüft. Unten findest du geprüfte Leichte-Sprache-Angebote.","Das PDF ist noch nicht auf volle Barrierefreiheit geprüft.","Hilfe für mich","Ich möchte jemanden unterstützen","Ich trauere nach einem Suizid","Hilfe – einfach erklärt","Original-Songtext","Orientierung und Information","In einem neuen Tab"];
const L=l=>locales[l]||null, T=(l,i)=>L(l)?.ui[i]??de[i];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Reading edition: only familiar structural labels, never studio directions.
// The stored original and every sung line remain unchanged.
function readingLyrics(source){
 const marker=/^(INTRO|OUTRO|VERSE\s+\d+|PRE-(?:HOOK|CHORUS)(?:\s+\d+)?|(?:FINAL\s+)?(?:HOOK|CHORUS)(?:\s+\d+)?|BRIDGE)(?:\s+[-–—·]\s+(?:BOTH|MALE|FEMALE|ALTERNATING))?$/u;
 let out='',lines=[];
 const flush=()=>{if(lines.length){out+='<p>'+esc(lines.join('\n'))+'</p>';lines=[]}};
 for(const line of String(source??'').split(/\r?\n/)){
  const match=marker.exec(line.trim());
  if(match){flush();const tag=match[1];const verse=/^VERSE\s+(\d+)$/.exec(tag);
   const title=verse?'Strophe '+verse[1]:/^(?:FINAL\s+)?(?:HOOK|CHORUS)(?:\s+\d+)?$/.test(tag)?'Refrain':'';
   if(title)out+='<h3 class="w1-stanza-label">'+esc(title)+'</h3>';
  }else if(!line.trim()){flush()}else{lines.push(line)}
 }
 flush();return out;
}
const bookletUrl=url=>String(url).startsWith('art/zwischenraum/booklets/')?url+'?v=2912i':url;
const hash=k=>'#zwischenraum'+k.slice('welt1'.length);
const key=()=>location.hash.replace(/^#zwischenraum/,'welt1');
const rooms='welt1/inhaltsraeume', cycle=rooms+'/5/zyklus1', help='welt1/hilfe', easy=help+'/einfach';
const scArtist='https://soundcloud.com/phosbortae-official/', scAlbum=scArtist+'sets/die-bleibenden', scTracks=['der-anruf-1','warum-blieb-kein-warum-2','keine-schuld-passt-in-einen-satz-3','ich-bin-auch-wutend-auf-dich-4','wir-trauern-nicht-gleich-5','was-sagen-wir-den-kindern-6','der-jahrestag-kennt-meinen-namen-7','der-platz-bleibt-ich-auch-8'];
const scLink=(url,l)=>'<a class="w1-secondary" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(T(l,17))+' <span class="sr">('+esc(T(l,39))+')</span></a>';
const order={[rooms+'/5']:0,[easy]:2,[rooms+'/1']:6,[rooms+'/2']:9,[rooms+'/3']:12,[rooms+'/4']:15};
let large=false,contrast=false,lastAudio=null,activeRoot=null,activeLang='de',speechActive=false;
function title(k,l){
 const d=data[k];if(!d)return '';
 const loc=L(l);
 if(k==='welt1')return loc?loc.world[0]:d.title;
 if(k===rooms)return T(l,12);
 const match=k.match(/^welt1\/inhaltsraeume\/([1-5])$/);
 if(match)return loc?loc.rooms[Number(match[1])-1][0]:d.title;
 if(k===cycle)return loc?loc.cycle:d.title;
 if(k===cycle+'/musik')return T(l,13);
 if(k===cycle+'/songbooklets')return T(l,14);
 if(k===cycle+'/begleitheft')return T(l,15);
 if(k===help)return T(l,9);
 if(k===easy)return T(l,36);
 return d.title;
}
function description(k,l){
 const loc=L(l); const match=k.match(/^welt1\/inhaltsraeume\/([1-5])$/);
 if(match&&loc)return loc.rooms[Number(match[1])-1][1];
 if(k==='welt1'&&loc)return loc.world[2];
 if(k===easy&&loc)return '';return data[k]?.description||'';
}
function childLabel(k,label,dest,l){
 if(k==='welt1'&&dest===rooms)return T(l,11);
 if(dest===help)return T(l,9);
 if(dest===easy)return T(l,36);
 if(k===help||k===easy){
  if(dest===rooms+'/1')return T(l,33);
  if(dest===rooms+'/3')return T(l,34);
  if(dest===rooms+'/5')return T(l,35);
 }
 if(data[dest]?.kind==='audio'||data[dest]?.kind==='booklet')return label;
 return title(dest,l);
}
function a(dest,label,cls=''){return '<a class="'+cls+'" href="'+hash(dest)+'">'+esc(label)+'</a>'}
const resource=(r,k,i,l)=>{
 const pair=L(l)?.resources[(order[k]??0)+i];const label=pair?.[0]||r.title,summary=pair?.[1]||r.summary;
 return '<li class="w1-resource"><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' <span class="sr">('+esc(T(l,39))+')</span></a><p class="w1-meta">'+esc(r.provider)+(l==='de'?' · '+esc(r.kind):'')+'</p><p>'+esc(summary)+'</p></li>';
};
const menuStatus=()=>document.getElementById('pb-access-status');
function localVoice(l){try{return window.SpeechSynthesisUtterance&&window.speechSynthesis?.getVoices().find(v=>v.localService===true&&v.lang.toLowerCase().startsWith(l))||null}catch{return null}}
function storedNarration(){return activeLang==='de'&&activeRoot?.id==='welt1-inhalt'&&lastAudio&&(data[key()]||data.welt1).narration||null}
function readingAvailable(){return !!(activeRoot&&(speechActive||lastAudio&&!lastAudio.paused||storedNarration()||localVoice(activeLang)))}
function syncMenu(){
 const t=document.getElementById('pb-large'),c=document.getElementById('pb-contrast'),read=document.getElementById('pb-read');
 if(t)t.setAttribute('aria-pressed',String(large));if(c)c.setAttribute('aria-pressed',String(contrast));
 if(read){const available=readingAvailable();read.hidden=!available;read.disabled=!available;read.textContent=T(activeLang,(speechActive||lastAudio&&!lastAudio.paused)?4:3)}
}
function toggle(){
 document.documentElement.classList.toggle('pb-large',large);document.documentElement.classList.toggle('pb-contrast',contrast);syncMenu();
}
function stopReading(){
 if(lastAudio){lastAudio.pause();lastAudio.removeAttribute('src');lastAudio.load()}
 if(window.speechSynthesis&&speechActive)window.speechSynthesis.cancel();speechActive=false;syncMenu();
}
function startReading(){
 if(!readingAvailable())return;
 const l=activeLang,s=menuStatus(); if(speechActive||lastAudio&&!lastAudio.paused){stopReading();if(s)s.textContent=T(l,6);return}
 activeRoot.querySelectorAll('audio[controls]').forEach(a=>a.pause());
 if(storedNarration()){
  const n=data[key()]||data.welt1;if(!n.narration)return;
  lastAudio.src=n.narration;lastAudio.play().then(()=>{if(s)s.textContent=T(l,7);syncMenu()}).catch(()=>{if(s)s.textContent=T(l,5);stopReading()});
 }else if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
  const voice=localVoice(l);
  if(!voice){syncMenu();return}
  const u=new SpeechSynthesisUtterance(activeRoot.innerText);u.lang=voice.lang;u.voice=voice;
  u.onend=()=>{speechActive=false;syncMenu();if(s)s.textContent=T(l,6)};u.onerror=()=>{speechActive=false;syncMenu();if(s)s.textContent=T(l,5)};speechActive=true;window.speechSynthesis.speak(u);if(s)s.textContent=T(l,7);syncMenu();
 }else if(s)s.textContent=T(l,5);
}
if(window.speechSynthesis?.addEventListener)window.speechSynthesis.addEventListener('voiceschanged',syncMenu);
window.renderBarrierefreiheit=(tools,id,l)=>{
 stopReading();activeRoot=id==='zwischenraum'?null:document.querySelector('main');activeLang=l;
 const langWrap=tools.querySelector('.pb-language'), select=langWrap?.querySelector('select');
 if(langWrap&&select){
  const hint=langWrap.querySelector('span');if(hint)hint.remove();
  // Retain original select as a programmatic bridge to the existing portal language handler.
  select.hidden=true;
  const trigger=document.createElement('button');trigger.type='button';trigger.className='pb-language-globe';
  trigger.setAttribute('aria-label','Sprache · Язык · Мова · Language · Idioma');trigger.setAttribute('aria-expanded','false');
  trigger.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.3" ry="10"/><path d="M2 12h20M4.6 6.5h14.8M4.6 17.5h14.8"/></svg>';
  const list=document.createElement('div');list.className='pb-language-list';list.hidden=true;list.id='pb-language-list';trigger.setAttribute('aria-controls',list.id);
  for(const opt of select.options){const b=document.createElement('button');b.type='button';b.lang=opt.value;b.textContent=opt.textContent;b.dataset.language=opt.value;if(opt.selected)b.setAttribute('aria-current','true');b.onclick=()=>{select.value=opt.value;select.dispatchEvent(new Event('change'));};list.append(b)}
  function show(open){list.hidden=!open;trigger.setAttribute('aria-expanded',String(open))}
  trigger.onclick=()=>{show(list.hidden);if(!list.hidden)list.querySelector('[aria-current=true]')?.focus()};
  langWrap.addEventListener('keydown',e=>{if(e.key==='Escape'){show(false);trigger.focus()}});
  langWrap.append(trigger,list);
 }
 const oldMotion=tools.querySelector('.motion');
 const shell=document.createElement('details');shell.className='pb-access';
 shell.innerHTML='<summary>'+esc(T(l,0))+'</summary><div class="pb-access-panel"><button type="button" id="pb-large" aria-pressed="false">'+esc(T(l,1))+'</button><button type="button" id="pb-contrast" aria-pressed="false">'+esc(T(l,2))+'</button>'+'<button type="button" id="pb-read" hidden disabled>'+esc(T(l,3))+'</button>'+'<p id="pb-access-status" role="status" aria-live="polite"></p></div>';
 tools.append(shell);
 if(oldMotion)shell.querySelector('.pb-access-panel').insertBefore(oldMotion,shell.querySelector('#pb-access-status'));
 shell.querySelector('#pb-large').onclick=()=>{large=!large;toggle()};
 shell.querySelector('#pb-contrast').onclick=()=>{contrast=!contrast;toggle()};
 const read=shell.querySelector('#pb-read');if(read)read.onclick=startReading;
 shell.addEventListener('toggle',()=>{if(shell.open)syncMenu()});
 shell.addEventListener('keydown',e=>{if(e.key==='Escape'){shell.open=false;shell.querySelector('summary').focus()}});
 toggle();
};
window.renderZwischenraum=(root,l)=>{
 const k=data[key()]?key():'welt1',n=data[k],rootPage=k==='welt1',parent=k.includes('/')?k.slice(0,k.lastIndexOf('/')):null;
 root.setAttribute('lang',l);root.className='w1-content';
 activeRoot=root;activeLang=l;
 let h='';
 if(parent)h+='<div class="w1-back">'+a(parent,'‹ '+T(l,8)+' '+title(parent,l))+'</div>';
 const heading=rootPage?T(l,23):title(k,l);
 h+='<section class="w1-main"><h2 tabindex="-1" class="'+(rootPage?'w1-values':'w1-heading')+'">'+esc(heading)+'</h2>';
 const desc=description(k,l);if(desc)h+='<p class="w1-desc">'+esc(desc)+'</p>';
 if(n.warning)h+='<aside class="w1-note" role="note"><h3>'+esc(T(l,24))+'</h3><p>'+esc(L(l)?.world[3]||n.warning)+'</p></aside>';
 if(n.kind==='empty')h+='<p class="w1-develop">'+esc(T(l,22))+'</p>';
 if(n.kind==='audio'){
   h+='<p class="w1-meta">'+esc(T(l,19))+'</p><audio controls controlslist="nodownload" preload="none" aria-label="'+esc(n.title)+'" src="'+esc(n.file)+'"></audio>';
   h+='<div class="w1-actions">'+scLink(scArtist+scTracks[n.n-1]+'?in=phosbortae-official/sets/die-bleibenden',l)+'<a class="w1-secondary" href="'+esc(bookletUrl(n.booklet))+'" target="_blank" rel="noopener noreferrer">'+esc(T(l,18))+'</a></div>';
   h+='<details class="w1-lyrics"><summary>'+esc(T(l,16))+'</summary><div lang="de" class="w1-songtext">'+readingLyrics(n.lyrics)+'</div></details>';
 }
 if(n.kind==='guide'||n.kind==='booklet')h+='<a class="w1-primary" href="'+esc(bookletUrl(n.file))+'" target="_blank" rel="noopener noreferrer">'+esc(T(l,18))+'</a><p class="w1-meta">'+esc(T(l,19))+' · '+esc(T(l,32))+'</p>';
 if(n.kind==='help')h+='<p>'+esc(T(l,25))+'</p><dl class="w1-contacts"><dt>'+esc(T(l,26))+'</dt><dd><a href="tel:112">112</a></dd><dt>'+esc(T(l,27))+'</dt><dd><a href="tel:116123">116 123</a> · <a href="tel:08001110111">0800 111 0 111</a> · <a href="tel:08001110222">0800 111 0 222</a></dd><dd><a href="https://www.telefonseelsorge.de/" target="_blank" rel="noopener noreferrer">TelefonSeelsorge</a></dd><dt>'+esc(T(l,28))+'</dt><dd><a href="tel:116117">116 117</a></dd><dt>'+esc(T(l,29))+'</dt><dd><a href="https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/notfaelle/psychische-krisen" target="_blank" rel="noopener noreferrer">gesund.bund.de</a></dd></dl>';
 if(n.kind==='easy')h+='<p>'+esc(T(l,30))+'</p><div class="w1-actions"><a href="tel:112">112</a><a href="tel:116123">116 123</a></div><p class="w1-meta">'+esc(T(l,31))+'</p>';
 if(n.children){
  const primary=n.children.filter(([,d])=>d!==help);
  const links=primary.map(([label,dest])=>{
   const text=childLabel(k,label,dest,l),topic=k===rooms?description(dest,l):'';
   const cls=rootPage||k===rooms+'/5'?'w1-primary':k===rooms?'w1-room':'w1-nav';
   const numbered=(k===cycle+'/musik'||k===cycle+'/songbooklets')?text.match(/^(\d{2})[ \t]*[·–-][ \t]*(.+)$/u):null;
   const content=numbered?'<span class="w1-track-number">'+esc(numbered[1])+' ·</span><span class="w1-track-title">'+esc(numbered[2])+'</span>':'<span>'+esc(text)+'</span>';
   return '<li><a class="'+cls+(numbered?' w1-track':'')+'" href="'+hash(dest)+'">'+content+(topic?'<small>'+esc(topic)+'</small>':'')+(rootPage?'':'<span class="w1-chevron" aria-hidden="true">›</span>')+'</a></li>';
  }).join('');
  if(links)h+='<ul class="w1-links">'+links+'</ul>';
 }
 if(k===cycle+'/musik')h+='<div class="w1-actions">'+scLink(scAlbum,l)+'</div>';
 if(k!==help&&k!==easy)h+='<div class="w1-help">'+a(help,T(l,9),'w1-secondary')+'</div>';
 h+='</section>';
 if(n.resources)h+='<section class="w1-resources"><h2>'+esc(T(l,20))+'</h2><p class="w1-meta">'+esc(T(l,21))+'</p><ul>'+n.resources.map((r,i)=>resource(r,k,i,l)).join('')+'</ul></section>';
 h+='<audio id="w1-narration" preload="none" hidden></audio>';
 root.innerHTML=h;lastAudio=root.querySelector('#w1-narration');lastAudio.addEventListener('ended',()=>{stopReading();syncMenu()});
 root.querySelector('audio[controls]')?.addEventListener('play',stopReading);
 const side=document.querySelector('main .side');if(side){side.classList.toggle('w1-side-sub',!rootPage);const sideHelp=side.querySelector('a[href="#hilfe"]');if(sideHelp)sideHelp.remove()}
 syncMenu();
};
})();