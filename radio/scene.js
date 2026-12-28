/* =====================================================================
   THE LITTLE RADIO / SCENE — menghidupkan kamar: langit, lampu, monitor,
   dan kelinci yang bereaksi. Berhenti total saat tidak terlihat.
   ===================================================================== */
window.RadioBunny = class {
  /* Pose tambahan di atas gerak dasar BunnyMotion */
  /* Gambar milik sendiri dari CONTENT.radio.character. Gagal dimuat = kembali ke kelinci */
  static custom = (() => { const K = CONTENT.radio.character || {}, out = {}; for (const [k, src] of Object.entries({ base: K.image, ...K.reactions })) if (src) { const i = new Image(); i.onload = () => { out[k] = i; if (window.LittleRadio) LittleRadio.scene.draw(); }; i.src = src; } return out; })();
  picture(g, x, y) {
    const C = RadioBunny.custom, i = C[this.name === "keys" ? "gaming" : this.name] || C.base; if (!i) return false;
    const p = this.p, h = CONTENT.radio.character.height || 112, w = h * i.naturalWidth / i.naturalHeight, sq = p.squash || 0;
    g.save(); g.translate(Math.round(x), Math.round(y - Math.max(0, p.y))); g.rotate(p.tilt * .6); g.scale(1 + sq * .5, 1 - sq + p.breath * .008); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(i, -w / 2, -h, w, h); g.restore(); return true;
  }
  static POSES = {
    idle: {}, sit: { sit: 1, hlx: -9, hly: -20, hrx: 9, hry: -20 }, peek: { tilt: .12, bendR: .6, look: -1 }, smile: { happy: 1, cheek: .9, smile: 1 },
    radio: { happy: .95, smile: 1, cheek: .9, groove: 1, hlx: -24, hly: -36, hrx: 24, hry: -36 },
    gaming: { sit: 1, look: 2, smile: .3, hlx: -13, hly: -24, hrx: 13, hry: -24, tapping: 1 },
    collection: { happy: .95, smile: 1, cheek: 1, hlx: -14, hly: -23, hrx: 14, hry: -23, groove: .4 },
    shopping: { smile: 1, open: .7, cheek: .9, hlx: -27, hly: -46, hrx: 23, hry: -28 },
    diary: { sit: 1, look: 2, smile: .8, hlx: -20, hly: -21, hrx: 20, hry: -21 },
    window: { earL: .1, earR: .24, look: -2, groove: .25 },
    keys: { look: 1, smile: .4, hlx: -14, hly: -31, hrx: 16, hry: -31, tapping: 1 }
  };
  constructor(still) { this.m = new BunnyMotion(still); this.still = still; this.name = "idle"; this.v = {}; this.t = 0; this.wear = {}; const A = RadioArt.acc; this.s = { cup: A.cup(), pad: A.pad(), book: A.book(), paw: A.paw(), plush: RadioArt.item.plush(), bag: RadioArt.prop.shopping() }; this.back = this.backView(); }
  set(name) { this.name = name; }
  step(dt) {
    const p = this.m.step(dt), to = RadioBunny.POSES[this.name] || {}; this.t += dt;
    for (const k of new Set([...Object.keys(to), ...Object.keys(this.v)])) {
      const goal = k in to ? to[k] - (p[k] || 0) : 0; this.v[k] = this.still ? goal : (this.v[k] || 0) + (goal - (this.v[k] || 0)) * (1 - Math.exp(-dt * 8));
      if (!(k in to) && Math.abs(this.v[k]) < .004) delete this.v[k];
    }
    for (const k in this.v) p[k] = (p[k] || 0) + this.v[k];
    if (!this.still) { const g = p.groove || 0; p.tilt += Math.sin(this.t * 3.6) * .07 * g; p.headY += Math.abs(Math.sin(this.t * 3.6)) * 1.6 * g; if (p.tapping) { p.hly += Math.sin(this.t * 17) * 1.2; p.hry += Math.sin(this.t * 13 + 1) * 1.2; } }
    return this.p = p;
  }
  head(x, y) { const p = this.p, c = Math.cos(p.tilt), s = Math.sin(p.tilt), Y = y + 42; return [Math.round(x * c - Y * s), Math.round(x * s + Y * c - 42 + p.sit * 7 + p.headY - p.breath * .8)]; }
  /* Tampak belakang: wajah dan perut ditutup bulu */
  backView() {
    const { Px, P } = RadioArt, h = new Px(66, 56), b = new Px(46, 46);
    h.ell(33, 33, 29.5, 18, P.fur, .02); h.ell(33, 27, 26.8, 23.3, P.fur); b.ell(22.5, 20, 19.5, 20, P.fur); b.ell(22.5, 32, 8, 7.5, P.white, .08);
    return { h: h.canvas(), b: b.canvas() };
  }
  draw(g, x, y, { back = false } = {}) {
    if (this.picture(g, x, y)) return;
    const A = BunnyArt, p = this.p; x = Math.round(x); y = Math.round(y - Math.max(0, p.y));
    const src = A.draw(p), at = (s, a, b) => g.drawImage(s, x + Math.round(a), y + Math.round(b));
    if (back) {
      const c = this.buf || (this.buf = document.createElement("canvas")); c.width = A.W; c.height = A.H; const q = c.getContext("2d", { willReadFrequently: true }); q.drawImage(src, 0, 0);
      const im = q.getImageData(0, 0, A.W, A.H), d = new Uint32Array(im.data.buffer), pink = RadioArt.P.pink.map(RadioArt.hex), fur = RadioArt.P.fur.slice(2).map(RadioArt.hex); for (let i = 0; i < d.length; i++) { const k = pink.indexOf(d[i]); if (k >= 0) d[i] = fur[k]; } q.putImageData(im, 0, 0);
      at(c, -A.OX, -A.OY); at(this.back.b, -22, -45); const [hx, hy] = this.head(0, -63); at(this.back.h, hx - 33, hy - 27); return;
    }
    at(src, -A.OX, -A.OY);
    const w = this.wear, low = p.sit * 7;
    if (w.phones) {
      const arc = (r, c) => { g.fillStyle = c; for (let a = 0; a <= 60; a++) { const t = Math.PI * a / 60, [hx, hy] = this.head(Math.cos(t) * (28 + r), -65 - Math.sin(t) * (24 + r)); g.fillRect(x + hx, y + hy, 2, 2); } };
      arc(3, "#34508f"); arc(-1, "#34508f"); arc(2, "#8bbcf4"); arc(1, "#6699e4"); arc(0, "#4c79cf");
      for (const s of [-1, 1]) { const [hx, hy] = this.head(s * 30, -59); at(this.s.cup, hx - 7, hy - 11); }
      if (w.mic) { g.fillStyle = "#34508f"; for (let i = 0; i < 15; i++) { const [a, b] = this.head(-29 + i, -50 + Math.sqrt(i) * 1.3); g.fillRect(x + a, y + b, 2, 2); } const [a, b] = this.head(-15, -45); g.fillRect(x + a, y + b - 1, 4, 4); }
    }
    if (w.hold) {
      const mx = (p.hlx + p.hrx) / 2, my = (p.hly + p.hry) / 2 + low, s = this.s[w.hold];
      if (w.hold === "bag") at(s, p.hrx - 21, p.hry + low - 4); else if (w.hold === "plush") at(s, mx - 15, my - 17); else at(s, mx - s.width / 2, my - (w.hold === "book" ? 15 : 9));
      for (const [a, b] of w.hold === "bag" ? [[p.hrx, p.hry]] : [[p.hlx, p.hly], [p.hrx, p.hry]]) at(this.s.paw, a - 7, b + low - 6);
    }
  }
};

