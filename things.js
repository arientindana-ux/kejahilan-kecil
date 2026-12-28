/* =====================================================================
   THINGS I NEVER SAID — tiga ruangan: A Little Music Diary, Maybe One Day (peta), The Way I Choose to Care
   Semua isi ada di content.js (CONTENT.things). Semua class berawalan tn-
   ===================================================================== */
(() => {
  const T = CONTENT.things;
  if (!T) return;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const bars = (n, cls = "") => `<span class="tn-wave ${cls}" aria-hidden="true">${Array.from({ length: n }, (_, i) =>
    `<i style="--h:${5 + Math.round(Math.abs(Math.sin(i * 1.9)) * 18)}px;--d:${((i * 7) % 10) * .08}s"></i>`).join("")}</span>`;
  const flower = id => `<svg viewBox="-60 -60 120 120" class="tn-fl" aria-hidden="true">
    <g class="tn-petals">${Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-25" rx="10" ry="22" transform="rotate(${i * 45})" fill="${i % 2 ? "#8CC4EC" : "#C6E6FA"}"/>`).join("")}</g><circle r="9" fill="#FFD27A"/></svg>`;

  /* ---------- Kartu pengantar di halaman utama ---------- */
  const sec = $("#things");
  if (sec) {
    // terowongan kertas: tiap lapis berlubang awan, makin dalam makin gelap
    const HOLE = "M210 430C130 440 80 390 100 330C40 300 50 210 120 190C120 110 210 70 280 100C330 40 450 40 500 95C580 60 670 100 680 180C760 200 770 300 700 330C720 395 660 440 590 428C540 470 440 470 400 440C350 475 260 470 210 430Z";
    const LAY = ["#DCEFFA", "#B5DCF7", "#8CC4EC", "#5F9ECF", "#2f6fa3"], box = $("#tnTeaser");
    box.innerHTML = `${LAY.map((c, i) => `<svg class="tn-lay" style="z-index:${9 - i}" viewBox="0 0 800 520" preserveAspectRatio="none" aria-hidden="true"><g transform="translate(400 260) rotate(${i % 2 ? 180 : 0}) scale(${1.1 - i * .085}) translate(-400 -260)" fill-rule="evenodd"><path d="M-80 -60H880V580H-80Z${HOLE}" transform="translate(0 ${i % 2 ? -9 : 9})" fill="#0b1d35" opacity=".2"/><path d="M-80 -60H880V580H-80Z${HOLE}" fill="${c}"/></g></svg>`).reverse().join("")}
      <div class="tn-deep"><h2>${T.title}</h2><p>${T.teaser}</p><button class="btn light" data-tn="open">${T.enter}</button></div>`;
    const lays = $$(".tn-lay", box).reverse();
    if (!reduce) box.addEventListener("pointermove", e => { const r = box.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; lays.forEach((l, i) => { l.style.translate = `${x * (26 - i * 5)}px ${y * (18 - i * 3)}px`; }); });
    if (!reduce) onScrub(box, (r, H) => { const p = clamp((H - r.top) / (H * .75 + r.height * .25)); lays.forEach((l, i) => { l.style.scale = 1 + (1 - p) * i * -.07; }); });
  }

  /* ---------- Overlay ---------- */
  const M = T.music, MP = T.map, CA = T.care;
  const CARE = [...CA.paragraphs, ...CA.closing];            // satu kelopak untuk satu kalimat
  const root = document.createElement("div");
  root.className = "tn"; root.id = "tnRoot"; root.hidden = true;
  root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", T.title);
  const room = (id, obj) => `<button class="tn-room" data-go="${id}" aria-label="${T.rooms[id].title}">${obj}<b>${T.rooms[id].title}</b><small>${T.rooms[id].hint}</small></button>`;
  root.innerHTML = `<div class="tn-bg" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => `<i style="left:${8 + i * 12}%;width:${14 + (i % 3) * 10}px;height:${14 + (i % 3) * 10}px;animation-duration:${16 + (i % 4) * 4}s;animation-delay:${-i * 2.3}s"></i>`).join("")}</div>
    <button class="tn-back" data-tn="back" hidden>${ic("chevron-left")}Back</button><button class="tn-x" data-tn="close" aria-label="Tutup">${ic("x")}</button>
    <section class="tn-view on" data-view="entrance"><div class="tn-in">
      <h2>${T.title}</h2><p class="tn-lead">${T.sub}</p>
      <div class="tn-rooms">
        ${room("music", `<span class="tn-obj tn-o-music">${ic("music")}</span>`)}
        ${room("map", `<span class="tn-obj tn-o-globe"><span class="tn-orbit"><i></i></span></span>`)}
        ${room("care", `<span class="tn-obj tn-o-flower">${flower("e")}</span>`)}
      </div></div></section>
    <section class="tn-view" data-view="music"><div class="tn-in">
      <h2>${M.title}</h2><p class="tn-lead">${M.sub}. ${M.intro}</p>
      <div class="tn-grid">${M.songs.map((s, i) => `<button class="tn-card" data-song="${i}" style="--h:${s.hue}" aria-label="${s.title}, ${s.artist}">
        <span class="tn-art"><b>${i + 1}</b>${s.cover ? `<img src="${s.cover}" alt="" data-fb="1" onerror="this.remove()">` : ""}${bars(7, "card")}</span>
        <span class="tn-ct">${s.title}</span><small>${s.artist}</small></button>`).join("")}</div></div></section>
    <section class="tn-view" data-view="song"><div class="tn-in tn-song" id="tnSong"></div></section>
    <section class="tn-view" data-view="map"><div class="tn-map" id="tnMap"></div>
      <div class="tn-mapaud"><button class="tn-play sm" data-tn="mplay" aria-label="Putar atau jeda lagu">${ic("play")}</button>
        <span class="tn-mi"><b>${MP.audio.title}</b><small>${MP.audio.artist}</small></span>${bars(12, "sm")}
        <button class="tn-rep" data-tn="mreplay" aria-label="${MP.replay}">${ic("rotate-ccw")}${MP.replay}</button></div>
      <p class="tn-stat" id="tnMapStat"></p>
      <div class="tn-mapmsg"><h3 class="m1">${MP.main}</h3><p class="m2">${MP.sub}</p><p class="m3">${MP.closing}</p></div></section>
    <section class="tn-view" data-view="care"><div class="tn-care" id="tnCare">
      <h2 class="tn-ctitle">${CA.title}</h2>
      <button class="tn-flbtn" data-tn="bloom" aria-label="Petik satu kelopak"><svg class="tn-cfl" viewBox="-60 -60 120 120" aria-hidden="true">
        ${CARE.map((_, i) => `<g class="cpet"><ellipse cy="-28" rx="11" ry="24" transform="rotate(${i * 360 / CARE.length})" fill="${i % 2 ? "#8CC4EC" : "#C6E6FA"}"/></g>`).join("")}<circle r="10" fill="#FFD27A"/></svg></button>
      <div class="tn-say" aria-live="polite"><p id="tnSay"></p></div>
      <p class="tn-hint" id="tnCareHint">${CA.hint}</p>
      <button class="tn-rep" id="tnCareEnd" data-tn="unbloom" hidden>${CA.close}</button></div></section>`;
  document.body.appendChild(root);
  const $r = s => root.querySelector(s);
  const views = {}; root.querySelectorAll(".tn-view").forEach(v => { views[v.dataset.view] = v; });
  const backTo = { music: "entrance", map: "entrance", care: "entrance", song: "music" };
  let cur = "entrance";

  /* ---------- Audio (lewat Audio Hub: tidak pernah ada dua musik bersamaan) ---------- */
  const da = AudioHub.register("diary", new Audio()), ma = AudioHub.register("map", new Audio());
  da.preload = ma.preload = "none"; da.volume = ma.volume = T.volume;
  ma.src = MP.audio.file;
  const dis = (el, on) => { el.classList.toggle("playing", on); };

  /* ---------- Navigasi antar ruangan ---------- */
  function leave(v) {
    if (v === "song" || v === "music") { da.pause(); }
    if (v === "map") { ma.pause(); stopMap(); }
    if (v === "care") unbloom();
  }
  function go(v) {
    if (v === cur) return;
    const from = cur; cur = v;
    if (!(from === "music" && v === "song")) leave(from);
    if (v === "song" && from !== "song") { /* dipanggil dari selectSong */ }
    root.querySelectorAll(".tn-view").forEach(el => el.classList.toggle("on", el.dataset.view === v));
    $r(".tn-back").hidden = v === "entrance";
    views[v].scrollTop = 0;
    if (v === "map") runMap();
  }
  function open() {
    root.hidden = false; root.classList.remove("out");
    document.body.classList.add("locked");
    AudioHub.pauseAll();
    cur = ""; go("entrance"); cur = "entrance";
    root.querySelectorAll(".tn-view").forEach(el => el.classList.toggle("on", el.dataset.view === "entrance"));
    $r(".tn-back").hidden = true;
    void root.offsetWidth; root.classList.add("on");
    $r(".tn-room").focus({ preventScroll: true });
  }
  // menyelam lewat terowongan, lalu ruangannya terbuka
  function dive() {
    const l = $$("#tnTeaser .tn-lay").reverse();
    if (reduce || !l.length) return open();
    animate("#tnTeaser .tn-deep", { opacity: 0, duration: 260 });
    animate(l, { scale: 2.6, opacity: [{ to: 1, duration: 420 }, { to: 0, duration: 260 }], duration: 680, delay: stagger(90), ease: "in(2)" });
    setTimeout(() => { open(); setTimeout(() => { anime.set(l, { scale: 1, opacity: 1 }); anime.set("#tnTeaser .tn-deep", { opacity: 1 }); }, 700); }, 760);
  }
  function close() {
    leave(cur); da.pause(); ma.pause(); stopMap();
    root.classList.remove("on"); root.classList.add("out");
    setTimeout(() => { root.hidden = true; root.classList.remove("out"); document.body.classList.remove("locked"); }, reduce ? 0 : 450);
    cur = "entrance";
  }

  /* ---------- 01. Music diary ---------- */
  let si = 0;
  const link = s => s.link || `https://open.spotify.com/search/${encodeURIComponent(s.title + " " + s.artist)}`;
  function renderSong(i) {
    const s = M.songs[i], n = M.songs.length, box = $("#tnSong");
    box.innerHTML = `<small class="tn-chap">${M.chapter} ${i + 1} / ${n}</small>
      <h3>${s.title}</h3><p class="tn-by">${s.artist}</p>${bars(34, "big")}
      <div class="tn-mean">${s.meaning.map(p => `<p>${p}</p>`).join("")}</div>
      <div class="tn-ctl"><button class="btn light tn-play" data-tn="play">${ic("play")}${M.playLabel}</button>
        <a class="tn-link" href="${link(s)}" target="_blank" rel="noopener">${M.listenLabel}${ic("arrow-up-right")}</a></div>
      <div class="tn-prog"><i></i></div><p class="tn-stat" id="tnStat"></p>
      <nav class="tn-chnav"><button data-tn="prev">${ic("chevron-left")}${M.songs[(i - 1 + n) % n].title}</button><button data-tn="next">${M.songs[(i + 1) % n].title}${ic("chevron-right")}</button></nav>`;
    box.style.setProperty("--h", s.hue);
    box.classList.remove("swap"); void box.offsetWidth; box.classList.add("swap");
    dis(box, false);
  }
  function selectSong(i, fromCard) {
    const n = M.songs.length;
    si = (i + n) % n;
    da.pause(); da.src = M.songs[si].audio; da.dataset.on = "1";
    renderSong(si);
    if (fromCard) go("song");
  }
  const sbox = () => $("#tnSong");
  da.addEventListener("play", () => { dis(sbox(), true); const b = $(".tn-ctl .tn-play", sbox()); if (b) b.innerHTML = `${ic("pause")}${M.pauseLabel}`; });
  da.addEventListener("pause", () => { dis(sbox(), false); const b = $(".tn-ctl .tn-play", sbox()); if (b) b.innerHTML = `${ic("play")}${M.playLabel}`; });
  da.addEventListener("timeupdate", () => { const p = $(".tn-prog i", sbox()); if (p && da.duration) p.style.transform = `scaleX(${da.currentTime / da.duration})`; });
  da.addEventListener("error", () => { if (da.dataset.on) { const t = $("#tnStat"); if (t) t.textContent = M.missing; } });
  da.addEventListener("ended", () => { dis(sbox(), false); });

  /* ---------- 02. Maybe One Day: peta ringan (SVG buatan sendiri, tanpa library) ---------- */
  const X = lon => (lon - 94) * 10, Y = lat => (6.5 - lat) * 10;
  const POLY = {
    sumatra: [[95.3, 5.6], [96.5, 5.2], [97.6, 5.2], [98.3, 4.2], [98.7, 3.7], [99.7, 3.0], [100.4, 2.4], [101.4, 2.0], [102.2, 1.5], [103.0, 0.7], [103.6, 0.3], [103.8, -0.3], [104.3, -0.9], [104.4, -1.8], [104.9, -2.4], [105.4, -3.4], [105.9, -4.5], [105.9, -5.4], [105.7, -5.9], [105.2, -5.8], [104.6, -5.8], [104.0, -5.2], [103.4, -4.6], [102.6, -4.0], [102.2, -3.5], [101.6, -2.7], [100.9, -1.9], [100.4, -0.9], [99.6, -0.1], [98.9, 1.0], [98.6, 1.9], [97.7, 2.6], [96.9, 3.6], [96.1, 4.1], [95.5, 5.0]],
    java: [[105.9, -6.0], [106.5, -6.0], [107.2, -6.0], [108.0, -6.3], [108.6, -6.7], [109.6, -6.9], [110.4, -6.9], [111.2, -6.6], [112.2, -6.9], [112.8, -7.2], [113.6, -7.7], [114.4, -7.9], [114.5, -8.5], [113.5, -8.4], [112.5, -8.4], [111.4, -8.3], [110.4, -8.1], [109.4, -7.8], [108.6, -7.7], [107.6, -7.6], [106.6, -7.3], [106.3, -6.9], [105.5, -6.8], [105.3, -6.5]],
    borneo: [[109.0, 2.0], [110.2, 1.8], [111.6, 1.6], [113.0, 3.0], [114.6, 4.5], [115.6, 5.0], [116.9, 6.6], [117.7, 6.0], [118.2, 4.8], [117.6, 3.5], [118.0, 2.0], [117.6, 0.8], [117.5, -0.5], [116.7, -1.8], [116.3, -3.0], [116.1, -4.0], [114.6, -4.0], [113.0, -3.2], [111.8, -3.4], [110.4, -3.0], [110.0, -1.8], [109.3, -0.6], [108.9, 0.6]],
    sulawesi: [[119.0, -3.5], [118.9, -2.4], [119.7, 0.1], [120.9, 1.0], [123.0, 0.9], [125.0, 1.6], [124.5, 0.4], [122.0, 0.3], [121.0, -0.8], [122.2, -0.8], [123.3, -0.9], [122.8, -2.0], [121.4, -1.9], [121.6, -3.0], [122.4, -4.4], [123.0, -4.0], [123.2, -5.4], [122.0, -5.2], [121.0, -4.7], [120.4, -5.6], [119.5, -5.5], [119.3, -4.0]],
    papua: [[131.0, -0.8], [132.5, -0.4], [134.1, -0.9], [135.0, -3.3], [137.0, -1.5], [138.5, -1.7], [141.0, -2.6], [141.0, -9.1], [139.5, -8.1], [138.0, -8.4], [137.5, -6.0], [135.5, -4.5], [134.0, -3.9], [133.0, -3.3], [132.0, -2.8], [131.2, -1.5]]
  };
  const ISL = [[115.1, -8.4, .5], [116.3, -8.6, .4], [117.5, -8.6, 1.1], [121.2, -8.7, 2], [125.0, -9.5, 2]];
  const d = pts => "M" + pts.map(([lo, la]) => `${X(lo).toFixed(1)} ${Y(la).toFixed(1)}`).join("L") + "Z";
  const A = { x: X(MP.from.lon), y: Y(MP.from.lat) }, B = { x: X(MP.to.lon), y: Y(MP.to.lat) };
  const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, dist = Math.hypot(dx, dy);
  let nx = dy / dist, ny = -dx / dist; if (ny > 0) { nx = -nx; ny = -ny; }
  const C = { x: mx + nx * dist * .3, y: my + ny * dist * .3 };
  const route = `M${A.x.toFixed(1)} ${A.y.toFixed(1)}Q${C.x.toFixed(1)} ${C.y.toFixed(1)} ${B.x.toFixed(1)} ${B.y.toFixed(1)}`;
  const grid = [...Array(10)].map((_, i) => `<path d="M${i * 50} -20V200"/>`).join("") + [...Array(5)].map((_, i) => `<path d="M0 ${i * 50 - 10}H480"/>`).join("");
  $("#tnMap").innerHTML = `<svg class="tn-svg" id="tnSvg" viewBox="0 0 480 190" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Peta perkiraan Palembang dan Cilacap">
    <defs><mask id="tnmask" maskUnits="userSpaceOnUse" x="0" y="-20" width="480" height="230"><path id="tnMaskP" d="${route}" fill="none" stroke="#fff" stroke-width="3"/></mask>
      <radialGradient id="tnglow"><stop offset="0" stop-color="#9fe4ff"/><stop offset="1" stop-color="#9fe4ff" stop-opacity="0"/></radialGradient></defs>
    <g class="tn-grat">${grid}</g>
    <g class="tn-land">${Object.values(POLY).map(p => `<path d="${d(p)}"/>`).join("")}${ISL.map(([lo, la, r]) => `<ellipse cx="${X(lo)}" cy="${Y(la)}" rx="${r * 10}" ry="2.2"/>`).join("")}</g>
    <path id="tnRoute" d="${route}" class="tn-route" mask="url(#tnmask)"/>
    <g class="tn-marker" transform="translate(${A.x} ${A.y})"><circle class="halo" r="7"/><circle r="2.2" class="dot"/>
      <text x="-5" y="-4" text-anchor="end" class="l1">${MP.from.name}</text><text x="-5" y="0.5" text-anchor="end" class="l2">${MP.from.sub}</text></g>
    <g class="tn-marker" transform="translate(${B.x} ${B.y})"><circle class="halo" r="7"/><circle r="2.2" class="dot"/>
      <text x="5" y="-1" class="l1">${MP.to.name}</text><text x="5" y="3.5" class="l2">${MP.to.sub}</text></g>
    <g id="tnPlane" class="tn-plane"><path d="M0-6 1.8-1.5 7 1.2V2.8L1.6 1.6 1.2 5.2 3.2 6.6V7.8L0 7 -3.2 7.8V6.6L-1.2 5.2-1.6 1.6-7 2.8V1.2L-1.8-1.5Z"/></g></svg>`;
  const svg = $("#tnSvg"), routeP = $("#tnRoute"), maskP = $("#tnMaskP"), plane = $("#tnPlane"), mapView = views.map;
  const FULL = { cx: 240, cy: 88, w: 480, h: 190 }, FOCUS = { cx: 140, cy: 117, w: 165, h: 100 };
  let mapRaf = 0, camP = 0, RL = 0;
  function setCam(p) {
    const a = ($("#tnMap").clientWidth || 400) / ($("#tnMap").clientHeight || 500), L = (u, v) => u + (v - u) * p;
    const b = { cx: L(FULL.cx, FOCUS.cx), cy: L(FULL.cy, FOCUS.cy), w: L(FULL.w, FOCUS.w), h: L(FULL.h, FOCUS.h) };
    let w = b.w, h = b.h; if (w / h < a) w = h * a; else h = w / a;
    svg.setAttribute("viewBox", `${(b.cx - w / 2).toFixed(2)} ${(b.cy - h / 2).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);
    camP = p;
  }
  function setRoute(p) {
    if (!routeP.getTotalLength) return;
    RL = RL || routeP.getTotalLength();
    maskP.style.strokeDasharray = RL; maskP.style.strokeDashoffset = RL * (1 - p);
    const pt = routeP.getPointAtLength(RL * p), pt2 = routeP.getPointAtLength(Math.min(RL, RL * p + 1.5)), pt1 = routeP.getPointAtLength(Math.max(0, RL * p - 1.5));
    const ang = Math.atan2(pt2.y - pt1.y, pt2.x - pt1.x) * 180 / Math.PI + 90;
    plane.setAttribute("transform", `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)}) rotate(${ang.toFixed(1)}) scale(.5)`);
    plane.style.opacity = p > 0.001 ? 1 : 0;
  }
  function stopMap() { cancelAnimationFrame(mapRaf); mapRaf = 0; }
  function runMap() {
    stopMap();
    mapView.classList.remove("mk", "s1", "s2", "s3");
    setRoute(0); setCam(0);
    if (reduce) { setCam(1); setRoute(1); mapView.classList.add("mk", "s1", "s2", "s3"); return; }
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, t0 = performance.now();
    const step = now => {
      const t = (now - t0) / 1000;
      setCam(ease(clamp((t - 1.2) / 3.4)));
      if (t > 4.6) mapView.classList.add("mk");
      setRoute(ease(clamp((t - 5.4) / 4)));
      if (t > 8) mapView.classList.add("s1");
      if (t > 9.6) mapView.classList.add("s2");
      if (t > 11.2) mapView.classList.add("s3");
      if (t < 11.5) mapRaf = requestAnimationFrame(step); else mapRaf = 0;      // berhenti sendiri, tidak ada loop abadi
    };
    mapRaf = requestAnimationFrame(step);
  }
  ma.addEventListener("play", () => { mapView.classList.add("playing"); $(".tn-play.sm", mapView).innerHTML = ic("pause"); });
  ma.addEventListener("pause", () => { mapView.classList.remove("playing"); $(".tn-play.sm", mapView).innerHTML = ic("play"); });
  ma.addEventListener("error", () => { $("#tnMapStat").textContent = MP.missing; });
  ma.addEventListener("ended", () => { mapView.classList.remove("playing"); });

  /* ---------- 03. Bunga refleksi ---------- */
  const care = $("#tnCare"), pets = $$(".cpet", care), say = $("#tnSay"), cHint = $("#tnCareHint"), cEnd = $("#tnCareEnd");
  let plucked = 0;
  function grow(from) {                                        // kelopak tumbuh satu per satu dari tengah
    if (reduce) { pets.forEach(p => { p.style.transform = "none"; p.style.opacity = 1; }); return; }
    anime.set(pets, { translateX: 0, translateY: 0, rotate: 0 });
    animate(pets, { scale: [from, 1], opacity: [0, 1], duration: 900, delay: stagger(70), ease: "out(4)" });
  }
  function bloom() {
    if (plucked >= CARE.length) return unbloom();
    const i = plucked++, last = plucked === CARE.length, p = pets[i], a = i * 2 * Math.PI / CARE.length;
    say.textContent = CARE[i]; say.classList.toggle("soft", i >= CA.paragraphs.length);
    cHint.textContent = `${plucked} / ${CARE.length}`;
    cEnd.hidden = !last;
    if (reduce) { p.style.opacity = 0; if (last) grow(0); return; }
    animate(say, { opacity: [0, 1], y: [16, 0], duration: 700, ease: "out(4)" });
    animate($(".tn-cfl", care), { rotate: [0, i % 2 ? 5 : -5, 0], duration: 700, ease: "inOut(2)" });
    animate(p, { translateX: [0, Math.sin(a) * 16, Math.sin(a) * 16 + (i % 2 ? 26 : -26)], translateY: [0, -Math.cos(a) * 16, 96], rotate: [0, i % 2 ? 40 : -40], opacity: [1, 1, 0], duration: 1700, ease: "inOut(2)",
      onComplete: () => { if (last && plucked === CARE.length) grow(0); } });      // habis dipetik, bunganya mekar lagi
  }
  function unbloom() {
    plucked = 0; say.textContent = ""; cHint.textContent = CA.hint; cEnd.hidden = true; anime.utils.remove(pets); grow(.3);
  }

  /* ---------- Event ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-tn],[data-go],[data-song]");
    if (!a || (a.closest(".tn") === null && !a.dataset.tn)) return;
    if (a.dataset.go) { go(a.dataset.go); return; }
    if (a.dataset.song !== undefined) { selectSong(+a.dataset.song, true); return; }
    switch (a.dataset.tn) {
      case "open": dive(); break;
      case "close": close(); break;
      case "back": {
        const to = backTo[cur];
        if (cur === "song") da.pause();
        to ? go(to) : close(); break;
      }
      case "play": da.paused ? da.play().catch(() => { const t = $("#tnStat"); if (t) t.textContent = M.missing; }) : da.pause(); break;
      case "prev": selectSong(si - 1); break;
      case "next": selectSong(si + 1); break;
      case "mplay": ma.paused ? ma.play().catch(() => { $("#tnMapStat").textContent = MP.missing; }) : ma.pause(); break;
      case "mreplay": runMap(); break;
      case "bloom": bloom(); break;
      case "unbloom": unbloom(); break;
    }
  });
  document.addEventListener("keydown", e => {
    if (root.hidden) return;
    if (e.key === "Escape") { cur === "entrance" ? close() : (cur === "song" && da.pause(), go(backTo[cur])); }
    if (cur === "song" && e.key === "ArrowRight") selectSong(si + 1);
    if (cur === "song" && e.key === "ArrowLeft") selectSong(si - 1);
  });
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (!root.hidden && cur === "map") setCam(camP); }, 120); });
})();
