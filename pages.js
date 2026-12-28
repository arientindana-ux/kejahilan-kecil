/* =====================================================================
   PAGES — satu fungsi untuk satu halaman, tiap halaman punya interaksi sendiri.
   Teks ada di script.js (CONFIG) dan content.js (CONTENT).
   ===================================================================== */

/* Benda kertas yang berdiri dari lantai buku: .pop > .pop-floor > .stand */
function popUp(stage, delay = 0) {
  const st = $$(".stand", stage);
  if (reduce) { st.forEach(s => { s.style.transform = "rotateX(-90deg)"; }); return; }
  animate(st, { rotateX: [0, -90], duration: 1100, delay: stagger(110, { start: delay }), ease: "outBack(1.5)" });
}
// buku ikut miring sedikit mengikuti kursor
function tilt(stage) {
  if (reduce || !matchMedia("(hover: hover)").matches) return;
  const f = $(".pop-floor", stage);
  stage.addEventListener("pointermove", e => {
    const r = stage.getBoundingClientRect();
    f.style.setProperty("--tz", ((e.clientX - r.left) / r.width - .5) * -9 + "deg");
    f.style.setProperty("--tx", ((e.clientY - r.top) / r.height - .5) * -7 + "deg");
  });
  stage.addEventListener("pointerleave", () => { f.style.setProperty("--tz", "0deg"); f.style.setProperty("--tx", "0deg"); });
}

