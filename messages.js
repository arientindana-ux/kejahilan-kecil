/* =====================================================================
   Halaman Messages (buku malam yang bisa dibalik), kartu kutipan, notifikasi "yapping", mesin kapsul
   Semua teks ada di content.js (CONTENT.messages, quoteContent, popupConfig, machine)
   ===================================================================== */
(() => {
  const MC = CONTENT.messageCenter, MS = CONTENT.messages, Q = CONTENT.quoteContent, PC = CONTENT.popupConfig.yapping, MA = CONTENT.machine, N = MS.length;
  const pupSvg = `<svg viewBox="0 0 200 170" aria-hidden="true"><use href="#pup"/></svg>`;
  const lock = on => document.body.classList.toggle("locked", on);

  /* ---------- Buku malam: kiri bulan, kanan pesan. Bulannya makin penuh tiap halaman ---------- */
  $("#msTitle").textContent = MC.title;
  $("#msSub").textContent = MC.sub;
  const moon = i => {                                                      // i = 0 sabit tipis ... N-1 purnama
    const k = 1 - 2 * ((i + .6) / (N - .4)), rx = Math.abs(k) * 70;
    return `<svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="70" fill="#16365a"/><path d="M110 40A70 70 0 0 1 110 180A${rx} 70 0 0 ${k > 0 ? 0 : 1} 110 40z" fill="#FFF3D6"/>
      ${[[24, 40], [190, 26], [204, 150], [36, 182], [70, 18], [168, 204]].map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="${j % 2 ? 1.6 : 2.4}" fill="#C6E6FA"/>`).join("")}</svg>`;
  };
  const left = i => `<div class="nb-l">${moon(i)}<span>${i + 1} / ${N}</span></div>`;
  const right = i => `<div class="nb-r"><h3>${MS[i].title}</h3><p>${MS[i].teaser}</p><button class="btn light" data-open-msg="${MS[i].id}">${ic("mail-open")}<span>${MC.openLabel}</span></button></div>`;
  $("#msGrid").innerHTML = `<div class="nb" id="nb"><div class="pg l"></div><div class="pg r"></div><div class="leaf" hidden><div class="pg r face"></div><div class="pg l face bk"></div></div></div>
    <div class="nb-ctl"><button class="icon-btn" data-nb="-1" aria-label="Pesan sebelumnya">${ic("chevron-left")}</button><div class="nb-dots">${MS.map((m, i) => `<button data-nbgo="${i}" aria-label="${m.title}"></button>`).join("")}</div><button class="icon-btn" data-nb="1" aria-label="Pesan berikutnya">${ic("chevron-right")}</button></div>`;
  const nb = $("#nb"), L = $(".nb>.pg.l"), Rr = $(".nb>.pg.r"), leaf = $(".leaf", nb), lf = $(".face.r", leaf), lb = $(".face.l", leaf), dots = $$("[data-nbgo]");
  let at = 0, busy = false;
  const mark = () => dots.forEach((d, i) => { d.classList.toggle("on", i === at); d.setAttribute("aria-current", i === at); });
  function flip(to) {
    to = clampN(to, 0, N - 1); if (busy || to === at) return;
    const fwd = to > at, from = at; at = to; mark();
    if (reduce) { L.innerHTML = left(to); Rr.innerHTML = right(to); return; }
    busy = true; leaf.hidden = false;
    const a = fwd ? from : to, b = fwd ? to : from;                       // lembar: depan = kanan(a), belakang = kiri(b)
    lf.innerHTML = right(a); lb.innerHTML = left(b); L.innerHTML = left(a); Rr.innerHTML = right(b);
    animate(leaf, { rotateY: fwd ? [0, -180] : [-180, 0], duration: 850, ease: "inOut(3)", onComplete: () => { L.innerHTML = left(at); Rr.innerHTML = right(at); leaf.hidden = true; busy = false; } });
  }
  L.innerHTML = left(0); Rr.innerHTML = right(0); mark();
  $("#msGrid").addEventListener("click", e => { const b = e.target.closest("[data-nb]"), d = e.target.closest("[data-nbgo]"); if (b) flip(at + +b.dataset.nb); if (d) flip(+d.dataset.nbgo); });
  let sx = null;
  nb.addEventListener("pointerdown", e => { sx = e.clientX; });
  addEventListener("pointerup", e => { if (sx === null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 50) flip(at + (d < 0 ? 1 : -1)); });

  $("#msExtra").innerHTML = `<figure class="jx-tweet paper"><header><span class="av">${pupSvg}</span><div><b>${Q.name}</b><small>${Q.handle}, ${Q.time}</small></div></header>
      <p>${Q.text}</p><button class="lk" data-lk aria-pressed="false" aria-label="Like">${ic("heart")}<span>${Q.likes}</span></button></figure>`;
  $("[data-lk]").addEventListener("click", e => {
    const lk = e.currentTarget, on = lk.classList.toggle("on");
    $("span", lk).textContent = Q.likes + (on ? 1 : 0); lk.setAttribute("aria-pressed", on);
    if (on) burstAt($(".ic", lk), 8);
  });

  /* ---------- Isi pesan ---------- */
  const modal = document.createElement("div");
  modal.className = "jx-modal"; modal.hidden = true;
  modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true"); modal.setAttribute("aria-label", "Pesan");
  document.body.appendChild(modal);
  let mini = null, voice = null, lastFocus = null;
  const voiceLabel = on => `${ic(on ? "pause" : "mic")}<span>Voice note</span>`;
  function openMsg(id) {
    const m = MS.find(x => x.id === id); if (!m) return;
    lastFocus = document.activeElement;
    const hasList = m.list && m.list.items && m.list.items.length;
    modal.innerHTML = `<article class="jx-pop ${m.variant || ""}" role="document"><button class="lb-x" data-jm="close" aria-label="Tutup">${ic("x")}</button><h3>${m.title}</h3>
      ${m.miniPortrait ? `<canvas class="jx-mini" aria-hidden="true"></canvas>` : ""}
      <div class="jx-mbody">${m.paragraphs.map(p => `<p>${p}</p>`).join("")}${hasList ? `<div class="jx-mlist"><b>${m.list.title}</b><ul>${m.list.items.map(t => `<li>${t}</li>`).join("")}</ul></div>` : ""}${m.signature ? `<p class="jx-sig">${m.signature}</p>` : ""}</div>
      ${m.voice ? `<button class="btn light" data-jm="voice">${voiceLabel(false)}</button>` : ""}</article>`;
    modal.hidden = false; lock(true); $(".lb-x", modal).focus({ preventScroll: true });
    if (!reduce) {
      animate($(".jx-pop", modal), { rotateY: [-60, 0], opacity: [0, 1], duration: 700, ease: "out(4)" });
      animate($$(".jx-mbody>*", modal), { opacity: [0, 1], y: [10, 0], duration: m.variant === "calm" ? 1100 : 600, delay: stagger(m.variant === "calm" ? 420 : 160, { start: 300 }), ease: "out(3)" });
    }
    if (m.miniPortrait && window.JXPortrait) mini = JXPortrait.mini($(".jx-mini", modal));
    if (m.voice) { voice = JX.audio("voice", m.voice, CONTENT.audioConfig.volume); voice.onplay = voice.onpause = () => { const b = $("[data-jm=voice]", modal); if (b && voice) b.innerHTML = voiceLabel(!voice.paused); }; }
  }
  function closeMsg() {
    if (modal.hidden) return;
    if (mini) { mini.stop(); mini = null; }
    if (voice) { voice.pause(); voice = null; }
    modal.hidden = true; lock(false);
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener("click", e => { const c = e.target.closest("[data-open-msg]"); if (c) openMsg(c.dataset.openMsg); });
  modal.addEventListener("click", e => {
    const a = e.target.closest("[data-jm]");
    if (e.target === modal || (a && a.dataset.jm === "close")) closeMsg();
    else if (a && voice) voice.paused ? voice.play().catch(() => toast("File voice note belum ada")) : voice.pause();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMsg(); });

  /* ---------- Notifikasi chat "yapping" (muncul sekali, tidak memaksa) ---------- */
  let seen = !PC.enabled;
  try { seen = seen || sessionStorage.getItem(PC.storageKey) === "1"; } catch (e) { /* abaikan */ }
  if (!seen) {
    const nt = document.createElement("div");
    nt.className = "jx-notif paper"; nt.setAttribute("role", "status"); nt.hidden = true;
    nt.innerHTML = `<button class="jx-nx" aria-label="Tutup notifikasi">${ic("x")}</button><div class="jx-nh"><span class="av">${pupSvg}</span><div><b>${PC.from}</b><small>now</small></div></div>
      ${PC.lines.map(l => `<p>${l}</p>`).join("")}<button class="btn" data-nopen>${PC.open}</button>`;
    document.body.appendChild(nt);
    const hide = () => { if (reduce) return nt.remove(); animate(nt, { y: 24, opacity: 0, duration: 220, ease: "in(2)", onComplete: () => nt.remove() }); };
    $(".jx-nx", nt).addEventListener("click", hide);
    $("[data-nopen]", nt).addEventListener("click", () => { hide(); openMsg(PC.messageId); });
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting || !document.body.classList.contains("opened")) return;
      io.disconnect();
      setTimeout(() => {
        try { sessionStorage.setItem(PC.storageKey, "1"); } catch (e) { /* abaikan */ }
        nt.hidden = false; if (!reduce) animate(nt, { y: [40, 0], opacity: [0, 1], duration: 450, ease: "out(4)" });
        const away = new IntersectionObserver(e => { if (!e[e.length - 1].isIntersecting) bye(); });   // pindah halaman: ikut pamit
        const timer = setTimeout(() => bye(), PC.autoHide), bye = () => { clearTimeout(timer); away.disconnect(); hide(); };
        away.observe($("#messages"));
      }, PC.delay);
    }, { threshold: .3 });
    io.observe($("#msExtra"));
  }

  /* ---------- Mesin kapsul: tarik tuasnya ---------- */
  $("#exTitle").textContent = MA.title;
  $("#exSub").textContent = "Tarik tuasnya. Kumpulkan semua bintangnya.";
  const COL = ["#A9D6F5", "#6FAAD8", "#FFD27A", "#F7C6D6", "#DCEFFA", "#8CC4EC"];
  const cap = (x, y, r, i) => `<g class="cp" style="--i:${i}"><g transform="translate(${x} ${y}) rotate(${i * 47})"><circle r="${r}" fill="#fff"/><path d="M${-r} 0a${r} ${r} 0 0 1 ${2 * r} 0z" fill="${COL[i % 6]}"/><path d="M${-r} 0h${2 * r}" stroke="#2d5679" stroke-opacity=".25"/></g></g>`;
  const spots = [[58, 176], [96, 182], [134, 178], [172, 184], [210, 176], [76, 146], [116, 148], [154, 148], [194, 146], [96, 116], [136, 116], [174, 118]];
  $("#exBody").innerHTML = `<div class="mach" id="mach"><svg viewBox="0 0 340 420" role="img" aria-label="Mesin kapsul">
      <path d="M36 206C24 90 70 24 134 24s110 66 98 182z" fill="#EAF5FC"/>${spots.map(([x, y], i) => cap(x, y, 19, i)).join("")}<path d="M36 206C24 90 70 24 134 24s110 66 98 182z" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-width="6"/><path d="M62 160C58 100 80 62 108 50" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
      <rect x="106" y="8" width="56" height="20" rx="4" fill="#2f6fa3"/><path d="M18 204h232v170a10 10 0 0 1-10 10H28a10 10 0 0 1-10-10z" fill="#8CC4EC"/><path d="M134 204h116v170a10 10 0 0 1-10 10H134z" fill="#7fb9e3"/><path d="M12 200h244v18H12z" fill="#fff"/>
      <rect x="78" y="280" width="112" height="78" rx="8" fill="#1f4766"/><path d="M78 350h112v8a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8z" fill="#fff"/>
      <path transform="translate(122 236)" d="M2 9.500a5.500 5.500 0 0 1 10-3.300A5.500 5.500 0 0 1 22 9.500c0 2.300-1.500 4-3 5.500L12 21l-7-6c-1.500-1.500-3-3.200-3-5.500" fill="#fff"/>
      <path d="M36 384h36v16H36zM196 384h36v16h-36z" fill="#2f6fa3"/><rect x="250" y="248" width="26" height="60" rx="4" fill="#2f6fa3"/><g id="drop"></g></svg>
      <button class="lever" id="lever" aria-label="Tarik tuas"><i></i></button></div>
    <div class="jx-jar" id="jxJar"></div><p class="quiet" id="jxCount"></p>`;
  const res = $("#exRes"), jar = $("#jxJar"), lever = $("#lever"), arm = $("i", lever), got = new Set(); let run = false, lv = 0;
  res.innerHTML = `<div class="slip paper" id="slip" aria-live="polite"><p>Belum ada bintang. Tarik tuasnya!</p></div>`;
  const slip = $("#slip");
  function drawJar() {
    jar.innerHTML = MA.items.map((_, i) => `<button data-star="${i}" class="${got.has(i) ? "on" : ""}" ${got.has(i) ? "" : "disabled"} aria-label="Bintang ${i + 1}"><svg viewBox="0 0 100 96"><use href="#lucky"/></svg></button>`).join("");
    $("#jxCount").textContent = `${got.size} / ${MA.items.length} stars collected`;
  }
  function say(i) { $("p", slip).textContent = MA.items[i]; if (!reduce) animate(slip, { scaleY: [.1, 1], opacity: [0, 1], duration: 500, ease: "out(4)" }); }
  const setArm = v => { lv = v; arm.style.transform = `rotate(${18 + v * 122}deg)`; };
  function back(v = lv) { const o = { v }; animate(o, { v: 0, duration: reduce ? 0 : 700, ease: "outBack(1.6)", onUpdate: () => setArm(o.v) }); if (reduce) setArm(0); }
  function prize() { const rest = MA.items.map((_, i) => i).filter(i => !got.has(i)), i = pick(rest.length ? rest : MA.items.map((_, k) => k)); got.add(i); say(i); drawJar(); run = false; }
  function pull() {
    if (run) return back(); run = true;
    if (reduce) { back(); return prize(); }
    const c = Math.floor(rand(0, 6)), d = $("#drop"); d.innerHTML = cap(134, 326, 24, c);
    animate($$(".cp", $("#mach")).slice(0, spots.length), { translateY: () => [0, -rand(8, 34), 0], translateX: () => [0, rand(-8, 8), 0], rotate: () => [0, rand(-60, 60), 0], duration: 800, ease: "inOut(2)" });
    animate($("#mach svg"), { rotate: [0, -1.2, 1.2, -.8, 0], duration: 620, ease: "inOut(2)" });
    animate($(".cp", d), { translateY: [-60, 0], opacity: [{ to: 0, duration: 1 }, { to: 1, duration: 120 }], duration: 620, delay: 760, ease: "outBounce" });
    setTimeout(back, 260);
    setTimeout(() => { burstAt($("#drop"), 14, 130); d.innerHTML = ""; prize(); }, 1750);
  }
  setArm(0);
  drag1D(lever, { max: 110, from: () => 0, move: v => { if (!run) setArm(v); }, end: (v, tap) => {
    if (run) return;
    if (tap && !reduce) { const o = { v: 0 }; animate(o, { v: 1, duration: 260, ease: "in(2)", onUpdate: () => setArm(o.v), onComplete: pull }); } else v > .7 || tap ? pull() : back();
  } });
  jar.addEventListener("click", e => { const s = e.target.closest("[data-star]"); if (s) say(+s.dataset.star); });
  drawJar();
})();
