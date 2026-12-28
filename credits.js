/* =====================================================================
   CREDITS — video background, teks berjalan, musik ending, kalimat penutup
   Pengaturan: CONTENT.creditsContent dan CONTENT.audioConfig.ending
   ===================================================================== */
(() => {
  const CR = CONTENT.creditsContent, AC = CONTENT.audioConfig;
  const sec = $("#credits");
  if (!sec) return;
  sec.innerHTML = `<video class="jx-cbg" muted loop playsinline preload="metadata" aria-hidden="true" src="${CR.video}"></video>
    <div class="jx-cfall" aria-hidden="true"></div><div class="jx-cdim" aria-hidden="true"></div>
    <div class="jx-cview"><div class="jx-croll" id="jxRoll">${CR.lines.map(l =>
      l.t === "gap" ? `<div class="jx-cgap"></div>` : `<p class="jx-cl jx-c-${l.t}">${l.x}</p>`).join("")}</div></div>
    <div class="jx-cfinal" id="jxFinal"><p>${CR.finalLine}</p></div>
    <div class="jx-cctl" id="jxCctl">
      <button id="jxCplay" aria-label="Putar atau jeda ending">${ic("play")}</button>
      <span class="jx-cmeta"><b>${CR.musicTitle}</b><small>${CR.musicArtist}</small></span>
      <label class="jx-vol">${ic("volume-2")}<input id="jxCvol" type="range" min="0" max="1" step=".01" value="${AC.volume}" aria-label="Volume"></label>
      <button id="jxCreplay" aria-label="Putar ulang credits" hidden>${ic("rotate-ccw")}</button>
    </div>
    <button class="btn light jx-cend" data-closebook>Tutup bukunya</button>
    <button class="btn light jx-cstart" id="jxCstart">${CR.startLabel}</button>`;

  const vid = $(".jx-cbg", sec), roll = $("#jxRoll"), view = $(".jx-cview", sec);
  const play = $("#jxCplay"), start = $("#jxCstart"), replayBtn = $("#jxCreplay");
  vid.muted = true;                                          // wajib muted supaya boleh autoplay & tidak ikut Audio Hub
  vid.addEventListener("error", () => vid.remove());        // video belum ada -> pakai gradient

  const song = JX.audio("ending", AC.ending, AC.volume);
  let y = 0, running = false, ended = false, started = false, last = 0, total = 0;
  const syncBtn = () => { play.innerHTML = ic(song.paused ? "play" : "pause"); };
  song.addEventListener("play", () => { syncBtn(); start.classList.add("gone"); }); song.addEventListener("pause", syncBtn);
  song.addEventListener("error", () => toast(`Lagu ending belum ada: ${AC.ending}`));
  $("#jxCvol").addEventListener("input", e => { song.volume = +e.target.value; });

  function measure() { total = view.clientHeight + roll.scrollHeight; }
  function place() { roll.style.transform = `translate3d(0,${view.clientHeight - y}px,0)`; }
  function tick(now) {
    if (!running) return;
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    y += CR.speed * dt; place();
    if (y >= total) finish();
  }
  function finish() {
    running = false; ended = true;
    sec.classList.add("jx-end");                    // background gelap, glow biru, kalimat penutup muncul perlahan
    replayBtn.hidden = false;
  }
  function begin() {
    if (reduce) { sec.classList.add("jx-static", "jx-end"); return; }
    measure(); y = 0; ended = false; started = true; last = 0; sec.classList.remove("jx-end");
    replayBtn.hidden = true; running = true; place(); requestAnimationFrame(tick);
    vid.play && vid.play().catch(() => {});
  }
  function playSong() { song.play().catch(() => { start.classList.remove("gone"); }); }

  start.addEventListener("click", () => { if (!started || ended) begin(); playSong(); });
  play.addEventListener("click", () => {
    if (song.paused) { playSong(); if (started && !ended) { running = true; last = 0; requestAnimationFrame(tick); } else if (!started) begin(); }
    else { song.pause(); running = false; }
  });
  replayBtn.addEventListener("click", () => { song.currentTime = 0; begin(); playSong(); });

  /* Credits mulai jalan saat section terlihat. Musik hanya mulai lewat tombol / tombol play (tidak dipaksa) */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !started) { begin(); }
    if (!e.isIntersecting && running && started && !ended) { /* tetap jalan pelan; tidak mengganggu */ }
  }), { threshold: .55 });
  io.observe(sec);
  addEventListener("resize", () => { if (started) { measure(); place(); } });
})();