/* ---------- 1. Home: kue pop-up, lilinnya bisa ditiup ---------- */
(() => {
  const bd = formatBirthday(), xs = [104, 132, 160, 188, 216];
  const candle = (x, i) => `<g><rect x="${x - 4}" y="${i % 2 ? 44 : 38}" width="8" height="${i % 2 ? 34 : 40}" rx="2" fill="${i % 2 ? "#F7C6D6" : "#2f6fa3"}"/>
    <g class="flame" data-i="${i}" transform="translate(${x} ${i % 2 ? 42 : 36})"><circle cy="-10" r="17" fill="transparent"/><g class="fl-in"><path d="M0-24c7 9 8 14 8 17a8 8 0 0 1-16 0c0-3 1-8 8-17z" fill="#FFC35C"/><path d="M0-14c3 5 4 7 4 9a4 4 0 0 1-8 0c0-2 1-4 4-9z" fill="#FFF3D6"/></g></g></g>`;
  const scallop = (x, y, n, w, f) => `<path d="M${x} ${y}h${n * w}v10${`a${w / 2} ${w / 2} 0 0 1-${w} 0`.repeat(n)}z" fill="${f}"/>`;
  $("#home").innerHTML = `<div class="wrap home-grid">
    <div class="home-text"><p class="for">for ${C.recipientName}</p><h1>Happy Birthday!</h1>
      <p class="when">${bd.label}${bd.count ? `, ${bd.count}` : ""}</p>
      <div class="row"><button class="btn" id="blow">${ic("wind")}<span>Tiup lilinnya</span></button></div>
      <p class="hint">scroll slowly, there's more</p></div>
    <div class="pop home-pop" id="homePop"><div class="pop-floor">
      <div class="spread"></div>
      <svg class="stand hc1" viewBox="0 0 200 100"><use href="#cloud"/></svg><svg class="stand hc2" viewBox="0 0 200 100"><use href="#cloud"/></svg>
      <svg class="stand cake" viewBox="0 0 320 262" role="img" aria-label="Kue ulang tahun dari kertas">
        ${xs.map(candle).join("")}
        <rect x="86" y="78" width="148" height="74" fill="#A9D6F5"/><path d="M160 78h74v74h-74z" fill="#97CBEF"/>${scallop(86, 78, 8, 18.5, "#fff")}
        <path d="M86 138h148" stroke="#fff" stroke-width="5" stroke-dasharray="1 10" stroke-linecap="round"/>
        <rect x="42" y="152" width="236" height="92" fill="#6FAAD8"/><path d="M160 152h118v92H160z" fill="#5F9ECF"/>${scallop(42, 152, 12, 19.667, "#fff")}
        ${[72, 116, 160, 204, 248].map(x => `<path transform="translate(${x - 9} 198) scale(.75)" d="M2 9.5a5.5 5.5 0 0 1 10-3.3A5.5 5.5 0 0 1 22 9.5c0 2.3-1.5 4-3 5.500L12 21l-7-6c-1.500-1.500-3-3.200-3-5.500" fill="#F7C6D6"/>`).join("")}
        <path d="M18 244h284l-14 18H32z" fill="#2f6fa3"/></svg>
      <div class="stand hp">${pupImg()}</div>
      <svg class="stand hs1" viewBox="0 0 100 96"><use href="#lucky"/></svg><svg class="stand hs2" viewBox="0 0 100 96"><use href="#lucky"/></svg>
    </div></div></div>`;
  const stage = $("#homePop"), flames = $$(".flame", stage), label = $("#blow span");
  let lit = flames.length;
  const flicker = reduce ? null : animate($$(".fl-in", stage), { scaleY: [1, .84], scaleX: [1, 1.07], duration: () => rand(240, 420), loop: true, alternate: true, ease: "inOut(2)", autoplay: false });
  function out(f) {
    if (f.classList.contains("off")) return;
    f.classList.add("off"); lit--;
    const r = f.getBoundingClientRect();
    if (!reduce) {
      const s = document.createElement("i"); s.className = "smoke"; s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top}px`;
      $("#fx").appendChild(s);
      animate(s, { y: -70, x: rand(-16, 16), scale: [.4, 1.6], opacity: [.7, 0], duration: 1100, ease: "out(2)", onComplete: () => s.remove() });
    }
    if (!lit) {
      label.textContent = "Nyalakan lagi"; $("#blow use").setAttribute("href", "#i-flame");
      if (flicker) flicker.pause();
      setTimeout(() => { burst(r.left, r.top + 30, 26, 220); toast(C.birthdayMessage.title); }, 350);
    }
  }
  function relight() { flames.forEach(f => f.classList.remove("off")); lit = flames.length; label.textContent = "Tiup lilinnya"; $("#blow use").setAttribute("href", "#i-wind"); if (flicker) flicker.resume(); }
  $("#blow").addEventListener("click", () => { if (!lit) return relight(); flames.filter(f => !f.classList.contains("off")).forEach((f, i) => setTimeout(() => out(f), i * 130)); });
  flames.forEach(f => f.addEventListener("pointerdown", () => out(f)));
  tilt(stage);
  document.addEventListener("site:open", () => {
    popUp(stage, 250);
    if (flicker) new IntersectionObserver(es => es[0].isIntersecting && lit ? flicker.resume() : flicker.pause()).observe(stage);
    if (!reduce) animate($$(".home-text > *"), { opacity: [0, 1], y: [12, 0], duration: 500, delay: stagger(60, { start: 200 }), ease: "out(3)" });
  });
})();

/* ---------- 2. Message: surat lipat tiga ---------- */
(() => {
  const M = C.birthdayMessage, P = M.paragraphs, k = Math.ceil(P.length / 3), part = i => P.slice(i * k, i * k + k).map(p => `<p>${p}</p>`).join("");
  $("#birthdayBody").innerHTML = `<div class="trifold" id="letter">
      <div class="fold f1"><div class="pn"><div class="ff"><h2>${M.title}</h2>${part(0)}</div></div>
        <div class="fold f2"><div class="pn"><div class="ff">${part(1)}</div><div class="fb"><span>for ${C.recipientName}</span></div></div>
          <div class="fold f3"><div class="pn"><div class="ff">${part(2)}${C.senderName ? `<p class="sign">${C.senderName}</p>` : ""}</div><div class="fb"></div></div></div></div></div>
    </div><button class="pull-tab" id="foldBtn">Lipat suratnya</button>`;
  const box = $("#letter"), f2 = $(".f2", box), f3 = $(".f3", box), btn = $("#foldBtn");
  const size = () => { box.style.setProperty("--fh", "0px"); box.style.setProperty("--fh", Math.max(...$$(".ff", box).map(f => f.offsetHeight)) + "px"); };
  size(); addEventListener("resize", size); if (document.fonts) document.fonts.ready.then(size);
  let open = true;
  function set(on, quick) {
    open = on; btn.textContent = on ? "Lipat suratnya" : "Buka suratnya";
    const d = quick || reduce ? 0 : 900;
    if (on) { animate(f2, { rotateX: 0, duration: d, ease: "inOut(3)" }); animate(f3, { rotateX: 0, duration: d, delay: d * .65, ease: "inOut(3)" }); }
    else { animate(f3, { rotateX: 178, duration: d, ease: "inOut(3)" }); animate(f2, { rotateX: 178, duration: d, delay: d * .65, ease: "inOut(3)" }); }
  }
  btn.addEventListener("click", () => set(!open));
  if (!reduce) { set(false, true); onSee(box, () => setTimeout(() => { if (!open) set(true); }, 350), .3); }
})();

/* ---------- 3. Perspective: pena menggarisbawahi saat di-scroll, label gantung bisa dibalik ---------- */
(() => {
  const P = C.perspective, box = $("#perspectiveBody");
  const words = t => t.split(" ").map(w => `<span class="w">${w}</span>`).join(" ");
  const line = p => {
    let out = "", rest = p;
    for (;;) {
      const hit = (P.marks || []).map(m => [rest.indexOf(m), m]).filter(h => h[0] >= 0).sort((a, b) => a[0] - b[0])[0];
      if (!hit) return out + words(rest);
      const end = hit[0] + hit[1].length, punct = (rest.slice(end).match(/^[.,:;]+/) || [""])[0];
      out += words(rest.slice(0, hit[0])) + `<span class="w mark">${hit[1]}<svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path d="M1 5C18 2 30 7 48 4S82 2 99 5"/></svg>${punct}</span>`;
      rest = rest.slice(end + punct.length);
    }
  };
  box.innerHTML = `<div class="story">${P.paragraphs.map(p => `<p>${line(p)}</p>`).join("")}</div>
    <div class="tags" aria-label="Label kecil">${P.tags.map(t => `<button class="tag" aria-label="${t.text}: ${t.msg}"><span class="tag-in"><b>${t.text}</b><i>${t.msg}</i></span></button>`).join("")}</div>`;
  const story = $(".story", box), ws = $$(".w", story);
  if (reduce) ws.forEach(w => w.classList.add("on"));
  else onScrub(story, (r, H) => {
    const n = clampN((H * .82 - r.top) / (r.height + H * .12)) * ws.length;
    ws.forEach((w, i) => w.classList.toggle("on", i < n));
  });
  $$(".tag", box).forEach(t => t.addEventListener("click", () => {
    const on = t.classList.toggle("flip");
    if (reduce) { $(".tag-in", t).style.transform = `rotateY(${on ? 180 : 0}deg)`; return; }
    animate($(".tag-in", t), { rotateY: on ? 180 : 0, duration: 600, ease: "out(3)" });
    animate(t, { rotate: [0, 9, -6, 3, 0], duration: 1300, ease: "inOut(2)" });
  }));
})();

/* ---------- 4. Our Beginning: pesawat kertas menyusuri cerita ---------- */
(() => {
  const B = C.beginning, box = $("#timeline");
  $("#beginSub").textContent = B.sub;
  box.innerHTML = `<svg class="tl-svg" aria-hidden="true"><defs><mask id="tlMask" maskUnits="userSpaceOnUse"><path class="tl-m"/></mask></defs><path class="tl-p"/><path class="tl-t" mask="url(#tlMask)"/>
      <g class="tl-plane"><g class="tl-spin"><path d="M-20-13 22 0l-42 13 9-13z" fill="#fff"/><path d="M-20-13 22 0-11 0z" fill="#C6E6FA"/><path d="M-20 13 22 0-11 0z" fill="#8CC4EC"/><path d="M-20-13 22 0l-42 13 9-13z" fill="none" stroke="#2f6fa3" stroke-width="1.200" stroke-linejoin="round"/></g></g></svg>
    ${B.steps.map(s => `<article class="step paper">${ic(s.icon)}<h3>${s.title}</h3><p>${s.text}</p></article>`).join("")}
    <p class="thanks">${B.thanks}</p>`;
  const svg = $(".tl-svg", box), paths = $$("path.tl-m,path.tl-p,path.tl-t", svg), P = $(".tl-p", svg), mask = $(".tl-m", svg), plane = $(".tl-plane", svg), steps = $$(".step", box);
  let len = 0, ys = [], bottom = 0;
  function build() {
    const w = box.clientWidth, small = w < 700, cx = small ? 16 : w / 2;
    ys = steps.map(s => s.offsetTop + Math.min(44, s.offsetHeight / 2));
    bottom = $(".thanks", box).offsetTop - 14;
    const pts = [[cx, 0], ...ys.map((y, i) => [cx + (small ? (i % 2 ? 7 : -7) : (i % 2 ? 26 : -26)), y]), [cx, bottom]];
    let d = `M${pts[0]}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], h = (y1 - y0) / 2; d += `C${x0} ${y0 + h} ${x1} ${y1 - h} ${x1} ${y1}`; }
    svg.setAttribute("viewBox", `0 0 ${w} ${box.clientHeight}`); svg.setAttribute("width", w); svg.setAttribute("height", box.clientHeight);
    const m = $("mask", svg); m.setAttribute("width", w); m.setAttribute("height", box.clientHeight);
    paths.forEach(p => p.setAttribute("d", d));
    len = P.getTotalLength(); mask.style.strokeDasharray = len;
  }
  function place(y) {
    if (!len) return;
    let a = 0, b = len;                                  // y selalu naik sepanjang garis, jadi bisa dicari biner
    for (let i = 0; i < 14; i++) { const m = (a + b) / 2; P.getPointAtLength(m).y < y ? a = m : b = m; }
    const p = P.getPointAtLength(a), q = P.getPointAtLength(Math.min(len, a + 4)), o = P.getPointAtLength(Math.max(0, a - 4));
    plane.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${Math.atan2(q.y - o.y, q.x - o.x) * 180 / Math.PI})`);
    mask.style.strokeDashoffset = len - a;
    steps.forEach((s, i) => s.classList.toggle("lit", y >= ys[i] - 30));
  }
  build(); if (document.fonts) document.fonts.ready.then(() => { build(); runScrubs(); });
  addEventListener("resize", () => { build(); runScrubs(); });
  if (reduce) place(bottom); else onScrub(box, (r, H) => place(clampN(H * .58 - r.top, 0, bottom)));
  $(".tl-spin", svg).addEventListener("pointerdown", () => { if (!reduce) animate(".tl-spin", { rotate: [0, -360], scale: [1, 1.35, 1], duration: 900, ease: "inOut(2)" }); });
})();

/* ---------- 5. Little Things: lima mainan kertas ---------- */
(() => {
  const L = C.likes, SKY = ["#F5F8FC", "#DCEFFA", "#C6E6FA", "#BFE0F7", "#B5DCF7"];
  $("#likesGrid").innerHTML = `
    <article class="like paper lk-cin"><div class="art"><svg class="sun" viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" fill="#FFE3A6"/></svg><div class="peek">${pupImg()}</div><svg class="lc a" viewBox="0 0 200 100"><use href="#cloud"/></svg><svg class="lc b" viewBox="0 0 200 100"><use href="#cloud"/></svg></div>
      <div class="tx"><h3>${L.cinnamoroll.title}</h3><p>${L.cinnamoroll.text}</p></div><button class="pull-tab v" id="cinPull" aria-label="Tarik untuk memunculkan Cinnamoroll">Tarik</button></article>
    <article class="like paper lk-blue"><div class="fan" id="fan">${SKY.map((c, i) => `<button class="chip-c" data-sky="${c}" style="--c:${c};--i:${i}" aria-label="Warnai langit dengan ${c}"></button>`).join("")}</div>
      <div class="tx"><h3>${L.blue.title}</h3><p>${L.blue.text}</p><small class="quiet">Pilih satu, langitnya ikut berubah</small></div></article>
    <article class="like paper lk-oreo"><button class="shake" id="oreo" aria-label="Kocok Oreo McFlurry">${img(C.assets.oreo, L.oreo.title, L.oreo.title)}</button>
      <div class="tx"><h3>${L.oreo.title}</h3><p>${L.oreo.text}</p><small class="quiet">Tap gelasnya buat nambah topping</small></div></article>
    <article class="like paper lk-infp"><button class="infp" id="infp" aria-label="Lepaskan kupu-kupu">${img("assets/decorations/INFP.jpg", "INFP", "INFP")}</button>
      <div class="tx"><h3>${L.personality.title}</h3><p>${L.personality.text}</p><p class="kind" id="kind" aria-live="polite">${L.personality.line}</p></div></article>
    <article class="like lk-game"><div class="tx"><h3>${L.gaming.title}</h3><p>${L.gaming.text}</p></div>
      <div class="games">${L.gaming.games.map((g, i) => `<button class="game" style="--i:${i}" aria-label="${g.msg}"><span class="gc"><span class="gf">${g.logo ? `<img class="gl" src="${g.logo}" alt="" draggable="false">` : ic("gamepad-2")}<b>${g.name}</b></span><span class="gb">${g.msg.replace(g.name + ": ", "")}</span></span></button>`).join("")}</div></article>`;

  const peek = $(".peek"), cin = $("#cinPull"); let up = 0;
  const setPeek = v => { up = v; peek.style.transform = `translateY(${(1 - v) * 78}%)`; cin.style.transform = `translateY(${v * 34}px)`; };
  const goPeek = v => { const o = { v: up }; if (reduce) return setPeek(v); animate(o, { v, duration: 700, ease: v ? "outBack(1.7)" : "out(3)", onUpdate: () => setPeek(o.v) }); };
  setPeek(.28);
  drag1D(cin, { max: 70, from: () => up, move: setPeek, end: (v, tap) => goPeek(tap ? (up > .6 ? .28 : 1) : (v > .5 ? 1 : .28)) });

  const fan = $("#fan"), chips = $$(".chip-c", fan);
  const spread = on => animate(chips, { rotate: (_, i) => on ? (i - 2) * 17 : (i - 2) * 2, duration: reduce ? 0 : 800, delay: stagger(40), ease: "outBack(1.4)" });
  spread(false); onSee(fan, () => spread(true), .6);
  fan.addEventListener("click", e => { const b = e.target.closest("[data-sky]"); if (!b) return; document.documentElement.style.setProperty("--sky-top", b.dataset.sky); chips.forEach(c => c.classList.toggle("on", c === b)); });

  $("#oreo").addEventListener("click", e => {
    const el = e.currentTarget; if (reduce) return;
    animate($("img", el), { rotate: [0, -5, 5, -4, 3, 0], duration: 520, ease: "inOut(2)" });
    for (let i = 0; i < 18; i++) {
      const c = document.createElement("i"); c.className = "crumb"; const s = rand(5, 13);
      c.style.cssText = `left:${rand(12, 86)}%;width:${s}px;height:${s * rand(.6, 1)}px;border-radius:${rand(2, 5)}px;background:${i % 4 ? "#2b2320" : "#fff"}`;
      el.appendChild(c);
      animate(c, { y: [-20, rand(90, 210)], rotate: rand(-300, 300), duration: rand(500, 900), delay: rand(0, 260), ease: "in(2)", onComplete: () => animate(c, { opacity: 0, duration: 500, delay: 1200, onComplete: () => c.remove() }) });
    }
  });

  $("#infp").addEventListener("click", e => {
    const el = e.currentTarget; $("#kind").classList.add("on"); if (reduce) return;
    for (let i = 0; i < 6; i++) {
      const b = document.createElement("span"); b.className = "bfly"; b.innerHTML = "<i></i><i></i>";
      b.style.setProperty("--g", pick(["#3aa384", "#bccb3c", "#7fc7a4"])); el.appendChild(b);
      animate($$("i", b), { rotateY: (_, k) => k ? [-10, -75] : [10, 75], duration: 130, loop: 14, alternate: true, ease: "inOut(2)" });
      animate(b, { x: [0, rand(-60, 60), rand(-150, 150)], y: [0, rand(-90, -40), rand(-260, -160)], rotate: rand(-30, 30), opacity: [{ to: 1, duration: 1500 }, { to: 0, duration: 400 }], duration: 1900, delay: i * 90, ease: "out(2)", onComplete: () => b.remove() });
    }
  });
  $$(".game").forEach(g => g.addEventListener("click", () => { const on = g.classList.toggle("flip"); animate($(".gc", g), { rotateY: on ? 180 : 0, duration: reduce ? 0 : 520, ease: "out(3)" }); }));
})();

/* ---------- 6. Character: rally voli dengan Tsukishima ---------- */
(() => {
  const ch = C.character;
  $("#charBody").innerHTML = `<div class="ch-grid"><header class="sec-head left"><h2>Her Favorite Character</h2><p class="ch-n"><b>${ch.name}</b> from ${ch.from}</p><p>${ch.note}</p>
      <p class="rally"><b id="rally">0</b> <span>pukulan beruntun, terbaik <b id="best">0</b></span></p></header>
    <div class="court" id="court"><svg class="net" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4h300M0 116h300" stroke="#fff" stroke-width="8"/><path d="${Array.from({ length: 21 }, (_, i) => `M${i * 15} 4v112`).join("")}${Array.from({ length: 7 }, (_, i) => `M0 ${i * 16 + 10}h300`).join("")}" stroke="#fff" stroke-width="1.500"/></svg>
      <div class="cutout" id="tsuki">${img(C.assets.tsukishima, ch.name, ch.name)}</div>
      <button class="ball" id="ball" aria-label="Pukul bola voli"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#fff"/><path d="M32 32C24 20 24 10 30 2A30 30 0 0 1 60 22C50 18 40 22 32 32z" fill="#FFD27A"/><path d="M32 32c14-1 23 4 29 12A30 30 0 0 1 28 62c8-8 10-18 4-30z" fill="#6FAAD8"/><circle cx="32" cy="32" r="30" fill="none" stroke="#2d5679" stroke-width="2"/><path d="M32 32C24 20 24 10 30 2M32 32c14-1 23 4 29 12M32 32c-6 13-15 18-26 16M32 32C40 22 50 18 60 22M32 32c6 12 4 22-4 30M32 32C19 33 9 28 3 22" fill="none" stroke="#2d5679" stroke-width="2"/></svg></button></div></div>`;
  const court = $("#court"), ball = $("#ball"), ts = $("#tsuki"), R = 32;
  let x = 0, y = 0, vx = 0, vy = 0, rot = 0, raf = 0, last = 0, n = 0, best = 0, hop = 0;
  const W = () => court.clientWidth, F = () => court.clientHeight - 26 - R;
  const draw = () => { ball.style.transform = `translate(${x - R}px,${y - R}px) rotate(${rot}deg)`; };
  const rest = () => { x = W() * .7; y = F(); draw(); };
  const score = v => { n = v; best = Math.max(best, n); $("#rally").textContent = n; $("#best").textContent = best; };
  function jump() { const t = performance.now(); if (t - hop < 700) return; hop = t; animate(ts, { y: [0, -34, 0], duration: 620, ease: "inOut(2)" }); }
  function tick(now) {
    const dt = Math.min(.032, (now - (last || now)) / 1000); last = now;
    vy += 1250 * dt; x += vx * dt; y += vy * dt; rot += vx * dt * .9;
    if (x < R) { x = R; vx = Math.abs(vx) * .85; } if (x > W() - R) { x = W() - R; vx = -Math.abs(vx) * .85; }
    if (y < R) { y = R; vy = Math.abs(vy) * .5; }
    const tr = ts.offsetLeft + ts.offsetWidth;            // Tsukishima mem-blok bola yang lewat di depannya
    if (vx < 0 && x < tr && x > tr - 70 && y > ts.offsetTop - 40 && y < ts.offsetTop + 110) { vx = rand(150, 260); vy = -rand(260, 420); jump(); }
    if (y > F()) { y = F(); if (n) $("#rally").textContent = 0; n = 0; vy *= -.52; vx *= .7; if (Math.abs(vy) < 60) { vy = 0; draw(); if (Math.abs(vx) < 12) { raf = 0; return; } } }
    draw(); raf = requestAnimationFrame(tick);
  }
  function hit(e) {
    const r = ball.getBoundingClientRect(), off = e && e.clientX ? (r.left + r.width / 2 - e.clientX) / R : rand(-.6, .6);
    vy = -rand(640, 760); vx = clampN(vx * .3 + off * 300, -340, 340); score(n + 1);
    if (reduce) { n = 0; return; }
    if (!raf) { last = 0; raf = requestAnimationFrame(tick); }
  }
  ball.addEventListener("pointerdown", e => { e.preventDefault(); hit(e); });
  ball.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(); } });
  rest(); addEventListener("resize", () => { if (!raf) rest(); });
  if (!reduce) { ts.style.transform = "rotateX(88deg)"; onSee(court, () => { rest(); animate(ts, { rotateX: [88, 0], duration: 900, ease: "outBack(1.4)" }); }, .5); } else rest();
})();

