"use strict";
const catalog=document.querySelector("#collection");
const pickList=document.querySelector("#picked");
const en=document.documentElement.lang==="en";
const selected=()=>[...catalog.querySelectorAll("input:checked")].map(item=>item.dataset.name || item.labels[0].textContent.trim());
catalog.addEventListener("change",()=>{
  const choices=selected();
  pickList.textContent=choices.length ? choices.join(" · ") : (en?"You have not selected any designs yet.":"Du hast noch keinen Entwurf ausgewählt.");
  catalog.querySelector("button").disabled=choices.length===0;
});
catalog.addEventListener("submit",event=>{
  event.preventDefault();
  const rows=selected();if(!rows.length)return;
  const content=(en?"PHOSBORTAE · My selection":"PHOSBORTAE · Meine Merkliste")+"\n\n"+rows.join("\n");
  const url=URL.createObjectURL(new Blob(["\uFEFF",content],{type:"text/plain;charset=utf-8"}));
  const link=document.createElement("a");link.href=url;link.download=en?"collection-shortlist.txt":"kollektion-merkliste.txt";document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
});
