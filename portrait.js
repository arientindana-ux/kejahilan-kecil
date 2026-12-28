/* =====================================================================
   JEJE'S DIGITAL PORTRAIT — foto diubah jadi ribuan karakter (Canvas API)
   Pengaturan: CONTENT.portrait, CONTENT.portraitTexts, CONTENT.audioConfig
   ===================================================================== */
(() => {
  const PT = CONTENT.portrait, AC = CONTENT.audioConfig;
  const RAMP = " .'^,:;il!+*=x#%@".split("");
  const T_FORM = 7.4;                                   // detik sampai wajah utuh
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

  /* ---------- Warna: biru -> cyan -> baby blue -> putih, sedikit lavender/pink ---------- */
  const STOPS = [[0, [24, 52, 110]], [.35, [52, 120, 214]], [.6, [96, 206, 255]], [.85, [198, 230, 250]], [1, [255, 255, 255]]];
  function base(l) {
    for (let i = 1; i < STOPS.length; i++) if (l <= STOPS[i][0]) {
      const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i], f = (l - a) / (b - a);
      return ca.map((v, k) => v + (cb[k] - v) * f);
    }
    return [255, 255, 255];
  }
  const COLORS = [];
  [null, [185, 166, 255], [255, 182, 230]].forEach(acc => {
    for (let b = 0; b < 24; b++) {
      let c = base((b + .5) / 24);
      if (acc) c = c.map((v, k) => v + (acc[k] - v) * .55);
      COLORS.push(`rgb(${c.map(Math.round).join(",")})`);
    }
  });

  /* ---------- Placeholder kalau foto belum ada / tidak bisa dibaca ---------- */
  function placeholder(x, w, h) {
    x.fillStyle = "#000"; x.fillRect(0, 0, w, h);
    const g = x.createRadialGradient(w * .5, h * .46, h * .04, w * .5, h * .5, h * .45);
    g.addColorStop(0, "#fff"); g.addColorStop(1, "#667");
    x.fillStyle = g; x.beginPath(); x.ellipse(w * .5, h * .5, w * .3, h * .38, 0, 0, 7); x.fill();
    x.fillStyle = "#223"; x.beginPath(); x.ellipse(w * .5, h * .3, w * .33, h * .2, 0, Math.PI, 0); x.fill();
    x.fillStyle = "#000";
    [.4, .6].forEach(px => { x.beginPath(); x.ellipse(w * px, h * .47, w * .04, h * .03, 0, 0, 7); x.fill(); });
    x.strokeStyle = "#445"; x.lineWidth = Math.max(1, h * .012);
    x.beginPath(); x.moveTo(w * .5, h * .5); x.lineTo(w * .49, h * .58); x.stroke();
    x.beginPath(); x.arc(w * .5, h * .6, w * .09, .2, Math.PI - .2); x.stroke();
  }

  /* ---------- Engine ---------- */
  class Ascii {
    constructor(canvas, o = {}) {
      this.c = canvas; this.ctx = canvas.getContext("2d");
      this.o = Object.assign({ cols: PT.cols, speed: 1, static: false, fps: 0 }, o);
      this.t = this.o.static ? 99 : 0; this.paused = true; this.running = false; this.last = 0;
      this.m = { x: 0, y: 0, k: 0 };
      this.ready = this.build();
      if (!reduce && !this.o.calm) this.touch();
    }
    touch() {
      const to = k => animate(this.m, { k, duration: k ? 260 : 900, ease: "out(3)", onUpdate: () => { if (!this.running) this.draw(); } });
      this.c.addEventListener("pointerenter", () => to(1));
      ["pointerleave", "pointercancel"].forEach(v => this.c.addEventListener(v, () => to(0)));
      this.c.addEventListener("pointermove", e => {
        const r = this.c.getBoundingClientRect();
        this.m.x = (e.clientX - r.left) / r.width * this.cols; this.m.y = (e.clientY - r.top) / r.height * this.rows;
        if (!this.running && !this.q) this.q = requestAnimationFrame(() => { this.q = 0; this.draw(); });
      });
    }
    async build() {
      let src = null;
      try { src = await loadImg(PT.photo); } catch (e) { /* foto belum ada */ }
      const cols = this.cols = this.o.cols, rows = this.rows = Math.round(cols / PT.aspect / 2);
      const fresh = () => { const w = document.createElement("canvas"); w.width = cols; w.height = rows; return w.getContext("2d", { willReadFrequently: true }); };
      let x = fresh();
      const paint = () => {
        if (!src) return placeholder(x, cols, rows);
        let cw = src.width, ch = src.height;
        if (cw / ch > PT.aspect) cw = ch * PT.aspect; else ch = cw / PT.aspect;
        cw /= PT.zoom; ch /= PT.zoom;
        const sx = clamp(src.width * PT.focus.x - cw / 2, 0, src.width - cw), sy = clamp(src.height * PT.focus.y - ch / 2, 0, src.height - ch);
        x.fillStyle = "#000"; x.fillRect(0, 0, cols, rows);
        x.drawImage(src, sx, sy, cw, ch, 0, 0, cols, rows);
      };
      paint();
      let data;
      try { data = x.getImageData(0, 0, cols, rows).data; }
      catch (e) { console.warn("Portrait: foto tidak bisa dibaca (buka lewat Live Server/hosting, bukan file://). Memakai placeholder."); src = null; x = fresh(); paint(); data = x.getImageData(0, 0, cols, rows).data; }
      this.placeholder = !src;

      /* kecerahan -> normalisasi -> kontras/gamma -> penajam -> vignette */
      const n = cols * rows, L = new Float32Array(n);
      for (let i = 0; i < n; i++) L[i] = (.299 * data[i * 4] + .587 * data[i * 4 + 1] + .114 * data[i * 4 + 2]) / 255;
      const sorted = Float32Array.from(L).sort(), lo = sorted[Math.floor(n * .03)], hi = sorted[Math.floor(n * .97)] || 1;
      for (let i = 0; i < n; i++) {
        let v = clamp((L[i] - lo) / Math.max(.05, hi - lo));
        v = clamp((v - .5) * PT.contrast + .5);
        L[i] = Math.pow(v, PT.gamma);
        if (PT.invert) L[i] = 1 - L[i];
      }
      const B = new Float32Array(n);                           // blur 3x3
      for (let y = 0; y < rows; y++) for (let xx = 0; xx < cols; xx++) {
        let s = 0, c = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const px = xx + dx, py = y + dy;
          if (px >= 0 && px < cols && py >= 0 && py < rows) { s += L[py * cols + px]; c++; }
        }
        B[y * cols + xx] = s / c;
      }
      let maxD = .001;
      const det = new Float32Array(n);
      for (let i = 0; i < n; i++) { det[i] = Math.abs(L[i] - B[i]); if (det[i] > maxD) maxD = det[i]; }
      const sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
      const P = { gx: [], gy: [], lv: [], idx: [], col: [], delay: [], dur: [], sx: [], sy: [] };
      for (let y = 0; y < rows; y++) for (let xx = 0; xx < cols; xx++) {
        const i = y * cols + xx;
        let v = clamp(L[i] + PT.sharpen * (L[i] - B[i]));
        const nx = (xx / cols - .5) * 1.9, ny = (y / rows - .5) * 1.9, d = Math.hypot(nx, ny);
        v *= 1 - PT.vignette * sm(.55, 1.05, d);
        if (v < .08) continue;
        const k = P.gx.length, h = (i * 2654435761 >>> 0) / 4294967296;
        P.gx.push(xx); P.gy.push(y); P.lv.push(v);
        P.idx.push(Math.max(1, Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))));
        const b = Math.min(23, Math.floor(v * 24));
        P.col.push(h > .955 ? 24 + b + (h > .98 ? 24 : 0) : b);   // sedikit aksen lavender/pink
        P.delay.push(.2 + 2.3 * Math.min(1.1, d) + 1.1 * Math.pow(det[i] / maxD, .55) + h * .8);   // mekar dari tengah wajah ke luar
        P.dur.push(2.2 + h * .8);
        const an = h * Math.PI * 2, far = cols * (.05 + .09 * (((i * 40503) >>> 0) % 1000) / 1000);
        P.sx.push(Math.cos(an) * far); P.sy.push(Math.sin(an) * far / 2);                          // jarak awal dari tempatnya, bukan posisi di kanvas
      }
      this.P = P; this.N = P.gx.length;
      this.order = Array.from({ length: this.N }, (_, i) => i).sort((a, b) => P.col[a] - P.col[b]);
      this.resize();
    }
    resize() {
      if (!this.P) return;
      const c = this.c, dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
      if (!w || !h) return;
      c.width = w * dpr; c.height = h * dpr;
      this.cw = w / this.cols; this.ch = h / this.rows;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.ctx.font = `${Math.max(4, this.cw / .6)}px ui-monospace,Menlo,Consolas,monospace`;
      this.ctx.textAlign = "center"; this.ctx.textBaseline = "middle";
      this.draw();
    }
    draw() {
      if (!this.P || !this.cw) return;
      const { ctx, P, t, cw, ch, cols, rows } = this, m = this.m, lf = this.o.calm ? 0 : clamp((t - T_FORM) / 2), live = lf * lf * (3 - 2 * lf);
      ctx.globalAlpha = 1; ctx.clearRect(0, 0, cols * cw, rows * ch);
      const sc = ((t * 9) % (rows + 24)) - 12, ox = Math.sin(t * .5) * .3, oy = Math.cos(t * .4) * .2;
      let last = -1;
      for (let j = 0; j < this.N; j++) {
        const i = this.order[j], p = (t - P.delay[i]) / P.dur[i], la = .35 + .65 * P.lv[i];
        if (p <= 0) continue;                                      // belum gilirannya: tidak digambar sama sekali
        let x = P.gx[i], y = P.gy[i], a = la, chr = RAMP[P.idx[i]];
        if (p < 1) {
          const r = Math.pow(1 - p, 3), w = r * 1.4, cs = Math.cos(w), sn = Math.sin(w);          // melayang masuk sambil sedikit melengkung
          x += (P.sx[i] * cs - P.sy[i] * 2 * sn) * r; y += (P.sx[i] * sn / 2 + P.sy[i] * cs) * r;
          a = la * p * p * (3 - 2 * p);
        }
        if (live > 0) {
          a *= 1 - live * .2 * (.5 - .5 * Math.sin(x * .16 + y * .11 - t * 1.7));                  // aliran data
          const near = 1 - Math.abs(y - sc) / 4; if (near > 0) a = Math.min(1, a + .3 * near * live);   // garis scan
          x += ox * live; y += oy * live;
        }
        if (m.k > .01) {                                           // huruf menjauh dari jari / kursor
          const dx = x - m.x, dy = (y - m.y) * 2, q = Math.hypot(dx, dy) || .01, rad = cols * .17;
          if (q < rad) { const f = Math.pow(1 - q / rad, 1.4) * rad * .9 * m.k; x += dx / q * f; y += dy / q * f / 2; }
        }
        if (P.col[i] !== last) { ctx.fillStyle = COLORS[P.col[i]]; last = P.col[i]; }
        ctx.globalAlpha = a;
        ctx.fillText(chr, (x + .5) * cw, (y + .5) * ch);
      }
      ctx.globalAlpha = 1;
    }
    loop = now => {
      if (!this.running) return;
      requestAnimationFrame(this.loop);
      if (this.o.fps && now - this.last < 1000 / this.o.fps) return;
      const dt = Math.min(.05, (now - (this.last || now)) / 1000) * this.o.speed; this.last = now;
      if (this.paused) return;
      this.t += dt; this.draw();
      if (this.o.onFrame) this.o.onFrame(this.t);
    };
    start() { this.t = .5; this.paused = false; this.last = 0; if (!this.running) { this.running = true; requestAnimationFrame(this.loop); } }
    stop() { this.running = false; this.paused = true; }
    reset() { this.stop(); this.t = this.o.static ? 99 : 0; this.draw(); }
    toggle() { this.paused = !this.paused; return this.paused; }
  }

  /* dipakai pesan "A Little Confession": portrait mungil yang terbentuk cepat */
  window.JXPortrait = {
    Ascii,
    mini(canvas) {
      const e = new Ascii(canvas, { cols: 42, speed: 2.6, fps: 30, calm: false });
      e.ready.then(() => { e.resize(); e.start(); });
      return e;
    }
  };

  /* ---------- Kartu di section + overlay ---------- */
  const small = innerWidth < 720;
  const sec = $("#portrait");
  if (!sec) return;
  $("#ptSub").textContent = PT.sub;
  $("#ptBody").innerHTML = `<button class="jx-ptcard" data-pt="open" aria-label="Buka ${PT.cardTitle}">
      <span class="jx-ptprev"><canvas id="jxPrev"></canvas></span>
      <span class="jx-ptinfo"><b>${PT.cardTitle}</b><span>${PT.cardText}</span><span class="jx-cta">${PT.button}</span><small id="jxPtNote"></small></span></button>`;
  const prev = new Ascii($("#jxPrev"), { cols: small ? 40 : 54, static: true });
  prev.ready.then(() => { prev.resize(); if (prev.placeholder) $("#jxPtNote").textContent = PT.placeholderNote; });

  const root = document.createElement("div");
  root.className = "jx-pt"; root.id = "jxPt"; root.hidden = true;
  root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Digital portrait");
  root.innerHTML = `<div class="jx-pt-sky" aria-hidden="true"></div>
    <svg class="cloud jx-pc1" aria-hidden="true"><use href="#cloud"/></svg><svg class="cloud jx-pc2" aria-hidden="true"><use href="#cloud"/></svg>
    <button class="lb-x" data-pt="close" aria-label="Tutup">${ic("x")}</button>
    <div class="jx-pt-stage"><canvas id="jxPtCanvas"></canvas><div class="jx-words" id="jxWords" aria-live="polite"></div>
      <div class="jx-pt-gate" id="jxGate"><p id="jxGateNote"></p><button class="btn light" data-pt="reveal">${PT.button}</button></div></div>
    <div class="jx-pt-ctl" id="jxCtl"><button data-pt="pause" aria-label="Pause">${ic("pause")}</button><button data-pt="replay" aria-label="Putar ulang">${ic("rotate-ccw")}</button>
      <div class="jx-bar"><i id="jxBar"></i></div><span id="jxTime">0:00</span>
      <label class="jx-vol">${ic("volume-2")}<input id="jxVol" type="range" min="0" max="1" step=".01" value="${AC.volume}" aria-label="Volume"></label></div>
    <p class="jx-status" id="jxStatus"></p>`;
  document.body.appendChild(root);
  const sky = $(".jx-pt-sky", root);
  for (let i = 0; i < (small ? 14 : 26); i++) {
    const s = document.createElement("i");
    s.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 100)}%;width:${rand(2, 4)}px;height:${rand(2, 4)}px;animation-duration:${rand(4, 9)}s;animation-delay:${rand(0, 5)}s`;
    sky.appendChild(s);
  }

  const pa = JX.audio("portrait", AC.clarity, AC.volume);
  let eng = null, wordIdx = 0, nextWord = 0, started = false;
  const gate = $("#jxGate", root), bar = $("#jxBar", root), time = $("#jxTime", root), status = $("#jxStatus", root), words = $("#jxWords", root);
  const slots = [[2, 12, "l"], [2, 26, "r"], [0, 54, "l"], [0, 68, "r"], [4, 38, "r"], [4, 82, "l"]];

  function showWord() {
    const [off, top, side] = slots[wordIdx % slots.length];
    const w = document.createElement("span");
    w.className = "jx-word"; w.textContent = CONTENT.portraitTexts[wordIdx % CONTENT.portraitTexts.length];
    w.style.cssText = `top:${top}%;${side === "l" ? "left" : "right"}:${off}%`;
    words.appendChild(w); setTimeout(() => w.remove(), 3200);
    wordIdx++;
  }
  function onFrame(t) {
    if (t > T_FORM - 1.2 && t >= nextWord) { showWord(); nextWord = t + 2.9; }
    const d = pa.duration;
    const prog = d && isFinite(d) ? pa.currentTime / d : Math.min(1, t / 90);
    bar.style.transform = `scaleX(${prog})`;
    time.textContent = JX.fmt(d && isFinite(d) ? pa.currentTime : t);
  }
  function ensure() {
    if (eng) return eng;
    eng = new Ascii($("#jxPtCanvas", root), { cols: small ? Math.round(PT.cols * .62) : PT.cols, fps: small ? 30 : 0, onFrame });
    eng.ready.then(() => { $("#jxGateNote", root).textContent = eng.placeholder ? PT.placeholderNote : ""; });
    return eng;
  }
  function reveal() {
    const e = ensure();
    gate.classList.add("gone"); started = true; wordIdx = 0; nextWord = 0; words.innerHTML = "";
    status.textContent = "";
    pa.currentTime = 0;
    pa.play().catch(() => { status.textContent = `File musik belum ada: ${AC.clarity}`; });
    if (reduce) { e.t = T_FORM + 2; e.paused = false; e.draw(); e.paused = true; onFrame(e.t); return; }
    e.start();
  }
  pa.addEventListener("error", () => { status.textContent = `File musik belum ada: ${AC.clarity}`; });
  $("#jxVol", root).addEventListener("input", ev => { pa.volume = +ev.target.value; });

  function open() {
    root.hidden = false; root.classList.remove("out"); started = false;
    document.body.classList.add("locked");
    void root.offsetWidth; root.classList.add("on");
    gate.classList.remove("gone");
    const e = ensure(); e.reset(); e.ready.then(() => { e.resize(); e.reset(); });
    $("#jxCtl button[data-pt=pause]", root).innerHTML = ic("pause");
    bar.style.transform = "scaleX(0)"; time.textContent = "0:00"; words.innerHTML = "";
    $(".jx-pt-gate .btn", root).focus({ preventScroll: true });
  }
  function close() {
    pa.pause(); if (eng) eng.stop();
    root.classList.add("out"); root.classList.remove("on");
    setTimeout(() => { root.hidden = true; root.classList.remove("out"); document.body.classList.remove("locked"); }, reduce ? 0 : 500);
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-pt]"); if (!a) return;
    const v = a.dataset.pt;
    if (v === "open") open();
    else if (v === "close") close();
    else if (v === "reveal") reveal();
    else if (v === "pause" && started && eng) {
      const paused = eng.toggle();
      a.innerHTML = ic(paused ? "play" : "pause");
      if (paused) pa.pause(); else pa.play().catch(() => {});
    } else if (v === "replay" && started) { reveal(); $("#jxCtl button[data-pt=pause]", root).innerHTML = ic("pause"); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !root.hidden) close(); });
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { prev.resize(); if (eng) eng.resize(); }, 150); });
})();
