(() => {
  "use strict";
  const labels = [
    ["Kollektion","Entwürfe von Jean-Paul","Kategorie","Alle Kategorien","Entwürfe","Zur Übersicht","Originaltitel aus dem deutschen Katalog"],
    ["Коллекция","Эскизы Жан-Поля","Категория","Все категории","Моделей","К обзору","Оригинальные названия из немецкого каталога"],
    ["Колекція","Ескізи Жана-Поля","Категорія","Усі категорії","Моделей","До огляду","Оригінальні назви з німецького каталогу"],
    ["Collection","Designs by Jean-Paul","Category","All categories","designs","Back to overview","Original titles from the German catalogue"],
    ["Colección","Diseños de Jean-Paul","Categoría","Todas las categorías","diseños","Volver al catálogo","Títulos originales del catálogo alemán"]
  ];
  const translated={
    "BOGENSAUM":Array(5).fill("Bogensaum"),
    "INNENLICHT":Array(5).fill("Innenlicht"),
    "PHOS STREETWEAR":Array(5).fill("PHOS Streetwear"),
    "T-SHIRTS":["T-Shirts","Футболки","Футболки","T-shirts","Camisetas"],
    "HOODIES":["Hoodies","Худи","Худі","Hoodies","Sudaderas con capucha"],
    "MARKENKOLLEKTION":["Markenkollektion","Фирменная коллекция","Фірмова колекція","Brand collection","Colección de la marca"]
  };
  const hint={
"INNENLICHT":["Grün außen, Gold im Detail. Beim Öffnen einer Tasche oder in der Bewegung einer Stofffalte wird das Innenlicht sichtbar.","Зелёный снаружи, золотой в деталях. Внутренний свет виден в открытой сумке или в движении складки ткани.","Зелений зовні, золотий у деталях. Внутрішнє світло видно у відкритій сумці або в русі складки тканини.","Green outside, gold in the details. Open a bag or move a fold of fabric to reveal the light inside.","Verde por fuera, dorado en los detalles. Al abrir un bolso o al moverse un pliegue de tela se revela la luz interior."],
"MARKENKOLLEKTION":["Wappen und Schriftzug von PHOSBORTAE auf Kleidung und Alltagsgegenständen.","Герб и надпись PHOSBORTAE на одежде и предметах повседневного обихода.","Герб і напис PHOSBORTAE на одязі та повсякденних речах.","The PHOSBORTAE crest and wordmark on clothing and everyday objects.","El escudo y el nombre de PHOSBORTAE en prendas y objetos cotidianos."],
"BOGENSAUM":["Ein geschwungener Bogen verbindet Schmuck, Stoffe und Keramik.","Плавная дуга объединяет украшения, текстиль и керамику.","Плавна дуга поєднує прикраси, текстиль і кераміку.","A sweeping arc connects jewellery, textiles and ceramics.","Un arco une joyas, tejidos y cerámica."]};
  // Families describe the pictured designs. Each selection uses an existing catalogue ID.
  const families=[
    ["JP-001 JP-002 JP-003 JP-004 JP-005 JP-006 JP-007 JP-008 JP-009 JP-010 JP-011 JP-012","Shirts mit Sprüchen","Футболки с надписями","Футболки з написами","Slogan T-shirts","Camisetas con frases"],
    ["JP-020 JP-013 JP-014 JP-015 JP-016 JP-017 JP-018 JP-019 JP-021 JP-022 JP-023 JP-024","Hoodies mit Rückenprint","Худи с надписью на спине","Худі з написом на спині","Back-print hoodies","Sudaderas con frases en la espalda"],
    ["PB-01 PB-18","Shirts & Tops","Футболки и майки","Футболки й майки","Shirts & tops","Camisetas y tops"],
    ["PB-02 PB-16 PB-17","Hosen & Shorts","Брюки и шорты","Штани й шорти","Trousers & shorts","Pantalones y pantalones cortos"],
    ["PB-05 PB-20 PB-22","Sneaker & Socken","Кроссовки и носки","Кросівки й шкарпетки","Trainers & socks","Zapatillas y calcetines"],
    ["PB-19 PB-21 PB-40","Streetwear-Accessoires","Уличные аксессуары","Вуличні аксесуари","Streetwear accessories","Accesorios urbanos"],
    ["PB-06 PB-12 PB-13 PB-14","Schmuck","Украшения","Прикраси","Jewellery","Joyería"],
    ["PB-08 PB-09 PB-10","Bögen im Stoff","Дуги на ткани","Дуги на тканині","Arcs in fabric","Arcos en la tela"],
    ["PB-11 PB-15","Tasche & Sandale","Сумка и сандалии","Сумка й сандалі","Bag & sandals","Bolso y sandalias"],
    ["PB-33 PB-32","Keramik & Textilien","Керамика и текстиль","Кераміка й текстиль","Ceramics & textiles","Cerámica y textiles"],
    ["PB-24 PB-23 PB-25","Gold im Stoff","Золото в ткани","Золото в тканині","Gold in fabric","Dorado en la tela"],
    ["PB-03 PB-26 PB-27 PB-28","Goldene Details","Золотые детали","Золоті деталі","Gold details","Detalles dorados"],
    ["PB-04 PB-29 PB-30","Taschen & Etuis","Сумки и футляры","Сумки та футляри","Bags & cases","Bolsos y estuches"],
    ["PB-31","Kissen","Подушка","Подушка","Cushion","Cojín"],
    ["PB-34 PB-35 PB-36 PB-37","Zum Tragen","Одежда и аксессуары","Одяг і аксесуари","Wearable designs","Prendas y accesorios"],
    ["PB-38 PB-39 PB-07","Bücher & Kartenetui","Книги и картхолдер","Книги й візитниця","Books & card holder","Libros y tarjetero"]
  ];
  const options=["Entwurf auswählen","Выбрать эскиз","Вибрати ескіз","Select a design","Elegir diseño"];
  const state={category:"",id:null};
  function el(tag,text){
    const node=document.createElement(tag);
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function control(label,action){
    const b=el("button",label);b.type="button";b.onclick=action;return b;
  }
  function picture(row){
    const img=el("img");
    img.alt=row.id+" · "+row.title;img.src="shop/"+row.image;

    return img;
  }
  window.zeigeKatalog=function(host,language){
    const l=labels[language]||labels[0];
    const rows=window.PHOSBORTAE_KATALOG.map(row=>row.id==="JP-002"?{...row,title:"Meine To-do-Liste"}:row);
    const categories=[...new Set(rows.map(r=>r.category))];
    function categoryName(value){return (translated[value]?.[language]) || value}
    const title=el("h1",l[0]),byline=el("p",l[1]);
    byline.className="katalog-byline";
    const filter=el("label",l[2]+" "), select=el("select");
    const all=el("option",l[3]);all.value="";select.append(all);
    for(const c of categories){const opt=el("option",categoryName(c));opt.value=c;select.append(opt)}
    select.value=state.category;filter.append(select);
    const bar=el("div");bar.className="katalog-filter";
    const count=el("span");count.setAttribute("role","status");bar.append(filter,count);
    const gallery=el("div");gallery.className="katalog-raster";
    const detail=el("dialog");detail.className="katalog-detail";detail.setAttribute("aria-label",l[0]);
    const note=el("p",l[6]);
    const availability = [
      "Kollektion – derzeit keine Bestellungen",
      "Коллекция – заказы пока не принимаются",
      "Колекція – замовлення поки не приймаються",
      "Collection – currently not accepting orders",
      "Colección – por ahora no se aceptan pedidos"
    ];
    const notice=el("p",availability[language]);
    notice.className="katalog-byline";
    host.replaceChildren(byline,title,notice);
    if(language!==0)host.append(note);
    const line=el("p");line.className="katalog-hinweis";
    host.append(bar,line,gallery,detail);
    const byId=new Map(rows.map(row=>[row.id,row]));
    const used=new Set();
    const groups=[];
    for(const [ids,...titles] of families){
      const items=ids.split(" ").map(id=>byId.get(id)).filter(row=>row&&!used.has(row.id));
      if(!items.length)continue;
      items.forEach(row=>used.add(row.id));
      groups.push({title:titles[language]||titles[0],items});
    }
    for(const row of rows)if(!used.has(row.id))groups.push({title:row.title,items:[row]});
    let opener;
    function render(){
      const visible=groups.filter(g=>!state.category||g.items[0].category===state.category);
      line.textContent=hint[state.category]?.[language]||"";line.hidden=!line.textContent;
      const total=visible.reduce((n,g)=>n+g.items.length,0);
      count.textContent=[1,2].includes(language)?l[4]+" · "+total:total+" "+l[4];
      gallery.replaceChildren();
      for(const group of visible){
        const row=group.items[0];
        const b=control("",()=>open(group,b));
        b.className="katalog-karte";b.dataset.id=row.id;
        b.setAttribute("aria-haspopup","dialog");
        const meta=el("span",categoryName(row.category));
        const countLabel=group.items.length===1?row.id:[1,2].includes(language)?l[4]+" · "+group.items.length:group.items.length+" "+l[4];
        const label=el("small",countLabel);
        b.append(picture(row),meta,el("strong",group.title),label);
        gallery.append(b);
      }
    }
    function open(group,button){
      opener=button;
      const heading=el("h2",group.title);
      heading.id="katalog-detailname";
      detail.setAttribute("aria-labelledby",heading.id);
      const top=el("div");top.className="katalog-detailkopf";
      const close=control(l[5],()=>detail.close());top.append(close);
      const figure=el("figure");
      const data=el("figcaption");data.setAttribute("aria-live","polite");data.setAttribute("aria-atomic","true");
      const image=picture(group.items[0]);
      figure.append(image,data);
      const variants=el("div");variants.className="katalog-varianten";
      variants.setAttribute("role","group");variants.setAttribute("aria-label",options[language]);
      function choose(row){
        state.id=row.id;
        image.src="shop/"+row.image;image.alt=row.id+" · "+row.title;
        const name=el("strong",row.title);name.lang="de";
        data.replaceChildren(name,el("span",row.id));
        for(const b of variants.children)b.setAttribute("aria-pressed",String(b.dataset.id===row.id));
      }
      for(const row of group.items){
        const b=control("",()=>choose(row));b.dataset.id=row.id;
        b.append(picture(row));b.title=row.id+" · "+row.title;
        variants.append(b);
      }
      detail.replaceChildren(top,heading,figure);
      if(group.items.length>1)detail.append(variants);
      choose(group.items[0]);
      detail.showModal();
      close.focus({preventScroll:true});detail.scrollTop=0;
    }
    detail.addEventListener("close",()=>{
      state.id=null;
      opener?.focus({preventScroll:true});
      opener?.scrollIntoView({block:"nearest",behavior:"instant"});
    });
    select.onchange=()=>{state.category=select.value;state.id=null;render()};
    render();
  };
})();
