/* =====================================================================
   THE LITTLE RADIO / SECTION — menyatukan kamar, tombol, popup, rahasia.
   Benda baru: gambar di art.js, posisi di scene.js, tombolnya di SPOTS.
   ===================================================================== */
window.LittleRadio = (() => {
  const R = CONTENT.radio, sec = $("#radio"); if (!sec || !R) return null;
  const A = RadioArt, KEYS = ["radio", "gaming", "diary", "collection", "shopping", "window"];
  /* area klik dalam piksel kamar: x, y, lebar, tinggi (1 = 2px layar) */
  const SPOTS = { window: [80, 78, 98, 74], collection: [400, 88, 84, 116], gaming: [303, 139, 84, 50], radio: [84, 157, 45, 34], diary: [152, 160, 26, 32], shopping: [432, 208, 42, 48], star: [266, 64, 30, 32], flower: [129, 157, 22, 34], plush: [382, 204, 32, 30], letter: [162, 243, 26, 22], bunny: [192, 150, 68, 92] };
  const SECRETS = ["star", "flower", "plush", "letter"], found = new Set();
  const ICON = { radio: A.prop.radio(), gaming: A.acc.pad(), diary: A.prop.diary(), collection: A.item.plush(), shopping: A.prop.shopping(), window: A.frame() };
  sec.innerHTML = `<div class="wrap lr-wrap"><header class="sec-head"><h2>${R.title}</h2><p>${R.sub}</p></header>
    <div class="lr-frame"><div class="lr-scroll"><div class="lr-room"><canvas class="lr-px lr-cv" role="img" aria-label="Kamar loteng di atas awan pada malam hari, dengan kelinci biru di tengah"></canvas>
      ${Object.entries(SPOTS).map(([id, [x, y, w, h]]) => `<button type="button" class="lr-spot" data-id="${id}" style="left:${x * 2}px;top:${y * 2}px;width:${w * 2}px;height:${h * 2}px" aria-label="${R.labels[id] || (id === "bunny" ? "Sapa kelinci" : "Sesuatu yang kecil")}">${R.labels[id] ? `<span>${R.labels[id]}</span>` : ""}</button>`).join("")}
      <div class="lr-say" aria-live="polite"><p></p></div></div></div>
      <div class="lr-hud"><span class="lr-count"></span><button type="button" class="lr-music" hidden></button><button type="button" class="lr-sfx"></button></div>
      ${KEYS.map(k => `<div class="lr-panel" data-id="${k}" role="dialog" aria-label="${R[k].title}" inert><header><h3>${R[k].title}</h3><button type="button" class="lr-x" aria-label="Tutup">${ic("x")}</button></header><div class="lr-body"></div></div>`).join("")}
    </div>
    <p class="lr-swipe quiet">${R.swipeHint}</p>
    <div class="lr-dock" role="group" aria-label="Isi kamar">${KEYS.map(k => `<button type="button" data-id="${k}" aria-pressed="false"><i></i><span>${R.labels[k]}</span></button>`).join("")}</div></div>`;
  const q = s => $(s, sec), frame = q(".lr-frame"), scroll = q(".lr-scroll"), say = q(".lr-say"), scene = new RadioScene(q(".lr-cv"), reduce), musicBtn = q(".lr-music"), sfxBtn = q(".lr-sfx");
  scene.props.forEach(o => o.click = o.id in SPOTS);
  $$(".lr-dock button", sec).forEach(b => { const c = ICON[b.dataset.id]; $("i", b).append(RadioPanels.sprite(c, c.width > 60 ? .5 : 1)); });
  let current = null, back = null, seen = false, sayTimer;

  /* ---- musik dan efek suara ---- */
  const onMusic = (paused, ready) => { scene.playing = !paused; musicBtn.hidden = !ready; musicBtn.innerHTML = ic(paused ? "play" : "pause"); musicBtn.setAttribute("aria-label", paused ? "Putar playlist" : "Jeda playlist"); };
  const sfxLabel = () => { sfxBtn.innerHTML = ic("volume-2"); sfxBtn.classList.toggle("off", !RadioSfx.on); sfxBtn.setAttribute("aria-label", "Efek suara"); sfxBtn.setAttribute("aria-pressed", RadioSfx.on); sfxBtn.title = RadioSfx.on ? "Efek suara nyala" : "Efek suara mati"; };
  const count = () => q(".lr-count").textContent = `${found.size} / ${SECRETS.length} ${R.secrets.found}`;
  sfxLabel(); count();

  const panels = Object.fromEntries(KEYS.map(k => { const e = q(`.lr-panel[data-id="${k}"]`); return [k, { e, api: RadioPanels[k]($(".lr-body", e), { onMusic }) || {} }]; }));

  function speak(text, ms = 4200) { clearTimeout(sayTimer); const on = !!text; if (on) { $("p", say).textContent = text; if (!reduce) animate($("p", say), { scale: [.85, 1], y: [8, 0], duration: 340, ease: "out(4)" }); sayTimer = setTimeout(() => speak(""), ms); } say.classList.toggle("on", on); }
  const phone = () => frame.clientWidth < 720;
  const toBunny = smooth => scroll.scrollTo({ left: 452 - (scroll.clientWidth - (current && !phone() ? panels[current].e.offsetWidth + 20 : 0)) / 2, behavior: smooth && !reduce ? "smooth" : "auto" });

  function hide(k) { const { e, api } = panels[k]; e.inert = true; e.classList.remove("on"); if (api.close) api.close(); if (api.live) api.live(false); }
  function open(k, trigger) {
    if (current === k) return close(); if (current) hide(current);
    current = k; back = trigger; const { e, api } = panels[k]; RadioSfx.play("open"); e.inert = false; e.classList.add("on"); $(".lr-body", e).scrollTop = 0;
    if (api.open) api.open(); if (api.live) api.live(seen);
    frame.classList.add("busy"); scene.react(k); speak(R[k].say || ""); toBunny(true); if (phone()) { const r = frame.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) frame.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }
    $$(".lr-dock button", sec).forEach(b => b.setAttribute("aria-pressed", b.dataset.id === k)); $(".lr-x", e).focus({ preventScroll: true });
  }
  function close() { if (!current) return; hide(current); current = null; RadioSfx.play("close"); frame.classList.remove("busy"); scene.react("idle"); speak(""); $$(".lr-dock button", sec).forEach(b => b.setAttribute("aria-pressed", false)); if (back) back.focus({ preventScroll: true }); }

  function secret(id) {
    const [x, y, w, h] = SPOTS[id], fresh = !found.has(id); found.add(id); count(); scene.pop(x + w / 2, y + h / 2); RadioSfx.play(fresh ? "secret" : "tap"); if (id === "star") scene.lampOn = fresh || !scene.lampOn;
    scene.joy(); speak(R.secrets[id], 5200); if (fresh && found.size === SECRETS.length) setTimeout(() => { speak(R.secrets.all, 6000); burstAt(q(".lr-count"), 16, 140); }, 5400);
  }
  let line = 0;
  sec.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; const id = b.dataset.id;
    if (b.classList.contains("lr-x")) return close();
    if (b === sfxBtn) { RadioSfx.toggle(); sfxLabel(); return RadioSfx.play("tap"); }
    if (b === musicBtn) return panels.radio.api.toggle();
    if (KEYS.includes(id)) return open(id, b);
    if (SECRETS.includes(id)) return secret(id);
    if (id === "bunny") { scene.joy(); RadioSfx.play("tap"); speak(R.bunnyLines[line++ % R.bunnyLines.length], 2600); }
  });
  $$(".lr-spot", sec).forEach(b => { const on = () => scene.over(b.dataset.id), off = () => { if (scene.hover === b.dataset.id) scene.over(null); }; b.addEventListener("pointerenter", on); b.addEventListener("focus", on); b.addEventListener("pointerleave", off); b.addEventListener("blur", off); });
  sec.addEventListener("keydown", e => { if (!current) return; if (e.key === "Escape") { e.stopPropagation(); close(); } else if (panels[current].api.key) panels[current].api.key(e); });

  /* ---- hanya hidup saat terlihat ---- */
  const wake = () => { const on = seen && !document.hidden; scene.run(on); if (current && panels[current].api.live) panels[current].api.live(on); };
  let greeted = false; new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; wake(); if (seen && !greeted && document.body.classList.contains("opened")) { greeted = true; setTimeout(() => current || speak(R.greeting), 700); } }, { threshold: .15 }).observe(frame);
  document.addEventListener("visibilitychange", wake);
  let lastW = 0; new ResizeObserver(() => { if (frame.clientWidth === lastW) return; lastW = frame.clientWidth; toBunny(false); if (current && panels[current].api.resize) panels[current].api.resize(); }).observe(frame);
  return { open, close, scene };
})();