/* ---------- 7. Moments: tumpukan polaroid ---------- */
(() => {
  const box = $("#gallery"), N = C.photos.length, ROT = [-3, 2.5, -1.5, 4, -4, 1.5, -2.5, 3];
  box.innerHTML = `<div class="deck" id="deck">${C.photos.map((p, i) => `<button class="polaroid" data-i="${i}" aria-label="Buka foto: ${p.caption}"><span class="ph">${img(C.photoFolder + p.file, p.caption, p.caption)}</span><b>${p.caption}</b><small>${p.note || ""}</small></button>`).join("")}</div>
    <div class="deck-ctl"><button class="icon-btn" data-dk="prev" aria-label="Foto sebelumnya">${ic("chevron-left")}</button><span id="dkNum"></span><button class="icon-btn" data-dk="next" aria-label="Foto berikutnya">${ic("chevron-right")}</button><button class="btn ghost" data-dk="all">${ic("layout-grid")}<span>Sebar semua</span></button></div>`;
  const deck = $("#deck"), cards = $$(".polaroid", deck);
  let order = cards.map((_, i) => i), spreadOn = false, busy = false;
  function lay() {
    order.forEach((id, k) => {
      const c = cards[id];
      c.style.zIndex = N - k; c.tabIndex = k && !spreadOn ? -1 : 0;
      c.style.transform = spreadOn ? `rotate(${ROT[id % 8] * .6}deg)` : `translate(${Math.min(k, 4) * 7 * (id % 2 ? 1 : -1)}px,${Math.min(k, 4) * 5}px) rotate(${k ? ROT[id % 8] * 1.6 : ROT[id % 8] * .5}deg)`;
    });
    $("#dkNum").textContent = `${order[0] + 1} / ${N}`;
  }
  function fling(dir) {
    if (busy || spreadOn) return; busy = true;
    const c = cards[order[0]];
    const done = () => { order.push(order.shift()); lay(); busy = false; };
    if (reduce) return done();
    c.style.transform = `translate(${dir * 330}px,-20px) rotate(${dir * 16}deg)`;
    setTimeout(done, 260);
  }
  function back() {
    if (busy || spreadOn) return;
    order.unshift(order.pop()); const c = cards[order[0]];
    if (reduce) return lay();
    c.style.transition = "none"; c.style.zIndex = N + 1; c.style.transform = "translate(-330px,-20px) rotate(-16deg)"; void c.offsetWidth; c.style.transition = ""; lay();
  }
  let s = null, dx = 0;
  deck.addEventListener("pointerdown", e => { const c = e.target.closest(".polaroid"); if (!c || spreadOn || busy || c !== cards[order[0]]) return; s = { x: e.clientX, y: e.clientY, c }; dx = 0; });
  addEventListener("pointermove", e => { if (!s) return; dx = e.clientX - s.x; if (Math.abs(dx) > 5) { s.c.style.transition = "none"; s.c.style.transform = `translate(${dx}px,${(e.clientY - s.y) * .3}px) rotate(${dx * .05}deg)`; } });
  const end = () => { if (!s) return; s.c.style.transition = ""; s = null; Math.abs(dx) > 80 ? fling(Math.sign(dx)) : lay(); };
  addEventListener("pointerup", end); addEventListener("pointercancel", end);
  deck.addEventListener("click", e => { const c = e.target.closest(".polaroid"); if (!c || Math.abs(dx) > 5) { dx = 0; return; } if (spreadOn || c === cards[order[0]]) lightbox(true, +c.dataset.i); });
  $(".deck-ctl", box).addEventListener("click", e => {
    const b = e.target.closest("[data-dk]"); if (!b) return;
    if (b.dataset.dk === "next") fling(1); else if (b.dataset.dk === "prev") back();
    else {
      const old = cards.map(c => c.getBoundingClientRect());
      spreadOn = !spreadOn; deck.classList.toggle("spread-on", spreadOn); box.classList.toggle("is-spread", spreadOn);
      $("span", b).textContent = spreadOn ? "Tumpuk lagi" : "Sebar semua"; $("use", b).setAttribute("href", spreadOn ? "#i-layers" : "#i-layout-grid");
      cards.forEach(c => { c.style.transition = "none"; }); lay();
      if (reduce) { cards.forEach(c => { c.style.transition = ""; }); return; }
      cards.forEach((c, i) => {
        const now = c.getBoundingClientRect(), t = c.style.transform, o = { p: 1 }, ox = old[i].left - now.left, oy = old[i].top - now.top;
        const put = () => { c.style.transform = `translate(${ox * o.p}px,${oy * o.p}px) ${t}`; }; put();
        animate(o, { p: 0, duration: 700, delay: i * 35, ease: "out(4)", onUpdate: put, onComplete: () => { c.style.transform = t; c.style.transition = ""; } });
      });
    }
  });
  lay();
})();

