/* =====================================================================
   BLUE BUNNY / SECTION — tombol, balon kata, dan catatan.
   Semua teks: CONTENT.bunny. Membuang section: window.BunnySection.destroy()
   ===================================================================== */
window.BunnySection = (() => {
  const B = CONTENT.bunny, sec = $("#bunny"); if (!sec || !B) return null;
  const off = new AbortController(), signal = off.signal, on = (el, ev, fn) => el.addEventListener(ev, fn, { signal });
  const cut = t => t.split(" ").map(w => `<span class="bn-w">${w}</span>`).join(" ");
  sec.innerHTML = `<div class="wrap"><header class="sec-head"><h2>${B.title}</h2><p>${B.sub}</p></header>
    <div class="bn-frame"><i class="bn-glow" aria-hidden="true"></i><div class="bn-world" id="bnWorld"><div class="bn-stage"><canvas class="bn-cv" role="img" aria-label="Kelinci biru kecil"></canvas>
        <div class="bn-say" aria-live="polite"><p></p></div></div>
      <div class="bn-note" hidden><div class="bn-text" tabindex="0" aria-label="Catatan kecil">${B.note.map(p => `<p>${cut(p)}</p>`).join("")}</div><div class="bn-player" role="group" aria-label="Pemutar lagu"></div></div></div></div>
    <div class="bn-picks" role="group" aria-label="Pilih situasi">${B.choices.map((c, i) => `<button type="button" class="bn-pick" data-i="${i}" aria-pressed="false"><span>${c.label}</span></button>`).join("")}</div>
    <div class="bn-more"><button type="button" class="btn bn-read" aria-expanded="false" disabled>${B.noteButton}</button></div></div>`;
  const q = s => $(s, sec), box = q("#bnWorld"), say = q(".bn-say"), note = q(".bn-note"), read = q(".bn-read"), picks = $$(".bn-pick", sec), words = $$(".bn-w", sec);
  const world = new BunnyWorld(q("canvas"), { still: reduce }), sound = BunnySound(q(".bn-player"), B.song, signal);
  let typing = null, isOpen = false;

  /* ---- balon kata ---- */
  function speak(text, spoken) {
    const p = $("p", say); p.className = text ? "" : "bn-sr"; p.textContent = text || spoken || ""; say.classList.toggle("on", !!text);
    if (text && !reduce) animate(say, { scale: [.8, 1], y: [10, 0], opacity: [0, 1], duration: 420, ease: "out(4)" });
  }
  /* ---- pilihan ---- */
  function choose(i) {
    const c = B.choices[i];
    picks.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-pressed", k === i); });
    if (!reduce) animate($("span", picks[i]), { scale: [.92, 1], duration: 420, ease: "out(4)" });
    world.mood(c.mood, c.sign); speak(c.bubble, c.sign && c.sign.join(" "));
    if (read.disabled) { read.disabled = false; read.classList.add("on"); }
  }
  /* ---- catatan ---- */
  const wide = () => matchMedia("(min-width:861px)").matches;
  const place = () => world.setNight(isOpen, isOpen && wide() ? .25 : .5);
  function finish() { typing = null; note.classList.add("done"); picks.forEach(b => { b.classList.remove("on"); b.setAttribute("aria-pressed", false); }); world.mood("believe", B.finalSign); speak("", B.finalSign.join(" ")); }
  function openNote() {
    isOpen = true; note.hidden = false; note.classList.remove("done"); box.classList.add("night"); read.textContent = B.noteClose; read.setAttribute("aria-expanded", true);
    picks.forEach(b => { b.classList.remove("on"); b.setAttribute("aria-pressed", false); }); world.mood("idle"); speak(""); place(); sound.play();
    if (reduce) { words.forEach(w => w.style.opacity = 1); return finish(); }
    box.scrollIntoView({ behavior: "smooth", block: wide() ? "center" : "start" });
    let at = 900; const when = words.map(w => { const t = at; at += 120 + (/[.]$/.test(w.textContent) ? 620 : /,$/.test(w.textContent) ? 300 : 0); return t; });
    words.forEach(w => w.style.opacity = 0);
    animate(note, { opacity: [0, 1], duration: 700, ease: "out(3)" });
    typing = animate(words, { opacity: [0, 1], y: [6, 0], duration: 520, delay: (_, i) => when[i], ease: "out(3)", onComplete: finish });
  }
  function closeNote() {
    if (typing) { typing.pause(); typing = null; } isOpen = false; note.hidden = true; box.classList.remove("night"); read.textContent = B.noteButton; read.setAttribute("aria-expanded", false);
    sound.pause(); world.mood("idle"); speak(""); place();
  }
  picks.forEach((b, i) => on(b, "click", () => choose(i)));
  on(read, "click", () => isOpen ? closeNote() : openNote());
  on(q(".bn-text"), "click", () => { if (typing) typing.complete(); });          // tidak sabar? tap teksnya

  /* ---- hanya hidup saat terlihat ---- */
  let seen = false; const wake = () => { world.run(seen && !document.hidden); box.classList.toggle("live", seen); };
  const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; wake(); }, { rootMargin: "80px" }); io.observe(box);
  const ro = new ResizeObserver(() => { world.resize(); place(); }); ro.observe(q("canvas"));
  on(document, "visibilitychange", wake);
  return { world, sound, destroy() { off.abort(); io.disconnect(); ro.disconnect(); world.run(false); if (typing) typing.pause(); sound.pause(); sec.remove(); } };
})();
