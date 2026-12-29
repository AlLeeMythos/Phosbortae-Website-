/* Restore the previously public PHOSBORTAE legal notice from 18 November 2026. */
(()=>{
const t=(i,arr)=>arr[i]||arr[0];
const titles={
 impressum:['Impressum','Правовая информация','Правова інформація','Legal notice','Aviso legal'],
 datenschutz:['Datenschutz','Конфиденциальность','Конфіденційність','Privacy','Privacidad'],
 kontakt:['Kontakt','Контакт','Контакт','Contact','Contacto']
};
const info='<a href="mailto:info@phosbortae.com">info@phosbortae.com</a>';
const germanNotice=['','Юридическая информация на немецком языке.','Правова інформація німецькою мовою.','Legal information in German.','Información legal en alemán.'];
window.renderPortalLegal=(id,i)=>{
 const heading='<h2>'+t(i,titles[id])+'</h2>';
 if(id==='kontakt')return '<section>'+heading+'<p>PHOSBORTAE</p><p>'+info+'</p></section>';
 const pre=i?'<p>'+germanNotice[i]+'</p>':'';
 let body;
 if(id==='impressum')body='<h3>PHOSBORTAE / Andreas Erpen</h3><p>Störtebekerstr. 34<br>18528 Bergen auf Rügen<br>Deutschland</p><p>Kontakt: '+info+'</p><p>Verantwortlich für journalistisch-redaktionelle Inhalte: Andreas Erpen, Anschrift wie oben.</p>';
 else body='<p>Verantwortlicher: Andreas Erpen, Anschrift und Kontakt wie im <a class="portal-inline-link" href="#impressum">Impressum</a>. Die Hauptwebsite wird über GitHub Pages bereitgestellt. Dabei können technisch erforderliche Verbindungs- und Protokolldaten verarbeitet werden, insbesondere IP-Adresse, Zeitpunkt und aufgerufene Ressource.</p><p>Auf dem Hauptportal werden keine Analyse- oder Marketingcookies eingesetzt. Die Suche und die Einstellungen zur Barrierefreiheit werden im Browser verarbeitet. Das Orakel ist derzeit nicht nutzbar. Musik und PDFs des Hauptportals werden auf der Website bereitgestellt; externe Angebote werden erst beim Öffnen ihrer Links aufgerufen. Für sie gelten die Regeln des jeweiligen Anbieters.</p><p>Bei einer Kontaktaufnahme per E-Mail werden Ihre Angaben zur Bearbeitung Ihrer Anfrage verarbeitet. Im Rahmen der gesetzlichen Voraussetzungen bestehen Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde.</p>';
 return '<section>'+heading+pre+'<div lang="de">'+body+'</div></section>';
};
})();
