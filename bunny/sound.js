/* =====================================================================
   BLUE BUNNY / SOUND — pemutar lagu catatan. Terdaftar di AudioHub, jadi
   lagu lain otomatis berhenti. Ganti lagu: CONTENT.bunny.song.file
   ===================================================================== */
window.BunnySound = (box, song, signal) => {
  const a = JX.audio("bunny", encodeURI(song.file), song.volume);
  box.innerHTML = `<button type="button" class="bn-pp" aria-label="Putar lagu">${ic("play")}</button>
    <span class="bn-tr"><b>${song.title}</b><small>${song.artist}</small></span>
    <label class="bn-vol">${ic("volume-2")}<input type="range" min="0" max="1" step=".01" value="${song.volume}" aria-label="Volume"></label>
    <span class="bn-prog" aria-hidden="true"><i></i></span><small class="bn-err" role="status"></small>`;
  const pp = $(".bn-pp", box), vol = $("input", box), bar = $(".bn-prog i", box), err = $(".bn-err", box), on = (el, ev, fn) => el.addEventListener(ev, fn, { signal });
  const missing = () => { err.textContent = `Lagu belum bisa diputar: ${song.file}`; };
  const play = () => a.play().catch(e => { if (e.name !== "AbortError") missing(); });      // lanjut dari posisi terakhir, tidak mengulang
  const sync = () => { pp.innerHTML = ic(a.paused ? "play" : "pause"); pp.setAttribute("aria-label", a.paused ? "Putar lagu" : "Jeda lagu"); };
  const tint = () => vol.style.setProperty("--v", vol.value * 100 + "%");
  on(pp, "click", () => a.paused ? play() : a.pause());
  on(vol, "input", () => { a.volume = +vol.value; tint(); });
  on(a, "play", () => { err.textContent = ""; sync(); }); on(a, "pause", sync); on(a, "error", missing);
  on(a, "timeupdate", () => { if (a.duration) bar.style.transform = `scaleX(${a.currentTime / a.duration})`; });
  tint();
  return { play, pause: () => a.pause(), el: a };
};