window.RadioScene = class {
  static HOLD = { radio: { phones: 1 }, gaming: { phones: 1, hold: "pad" }, collection: { hold: "plush" }, shopping: { hold: "bag" }, diary: { hold: "book" }, window: {}, idle: {} };
  constructor(canvas, still) {
    const A = this.A = RadioArt, O = A.prop; this.c = canvas; canvas.width = A.W; canvas.height = A.H; this.g = canvas.getContext("2d"); this.still = still;
    this.bg = A.backdrop(); this.fg = A.front(); this.frame = A.frame(); this.cl = [A.drift(54, 18), A.drift(36, 13)];
    this.winSky = [["#112348", "#18305e", "#214077", "#2f559a", "#4570b8"], ["#1b1f55", "#33367f", "#5a56ab", "#9a84cf", "#e7b4d6"]].map(r => { const p = new A.Px(82, 74); A.sky(p, 82, 74, r); return p.canvas(); });
    this.dusk = (() => { const p = new A.Px(A.W, A.H); A.sky(p, A.W, A.H, ["#1b1f55", "#33367f", "#5a56ab", "#9a84cf", "#e7b4d6"]); const c = p.canvas(), g = c.getContext("2d"); return c; })();
    /* kunci tanpa huruf besar = bisa diklik. [gambar, x, y] */
    this.props = [
      ["pic1", O.pic1(), 302, 98], ["pic2", O.pic2(), 342, 94], ["collection", O.shelf(), 400, 88], ["star", O.star(), 267, 66],
      ["table", O.table(), 82, 188], ["radio", O.radio(), 85, 156], ["flower", O.flower(), 130, 157], ["diary", O.diary(), 150, 161],
      ["plush", A.item.plush(), 383, 205], ["desk", O.desk(), 286, 186], ["gaming", O.monitor(), 303, 139], ["keys", O.keys(), 306, 182], ["stool", O.stool(), 316, 210],
      ["plant", O.plant(), 72, 218], ["shopping", O.shopping(), 432, 208], ["letter", O.letter(), 164, 246]
    ].map(([id, img, x, y]) => ({ id, img, x, y, up: 0, halo: A.halo(img, "#ffffff") }));
    this.winHalo = A.halo(this.frame, "#ffffff"); this.winUp = 0;
    this.b = new RadioBunny(still); this.bx = 226; this.toX = 226; this.mode = "idle"; this.t = 0; this.since = 0; this.sky = 0; this.lampOn = true; this.parts = []; this.hover = null; this.playing = false; this.emit = 0; this.live = false;
    this.b.step(0); this.draw();
  }
  react(mode) { this.mode = mode; this.since = 0; this.b.wear = RadioScene.HOLD[mode] || {}; this.b.set(mode); this.toX = mode === "window" ? 196 : 226; if (this.still) { this.bx = this.toX; this.sky = mode === "window" ? 1 : 0; this.b.step(0); this.draw(); } }
  over(id) { this.hover = id; if (this.still) this.draw(); }
  joy() { this.b.m.set("happy"); clearTimeout(this.jt); this.jt = setTimeout(() => this.b.m.set("idle"), 1500); for (let i = 0; i < 5; i++) this.add("heart", this.bx + (i - 2) * 16, 150 - (i % 2) * 14); }
  add(k, x, y, o = {}) { if (!this.still && this.parts.length < 40) this.parts.push({ k, x, y, t: 0, life: 2, vx: 0, vy: -14, ph: Math.random() * 6, ...o }); }
  pop(x, y) { for (let i = 0; i < 8; i++) { const a = i * .785; this.add("spark", x, y, { vx: Math.cos(a) * 26, vy: Math.sin(a) * 26, life: .7, sway: 0 }); } }
  run(on) { if (this.still) { if (on) this.draw(); return; } if (on === this.live) return; this.live = on; cancelAnimationFrame(this.raf); if (on) { this.last = 0; this.raf = requestAnimationFrame(this.tick); } }
  tick = now => {
    if (!this.live) return; this.raf = requestAnimationFrame(this.tick); if (this.last && now - this.last < 30) return;
    const dt = Math.min(.05, (now - (this.last || now - 33)) / 1000), ease = k => 1 - Math.exp(-dt * k); this.last = now; this.t += dt; this.since += dt;
    this.bx += (this.toX - this.bx) * ease(4); this.sky += ((this.mode === "window" ? 1 : 0) - this.sky) * ease(1.8);
    this.props.forEach(o => o.up += ((this.hover === o.id ? 1 : 0) - o.up) * ease(16)); this.winUp += ((this.hover === "window" ? 1 : 0) - this.winUp) * ease(16);
    if (this.mode === "idle") this.b.set(["idle", "sit", "peek", "idle", "smile"][Math.floor(this.since / 4.5) % 5]);
    this.emit += dt; if (this.emit > .6) { this.emit = 0;
      if (this.playing || this.mode === "radio") { this.add("note", 108 + Math.random() * 14, 158, { sway: 5, life: 2.4 }); if (this.mode === "radio") this.add("note", this.bx + (Math.random() < .5 ? -44 : 44), 176, { sway: 4 }); }
      if (this.mode === "collection" && Math.random() < .6) this.add("heart", this.bx + (Math.random() - .5) * 90, 178, { sway: 4 });
      if (this.mode === "window") this.add("star", 90 + Math.random() * 380, -4, { vx: -70, vy: 34, life: 1.6, sway: 0 });
      const o = pick(this.props.filter(o => o.click)); if (o && Math.random() < .55) this.add("spark", o.x + 4 + Math.random() * (o.img.width - 8), o.y + 4 + Math.random() * 10, { vy: -4, life: .9, sway: 0 }); }
    this.parts = this.parts.filter(q => (q.t += dt, q.x += q.vx * dt, q.y += q.vy * dt, q.t < q.life)); this.b.step(dt); this.draw();
  };
  static S = { note: [["..111", "..1.1", "..1..", "111..", "111.."], "#fff3c9"], heart: [RadioArt.HEART, "#f9a9c6"], spark: [[".1.", "111", ".1."], "#ffffff"], star: [["..1", ".1.", "1.."], "#fff3c9"] };
  stars(g, x0, y0, w, h, n, a, seed) { const t = this.t; for (let i = 0; i < n; i++) { const x = x0 + (i * 71 + seed) % w, y = y0 + (i * 37 + seed * 3) % h; g.globalAlpha = a * (.5 + .5 * Math.sin(t * (.7 + i % 5 * .3) + i * 2)); g.fillStyle = i % 4 ? "#fff" : "#ffe9b0"; g.fillRect(x, y, 1, 1); if (i % 5 === 0) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } } g.globalAlpha = 1; }
  draw() {
    const { g, A, t, sky } = this, { W, H, WIN } = A; g.globalAlpha = 1; g.drawImage(this.bg, 0, 0);
    /* langit luar, hanya di kiri, kanan, dan atas rumah */
    g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 236); g.lineTo(500, 236); g.lineTo(500, 70); g.lineTo(516, 62); g.lineTo(280, 0); g.lineTo(44, 62); g.lineTo(60, 70); g.lineTo(60, 236); g.lineTo(0, 236); g.clip();
    if (sky > .01) { g.globalAlpha = sky * .42; g.drawImage(this.dusk, 0, 0); } this.stars(g, 0, 0, W, 130, 44, .8, 9); if (sky > .02) this.stars(g, 0, 0, W, 180, 70, sky, 31);
    [[.02, 96, 0, 3], [.86, 104, 1, 2], [.5, 22, 1, 4]].forEach(([a, y, k, v]) => g.drawImage(this.cl[k], Math.round((a * W + t * v * (1 + sky * 2)) % (W + 60)) - 56, y)); g.restore();
    /* jendela */
    const up = Math.round(this.winUp * 1.4); if (this.winUp > .3) g.drawImage(this.winHalo, WIN.x - 10, WIN.y - 10 - up);
    g.save(); g.beginPath(); g.rect(WIN.x, WIN.y - up, WIN.w, WIN.h); g.clip(); g.drawImage(this.winSky[0], WIN.x, WIN.y - up); if (sky > .01) { g.globalAlpha = sky; g.drawImage(this.winSky[1], WIN.x, WIN.y - up); g.globalAlpha = 1; }
    this.stars(g, WIN.x, WIN.y, WIN.w, WIN.h - 16, 12 + Math.round(sky * 26), .9, 5);
    for (const [k, y, v, o] of [[0, 40, 3, 20], [1, 24, 2, 70], [0, 58, 4, 90]]) g.drawImage(this.cl[k], WIN.x - 54 + Math.round((o + t * v * (1 + sky * 2)) % 140), WIN.y + y); g.restore(); g.drawImage(this.frame, WIN.x - 8, WIN.y - 8 - up);
    /* lampu tali dan bintang */
    A.bulbs.forEach(([x, y], i) => { const on = .55 + .45 * Math.sin(t * 1.6 + i * 1.9); g.fillStyle = "#ffc866"; g.globalAlpha = .22 * on; g.fillRect(x - 2, y - 1, 5, 5); g.globalAlpha = .55 + .45 * on; g.fillRect(x, y, 2, 3); g.fillStyle = "#fff3c9"; g.fillRect(x, y, 1, 2); }); g.globalAlpha = 1;
    const sw = Math.round(Math.sin(t * .9) * 1.5); g.fillStyle = "#3a5fb4"; for (let y = 24; y < 70; y++) g.fillRect(280 + Math.round(sw * (y - 24) / 46), y, 1, 1);
    if (this.lampOn) { g.fillStyle = "#ffe9b0"; for (const [r, a] of [[34, .07], [25, .09], [18, .12]]) { g.globalAlpha = a; for (let y = -r; y <= r; y += 2) { const q = Math.round(Math.sqrt(r * r - y * y) / 2) * 2; g.fillRect(280 + sw - q, 80 + y, q * 2, 2); } } g.globalAlpha = 1; }
    for (const o of this.props) {
      if (o.id === "shopping") this.bunny(g);
      const x = o.x + (o.id === "star" ? sw : 0), y = o.y - Math.round(o.up * 2) - (o.id === "radio" && this.playing && Math.sin(t * 9) > .4 ? 1 : 0); if (o.up > .3) g.drawImage(o.halo, x - 2, y - 2); g.drawImage(o.img, x, y);
      if (o.id === "gaming") A.game(g, x + 4, y + 4, 54, 31, t);
    }
    g.drawImage(this.fg, 0, H - 60);
    if (sky > .02) { g.globalAlpha = sky * .2; g.fillStyle = "#14184a"; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    for (const q of this.parts) { const f = q.t / q.life, [S, c] = RadioScene.S[q.k], x = Math.round(q.x + (q.sway ?? 4) * Math.sin(q.t * 2.4 + q.ph)), y = Math.round(q.y); g.globalAlpha = Math.min(1, f * 8, (1 - f) * 2.5); const dot = (c, o) => { g.fillStyle = c; S.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== ".") g.fillRect(x + i + o, y + j + o, 1, 1); }); }; if (q.k === "note" || q.k === "heart") dot("#34508f", 1); dot(c, 0); }
    g.globalAlpha = 1;
  }
  bunny(g) { const s = Math.round(26 - Math.max(0, this.b.p.y) * .6), x = Math.round(this.bx); g.fillStyle = "#3a5fb4"; g.globalAlpha = .4; g.fillRect(x - s, 247, s * 2, 4); g.fillRect(x - s + 5, 246, s * 2 - 10, 6); g.globalAlpha = 1; this.b.draw(g, x, 250, { back: this.mode === "window" && Math.abs(this.bx - this.toX) < 16 }); }
};