/* ---------- 8. Videos: panggung kertas dengan tirai ---------- */
(() => {
  const V = C.videos, EMPTY = "Tulis cerita singkat video ini";       // catatan contoh tidak ditampilkan
  $("#videoSub").textContent = V.sub;
  $("#videoGrid").innerHTML = `<div class="theatre" id="theatre"><div class="valance" aria-hidden="true"></div>
      <div class="vframe"><video id="stageVid" preload="metadata" playsinline></video><p class="vmiss" hidden></p><div class="cur l" aria-hidden="true"></div><div class="cur r" aria-hidden="true"></div>
        <button class="btn" id="vplay">${ic("play")}<span>Buka tirainya</span></button></div><div class="stagefloor" aria-hidden="true"></div></div>
    <div class="tickets" role="group" aria-label="Pilih video">${V.items.map((v, i) => `<button class="ticket" data-v="${i}"><b>${v.title}</b>${v.note && v.note !== EMPTY ? `<small>${v.note}</small>` : ""}</button>`).join("")}</div>`;
  const vid = $("#stageVid"), [cl, cr] = $$(".cur"), go = $("#vplay"), th = $("#theatre"), miss = $(".vmiss", th);
  const curtain = open => { th.classList.toggle("open", open); return animate([cl, cr], { scaleX: open ? .1 : 1, duration: reduce ? 0 : 1100, ease: "inOut(3)" }); };
  function load(i) {
    const v = V.items[i];
    $$(".ticket").forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-pressed", k === i); });
    vid.pause(); vid.controls = false; miss.hidden = true; vid.poster = v.poster ? V.folder + v.poster : ""; vid.src = V.folder + v.file;
  }
  function start() { if (!miss.hidden) return; curtain(true); vid.controls = true; vid.play().catch(() => {}); }
  vid.addEventListener("error", () => { if (!vid.getAttribute("src")) return; miss.hidden = false; miss.textContent = `Video belum ditambahkan: ${vid.getAttribute("src")}`; curtain(true); });
  vid.addEventListener("ended", () => { if (document.fullscreenElement) return; vid.controls = false; curtain(false); });
  go.addEventListener("click", start);
  $(".tickets").addEventListener("click", e => {
    const t = e.target.closest("[data-v]"); if (!t) return;
    if (!th.classList.contains("open")) { load(+t.dataset.v); start(); return; }
    vid.pause(); curtain(false); setTimeout(() => { load(+t.dataset.v); start(); }, reduce ? 0 : 1150);
  });
  load(0);
})();

