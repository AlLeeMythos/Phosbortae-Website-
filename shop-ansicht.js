(() => {
  "use strict";
  // Collection-first navigation over the existing catalogue. IDs, imagery, original titles
  // and draft availability stay intact; the catalogue's internal collection metadata is untouched.
  const text = {
    heading:["Kollektionen","Коллекция","Колекція","Collection","Colección"],
    availability:["Derzeit keine Bestellungen","Коллекция — сейчас заказы не принимаются","Колекція — наразі замовлення не приймаються","Collection - currently not accepting orders","Colección - por ahora no se aceptan pedidos"],
    back:["Alle Kollektionen","Все коллекции","Усі колекції","All collections","Todas las colecciones"],
    category:["Kollektion wählen","Выберите коллекцию","Оберіть колекцію","Choose a collection","Elegir colección"],
    view:["Groß ansehen","Открыть крупно","Відкрити збільшено","View larger","Ver en grande"],
    close:["Schließen","Закрыть","Закрити","Close","Cerrar"],
    closeFull:["Bildansicht schließen","Закрыть просмотр изображения","Закрити перегляд зображення","Close image view","Cerrar la vista de imagen"],
    minus:["Verkleinern","Уменьшить","Зменшити","Zoom out","Alejar"],
    plus:["Vergrößern","Увеличить","Збільшити","Zoom in","Acercar"],
    reset:["Zurücksetzen","Сбросить","Скинути","Reset zoom","Restablecer"],
    zoom:["Zoom","Масштаб","Масштаб","Zoom","Zoom"],
    window:["Bildbereich — bei Vergrößerung verschiebbar","Область изображения — прокрутка при увеличении","Область зображення — прокручування при збільшенні","Image area — scroll when zoomed","Área de imagen — desplazar al ampliar"],
    other:["Weitere Entwürfe","Другие эскизы","Інші ескізи","Other designs","Otros diseños"]
  };
  const idRange=(prefix,a,b)=>Array.from({length:b-a+1},(_,i)=>prefix+String(a+i).padStart(3,"0"));
  const categories=[
    {key:"shirts",name:["T-Shirts, Tops & Hemden","Футболки, топы и рубашки","Футболки, топи та сорочки","T-shirts, tops & shirts","Camisetas, tops y camisas"],ids:[...idRange("JP-",1,12),"PB-01","PB-18","PB-23","PB-34"]},
    {key:"hoodies",name:["Hoodies & Pullover","Худи и свитеры","Худі та светри","Hoodies & jumpers","Sudaderas con capucha y jerséis"],ids:[...idRange("JP-",13,24),"PB-08","PB-09"]},
    {key:"clothing",name:["Hosen, Röcke & Kleider","Брюки, юбки и платья","Штани, спідниці та сукні","Trousers, skirts & dresses","Pantalones, faldas y vestidos"],ids:["PB-02","PB-16","PB-17","PB-10","PB-24","PB-25"]},
    {key:"shoes",name:["Schuhe & Socken","Обувь и носки","Взуття та шкарпетки","Shoes & socks","Calzado y calcetines"],ids:["PB-05","PB-20","PB-22","PB-15","PB-28"]},
    {key:"bags",name:["Taschen & Etuis","Сумки и футляры","Сумки та футляри","Bags & cases","Bolsos y estuches"],ids:["PB-21","PB-11","PB-04","PB-29","PB-30","PB-07","PB-35"]},
    {key:"jewellery",name:["Schmuck","Украшения","Прикраси","Jewellery","Joyería"],ids:["PB-06","PB-12","PB-13","PB-14","PB-37"]},
    {key:"accessories",name:["Accessoires","Аксессуары","Аксесуари","Accessories","Accesorios"],ids:["PB-19","PB-40","PB-03","PB-26","PB-27","PB-36"]},
    {key:"home",name:["Wohnen & Schreiben","Для дома и письма","Для дому та письма","Home & writing","Hogar y escritura"],ids:["PB-31","PB-32","PB-33","PB-38","PB-39"]}
  ];
  // These are the approved creative collection names, independent of the product type.
  const collections=[
    {key:"PHOS STREETWEAR",name:Array(5).fill("PHOS Streetwear")},
    {key:"BOGENSAUM",name:Array(5).fill("Bogensaum")},
    {key:"INNENLICHT",name:Array(5).fill("Innenlicht")},
    {key:"WORTATELIER",name:Array(5).fill("Wortatelier")},
    {key:"MARKENKOLLEKTION",name:["Markenkollektion","Фирменная коллекция","Фірмова колекція","Brand collection","Colección de la marca"]}
  ];
  const collectionKey=row=>["T-SHIRTS","HOODIES"].includes(row.category)?"WORTATELIER":row.category;
  const collectionName=key=>collections.find(c=>c.key===key)?.name||Array(5).fill(key);
  const state={collection:null,anchorId:null};
  const covers={"PHOS STREETWEAR":"PB-01","BOGENSAUM":"PB-08","INNENLICHT":"PB-24","WORTATELIER":"JP-002","MARKENKOLLEKTION":"PB-35"};
  const displayRow=row=>row.id==="JP-002"?{...row,title:"Meine To-do-Liste"}:row;
  const searchCategory=id=>categories.find(g=>g.ids.includes(id))?.name||text.other;
  window.PHOSBORTAE_KATALOG_SEARCH=window.PHOSBORTAE_KATALOG.map(displayRow).map(row=>({id:row.id,title:row.title,category:searchCategory(row.id),collectionKey:collectionKey(row),collection:collectionName(collectionKey(row))}));
  let activeCleanup=null;
  const el=(tag,content)=>{const n=document.createElement(tag);if(content!==undefined)n.textContent=content;return n};
  const button=(label,action)=>{const b=el("button",label);b.type="button";b.addEventListener("click",action);return b};
  function picture(row,decorative=true){
    const img=el("img");
    img.alt=decorative?"":row.title;
    img.src="shop/"+row.image;
    if(decorative){img.loading="lazy";img.decoding="async"}
    return img;
  }
  function urlFor(id){
    const u=new URL(location.href);
    if(id)u.searchParams.set("shopDesign",id);else u.searchParams.delete("shopDesign");
    return u.href;
  }
  const queryDesign=()=>new URLSearchParams(location.search).get("shopDesign");
  window.oeffneKatalogEntwurf=()=>false;
  window.zeigeKatalog=function(host,language){
    activeCleanup?.();
    const l=key=>text[key][language]||text[key][0];
    const translate=a=>a[language]||a[0];
    const rows=window.PHOSBORTAE_KATALOG.map(displayRow);
    const byId=new Map(rows.map(row=>[row.id,row]));
    const used=new Set();
    const groups=categories.map(cat=>{
      const items=cat.ids.map(id=>byId.get(id)).filter(row=>row&&!used.has(row.id));
      items.forEach(row=>used.add(row.id));
      return {...cat,items};
    }).filter(g=>g.items.length);
    const remaining=rows.filter(row=>!used.has(row.id));
    if(remaining.length)groups.push({key:"other",name:text.other,items:remaining});
    const availableCollections=collections.map(c=>({...c,items:rows.filter(r=>collectionKey(r)===c.key)})).filter(c=>c.items.length);
    // Keep an unknown future source collection visible rather than silently losing its designs.
    for(const key of new Set(rows.map(collectionKey))){
      if(!collections.some(c=>c.key===key))availableCollections.push({key,name:collectionName(key),items:rows.filter(r=>collectionKey(r)===key)});
    }
    if(state.collection&&!availableCollections.some(c=>c.key===state.collection))state.collection=null;
    const intro=el("div");intro.className="katalog-einstieg";
    const title=el("h1",l("heading"));
    const notice=el("p",l("availability"));notice.className="katalog-verfuegbarkeit";
    intro.append(title,notice);
    const filter=el("section");filter.className="katalog-filter";
    const filterTitle=el("h2",l("category"));filterTitle.id="katalog-kategorien-titel";
    const chooser=el("div");chooser.className="katalog-kategorien";
    chooser.setAttribute("role","group");chooser.setAttribute("aria-labelledby",filterTitle.id);
    filter.append(filterTitle,chooser);
    const collectionTop=el("div");collectionTop.className="katalog-kollektionkopf";
    const back=button("←  "+l("back"),()=>{const key=state.collection;state.collection=null;render();chooser.querySelector(`[data-collection="${key}"]`)?.focus({preventScroll:true});host.scrollIntoView({block:"start"})});back.className="katalog-zurueck";
    const current=el("h2");current.className="katalog-kollektionsname";current.tabIndex=-1;
    collectionTop.append(back,current);
    const gallery=el("div");gallery.className="katalog-galerie";
    const detail=el("dialog");detail.className="katalog-detail";
    detail.setAttribute("aria-labelledby","katalog-detailname");
    host.replaceChildren(intro,filter,collectionTop,gallery,detail);
    let resizeObserver=null,activeRow=null;
    activeCleanup=()=>{resizeObserver?.disconnect();resizeObserver=null};
    const collectionButton=c=>{
      const b=button("",()=>{state.collection=c.key;render();current.focus({preventScroll:true});current.scrollIntoView({block:"start"})});
      b.dataset.collection=c.key;
      const row=c.items.find(r=>r.id===covers[c.key])||c.items[0];
      const img=picture(row);img.loading="eager";
      const label=el("span",translate(c.name));
      const arrow=el("span","→");arrow.setAttribute("aria-hidden","true");arrow.className="katalog-kollektionpfeil";
      const cap=el("div");cap.className="katalog-kollektionlabel";cap.append(label,arrow);
      b.append(img,cap);return b;
    };
    for(const c of availableCollections)chooser.append(collectionButton(c));
    function findCard(id){return [...gallery.querySelectorAll(".katalog-karte")].find(b=>b.dataset.id===id)}
    function returnFocus(id){
      if(!id)return;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(!host.isConnected||detail.open)return;
        const b=findCard(id);
        if(b){b.focus({preventScroll:true});b.scrollIntoView({block:"nearest",behavior:"auto"})}
        state.anchorId=null;
      }));
    }
    function render(){
      const visible=groups.map(g=>({...g,items:g.items.filter(r=>collectionKey(r)===state.collection)})).filter(g=>g.items.length);
      filter.hidden=!!state.collection;
      collectionTop.hidden=!state.collection;
      gallery.hidden=!state.collection;
      current.textContent=state.collection?translate(collectionName(state.collection)):"";
      for(const b of chooser.children)b.setAttribute("aria-pressed",String(b.dataset.collection===state.collection));
      gallery.replaceChildren();
      for(const g of visible){
        const section=el("section");section.className="katalog-gruppe";
        section.dataset.category=g.key;
        const heading=el("h2",translate(g.name));heading.className="katalog-gruppentitel";
        const grid=el("div");grid.className="katalog-raster";
        for(const row of g.items){
          const card=button("",()=>open(row,card,true));
          card.className="katalog-karte";card.dataset.id=row.id;
          card.setAttribute("aria-haspopup","dialog");
          const name=el("strong",row.title);name.lang="de";
          const meta=el("div");meta.className="katalog-karte-meta";
          const action=el("span",l("view"));action.className="katalog-ansicht-label";
          meta.append(name,action);
          card.append(picture(row),meta);
          grid.append(card);
        }
        section.append(heading,grid);gallery.append(section);
      }
    }
    function closeViewer(){
      if(!detail.open)return;
      const id=activeRow?.id;
      state.anchorId=id;
      activeCleanup();
      detail.close();
      activeRow=null;
      if(id&&queryDesign()===id&&history.state?.shopViewer===id){
        history.back();
      }else{
        try{history.replaceState({...history.state,shopViewer:null},"",urlFor(null))}catch{}
        returnFocus(id);
      }
    }
    detail.addEventListener("cancel",e=>{e.preventDefault();closeViewer()});
    function open(row,opener,push){
      if(!host.isConnected)return false;
      activeCleanup();
      const wasOpen=detail.open;
      activeRow=row;state.anchorId=row.id;
      if(push){
        try{
          const nextState={...history.state,shopViewer:row.id};
          if(wasOpen)history.replaceState(nextState,"",urlFor(row.id));
          else history.pushState(nextState,"",urlFor(row.id));
        }catch{}
      }
      const top=el("div");top.className="katalog-detailkopf";
      const names=el("div");names.className="katalog-detailtitel";
      const heading=el("h2",row.title);heading.id="katalog-detailname";heading.lang="de";
      names.append(heading);
      const close=button(l("close"),closeViewer);close.className="katalog-schliessen";
      close.setAttribute("aria-label",l("closeFull"));
      top.append(names,close);
      const toolbar=el("div");toolbar.className="katalog-zoomleiste";
      toolbar.setAttribute("role","group");toolbar.setAttribute("aria-label",l("zoom"));
      const minus=button("−",()=>change(-1));minus.dataset.zoom="out";minus.setAttribute("aria-label",l("minus"));
      const plus=button("+",()=>change(1));plus.dataset.zoom="in";plus.setAttribute("aria-label",l("plus"));
      const zoomValue=el("span","100%");zoomValue.className="katalog-zoomwert";
      zoomValue.setAttribute("aria-live","polite");zoomValue.setAttribute("aria-atomic","true");
      const reset=button(l("reset"),()=>change(0,true));reset.dataset.zoom="reset";reset.setAttribute("aria-label",l("reset"));
      toolbar.append(minus,zoomValue,plus,reset);
      const viewport=el("div");viewport.className="katalog-bildfenster";viewport.tabIndex=0;
      viewport.setAttribute("role","region");viewport.setAttribute("aria-label",l("window"));
      const stage=el("div");stage.className="katalog-bildbuehne";
      const img=picture(row,false);img.className="katalog-view-image";
      stage.append(img);viewport.append(stage);
      detail.replaceChildren(top,toolbar,viewport);
      const steps=[1,1.5,2,3,4];let index=0;
      function sizeImage(preserve){
        if(!detail.open||!viewport.clientWidth||!viewport.clientHeight)return;
        const x=(viewport.scrollLeft+viewport.clientWidth/2)/Math.max(viewport.scrollWidth,1);
        const y=(viewport.scrollTop+viewport.clientHeight/2)/Math.max(viewport.scrollHeight,1);
        const iw=img.naturalWidth||1,ih=img.naturalHeight||1;
        const fit=Math.min(viewport.clientWidth/iw,viewport.clientHeight/ih);
        const w=Math.max(1,Math.floor(iw*fit*steps[index]));
        const h=Math.max(1,Math.floor(ih*fit*steps[index]));
        img.style.width=w+"px";img.style.height=h+"px";
        stage.style.width=Math.max(w,viewport.clientWidth)+"px";
        stage.style.height=Math.max(h,viewport.clientHeight)+"px";
        viewport.scrollLeft=preserve?Math.max(0,x*viewport.scrollWidth-viewport.clientWidth/2):Math.max(0,(viewport.scrollWidth-viewport.clientWidth)/2);
        viewport.scrollTop=preserve?Math.max(0,y*viewport.scrollHeight-viewport.clientHeight/2):Math.max(0,(viewport.scrollHeight-viewport.clientHeight)/2);
      }
      function change(delta,toReset=false){
        const next=toReset?0:Math.min(steps.length-1,Math.max(0,index+delta));
        if(next===index)return;
        index=next;sizeImage(!toReset);syncZoom();
      }
      function syncZoom(){
        zoomValue.textContent=Math.round(steps[index]*100)+"%";
        minus.disabled=index===0;plus.disabled=index===steps.length-1;reset.disabled=index===0;
      }
      detail.onkeydown=e=>{
        if(e.ctrlKey||e.altKey||e.metaKey)return;
        if(e.key==="+"||e.key==="="){e.preventDefault();change(1)}
        else if(e.key==="-"){e.preventDefault();change(-1)}
        else if(e.key==="0"){e.preventDefault();change(0,true)}
      };
      viewport.addEventListener("wheel",e=>{
        if(!e.ctrlKey)return;e.preventDefault();change(e.deltaY<0?1:-1)
      },{passive:false});
      img.addEventListener("load",()=>sizeImage(false),{once:true});
      if(!wasOpen)detail.showModal();
      syncZoom();sizeImage(false);
      if(window.ResizeObserver){resizeObserver=new ResizeObserver(()=>sizeImage(true));resizeObserver.observe(viewport)}
      close.focus({preventScroll:true});
      return true;
    }
    function openById(id,push){
      if(!host.isConnected||!byId.has(id))return false;
      const row=byId.get(id),key=collectionKey(row);
      if(state.collection!==key){state.collection=key;render()}
      const b=findCard(id);
      return open(row,b,push);
    }
    window.oeffneKatalogEntwurf=id=>openById(String(id),true);
    render();
    const requested=queryDesign();
    if(requested&&byId.has(requested)){
      openById(requested,false);
      // A direct link is a one-time input. Only an internal viewer history entry
      // retains its query until Back/Close so the viewer can be restored by Forward.
      if(history.state?.shopViewer!==requested){
        try{history.replaceState({...history.state,shopViewer:null},"",urlFor(null))}catch{}
      }
    }
    else if(state.anchorId)returnFocus(state.anchorId);
  };
})();