/* Panggung kecil di dalam popup: kelinci live gaming dan kelinci belanja */
window.RadioMini = class {
  constructor(canvas, kind, still) {
    const A = this.A = RadioArt; canvas.width = 320; canvas.height = 176; this.g = canvas.getContext("2d"); this.kind = kind; this.still = still; this.t = 0; this.b = new RadioBunny(still);
    if (kind === "gaming") { this.bg = A.stream(); this.b.set("keys"); this.b.wear = { phones: 1, mic: 1 }; const O = A.prop; this.o = [[A.item.plush(), 16, 35], [A.item.box(), 12, 77], [A.item.bow(), 272, 6]];
      this.desk = A.make(320, 40, p => { p.box(0, 1, 320, 12, A.P.paint, 0); p.box(0, 13, 320, 27, A.P.paint.slice(0, 3), 0); p.rect(0, 13, 320, 1, "#a9ecfb"); }); this.keys = O.keys(); this.mon = A.make(132, 92, p => { p.box(1, 1, 130, 78, A.P.dark, 3); p.box(56, 79, 20, 8, A.P.dark, 0); p.box(40, 86, 52, 4, A.P.dark, 1); }); this.big = A.make(82, 14, p => { p.box(1, 2, 80, 10, A.P.paint, 2); for (let r = 0; r < 2; r++) for (let i = 0; i < 18; i++) p.rect(5 + i * 4, 4 + r * 3, 3, 2, (i + r * 3) % 7 === 2 ? A.P.pink[1] : A.P.blue[3]); }); this.mouse = A.make(18, 12, p => p.ell(8.5, 6, 7, 4.5, A.P.white)); this.cup = A.make(20, 22, p => { p.box(2, 3, 12, 17, A.P.petal, 2); p.box(13, 7, 5, 8, A.P.petal, 1); p.rows(5, 9, A.HEART, { 1: "#ffffff", 2: "#fff" }); }); }
    else { this.bg = A.shop(); this.b.set("shopping"); this.b.wear = { hold: "bag" }; this.o = [[A.item.plush(), 66, 43], [A.item.bow(), 18, 75], [A.item.clip(), 58, 74], [A.item.keychain(), 224, 45], [A.item.bag(), 268, 45], [A.item.box(), 270, 74]]; }
    this.b.step(0); this.draw();
  }
  run(on) { if (this.still || on === this.live) return; this.live = on; cancelAnimationFrame(this.raf); this.last = 0; if (on) this.raf = requestAnimationFrame(this.tick); }
  tick = now => { if (!this.live) return; this.raf = requestAnimationFrame(this.tick); if (this.last && now - this.last < 30) return; const dt = Math.min(.05, (now - (this.last || now - 33)) / 1000); this.last = now; this.t += dt; this.b.step(dt); this.draw(); };
  draw() {
    const { g, t, A } = this; g.drawImage(this.bg, 0, 0); this.o.forEach(([s, x, y]) => g.drawImage(s, x, y));
    if (this.kind === "gaming") { this.b.draw(g, 112, 176); g.drawImage(this.desk, 0, 146); g.drawImage(this.mon, 180, 58); A.game(g, 184, 62, 124, 70, t); g.drawImage(this.big, 62, 146 + (Math.sin(t * 17) > .6 ? 1 : 0)); g.drawImage(this.mouse, 152 + Math.round(Math.sin(t * 2.3) * 2), 147); g.drawImage(this.cup, 28, 130); }
    else { g.fillStyle = "#8faedc"; g.globalAlpha = .5; g.fillRect(132, 157, 56, 5); g.globalAlpha = 1; this.b.draw(g, 160, 160); }
  }
};
