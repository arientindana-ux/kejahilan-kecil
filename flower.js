/* =====================================================================
   A LITTLE FLOWER FOR YOU — fitur terpisah (semua class/id berawalan "lf")
   Teks & musik diatur di CONFIG.flower (script.js). Berkas ini jangan dihapus.
   Memakai helper dari script.js: $, $$, audio, reduce, rand, toast
   ===================================================================== */
(() => {
  const FL = CONFIG.flower;
  const AUTO = FL.autoplayMusic !== false;   // false = musik tidak putar otomatis

  /* ---------- Pixel art (huruf = warna, titik = kosong) ---------- */
  const PAL = { W: "#FFFFFF", L: "#DCEFFA", B: "#6FAAD8", S: "#A9D6F5", K: "#2d5679", P: "#F7C6D6", G: "#79C79B", Y: "#FFD978" };
  const BUNNY = [
    "....WW..WW....", "....WB..BW....", "....WB..BW....", "....WB..BW....", "....WW..WW....",
    "...WWWWWWWW...", "..WWWWWWWWWW..", "..WWKWWWWKWW..", "..WWWWWWWWWW..", "..WPWWBBWWPW..",
    "...WWWWWWWW...", "....BBBBBB....", "...WWWWWWWW...", "...WWLLLLWW...", "...WWWWWWWW..."
  ];
  const FEET_A = ["...WW....WW..."], FEET_B = ["....WW..WW...."];
  const FLOWER = [
    "..BBB..", ".BBWBB.", "BBWYWBB", ".BBWBB.", "..BBB..", "...G...", "..GG...", "...G...", "...G...", "...G..."
  ];
  const TINY_W = [".W.", "WYW", ".G.", ".G."], TINY_B = [".B.", "BYB", ".G.", ".G."];
  const CLOUD = [
    ".......WWWW.........", ".....WWWWWWWW.......", "..WWWWWWWWWWWWW.....",
    ".WWWWWWWWWWWWWWWW...", "WWWWWWWWWWWWWWWWWW..", ".LLLLLLLLLLLLLLLL..."
  ];
  const STAR = [".W.", "WWW", ".W."];

  function sprite(rows, x = 0, y = 0, cls = "", style = "") {
    let out = "";
    rows.forEach((r, j) => {
      for (let i = 0; i < r.length;) {
        const c = r[i];
        if (c === ".") { i++; continue; }
        let k = i; while (k < r.length && r[k] === c) k++;
        out += `<rect x="${i}" y="${j}" width="${k - i}" height="1" fill="${PAL[c]}"/>`;
        i = k;
      }
    });
    return `<g transform="translate(${x} ${y})" class="${cls}" style="${style}">${out}</g>`;
  }

  function buildScene() {
    let s = `<svg class="lf-svg" viewBox="0 0 160 90" shape-rendering="crispEdges" role="img" aria-label="Kelinci pixel membawa bunga">`;
    [[0, 28, "#BEE0F6"], [28, 20, "#CDE8FA"], [48, 16, "#DDF0FC"], [64, 12, "#EEF8FE"]].forEach(([y, h, c]) => s += `<rect y="${y}" width="160" height="${h}" fill="${c}"/>`);
    [[18, 8], [54, 16], [98, 9], [136, 20], [122, 36], [34, 38]].forEach(([x, y], i) => s += sprite(STAR, x, y, "lf-tw", `animation-delay:${i * .45}s`));
    s += `<g class="lf-cl lf-cl1">${sprite(CLOUD, 0, 12)}</g><g class="lf-cl lf-cl2">${sprite(CLOUD, 0, 30)}</g>`;
    for (let x = 0; x < 160; x += 4) {
      const h = 9 + Math.round(3 * Math.sin(x / 17) + 2 * Math.sin(x / 6.5));
      s += `<rect x="${x}" y="${72 - h}" width="4" height="${h + 1}" fill="#D2ECE0"/>`;
    }
    s += `<rect y="72" width="160" height="18" fill="#BDE8CE"/><rect y="72" width="160" height="2" fill="#D3F0DF"/><rect y="82" width="160" height="8" fill="#A9DBBF"/>`;
    [6, 22, 40, 58, 90, 104, 118, 140, 152].forEach(x => s += `<rect x="${x}" y="76" width="1" height="2" fill="#8FCFAE"/>`);
    [[14, 0], [32, 1], [52, 0], [108, 1], [126, 0], [148, 1]].forEach(([x, k], i) =>
      s += `<g class="lf-sway" style="animation-delay:${i * .4}s">${sprite(k ? TINY_B : TINY_W, x, 68)}</g>`);
    s += `<g class="lf-bunny"><g class="lf-bob">
      ${sprite(BUNNY)}
      <g class="lf-f1">${sprite(FEET_A, 0, 15)}</g><g class="lf-f2">${sprite(FEET_B, 0, 15)}</g>
      <rect class="lf-blink" x="4" y="7" width="1" height="1" fill="#fff"/><rect class="lf-blink" x="9" y="7" width="1" height="1" fill="#fff"/>
      ${sprite(["WW", "WW"], 11, 12)}
      <g class="lf-fl">${sprite(FLOWER)}</g></g></g>`;
    s += `<g class="lf-sps">` + [[84, 44], [94, 54], [76, 38], [98, 40], [70, 48]].map(([x, y], i) => sprite(STAR, x, y, "lf-tw", `animation-delay:${i * .3}s`)).join("") + `</g></svg>`;
    return s;
  }

  /* ---------- Markup popup (dibuat sekali) ---------- */
  const M = FL.music;
  const art = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lfg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d3c5a"/><stop offset="1" stop-color="#5a1f2b"/></linearGradient></defs><rect width="64" height="64" fill="url(#lfg)"/><circle cx="32" cy="32" r="15" fill="none" stroke="#ff6b78" stroke-width="2" opacity=".75"/><path d="M6 35h15l4-10 6 20 5-13 3 3h19" fill="none" stroke="#ff8a94" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const n = FL.paragraphs.length;
  const root = document.createElement("div");
  root.className = "lf-root"; root.id = "lfRoot"; root.hidden = true;
  root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "A Little Flower For You");
  root.innerHTML = `<div class="lf-petals" aria-hidden="true"></div>
    <div class="lf-top"><button class="lf-btn" data-lf="replay">${ic("rotate-ccw")}Replay</button><button class="lf-btn lf-x" data-lf="close" aria-label="Tutup">${ic("x")}</button></div>
    <div class="lf-wrap"><div class="lf-grid">
      <div class="lf-stagebox"><div class="lf-scene">${buildScene()}</div><div class="lf-label">${FL.label}</div><button class="lf-skip" data-lf="skip">Skip</button></div>
      <div class="lf-cardbox"><article class="lf-card" style="--n:${n + 1}">
        <h3>${FL.title}</h3>
        ${FL.paragraphs.map((p, i) => `<p class="lf-p" style="--i:${i}">${p}</p>`).join("")}
        <p class="lf-p lf-sign" style="--i:${n}">${FL.signature}</p>
        <div class="lf-player">
          <div class="lf-row"><div class="lf-art">${art}${M.cover ? `<img src="${M.cover}" alt="" data-fb="1" onerror="this.remove()">` : ""}</div>
            <div class="lf-meta"><b>${M.title}</b><small>${M.artist}</small>
              <div class="lf-wave" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--h:${6 + Math.round(Math.abs(Math.sin(i * 1.7)) * 16)}px;--d:${(i % 7) * .09}s"></i>`).join("")}</div></div>
            <button class="lf-play" data-lf="play" aria-label="Putar atau jeda">${ic("play")}</button></div>
          <div class="lf-bar"><span class="lf-cur">0:00</span><input class="lf-seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="Progress"><span class="lf-dur">0:00</span></div>
          <p class="lf-status" aria-live="polite"></p>
        </div></article></div>
    </div></div>`;
  document.body.appendChild(root);

  const bubble = document.createElement("button");
  bubble.className = "lf-bubble"; bubble.type = "button";
  bubble.setAttribute("aria-label", "Buka kejutan kecil: " + FL.bubbleText);
  bubble.innerHTML = `<span>${FL.bubbleText}</span>`;
  document.body.appendChild(bubble);

  const grid = $(".lf-grid", root), petals = $(".lf-petals", root), player = $(".lf-player", root);
  const seek = $(".lf-seek", root), playBtn = $(".lf-play", root), status = $(".lf-status", root);

  /* ---------- Musik mini player (terpisah dari player utama) ---------- */
  const au = new Audio(M.file);
  au.preload = "none";
  if (window.AudioHub) AudioHub.register("flower", au);   // diatur oleh Audio Hub
  const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
  const paintSeek = () => seek.style.setProperty("--v", seek.value + "%");
  function setPlaying(on) { player.classList.toggle("lf-playing", on); playBtn.innerHTML = ic(on ? "pause" : "play"); }
  function toggleMusic() {
    if (!au.paused) { au.pause(); return; }
    audio.pause();                                           // player utama berhenti
    $$(".vframe video").forEach(v => v.pause());             // video berhenti
    status.textContent = "";
    au.play().catch(() => noFile());
  }
  // Dipanggil saat pesan muncul: putar otomatis (pengunjung sudah klik bubble, jadi browser mengizinkan)
  function autoStart() {
    if (!AUTO || !root || root.hidden) return;
    audio.pause();
    $$(".vframe video").forEach(v => v.pause());
    au.play().catch(err => { if (err && err.name === "NotAllowedError") status.textContent = "Tekan tombol putar buat memulai lagunya"; });
  }
  function noFile() {
    setPlaying(false);
    status.textContent = `File belum ada: ${M.file}`;
    toast("Lagunya belum ditambahkan. Cek assets/music");
  }
  au.addEventListener("play", () => setPlaying(true));
  au.addEventListener("pause", () => setPlaying(false));
  au.addEventListener("error", noFile);
  au.addEventListener("ended", () => { au.currentTime = 0; setPlaying(false); });
  au.addEventListener("loadedmetadata", () => { $(".lf-dur", root).textContent = fmt(au.duration); });
  au.addEventListener("timeupdate", () => {
    if (!au.duration) return;
    seek.value = au.currentTime / au.duration * 100; paintSeek();
    $(".lf-cur", root).textContent = fmt(au.currentTime);
  });
  seek.addEventListener("input", () => { if (au.duration) au.currentTime = seek.value / 100 * au.duration; paintSeek(); });
  audio.addEventListener("play", () => au.pause());          // kalau lagu utama diputar, musik popup berhenti
  document.addEventListener("play", e => { if (e.target.tagName === "VIDEO") au.pause(); }, true);

  /* ---------- Timeline animasi ---------- */
  let timers = [], lastFocus = null;
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const stages = ["s-idle", "s-walk", "s-present", "s-text", "s-msg"];
  const add = c => grid.classList.add(c);

  function petalRain(count = 18) {
    if (reduce) return;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("i");
      p.className = "lf-petal";
      p.style.cssText = `left:${rand(2, 96)}%;--dx:${rand(-80, 80)}px;animation-duration:${rand(4, 7)}s;animation-delay:${rand(0, 1.4)}s;transform:scale(${rand(.7, 1.3)})`;
      petals.appendChild(p);
      if (i < 7) {
        const s = document.createElement("i");
        s.className = "lf-star"; s.textContent = "✦";
        s.style.cssText = `left:${rand(3, 95)}%;top:${rand(5, 85)}%;font-size:${rand(12, 24)}px;animation-delay:${rand(0, 2)}s`;
        petals.appendChild(s);
      }
    }
    at(9000, () => { petals.innerHTML = ""; });
  }

  function run() {
    clear();
    au.pause(); au.currentTime = 0;
    grid.className = "lf-grid";
    petals.innerHTML = "";
    if (reduce) { stages.forEach(add); autoStart(); return; }
    at(500, () => petalRain(18));
    at(2000, () => add("s-idle"));
    at(3200, () => add("s-walk"));
    at(7200, () => { add("s-present"); petalRain(8); });
    at(7900, () => add("s-text"));
    at(9800, () => { add("s-msg"); autoStart(); });
  }
  function skip() { clear(); grid.classList.add("lf-skipped"); stages.forEach(add); autoStart(); }

  /* ---------- Buka / tutup ---------- */
  function open() {
    if (!root.hidden) return;
    lastFocus = document.activeElement;
    root.className = "lf-root"; root.hidden = false;
    document.body.classList.add("locked", "lf-open");
    void root.offsetWidth;
    root.classList.add("lf-on");
    run();
    $(".lf-x", root).focus({ preventScroll: true });
  }
  function close() {
    if (root.hidden) return;
    clear(); au.pause();
    root.classList.add("lf-out");
    setTimeout(() => {
      root.hidden = true; root.className = "lf-root"; petals.innerHTML = "";
      document.body.classList.remove("locked", "lf-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }, reduce ? 0 : 520);
  }

  bubble.addEventListener("click", () => {
    if (!root.hidden || bubble.classList.contains("lf-popping")) return;
    bubble.classList.add("lf-popping");
    if (AUTO) { au.muted = true; au.play().then(() => { au.pause(); au.currentTime = 0; au.muted = false; }).catch(() => { au.muted = false; }); }
    setTimeout(() => { open(); bubble.classList.remove("lf-popping"); }, reduce ? 0 : 450);
  });
  root.addEventListener("click", e => {
    const a = e.target.closest("[data-lf]");
    if (!a) return;
    const v = a.dataset.lf;
    if (v === "close") close();
    else if (v === "replay") run();
    else if (v === "skip") skip();
    else if (v === "play") toggleMusic();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !root.hidden) close(); });

  /* Bubble baru muncul setelah halaman pembuka dibuka */
  const showBubble = () => setTimeout(() => document.body.classList.add("lf-show"), FL.bubbleDelay);
  /* Menyingkir kalau berhenti tepat di atas tombol, atau di halaman credits */
  let dodgeT = 0;
  const dodge = () => {
    const r = { l: bubble.offsetLeft, t: bubble.offsetTop, w: bubble.offsetWidth, h: bubble.offsetHeight };
    const hit = [[.1, .1], [.5, .1], [.9, .1], [.5, .5], [.9, .5], [.1, .9], [.5, .9], [.9, .9]].some(([x, y]) =>
      document.elementsFromPoint(r.l + r.w * x, r.t + r.h * y).some(e => e !== bubble && !bubble.contains(e) && e.closest("main button,main a,main input,#credits")));
    bubble.classList.toggle("lf-dodge", hit);
  };
  addEventListener("scroll", () => { clearTimeout(dodgeT); dodgeT = setTimeout(dodge, 140); }, { passive: true });
  if (document.body.classList.contains("opened")) showBubble();
  else {
    const mo = new MutationObserver(() => { if (document.body.classList.contains("opened")) { mo.disconnect(); showBubble(); } });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }
})();
