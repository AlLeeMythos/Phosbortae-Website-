const tracks = [...document.querySelectorAll("li details")];
function startTrack(track) {
  track.open = true;
  track.querySelector("audio").play().catch(() => track.querySelector("audio").focus());
}
document.querySelector("#start").addEventListener("click", () => startTrack(tracks[0]));
tracks.forEach((track, i) => {
  const audio = track.querySelector("audio");
  audio.addEventListener("play", () => {
    track.open = true;
    tracks.forEach(other => { if (other !== track) other.querySelector("audio").pause(); });
  });
  audio.addEventListener("ended", () => {
    if (document.querySelector("#folge").checked && tracks[i + 1]) startTrack(tracks[i + 1]);
  });
});
const target = document.getElementById(location.hash.slice(1));
if (target && target.matches("li[id]")) target.querySelector("details").open = true;