/* ---------- 9. Cute: cilukba, telinga mengikuti kursor ---------- */
(() => {
  const F = C.cute, grid = $("#cuteGrid"), modal = $("#cuteModal");
  const frame = (p, big) => `<span class="eared${big ? " big" : ""}"><span class="ear l"></span><span class="ear r"></span><span class="ef"><span class="ph"><span class="pk">${img(F.folder + p.file, p.title, p.title)}</span><svg class="hide" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><use href="#cloud"/></svg></span></span></span>`;
  $("#cuteSub").textContent = F.sub;
  grid.innerHTML = F.items.map((p, i) => `<button class="ctile" data-cute="${i}" aria-label="Buka foto: ${p.title}">${frame(p)}<b>${p.title}</b><small>${p.note || ""}</small></button>`).join("");
  const tiles = $$(".ctile", grid);
  if (!reduce) {
    tiles.forEach(t => { $(".pk", t).style.transform = "translateY(82%)"; });
    onSee(grid, () => {
      animate($$(".pk", grid), { y: ["82%", "0%"], duration: 900, delay: stagger(130, { start: 200 }), ease: "outBack(1.2)" });
      animate($$(".hide", grid), { translateY: ["0%", "115%"], duration: 900, delay: stagger(130, { start: 350 }), ease: "inOut(3)" });
    }, .15);
    $("#cute").addEventListener("pointermove", e => tiles.forEach(t => {
      const r = t.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / 260, near = clampN(1 - Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - 60) / 420);
      t.style.setProperty("--el", `${-15 + clampN(dx, -1, 1) * 20 * near - near * 6}deg`); t.style.setProperty("--er", `${15 + clampN(dx, -1, 1) * 20 * near + near * 6}deg`);
    }));
  } else $$(".hide", grid).forEach(h => { h.style.display = "none"; });

  let idx = 0, from = null;
  function show(i) {
    const n = F.items.length; idx = (i + n) % n; const p = F.items[idx];
    modal.innerHTML = `<div class="cute-card paper" role="document"><button class="lb-x" data-cute="close" aria-label="Tutup">${ic("x")}</button>
      ${frame(p, true)}<h3>${p.title}</h3><p class="cnote">${p.note || ""}</p>
      <div class="meter-wrap"><small>Cuteness level</small><div class="meter"><i></i></div><b class="lvl">${pick(F.levels)}</b></div>
      <div class="mascot"><div class="say">${pick(F.sayings)}</div><div class="mchar">${pupImg()}</div></div>
      <div class="cute-nav"><button class="icon-btn" data-cute="prev" aria-label="Sebelumnya">${ic("chevron-left")}</button><span>${idx + 1} / ${n}</span><button class="icon-btn" data-cute="next" aria-label="Berikutnya">${ic("chevron-right")}</button></div></div>`;
    modal.hidden = false; document.body.classList.add("locked", "modal-open");
    if (reduce) { $(".hide", modal).style.display = "none"; $(".meter i", modal).style.transform = "none"; return; }
    animate($(".pk", modal), { y: ["80%", "0%"], duration: 700, delay: 180, ease: "outBack(1.3)" });
    animate($(".hide", modal), { translateY: ["0%", "115%"], duration: 700, delay: 260, ease: "inOut(3)" });
    animate($(".meter i", modal), { scaleX: [0, 1], duration: 1000, delay: 700, ease: "out(3)" });
    animate($$(".ear", modal), { rotate: (_, k) => k ? [15, 34, 10, 26, 15] : [-15, -34, -10, -26, -15], duration: 1000, delay: 500, ease: "inOut(2)" });
    setTimeout(() => !modal.hidden && burst(innerWidth / 2, innerHeight * .3, 18, 200), 700);
  }
  function close() { modal.hidden = true; document.body.classList.remove("modal-open", "locked"); if (from) from.focus({ preventScroll: true }); }
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-cute]");
    if (!el) { if (e.target === modal) close(); return; }
    const v = el.dataset.cute;
    if (v === "close") return close(); if (v === "prev") return show(idx - 1); if (v === "next") return show(idx + 1);
    from = el; if (reduce) return show(+v);
    animate($(".pk", el), { y: ["0%", "70%", "0%"], duration: 520, ease: "inOut(3)" }); setTimeout(() => show(+v), 260);
  });
  document.addEventListener("keydown", e => { if (modal.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1); });
})();

