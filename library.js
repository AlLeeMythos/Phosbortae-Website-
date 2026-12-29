window.library=[
  {
    "world": "ueber",
    "key": "band-0",
    "title": [
      "Band 0 – Der Ursprung · Originalbeitrag",
      "Том 0 – Истоки · Авторский текст",
      "Том 0 – Витоки · Авторський текст",
      "Volume 0 – The Origin · Original text",
      "Volumen 0 – El origen · Texto original"
    ],
    "color": "downloads/band-0.pdf?v=2912k",
    "print": "downloads/band-0-druck.pdf"
  },
  {
    "world": "zwischenraum",
    "key": "die-bleibenden",
    "area": "Die Bleibenden",
    "title": [
      "Die Bleibenden · Begleitbuch",
      "Die Bleibenden · Книга сопровождения",
      "Die Bleibenden · Супровідна книга",
      "Die Bleibenden · Companion book",
      "Die Bleibenden · Libro de acompañamiento"
    ],
    "color": "downloads/die-bleibenden.pdf",
    "print": "downloads/die-bleibenden-druck.pdf"
  },
  {
    "world": "frieden",
    "key": "one-sky",
    "area": "ONE SKY",
    "title": [
      "ONE SKY · Kampagnenblatt",
      "ONE SKY · О кампании",
      "ONE SKY · Про кампанію",
      "ONE SKY · Campaign overview",
      "ONE SKY · Presentación de la campaña"
    ],
    "color": "downloads/one-sky.pdf",
    "print": "downloads/one-sky-druck.pdf"
  },
  {
    "world": "resonanz",
    "key": "seelenklang",
    "area": "SEELENKLANG",
    "title": [
      "Seelenklang · Persönliches Journal",
      "Seelenklang · Личный дневник",
      "Seelenklang · Особистий щоденник",
      "Seelenklang · Personal journal",
      "Seelenklang · Diario personal"
    ],
    "color": "downloads/seelenklang.pdf",
    "print": "downloads/seelenklang-druck.pdf"
  },
  {
    "world": "resonanz",
    "title": [
      "Weihnacht Licht · Liederbuch mit deutschen Übersetzungen",
      "Weihnacht Licht · Песенник с переводами на немецкий",
      "Weihnacht Licht · Пісенник із перекладами німецькою",
      "Weihnacht Licht · Songbook with German translations",
      "Weihnacht Licht · Cancionero con traducciones al alemán"
    ],
    "color": "downloads/weihnacht-licht-lieder.pdf",
    "print": "downloads/weihnacht-licht-lieder-druck.pdf"
  },
  {
    "world": "resonanz",
    "title": [
      "Weihnacht Licht · Begleitheft",
      "Weihnacht Licht · Буклет",
      "Weihnacht Licht · Буклет",
      "Weihnacht Licht · Album booklet",
      "Weihnacht Licht · Cuadernillo del álbum"
    ],
    "color": "downloads/weihnacht-licht-heft.pdf",
    "print": "downloads/weihnacht-licht-heft-druck.pdf"
  },
  {
    "world": "resonanz",
    "title": [
      "Weihnacht Licht · Persönliche Gedanken",
      "Weihnacht Licht · Личные размышления",
      "Weihnacht Licht · Особисті роздуми",
      "Weihnacht Licht · Personal reflections",
      "Weihnacht Licht · Reflexiones personales"
    ],
    "color": "downloads/weihnacht-licht-worte.pdf",
    "print": "downloads/weihnacht-licht-worte-druck.pdf"
  }
];

window.renderLibrary = function (i = 0) {
  const language = ['de','ru','uk','en','es'][i] || 'de';
  const t = (...labels) => labels[i] || labels[0];
  const intro = t(
    'Band 0 erzählt, wie die Idee zu PHOSBORTAE entstand. Alle PDFs sind auf Deutsch. Für jedes Werk gibt es eine Farbausgabe und eine tintensparende Druckausgabe.',
    'В томе 0 рассказывается, как возникла идея PHOSBORTAE. Для каждого издания доступны два PDF на немецком языке — цветной и экономичный для печати.',
    'У томі 0 йдеться про те, як виникла ідея PHOSBORTAE. Кожне видання має дві версії PDF німецькою мовою — кольорову й ощадливу для друку.',
    'Volume 0 tells the story of how the idea for PHOSBORTAE came about. Each German PDF is available in colour and in an ink-saving print edition.',
    'El volumen 0 cuenta cómo nació la idea de PHOSBORTAE. Cada obra está disponible en PDF en alemán, en color y en una versión que ahorra tinta al imprimir.'
  );
  const world = t('Welt','Мир','Світ','World','Mundo');
  const colour = t('In Farbe lesen','Читать в цвете','Читати в кольорі','Read in colour','Leer en color');
  const print = t('Druckausgabe','Для печати','Для друку','Print edition','Versión para imprimir');
  const album = t('Album','Альбом','Альбом','Album','Álbum');
  const count = t('19 Lieder und 3 Ansprachen ergeben 22 Titel.','19 песен и 3 обращения — всего 22 трека.','19 пісень і 3 звернення — разом 22 треки.','19 songs and 3 spoken messages make up the 22 tracks.','19 canciones y 3 mensajes hablados suman 22 pistas.');
  const pack = t('Zum Albumdownload (neuer Tab)','Скачать альбом (новая вкладка)','Завантажити альбом (нова вкладка)','Album download (new tab)','Descarga del álbum (pestaña nueva)');
  const entries = window.library;
  function list(...ids) {
    return '<ul class="library-list">' + ids.map(n => {
      const item = entries[n];
      const name = t(...item.title);
      const short = name.replace(/^Weihnacht Licht · /,'');
      const link = (url, label) => '<a href="'+url+'" hreflang="de" type="application/pdf" aria-label="'+label+' · '+name+' (PDF)">'+label+'</a>';
      const target = item.key ? ' id="werk-'+item.key+'" tabindex="-1"' : '';
      return '<li class="library-work"><h4'+target+'>'+short+'</h4><div class="library-actions">'+link(item.color,colour)+link(item.print,print)+'</div></li>';
    }).join('') + '</ul>';
  }
  const group = (name, body) => '<section class="library-group"><h3>'+name+'</h3>'+body+'</section>';
  const folder = '<details class="library-album"><summary>Weihnacht Licht · '+album+'</summary><p>'+count+'</p>'+list(5,4,6)+'<a class="library-package" href="https://weihnacht-licht.phosbortae.com/#paket" target="_blank" rel="noopener noreferrer">'+pack+'</a></details>';
  return '<div class="library" lang="'+language+'"><p class="library-intro">'+intro+'</p>'+
    group('<img class="mini" style="width:min(14rem,100%);height:auto" src="art/PHOSBORTAE.svg" alt="PHOSBORTAE">',list(0))+
    group(world+' 1 · '+t('Zwischenraum','Между мирами','Між світами','In Between','Entre mundos'),list(1))+
    group(world+' 2 · '+t('Friedensbrücke','Мост мира','Міст миру','Bridge of Peace','Puente de paz'),list(2))+
    group(world+' 3 · '+t('Klangraum','Пространство звука','Простір звуку','Sound Space','Espacio sonoro'),list(3)+folder)+'</div>';
};
