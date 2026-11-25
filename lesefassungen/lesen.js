"use strict";
const en = new URLSearchParams(location.search).get("lang") === "en";
if (en) {
  document.documentElement.lang="en";
  document.title=document.querySelector("h1").textContent+" · German document · PHOSBORTAE";
  document.querySelectorAll(".sheet[aria-label]").forEach(e=>e.removeAttribute("aria-label"));
  document.querySelectorAll("[data-en]").forEach(item=>{item.textContent=item.dataset.en;item.lang="en";});
  document.querySelectorAll("[data-en-href]").forEach(item=>{item.href=item.dataset.enHref;});
}
const form = document.querySelector(".jump");
if (form) form.addEventListener("submit",event=>{
  event.preventDefault();
  const target=document.getElementById(form.elements.section.value);
  if (target){location.hash=target.id;target.focus();}
});
const fields = [...document.querySelectorAll("textarea")];
const buttons = [...document.querySelectorAll(".save")];
if (fields.length) {
  function checked() {return fields.filter(f=>f.value.trim());}
  document.addEventListener("input",()=>buttons.forEach(b=>b.disabled=!checked().length));
  buttons.forEach(button=>button.addEventListener("click",()=>{
    const answers=checked();
    if (!answers.length) return;
    const text=[document.querySelector("h1").textContent,...answers.map(f=>f.parentElement.firstChild.textContent.trim()+"\n"+f.value.trim())].join("\n\n");
    const blob=URL.createObjectURL(new Blob(["\uFEFF",text,"\n"],{type:"text/plain;charset=utf-8"}));
    const a=document.createElement("a");a.href=blob;a.download=en?"my-notes.txt":"meine-antworten.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(blob),10000);
  }));
}
