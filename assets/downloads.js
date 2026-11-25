"use strict";
// Keep genuine PDF links for servers. For direct opening on disk, prepare Blob URLs from
// byte-identical companion scripts, so Edge can save each file on the visitor's own click.
if (location.protocol === "file:") {
  const linksByName = new Map();
  window.offlineProjectPdf = (filename, encoded) => {
    const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    const objectURL = URL.createObjectURL(new Blob([bytes], {type:"application/pdf"}));
    for (const link of linksByName.get(filename) || []) {
      link.dataset.source = link.getAttribute("href");
      link.href = objectURL;
      link.download = filename;
    }
  };
  for (const link of document.querySelectorAll("a[download]")) {
    const address = new URL(link.href);
    const filename = address.pathname.split("/").pop();
    if (!filename.endsWith(".pdf")) continue;
    // Additional historical documents remain real PDF targets for the browser viewer.
    if (["die-bleibenden-begleitbroschuere.pdf","seelenklang-journal.pdf"].includes(filename)) {
      link.removeAttribute("download");
      link.textContent = document.documentElement.lang === "en" ? "Open original PDF" : "Original-PDF öffnen";
      continue;
    }
    if (linksByName.has(filename)) {
      linksByName.get(filename).push(link);
    } else {
      linksByName.set(filename, [link]);
      const script = document.createElement("script");
      script.src = address.href + ".js";
      script.onload = () => script.remove();
      script.onerror = () => script.remove();
      document.head.append(script);
    }
  }
}