/* ---------- 11. Music: piringan hitam yang bisa diputar dengan jari ---------- */
(() => {
  $("#playerBox").innerHTML = `<div class="player" id="player"><div class="turn"><div class="disc-slot" id="discSlot"><div class="disc" id="disc"><i id="discLabel"></i></div></div><button class="sleeve" id="sleeve" aria-label="Putar atau jeda"></button></div>
    <div class="p-side"><h3 id="tTitle"></h3><p id="tArtist"></p>
      <div class="p-bar"><span id="cur">0:00</span><input id="seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="Progress"><span id="dur">0:00</span></div>
      <div class="p-ctl"><button class="icon-btn" id="prev" aria-label="Lagu sebelumnya">${ic("skip-back")}</button><button class="icon-btn main" id="play" aria-label="Putar">${ic("play")}</button><button class="icon-btn" id="next" aria-label="Lagu berikutnya">${ic("skip-forward")}</button>
        <label class="vol">${ic("volume-2")}<input id="vol" type="range" min="0" max="1" step="0.01" value=".7" aria-label="Volume"></label></div>
      <div class="lyrics" id="lyrics" hidden aria-label="Lirik" tabindex="0"></div>
      <div class="tracks">${C.tracks.map((t, i) => `<button class="track" data-t="${i}"><i style="background-image:url('${C.coverFolder + t.cover}')"></i><span>${t.title}</span><small>${t.artist}</small></button>`).join("")}</div>
      <p id="pStatus" role="status"></p></div></div>`;
  audio.volume = .7; loadTrack(0); setRange($("#vol")); setPlaying(false);
  const go = i => { loadTrack(i); audio.play().catch(noFile); }, disc = $("#disc"), slot = $("#discSlot");
  $("#play").addEventListener("click", togglePlay); $("#sleeve").addEventListener("click", togglePlay);
  $("#prev").addEventListener("click", () => audio.paused ? loadTrack(tIdx - 1) : go(tIdx - 1));
  $("#next").addEventListener("click", () => audio.paused ? loadTrack(tIdx + 1) : go(tIdx + 1));
  $$(".track").forEach(t => t.addEventListener("click", () => go(+t.dataset.t)));
  $("#seek").addEventListener("input", e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; setRange(e.target); });
  $("#vol").addEventListener("input", e => { audio.volume = +e.target.value; setRange(e.target); });
  let ang = 0, held = null, raf = 0, last = 0;
  const angle = e => { const r = slot.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  const paint = () => { disc.style.transform = `rotate(${ang}deg)`; };
  function spin(now) { raf = 0; if (audio.paused) return; if (held === null && !reduce) { ang += Math.min(50, now - (last || now)) * .12; paint(); } last = now; raf = requestAnimationFrame(spin); }
  audio.addEventListener("play", () => { last = 0; if (!raf) raf = requestAnimationFrame(spin); });
  slot.addEventListener("pointerdown", e => { held = angle(e); slot.setPointerCapture(e.pointerId); });
  slot.addEventListener("pointermove", e => {
    if (held === null) return; const a = angle(e); let d = a - held; if (d > 180) d -= 360; if (d < -180) d += 360; held = a; ang += d; paint();
    if (audio.duration) audio.currentTime = clampN(audio.currentTime + d / 360 * 8, 0, audio.duration - .2);       // satu putaran = 8 detik
  });
  ["pointerup", "pointercancel"].forEach(v => slot.addEventListener(v, () => { held = null; }));
})();

