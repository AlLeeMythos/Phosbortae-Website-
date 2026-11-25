"use strict";
const form = document.querySelector("#own");
const english = document.documentElement.lang === "en";
form.addEventListener("submit", event => {
  event.preventDefault();
  const first = form.elements.world;
  if (!first.value.trim()) {
    first.setCustomValidity(english ? "Enter a sentence about your idea." : "Schreib einen Satz über deine Idee.");
    first.reportValidity();
    return;
  }
  const entries = [...form.querySelectorAll("textarea")].filter(field => field.value.trim());
  const title = english ? "My world · PHOSBORTAE" : "Meine Welt · PHOSBORTAE";
  const text = [title, ...entries.map(field => field.labels[0].textContent + "\n" + field.value.trim())].join("\n\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", text, "\n"], {type:"text/plain;charset=utf-8"}));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = english ? "my-world.txt" : "meine-welt.txt";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  document.querySelector("#saved").textContent = english ? "Your sketch is ready to download." : "Deine Skizze steht als Textdatei zum Speichern bereit.";
});
form.elements.world.addEventListener("input", () => form.elements.world.setCustomValidity(""));
