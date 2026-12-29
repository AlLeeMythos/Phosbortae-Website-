(()=>{
const data=window.zwischenraumDaten;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=k=>'#zwischenraum'+k.slice('welt1'.length);
const key=()=>location.hash.replace(/^#zwischenraum/,'welt1');
const a=(k,label)=>'<a '+(label==='Achtsam betreten'||label==='Hilfe finden'?'class="ask" style="color:#082318;padding:.74rem 1.4rem;text-decoration:none;margin-top:.4rem" ':'')+'href="'+hash(k)+'">'+esc(label)+'</a>';
const ext=r=>'<li><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+' <span class="sr">(neuer Tab)</span></a><p>'+esc(r.provider)+' · '+esc(r.kind)+'<br>'+esc(r.summary)+'</p></li>';
let large=false,contrast=false;
let lastAudio;
function apply(root){
 root.style.fontSize=large?'1.3rem':'';
 root.style.background=contrast?'#000':'';
 root.style.color=contrast?'#fff':'';
 root.style.padding=contrast?'1rem':'';
 root.querySelectorAll('h2,h3,p,a,button').forEach(el=>{
  el.style.color=contrast?'#fff':'';
  if(el.tagName==='BUTTON'||el.classList.contains('ask'))el.style.background=contrast?'#000':'';if(el.classList.contains('ask')){el.style.color=contrast?'#fff':'#082318';el.style.border=contrast?'1px solid #fff':'';}
 });
 root.querySelector('#w1-large').setAttribute('aria-pressed',String(large));
 root.querySelector('#w1-contrast').setAttribute('aria-pressed',String(contrast));
}
window.renderZwischenraum=(root,lang)=>{
 if(lastAudio){lastAudio.pause();lastAudio=null}
 const k=data[key()]?key():'welt1',n=data[k];
 const rootPage=k==='welt1';
 root.setAttribute('lang','de');
 root.style.overflowWrap='anywhere';
 const parent=k.includes('/')?k.slice(0,k.lastIndexOf('/')):null;
 const translated=lang==='de'?'':{
 en:'The content of this world is currently available in German.',
 es:'El contenido de este mundo está disponible actualmente en alemán.',
 ru:'Содержание этого мира пока доступно на немецком языке.',
 uk:'Зміст цього світу наразі доступний німецькою мовою.'
 }[lang];
 let h=translated?'<p lang="'+lang+'">'+esc(translated)+'</p>':'';
 h+='<section aria-label="Barrierearme Bedienung"><div role="group" aria-label="Darstellung und Vorlesen" style="display:flex;gap:.45rem;flex-wrap:wrap"><button id="w1-large" type="button" aria-pressed="false">Große Schrift</button><button id="w1-contrast" type="button" aria-pressed="false">Kontrast</button><button id="w1-read" type="button">Seite vorlesen</button><button id="w1-stop" type="button" disabled>Vorlesen stoppen</button></div><p role="status" id="w1-status" aria-live="polite"></p>'+a('welt1/hilfe/einfach','Einfach erklärt')+(n.children?.some(([l,d])=>d==='welt1/hilfe')?'':a('welt1/hilfe','Hilfe finden'))+'<audio id="w1-narration" preload="none" hidden></audio></section>';
 if(parent)h+='<div class="return">'+a(parent,'‹ Zurück zu '+data[parent].title)+'</div>';
 h+='<section><h2 tabindex="-1">'+esc(rootPage?n.subtitle:n.title)+'</h2>';
 if(n.description)h+='<p>'+esc(n.description)+'</p>';
 if(n.warning)h+='<aside role="note"><h3>Hinweis</h3><p>'+esc(n.warning)+'</p></aside>';
 if(n.kind==='empty')h+='<p class="values">Dieser Inhaltsraum entsteht gerade. Unsere eigenen Zyklen und Inhalte werden noch entwickelt. Die folgenden Angebote anderer Einrichtungen sind bereits verfügbar.</p>';
 if(n.kind==='audio')h+='<p>Aufnahme '+n.n+'</p><audio controls preload="none" aria-label="'+esc(n.title)+'" src="'+esc(n.file)+'"></audio>';
 if(n.kind==='guide'||n.kind==='booklet')h+='<a href="'+esc(n.file)+'" target="_blank" rel="noopener noreferrer">PDF öffnen <span class="sr">(neuer Tab)</span></a><p>Das PDF ist noch nicht auf volle Barrierefreiheit geprüft.</p>';
 if(n.kind==='help')h+='<p>Unterstützung in Deutschland.</p><dl><dt>Akute Gefahr</dt><dd><a href="tel:112">112</a></dd><dt>TelefonSeelsorge: kostenfrei, anonym, rund um die Uhr</dt><dd><a href="tel:116123">116 123</a> · <a href="tel:08001110111">0800 111 0 111</a> · <a href="tel:08001110222">0800 111 0 222</a></dd><dd><a href="https://www.telefonseelsorge.de/" target="_blank" rel="noopener noreferrer">TelefonSeelsorge</a></dd><dt>Ärztlicher Bereitschaftsdienst (nicht lebensbedrohlich)</dt><dd><a href="tel:116117">116 117</a></dd><dt>Weitere Hilfen vor Ort</dt><dd><a href="https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/notfaelle/psychische-krisen" target="_blank" rel="noopener noreferrer">Anlaufstellen auf gesund.bund.de</a></dd></dl>';
 if(n.kind==='easy')h+='<p>Bist du in großer Gefahr? <a href="tel:112">Ruf 112 an.</a><br>Möchtest du mit jemandem reden? <a href="tel:116123">TelefonSeelsorge: 116 123.</a> Du musst nicht erst etwas aufschreiben oder ein Formular ausfüllen.</p><p>Diese Kurzfassung ist einfach erklärt, aber noch nicht als Leichte Sprache geprüft. Unten findest du geprüfte Leichte-Sprache-Angebote.</p>';
 if(n.children)h+='<ul>'+n.children.map(([label,dest])=>'<li>'+a(dest,label)+(n.topics?.[dest]?'<p>'+esc(n.topics[dest])+'</p>':'')+'</li>').join('')+'</ul>';
 h+='</section>';
 if(n.resources)h+='<section><h2>Angebote anderer Einrichtungen</h2><p>Die Links öffnen die Originalangebote. Informationen ersetzen keine persönliche Beratung.</p><ul>'+n.resources.map(ext).join('')+'</ul></section>';
 h+='<section><p>Künstlerische Orientierung, keine Therapie.</p></section>';
 root.innerHTML=h;
 const voice=root.querySelector('#w1-narration'),status=root.querySelector('#w1-status'),read=root.querySelector('#w1-read'),stop=root.querySelector('#w1-stop');
 lastAudio=voice;
 const stopReading=()=>{voice.pause();voice.removeAttribute('src');voice.load();read.disabled=false;stop.disabled=true};
 root.querySelector('#w1-large').onclick=()=>{large=!large;apply(root)};
 root.querySelector('#w1-contrast').onclick=()=>{contrast=!contrast;apply(root)};
 read.onclick=()=>{root.querySelector('audio[controls]')?.pause();voice.src=n.narration;voice.play().then(()=>{status.textContent='Die Seite wird vorgelesen.';read.disabled=true;stop.disabled=false}).catch(()=>{status.textContent='Vorlesen ist gerade nicht verfügbar. Du kannst die integrierte Vorlesefunktion deines Geräts verwenden.';stopReading()})};
 stop.onclick=()=>{stopReading();status.textContent='Vorlesen beendet.'};
 voice.addEventListener('ended',()=>{stopReading();status.textContent='Vorlesen fertig.'});
 root.querySelector('audio[controls]')?.addEventListener('play',stopReading);
 apply(root);
};
window.addEventListener('hashchange',()=>{if(lastAudio)lastAudio.pause()});
})();