/* ---------- 12. Wishes: bintang gulung dari pita kertas ---------- */
(() => {
  const W = C.wishes, grid = $("#wishGrid");
  $("#wishSub").textContent = W.sub;
  grid.innerHTML = W.items.map((w, i) => `<div class="wish"><div class="strip"><p>${w.text}</p>${w.small ? `<small>${w.small}</small>` : ""}</div><button class="roll" aria-expanded="false" aria-label="Buka harapan ${i + 1}"><svg viewBox="0 0 100 96"><use href="#lucky"/></svg></button></div>`).join("") + `<button class="btn ghost" id="wishAll">Buka semua bintang</button>`;
  const rows = $$(".wish", grid);
  function set(row, on, delay = 0) {
    const b = $(".roll", row), s = $(".strip", row), flip = row.matches(":nth-child(even)"), w = row.clientWidth - b.offsetWidth;
    if ((b.getAttribute("aria-expanded") === "true") === on) return;
    b.setAttribute("aria-expanded", on); row.classList.toggle("open", on);
    const o = { p: on ? 0 : 1 }, dir = flip ? -1 : 1;
    animate(o, { p: on ? 1 : 0, duration: reduce ? 0 : 1000, delay, ease: "inOut(3)", onUpdate: () => {
      b.style.transform = `translateX(${dir * w * o.p}px) rotate(${dir * 540 * o.p}deg)`;
      s.style.clipPath = flip ? `inset(0 0 0 ${100 - o.p * 100}%)` : `inset(0 ${100 - o.p * 100}% 0 0)`;
    } });
  }
  rows.forEach(r => $(".roll", r).addEventListener("click", () => set(r, !r.classList.contains("open"))));
  $("#wishAll").addEventListener("click", e => { const on = !rows.every(r => r.classList.contains("open")); rows.forEach((r, i) => set(r, on, reduce ? 0 : i * 110)); });
  new MutationObserver(() => { $("#wishAll").textContent = rows.every(r => r.classList.contains("open")) ? "Gulung lagi" : "Buka semua bintang"; }).observe(grid, { subtree: true, attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", () => rows.forEach(r => { if (!r.classList.contains("open")) return; const b = $(".roll", r); b.style.transform = `translateX(${(r.matches(":nth-child(even)") ? -1 : 1) * (r.clientWidth - b.offsetWidth)}px)`; }));
  onSee(rows[0], () => set(rows[0], true, 400), .9);
})();

/* ---------- 13. Note: segel, amplop, surat ---------- */
(() => {
  const n = C.note, KEY = "birthdayNoteReaction", m = $("#noteModal");
  const store = { get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }, set(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) { /* abaikan */ } } };
  $("#noteSub").textContent = n.sub;
  $("#noteBody").innerHTML = `<button class="env" id="envBtn" aria-label="Buka pesan"><span class="back"></span><span class="sheet"></span><span class="front"></span><span class="flap"></span>
    <svg class="seal" viewBox="0 0 64 64" aria-hidden="true"><g class="sl"><path d="M32 3C15 3 4 15 4 32s11 29 28 29l-4-14 5-9-6-9 5-10z" fill="#2f6fa3"/></g><g class="sr"><path d="M32 3c17 0 28 12 28 29S49 61 32 61l-4-14 5-9-6-9 5-10z" fill="#2f6fa3"/></g><path class="sh" transform="translate(20 20)" d="M2 9.500a5.500 5.500 0 0 1 10-3.300A5.500 5.500 0 0 1 22 9.500c0 2.300-1.500 4-3 5.500L12 21l-7-6c-1.500-1.500-3-3.200-3-5.500" fill="#fff"/></svg></button><p class="env-hint">${n.hint}</p>`;
  const env = $("#envBtn"), q = s => $(s, env); let busy = false;
  const heart = (x, y) => { if (!reduce) burst(x, y, 12, 120); };
  function open() {
    const cur = store.get();
    m.innerHTML = `<div class="note-card paper" role="document"><button class="lb-x" data-note="close" aria-label="Tutup">${ic("x")}</button><h3>${n.popupTitle}</h3><small>from ${C.senderName || "someone special"}</small>
      <div class="lines">${n.paragraphs.map(p => `<p>${p}</p>`).join("")}</div>
      <div class="rx">${n.reactions.map(r => `<button class="rx-b${cur === r.id ? " on" : ""}" data-rx="${r.id}" aria-pressed="${cur === r.id}">${ic(r.icon)}${r.label}</button>`).join("")}</div>
      <p class="rx-reply" id="rxReply" aria-live="polite">${(n.reactions.find(r => r.id === cur) || {}).reply || ""}</p></div>`;
    m.hidden = false; document.body.classList.add("locked", "modal-open"); $(".lb-x", m).focus({ preventScroll: true });
    if (reduce) return;
    animate($(".note-card", m), { rotateX: [-70, 0], opacity: [0, 1], duration: 700, ease: "out(4)" });
    animate($$(".lines p, .rx", m), { opacity: [0, 1], y: [10, 0], duration: 500, delay: stagger(110, { start: 350 }), ease: "out(3)" });
  }
  function reset() { ["back", "sheet", "front", "flap", "seal", "sl", "sr", "sh"].forEach(c => { const el = q("." + c); el.style.transform = ""; el.style.opacity = ""; }); q(".flap").style.zIndex = ""; busy = false; }
  function close() { m.hidden = true; document.body.classList.remove("modal-open", "locked"); reset(); env.focus({ preventScroll: true }); }
  env.addEventListener("click", () => {
    if (busy) return; busy = true; if (reduce) return open();
    createTimeline({ defaults: { ease: "out(3)" }, onComplete: open })
      .add(q(".seal"), { scale: [1, 1.12, 1], duration: 260 })
      .add(q(".sh"), { opacity: 0, duration: 120 }, 200)
      .add(q(".sl"), { translateX: -16, translateY: 10, rotate: -28, opacity: 0, duration: 480 }, 240).add(q(".sr"), { translateX: 16, translateY: 10, rotate: 28, opacity: 0, duration: 480 }, 240)
      .add(q(".flap"), { rotateX: 180, duration: 620, ease: "inOut(3)" }, 420)
      .call(() => { q(".flap").style.zIndex = 0; }, 760)
      .add(q(".sheet"), { y: "-62%", duration: 620 }, 900);
  });
  m.addEventListener("click", e => {
    if (e.target === m || e.target.closest("[data-note]")) return close();
    const b = e.target.closest("[data-rx]"); if (!b) return;
    const same = b.classList.contains("on"), r = n.reactions.find(x => x.id === b.dataset.rx);
    $$(".rx-b", m).forEach(x => { x.classList.toggle("on", x === b && !same); x.setAttribute("aria-pressed", x === b && !same); });
    $("#rxReply").textContent = same ? "" : r.reply; store.set(same ? null : r.id);
    if (!same) { const k = b.getBoundingClientRect(); heart(k.left + k.width / 2, k.top); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !m.hidden) close(); });
})();

