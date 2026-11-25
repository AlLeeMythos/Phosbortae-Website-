"use strict";
(() => {
 const options=[...document.querySelectorAll("[data-picture]")];
 const image=document.querySelector(".mainpic");
 function select(option, updateURL){
   for (const item of options) item.setAttribute("aria-pressed",String(item===option));
   const picture=option.dataset.picture;
   image.src=image.dataset.root+picture+".jpg";
   image.alt=document.querySelector("h1").textContent+" · "+option.dataset.caption;
   document.getElementById("selection").textContent=option.dataset.caption;
   if(updateURL){const url=new URL(location.href);url.searchParams.set("ansicht",picture);history.replaceState(null,"",url);}
   for(const link of document.querySelectorAll(".langs a")){const target=new URL(link.href);target.searchParams.set("ansicht",picture);link.href=target;}
 }
 for(const opt of options)opt.addEventListener("click",()=>select(opt,true));
 const key=new URL(location.href).searchParams.get("ansicht");
 select(options.find(opt=>opt.dataset.picture===key)||options[0],false);
})();
document.querySelector(".print").addEventListener("click",()=>window.print());
