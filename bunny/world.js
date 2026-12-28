/* =====================================================================
   BLUE BUNNY / WORLD — panggung piksel: langit siang/malam, awan, bukit,
   bintang, hati, dan kelincinya. Berhenti total saat tidak terlihat.
   ===================================================================== */
window.BunnyWorld = class {
  constructor(canvas, { still }) {
    this.c = canvas; this.g = canvas.getContext("2d"); this.still = still;
    this.m = new BunnyMotion(still); this.m.onLand = h => this.land(h);
    this.parts = []; this.night = 0; this.toNight = 0; this.cx = .5; this.toX = .5; this.t = 0; this.emit = 0; this.raf = 0; this.last = 0; this.live = false;
    this.clouds = [[.1, 24, 1, 1.5], [.74, 12, 0, 1], [.52, 52, 0, 2.1], [.92, 46, 1, 1.2]];
    this.resize();
  }
  /* ---- lapisan diam, digambar sekali per ukuran ---- */
  resize() {
    const w = this.c.clientWidth, h = this.c.clientHeight; if (!w || !h) return;
    this.S = w < 560 ? 2 : 3; this.w = this.c.width = Math.ceil(w / this.S); this.h = this.c.height = Math.ceil(h / this.S);
    this.c.style.setProperty("--s", this.S); this.ground = this.h - 24;
    this.day = this.scene(["#9fd3f7", "#b4def9", "#c9e9fc", "#def3fd", "#eefaff"], ["#8fc6ee", "#a9d8f6", "#c0e5fb"], 0);
    this.dark = this.scene(["#0b1836", "#112348", "#18305e", "#214077", "#2c5490"], ["#16294f", "#1d3664", "#28477c"], 1);
    this.cl = [0, 1].map(n => [[34, 13], [52, 18]].map(([a, b]) => this.cloud(a, b, n)));
    this.draw();
  }
  layer(w, h, fn) { const c = document.createElement("canvas"); c.width = w; c.height = h; fn(c.getContext("2d")); return c; }
  scene(sky, land, night) {
    const { w, h, ground } = this, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const hill = x => ground - 5 - 5 * Math.sin(x / w * Math.PI) + 2 * Math.sin(x * .05 + 1), far = x => ground - 14 - 9 * Math.sin(x * .021 + 2.4) - 3 * Math.sin(x * .06);
    return this.layer(w, h, g => {
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const d = (B[(y & 3) * 4 + (x & 3)] / 16 - .5) * .3, f = Math.max(0, Math.min(sky.length - 1, Math.floor(y / ground * sky.length + d)));
        g.fillStyle = y > hill(x) ? land[y < hill(x) + 2 ? 2 : y > hill(x) + 13 + d * 5 ? 0 : 1] : y > far(x) ? (night ? "#1c3866" : "#bfe2f8") : sky[f]; g.fillRect(x, y, 1, 1);
      }
      for (let i = 0; i < w / 5; i++) {                            // rumput dan bunga kecil
        const x = (i * 47 + 13) % w, y = Math.round(hill(x)) + 3 + (i * 7) % 12;
        g.fillStyle = night ? "#355b96" : "#dff4ff"; g.fillRect(x, y, 1, 2); if (i % 3 === 0) g.fillRect(x + 2, y - 1, 1, 3);
        if (i % 7 === 0 && y < h - 4) { g.fillStyle = night ? "#7fb4e8" : "#ffffff"; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); g.fillStyle = "#ffd27a"; g.fillRect(x, y, 1, 1); }
      }
    });
  }
  cloud(w, h, night) {
    const puffs = [[.2, .72, .2], [.42, .45, .27], [.65, .55, .24], [.83, .76, .17]], C = night ? ["#1b3463", "#233f73", "#2e4d85"] : ["#d4ecfb", "#f0f9ff", "#ffffff"];
    return this.layer(w, h, g => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let v = -1; puffs.forEach(([a, b, r]) => { const dx = (x - a * w) / (r * w), dy = (y - b * h) / (r * w * .95), q = dx * dx + dy * dy; if (q <= 1) v = Math.max(v, -dx * .35 - dy * .75 + .3); });
      if (v > -1 && y < h - 1) { g.fillStyle = C[v > .55 ? 2 : v > -.05 ? 1 : 0]; g.fillRect(x, y, 1, 1); } } });
  }
  /* ---- partikel ---- */
  static SHAPES = {
    heart: [".11.11.", "1211111", "1111111", ".11111.", "..111..", "...1..."], star: ["...1...", "...1...", ".11211.", "1122211", ".11211.", "...1...", "...1..."],
    spark: [".1.", "121", ".1."], puff: [".11.", "1111", ".11."]
  };
  add(k, x, y, o = {}) { if (this.parts.length < 30) this.parts.push({ k, x, y, vx: 0, vy: -8, g: 0, life: 1.8, t: 0, c: ["#ffffff", "#ffffff"], ...o }); }
  land(h) { if (h < 5) return; const x = this.cx * this.w; for (const s of [-1, 1]) this.add("puff", x + s * 16, this.ground - 2, { vx: s * 14, vy: -5, life: .4, c: ["#e6f5ff", "#fff"] }); }
  spawn(dt) {
    const s = this.m.state, since = this.m.since, rate = s === "happy" ? (since < 5 ? 9 : 2.5) : s === "cheer" ? (since < 5 ? 5 : 2) : s === "believe" ? 3 : s === "warm" ? 1.800 : 0;
    this.emit += dt * rate;
    while (this.emit > 1) {
      this.emit--; const x = this.cx * this.w, a = Math.random() * 6.28;
      if (s === "warm" || (s === "believe" && Math.random() < .5)) this.add("heart", x + (Math.random() < .5 ? -1 : 1) * (42 + Math.random() * 18), this.ground - 34 - Math.random() * 40, { vy: -13, sway: 5, life: 2.4, c: Math.random() < .6 ? ["#ff9dbd", "#ffe3ec"] : ["#6fb4f2", "#e4f5ff"] });
      else this.add(Math.random() < .5 ? "star" : "spark", x + Math.sign(Math.cos(a)) * (44 + Math.random() * 20), this.ground - 62 + Math.sin(a) * 46, { vx: Math.sign(Math.cos(a)) * 10, vy: Math.sin(a) * 9 - 7, life: 1.200, c: Math.random() < .6 ? ["#ffd27a", "#fff8dc"] : ["#7fe0f2", "#ffffff"] });
    }
  }
  /* ---- kontrol ---- */
  mood(s, words) { this.m.set(s, words); if (this.still) this.draw(); }
  setNight(on, x) { this.toNight = on ? 1 : 0; this.toX = x; if (this.still) { this.night = this.toNight; this.cx = x; this.draw(); } }
  run(on) { if (this.still) { if (on) this.draw(); return; } if (on === this.live) return; this.live = on; cancelAnimationFrame(this.raf); if (on) { this.last = 0; this.raf = requestAnimationFrame(this.tick); } }
  tick = now => {
    if (!this.live) return; this.raf = requestAnimationFrame(this.tick);
    if (this.last && now - this.last < 30) return;                  // 30 gambar per detik sudah halus untuk piksel
    const dt = Math.min(.05, (now - (this.last || now - 33)) / 1000); this.last = now; this.t += dt;
    const k = 1 - Math.exp(-dt * 2.6); this.night += (this.toNight - this.night) * k; this.cx += (this.toX - this.cx) * k;
    this.spawn(dt);
    this.parts = this.parts.filter(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .985; return p.t < p.life; });
    this.pose = this.m.step(dt); this.draw();
  };
  draw() {
    if (!this.w) return; const { g, w, h, ground, night: n, t } = this, A = BunnyArt, p = this.pose && !this.still ? this.pose : (this.pose = this.m.step(0));
    g.globalAlpha = 1; g.drawImage(this.day, 0, 0); if (n > .01) { g.globalAlpha = Math.min(1, n * 1.02); g.drawImage(this.dark, 0, 0); }
    for (let i = 0; i < w / 7; i++) {                               // bintang
      const x = (i * 71 + 17) % w, y = (i * 37 + 9) % (ground - 34), tw = .55 + .45 * Math.sin(t * (.8 + i % 5 * .3) + i * 2); if (i % 6 && n < .05) continue; if (this.toX < .4 && n > .3 && x > w * .45 && y > 22) continue;   // jangan di belakang teks
      g.globalAlpha = tw * (i % 6 ? n * .8 : .35 + n * .65); g.fillStyle = i % 4 ? "#ffffff" : "#a9ecfb"; g.fillRect(x, y, 1, 1); if (i % 6 === 0) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); }
    }
    this.clouds.forEach(([a, y, k, v]) => { const s = this.cl[0][k], x = Math.round((a * w + t * v) % (w + s.width * 2) - s.width); g.globalAlpha = .95 * (1 - n); g.drawImage(s, x, y); g.globalAlpha = (this.toX < .4 && x > w * .36 ? .35 : .9) * n; if (n > .01) g.drawImage(this.cl[1][k], x, y); });
    const x = Math.round(this.cx * w), lift = Math.max(0, p.y);
    if (n > .02) for (const [r, a] of [[78, .07], [62, .08], [46, .09]]) { g.globalAlpha = a * n; g.fillStyle = "#7fe0f2"; for (let y = -r; y <= r; y += 2) { const q = Math.round(Math.sqrt(r * r - y * y) / 2) * 2; if (ground - 60 + y < ground - 8) g.fillRect(x - q, ground - 60 + y, q * 2, 2); } }   // cahaya cyan tipis
    g.fillStyle = n > .5 ? "#0a1630" : "#5c93c6"; g.globalAlpha = .38; const sw = Math.round(27 - lift * .7); g.fillRect(x - sw, ground, sw * 2, 3); g.fillRect(x - sw + 5, ground - 1, sw * 2 - 10, 5);
    g.globalAlpha = 1; g.drawImage(A.draw(p), x - A.OX, Math.round(ground + 2 - lift) - A.OY);
    this.parts.forEach(q => {
      const f = q.t / q.life, S = BunnyWorld.SHAPES[q.k], px = Math.round(q.x + (q.sway ? Math.sin(q.t * 2.4 + q.life) * q.sway : 0)), py = Math.round(q.y); g.globalAlpha = Math.min(1, f * 8) * Math.min(1, (1 - f) * 2.5);
      S.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== ".") { g.fillStyle = q.c[r[i] === "2" ? 1 : 0]; g.fillRect(px + i - (r.length >> 1), py + j - (S.length >> 1), 1, 1); } });
    });
    g.globalAlpha = 1;
  }
};
