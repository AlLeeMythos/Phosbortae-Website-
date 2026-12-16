function side(id){document.querySelectorAll(".wahl button").forEach(b=>{let k=b.getAttribute("aria-controls");b.setAttribute("aria-pressed",k===id);document.getElementById(k).hidden=k!==id})}
document.querySelectorAll(".wahl button").forEach(b=>b.onclick=()=>side(b.getAttribute("aria-controls")));
function jump(){let item=document.getElementById(location.hash.slice(1));if(item?.matches("li[id]")){side(item.closest("ol").id);item.querySelector("details").open=true;item.scrollIntoView()}}
window.addEventListener("hashchange",jump);jump();
document.getElementById("copy").onclick=async()=>{let u="https://phosbortae.com/weihnacht-licht/",p=document.getElementById("status");try{await navigator.clipboard.writeText(u);p.textContent="Albumlink kopiert."}catch{p.textContent=u}};
const tracks = [...document.querySelectorAll("li details")];
function startTrack(track) {
  side(track.closest("ol").id);track.open = true;
  track.querySelector("audio").play().catch(() => track.querySelector("audio").focus());
}
document.querySelector("#start").addEventListener("click", () => startTrack(tracks[0]));
tracks.forEach((track, i) => {
  const audio = track.querySelector("audio");
  audio.addEventListener("play", () => {
    side(track.closest("ol").id);track.open = true;
    tracks.forEach(other => { if (other !== track) other.querySelector("audio").pause(); });
  });
  audio.addEventListener("ended", () => {
    if (document.querySelector("#folge").checked && tracks[i + 1]) startTrack(tracks[i + 1]);
  });
});
const target = document.getElementById(location.hash.slice(1));
if (target && target.matches("li[id]")) target.querySelector("details").open = true;
const albumURL = "https://phosbortae.com/weihnacht-licht/";
async function kopieren(status) {
  try { await navigator.clipboard.writeText(albumURL); status.textContent = "Albumlink kopiert."; }
  catch { const input=document.createElement("input");input.readOnly=true;input.value=albumURL;input.setAttribute("aria-label","Albumlink zum Kopieren");status.replaceChildren(input);input.select(); }
}
document.getElementById("verschenken").onclick=async()=>{
  if(navigator.share){try{await navigator.share({title:"Weihnacht Licht",url:albumURL});return}catch(e){if(e.name==="AbortError")return}}
  await kopieren(document.getElementById("teilstatus"));
};
document.getElementById("copy").onclick=()=>kopieren(document.getElementById("status"));
function lesenStart(n){if(typeof window.lesen==="function")window.lesen(Number(n));else location.href="liederbuch.pdf"}
document.querySelectorAll("[data-lesen]").forEach(b=>b.onclick=()=>lesenStart(b.dataset.lesen));
document.getElementById("aufschlagen").onclick=()=>lesenStart(document.getElementById("liedwahl").value);