/* ---------- 17. Closing: lentera kertas ---------- */
(() => {
  const cl = C.closing, lines = [...cl.paragraphs, ...cl.lines];
  $("#closingBody").innerHTML = `<h2>${cl.title}</h2><div class="lanterns">${lines.map((t, i) => `<div class="ln"><button class="lan" aria-label="Lepas lentera ${i + 1}"><svg viewBox="0 0 90 130"><use href="#lantern"/></svg></button><p>${t}</p></div>`).join("")}</div>
    <p class="quiet">Tap lenteranya buat dilepas ke langit</p><p class="big">${cl.final}</p><button class="btn" data-closebook>${cl.button}</button>`;
  $$(".lan").forEach((b, i) => {
    const s = $("svg", b); let fly = false;
    if (!reduce) {                                                   // berayun hanya saat terlihat
      const sway = animate(s, { rotate: [-3, 3], duration: 2600 + i * 300, loop: true, alternate: true, ease: "inOut(2)", autoplay: false });
      new IntersectionObserver(es => es[es.length - 1].isIntersecting ? sway.resume() : sway.pause()).observe(b);
    }
    b.addEventListener("click", () => {
      if (fly || reduce) return; fly = true;
      const r = b.getBoundingClientRect(), g = s.cloneNode(true);
      g.setAttribute("class", "lan-fly"); g.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; $("#fx").appendChild(g);
      b.style.opacity = 0;
      animate(g, { translateY: -(r.bottom + 60), duration: 5200, ease: "in(1.6)" });
      animate(g, { translateX: [0, rand(20, 50), rand(-40, -10), rand(10, 60)], rotate: [0, 6, -5, 4], scale: [1, .55], duration: 5200, ease: "inOut(2)", onComplete: () => { g.remove(); fly = false; animate(b, { opacity: [0, 1], duration: 900 }); } });
    });
  });
})();
