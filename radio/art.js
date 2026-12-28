/* =====================================================================
   THE LITTLE RADIO / ART — semua gambar piksel: kamar, benda, aksesori.
   Tidak tahu soal klik atau waktu. Kelincinya sendiri dari bunny/art.js.
   ===================================================================== */
window.RadioArt = (() => {
  const cache = {}, hex = h => cache[h] || (cache[h] = (n => (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0)(parseInt(h.length === 4 ? h.slice(1).replace(/./g, "$&$&") : h.slice(1), 16)));
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);
  const LINE = "#34508f";
  const P = {
    fur: ["#4a6fc0", "#5f8dd6", "#79aee8", "#97cbf5", "#b6e1fc", "#d6f2ff"], white: ["#a9c4ea", "#c9def5", "#e4f1fc", "#f7fcff", "#ffffff"],
    pink: ["#d58fb4", "#eeaec8", "#f9cbd9", "#fde0e6"], leaf: ["#2f7f8c", "#4fa9a8", "#7fd0c0", "#a9e6d4"], petal: ["#3b6fd0", "#5b98ea", "#8cc4fb", "#c2e6ff"],
    gold: ["#e0a24a", "#ffc866", "#ffdf94", "#fff3c9"], blue: ["#3a5fb4", "#4c79cf", "#6699e4", "#8bbcf4", "#b4dafc"], paint: ["#8faedc", "#aecaec", "#cde2f7", "#e6f3fe", "#ffffff"],
    wall: ["#4a6cb4", "#5b80c6", "#6d95d6", "#82abe4", "#99c1ef", "#b3d5f8"], floor: ["#5a72b8", "#6c87c9", "#7f9cd8", "#96b3e6", "#b1caf2"], dark: ["#16264f", "#1f3568", "#2b4684", "#3b5ba0"],
    cloud: ["#4f74bd", "#6d95d6", "#93b9ea", "#b9d7f7", "#dcedfd", "#f6fbff"]
  };

  /* Kanvas kecil dengan piksel tegas */
  class Px {
    constructor(w, h) { this.w = w; this.h = h; this.d = new Uint32Array(w * h); }
    set(x, y, c) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c ? hex(c) : 0; return this; }
    rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); return this; }
    band(x, y, v, r) { const f = v * r.length + BAYER[(y & 3) * 4 + (x & 3)] * .5; return r[Math.max(0, Math.min(r.length - 1, Math.floor(f)))]; }
    each(x, y, w, h, fn) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) { const c = fn(i, j); if (c) this.set(i, j, c); } return this; }
    /* kotak bervolume: sudut tumpul k, cahaya dari kiri atas */
    box(x, y, w, h, r, k = 1) {
      const n = r.length;
      return this.each(x, y, w, h, (i, j) => {
        const a = i - x, b = j - y, e = Math.min(a, w - 1 - a) + Math.min(b, h - 1 - b); if (e < k) return 0;
        return b === 0 || (b === 1 && e === k) ? r[n - 1] : a === 0 ? r[n - 2] : b === h - 1 || a === w - 1 ? r[0] : this.band(i, j, .72 - .3 * b / h, r);
      });
    }
    ell(cx, cy, rx, ry, r, add = 0) {
      return this.each(Math.floor(cx - rx), Math.floor(cy - ry), Math.ceil(rx * 2) + 2, Math.ceil(ry * 2) + 2, (x, y) => {
        const a = (x - cx) / rx, b = (y - cy) / ry, q = a * a + b * b; if (q > 1) return 0;
        return typeof r === "string" ? r : this.band(x, y, .43 + add + .5 * (-.48 * a - .66 * b + .58 * Math.sqrt(1 - q)), r);
      });
    }
    line(x0, y0, x1, y1, c, t = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) this.rect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t, t, c); return this; }
    rows(x, y, rows, pal) { rows.forEach((s, j) => { for (let i = 0; i < s.length; i++) if (pal[s[i]]) this.set(x + i, y + j, pal[s[i]]); }); return this; }
    outline(c = LINE) {
      const s = this.d.slice(), o = hex(c), W = this.w, H = this.h;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!s[y * W + x] && ((x && s[y * W + x - 1]) || (x < W - 1 && s[y * W + x + 1]) || (y && s[(y - 1) * W + x]) || (y < H - 1 && s[(y + 1) * W + x]))) this.d[y * W + x] = o;
      return this;
    }
    canvas() { const c = document.createElement("canvas"); c.width = this.w; c.height = this.h; const g = c.getContext("2d"), im = g.createImageData(this.w, this.h); new Uint32Array(im.data.buffer).set(this.d); g.putImageData(im, 0, 0); return c; }
  }
  const make = (w, h, fn, line = LINE) => { const p = new Px(w, h); fn(p); if (line) p.outline(line); return p.canvas(); };
  // siluet satu warna, dipakai sebagai garis sorot saat benda disentuh
  const halo = (src, color) => { const c = document.createElement("canvas"); c.width = src.width + 4; c.height = src.height + 4; const g = c.getContext("2d"); for (const [x, y] of [[0, 2], [4, 2], [2, 0], [2, 4], [1, 1], [3, 1], [1, 3], [3, 3]]) g.drawImage(src, x, y); g.globalCompositeOperation = "source-in"; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); return c; };

  /* Huruf mungil 5 baris */
  const F = { M: ["1...1", "11.11", "1.1.1", "1...1", "1...1"], I: ["1", "1", "1", "1", "1"], N: ["1..1", "11.1", "1.11", "1..1", "1..1"], S: ["111", "1..", "111", "..1", "111"], O: ["111", "1.1", "1.1", "1.1", "111"], L: ["1..", "1..", "1..", "1..", "111"], V: ["1.1", "1.1", "1.1", "1.1", ".1."], E: ["111", "1..", "11.", "1..", "111"] };
  const word = (p, s, x, y, c) => { for (const k of s) { p.rows(x, y, F[k], { 1: c }); x += F[k][0].length + 1; } };
  const star = (p, cx, cy, r, ramp) => p.each(cx - r, cy - r, r * 2 + 1, r * 2 + 1, (x, y) => { const a = x - cx, b = y - cy + .5, d = Math.hypot(a, b), t = Math.atan2(a, -b), k = Math.abs(((t / (Math.PI * .4)) % 1 + 1.5) % 1 - .5) * 2; return d <= r * (1 - .46 * k) ? p.band(x, y, .75 - .28 * (a + b) / r, ramp) : 0; });
  const HEART = [".11.11.", "1211111", "1111111", ".11111.", "..111..", "...1..."];

  /* ---------- koleksi, 30x30 ---------- */
  const item = {
    // boneka awan: badan gumpalan, kaki pendek, topi daun
    plush: () => make(30, 30, p => { p.ell(10, 24, 4, 3, P.white); p.ell(19, 24, 4, 3, P.white); p.ell(7, 17, 6, 6, P.white); p.ell(22, 17, 6, 6, P.white); p.ell(14.5, 14, 9, 9, P.white, .1); p.ell(14.5, 19, 9, 6, P.white, .05); p.ell(12, 4, 3, 2, P.leaf); p.ell(17, 4, 3, 2, P.leaf, -.1);
      p.rect(10, 15, 2, 3, "#22315f").rect(18, 15, 2, 3, "#22315f").rect(7, 18, 3, 2, P.pink[1]).rect(20, 18, 3, 2, P.pink[1]).set(13, 18, "#22315f").set(14, 19, "#22315f").set(15, 19, "#22315f").set(16, 18, "#22315f"); }),
    bow: () => make(30, 30, p => { for (const s of [-1, 1]) { p.each(1, 4, 28, 16, (x, y) => { const a = (x - 14.5) * s, b = Math.abs(y - 12); return a > 1 && a < 13 && b < 2.500 + a * .42 ? p.band(x, y, .8 - (y - 4) / 22 - (a < 4 ? .3 : 0), P.blue) : 0; }); p.line(14 + s * 2, 15, 14 + s * 7, 26, P.blue[s < 0 ? 3 : 2], 4); } p.box(11, 8, 8, 9, P.white, 2); [[5, 9], [7, 14], [23, 9], [21, 14]].forEach(([x, y]) => p.rect(x, y, 2, 2, "#fff")); }),
    clip: () => make(30, 30, p => { p.box(3, 7, 24, 5, P.white, 1); p.ell(9, 9, 4, 4, P.petal); p.rect(8, 8, 2, 2, P.gold[2]); p.box(3, 19, 24, 5, P.blue, 1); star(p, 20, 21, 5, P.gold); }),
    keychain: () => make(30, 30, p => { p.each(8, 1, 13, 11, (x, y) => { const d = Math.hypot(x - 14, y - 6); return d < 5.300 && d > 3.300 ? P.white[x < 14 ? 4 : 1] : 0; }); p.rect(14, 11, 1, 4, P.white[1]); star(p, 14, 20, 8, P.gold); p.rect(11, 19, 1, 2, "#22315f").rect(17, 19, 1, 2, "#22315f").rect(13, 21, 3, 1, P.pink[0]); }),
    bag: () => make(30, 30, p => { p.each(7, 2, 16, 13, (x, y) => { const d = Math.hypot((x - 14.5), (y - 11) * .9); return y < 13 && d < 7.800 && d > 5.400 ? P.blue[2] : 0; }); p.box(3, 11, 24, 16, P.fur.slice(2), 3); p.each(4, 12, 22, 7, (x, y) => y < 18 - Math.abs(x - 14.5) * .3 ? p.band(x, y, .85 - (y - 12) / 14, P.white) : 0); p.rows(11, 15, HEART, { 1: P.pink[0], 2: "#fff" }); }),
    box: () => make(30, 30, p => { p.box(4, 13, 22, 14, P.white, 1); p.box(2, 8, 26, 7, P.petal, 1); p.rect(13, 8, 4, 19, P.pink[1]).rect(13, 8, 1, 19, P.pink[2]); p.ell(10, 5, 4, 3, P.pink); p.ell(19, 5, 4, 3, P.pink); p.rect(13, 4, 4, 4, P.pink[0]); })
  };

  /* ---------- benda di kamar ---------- */
  const prop = {
    radio: () => make(46, 36, p => {
      p.line(36, 8, 43, 1, P.white[1]); p.set(43, 0, P.gold[1]);
      p.box(1, 8, 42, 24, P.fur.slice(1), 3); p.box(5, 12, 17, 16, P.paint, 3); p.ell(13, 20, 6.500, 6.500, P.dark); p.ell(13, 20, 2.500, 2.500, P.blue);
      p.box(25, 12, 15, 7, P.gold, 1); p.rect(27, 15, 11, 1, P.gold[0]).rect(32, 13, 1, 5, "#c2506f");
      p.ell(28.500, 24, 3, 3, P.white); p.ell(36.500, 24, 3, 3, P.white); p.rect(28, 22, 1, 2, LINE).rect(37, 23, 1, 2, LINE); p.rect(6, 32, 5, 2, P.blue[0]).rect(33, 32, 5, 2, P.blue[0]);
    }),
    diary: () => make(26, 30, p => { p.box(2, 2, 21, 25, P.blue, 2); p.rect(21, 4, 2, 22, "#f7fcff").rect(21, 7, 2, 1, P.white[0]).rect(21, 13, 2, 1, P.white[0]).rect(21, 19, 2, 1, P.white[0]); p.rect(2, 3, 3, 23, P.blue[0]); p.box(8, 6, 11, 11, P.white, 1); p.rows(10, 9, HEART, { 1: P.pink[0], 2: "#fff" }); p.rect(8, 20, 11, 1, P.blue[4]).rect(10, 22, 7, 1, P.blue[4]); }),
    flower: () => make(20, 34, p => { p.line(9, 24, 9, 12, P.leaf[1]); p.ell(13, 18, 3, 1.800, P.leaf); p.ell(5, 20, 3, 1.800, P.leaf); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .4; p.ell(9.500 + Math.cos(a) * 4.500, 8 + Math.sin(a) * 4.500, 3.200, 3.200, P.petal); } p.ell(9.500, 8, 2.300, 2.300, P.gold, .1); p.box(4, 23, 11, 9, P.white, 2); p.rect(5, 27, 9, 1, P.petal[1]); }),
    table: () => make(98, 42, p => { p.box(6, 6, 6, 34, P.paint, 0); p.box(86, 6, 6, 34, P.paint, 0); p.box(12, 7, 74, 15, P.paint.slice(0, 4), 0); p.box(38, 10, 22, 9, P.paint, 1); p.ell(49, 14, 1.800, 1.800, P.gold); p.rect(12, 7, 74, 2, P.paint[0]); p.box(1, 1, 96, 6, P.paint, 1); }),
    desk: () => make(112, 50, p => { p.box(5, 6, 6, 41, P.paint, 0); p.box(70, 6, 36, 41, P.paint, 1); for (let i = 0; i < 3; i++) { p.box(73, 9 + i * 12, 30, 11, P.paint.slice(1), 1); p.ell(88, 14 + i * 12, 2, 1.500, P.blue); } p.rect(11, 7, 59, 3, P.paint[0]); p.box(1, 1, 109, 6, P.paint, 1); p.rect(12, 9, 57, 1, "#a9ecfb"); }),
    monitor: () => make(84, 52, p => {
      p.box(1, 1, 60, 38, P.dark, 2); p.rect(4, 4, 54, 31, "#1d3664"); p.box(26, 39, 10, 6, P.dark, 0); p.box(17, 45, 28, 3, P.dark, 1);
      p.box(65, 12, 17, 36, P.dark, 1); for (const y of [20, 32]) { p.ell(73, y, 5, 5, P.blue); p.ell(73, y, 2, 2, P.dark); } p.rect(68, 42, 10, 1, "#a9ecfb").rect(68, 15, 2, 1, P.pink[1]);
    }),
    keys: () => make(56, 8, p => { p.box(1, 1, 38, 5, P.paint, 1); for (let i = 0; i < 11; i++) p.rect(4 + i * 3, 3, 2, 1, i % 4 === 1 ? P.pink[1] : P.blue[3]); p.ell(48, 4, 4, 2.500, P.white); }),
    stool: () => make(38, 32, p => { p.rect(17, 12, 4, 12, P.blue[1]); p.line(18, 23, 6, 28, P.blue[1], 2); p.line(19, 23, 31, 28, P.blue[0], 2); p.ell(7, 29, 2, 1.500, P.dark); p.ell(31, 29, 2, 1.500, P.dark); p.ell(18.500, 9, 17, 7, P.fur); p.ell(18.500, 6, 15, 4, P.fur, .16); }),
    shelf: () => make(84, 116, p => {
      p.box(1, 3, 82, 110, P.paint, 2); for (let i = 0; i < 3; i++) p.each(5, 7 + i * 35, 74, 31, (x, y) => p.band(x, y, .28 + .4 * (y - 7 - i * 35) / 31 - (x < 9 ? .15 : 0), P.wall)); for (let i = 1; i < 3; i++) p.rect(5, 37 + (i - 1) * 35 + 1, 74, 1, "#fff");
      ["bow", "plush", "clip", "bag", "keychain", "box"].forEach((k, i) => { const s = item[k](), g = s.getContext("2d").getImageData(0, 0, 30, 30); let low = 29; const a = new Uint32Array(g.data.buffer); while (low && !a.slice(low * 30, low * 30 + 30).some(Boolean)) low--; const ox = 9 + (i % 2) * 36, oy = 36 + (i / 2 | 0) * 35 - low; for (let n = 0; n < 900; n++) if (a[n]) p.d[(oy + (n / 30 | 0)) * p.w + ox + n % 30] = a[n]; });
    }),
    shopping: () => make(42, 48, p => { p.each(10, 1, 22, 16, (x, y) => { const d = Math.hypot(x - 20.500, (y - 12)); return y < 15 && d < 9.500 && d > 7.500 ? P.white[1] : 0; }); p.box(3, 13, 36, 33, P.white, 0); p.each(33, 13, 6, 33, (x, y) => P.white[x - 33 > (46 - y) / 5 ? 1 : 0]); p.rect(3, 24, 30, 11, P.blue[2]); word(p, "MINISO", 6, 27, "#ffffff"); p.rows(14, 38, HEART, { 1: P.pink[1], 2: "#fff" }); }),
    letter: () => make(22, 16, p => { p.box(1, 1, 19, 13, P.white, 1); p.line(2, 2, 10, 8, P.white[0]); p.line(18, 2, 10, 8, P.white[0]); p.rows(7, 6, HEART, { 1: P.pink[0], 2: P.pink[2] }); }),
    star: () => make(28, 28, p => star(p, 13, 14, 12, P.gold)),
    plant: () => make(34, 44, p => { [[10, 12, -.5], [23, 13, .5], [16, 7, 0], [7, 21, -.8], [26, 21, .8]].forEach(([x, y]) => { p.line(16, 30, x, y, P.leaf[0], 1); p.ell(x, y, 5, 6, P.leaf); p.line(x, y - 3, x, y + 3, P.leaf[3]); }); p.box(8, 28, 18, 14, P.paint, 2); p.rect(9, 32, 16, 2, P.petal[1]); }),
    pic1: () => make(30, 26, p => { p.box(1, 1, 28, 24, P.paint, 1); p.each(4, 4, 22, 18, (x, y) => p.band(x, y, (y - 2) / 22, P.petal)); p.ell(10, 16, 5, 3.500, P.white); p.ell(16, 14, 5, 5, P.white); p.ell(20, 17, 4, 3, P.white); }),
    pic2: () => make(24, 30, p => { p.box(1, 1, 22, 28, P.paint, 1); p.rect(4, 4, 16, 22, P.dark[1]); p.rect(9, 9, 6, 2, P.gold[2]).rect(9, 9, 1, 9, P.gold[2]).rect(14, 9, 1, 9, P.gold[2]); p.ell(8, 19, 2.200, 1.800, P.gold[2]); p.ell(13, 19, 2.200, 1.800, P.gold[2]); })
  };

  /* ---------- aksesori kelinci ---------- */
  const acc = {
    cup: () => make(14, 22, p => { p.ell(6.500, 10.500, 5.500, 9.500, P.blue); p.ell(6.500, 10.500, 3, 6, P.white); }),
    pad: () => make(36, 20, p => { p.ell(8, 11, 7, 7, P.white); p.ell(27, 11, 7, 7, P.white); p.box(7, 4, 22, 11, P.white, 1); p.rect(7, 8, 1, 5, P.blue[1]).rect(5, 10, 5, 1, P.blue[1]); p.rect(26, 7, 2, 2, P.pink[0]).rect(29, 10, 2, 2, P.petal[1]).rect(23, 10, 2, 2, P.leaf[1]); p.rect(16, 7, 4, 1, P.blue[2]); }),
    book: () => make(44, 26, p => { p.box(1, 4, 42, 20, P.blue, 1); p.each(3, 2, 38, 19, (x, y) => { const a = Math.abs(x - 21.500); return y > 2 + (a < 5 ? 2 - a / 3 : 0) ? (a < 1 ? P.white[0] : P.blue[3 + (y < 10 ? 1 : 0)]) : 0; }); p.rect(20, 4, 3, 17, P.blue[0]); p.rows(28, 9, HEART, { 1: P.pink[1], 2: "#fff" }); }),
    paw: () => make(14, 14, p => p.ell(6.500, 6.500, 5, 5, P.fur, .06), "#5f8dd6")
  };

  /* ---------- latar kamar 560x310 ---------- */
  const W = 560, H = 310, FLOOR = 206, BASE = 264, L = 70, R = 490;
  const roof = x => 14 + Math.abs(x - 280) * .226;
  const lamp = (x, y) => Math.max(0, 1 - Math.hypot((x - 280) / 210, (y - 88) / 150));
  function sky(p, w, h, ramp) { p.each(0, 0, w, h, (x, y) => p.band(x, y, y / h, ramp)); }
  const SKY = ["#0b1836", "#112348", "#18305e", "#214077", "#2f559a", "#4570b8"];
  function island(p, x, y, r) {
    p.each(x - r, y, r * 2, r, (i, j) => { const a = Math.abs(i - x) / r, d = (j - y) / r; return d < (1 - a * a) * .8 + Math.sin(i * 1.7) * .06 ? p.band(i, j, .7 - d * .8 - (i - x) / r * .2, P.wall.slice(0, 5)) : 0; });
    for (let i = -3; i <= 3; i++) p.ell(x + i * r / 3.400, y + Math.abs(i) * .7, r * .24, r * .17, P.cloud, .05);
  }
  function bank(p, y0, seed, amp, ramp, add) { for (let i = -1; i < 24; i++) { const x = i * 26 + (seed * 13) % 26, r = 17 + ((i * 7 + seed * 5) % 9); p.ell(x, y0 + amp * Math.sin(i * 1.3 + seed) + r * .7, r + 4, r, ramp, add); } }
  function backdrop() {
    const p = new Px(W, H); sky(p, W, H, SKY);
    p.ell(524, 40, 24, 24, "#33589c"); p.ell(524, 40, 20, 20, ["#c6d8f6", "#dfeafc", "#f3f8ff", "#ffffff"], .12); [[517, 34, 4], [530, 46, 5], [528, 30, 2], [515, 48, 2]].forEach(([x, y, r]) => p.ell(x, y, r, r * .85, "#cfdef6"));
    island(p, 32, 150, 24); p.rect(38, 134, 2, 14, "#5f7fc0"); p.ell(39, 130, 7, 8, P.leaf); p.box(20, 137, 12, 11, P.paint, 0); p.each(17, 129, 18, 9, (x, y) => Math.abs(x - 26) < (y - 128) ? P.blue[x < 26 ? 3 : 1] : 0); p.rect(25, 141, 3, 4, P.gold[2]);
    island(p, 531, 168, 21); p.rect(530, 149, 2, 16, "#5f7fc0"); p.ell(531, 146, 8, 8, P.leaf); p.ell(526, 151, 5, 4, P.leaf);
    bank(p, 238, 3, 6, P.cloud.slice(0, 4), -.12);
    /* rumah: dinding luar, dinding dalam, lantai, atap */
    p.each(L - 9, 60, R - L + 18, BASE - 60, (x, y) => y > roof(x) + 6 ? (x < L || x >= R ? (x === L - 9 || x === R ? P.paint[4] : x === L - 1 || x === R + 8 ? P.paint[0] : P.paint[2]) : 0) : 0);
    p.each(L, 20, R - L, FLOOR - 20, (x, y) => {
      const top = roof(x) + 9; if (y < top) return 0;
      const s = (x - L) % 24; let v = .2 + lamp(x, y) * .85 - (y < top + 5 ? .16 : 0) - (x < L + 6 ? .1 : 0);
      if (y > FLOOR - 30) { v += .12; if (y === FLOOR - 30) return P.paint[3]; if (y === FLOOR - 29) return P.wall[0]; if ((x - L) % 14 === 0) v -= .16; }   // panel kayu bawah
      else { if (s < 12) v += .05; const mx = (x - L) % 48, my = (y + ((x - L) / 48 | 0) * 15) % 30; if ((my === 10 && mx > 15 && mx < 21) || (my === 9 && mx > 16 && mx < 20)) v += .14; }
      return y > FLOOR - 5 ? (y === FLOOR - 5 ? P.paint[4] : P.paint[2]) : p.band(x, y, v, P.wall);
    });
    p.each(L, FLOOR, R - L, BASE - FLOOR, (x, y) => {
      const d = y - FLOOR, row = d < 9 ? 0 : d < 21 ? 1 : d < 37 ? 2 : 3, edge = [0, 9, 21, 37][row], q = 280 + (x - 280) * (1 - d * .0035);
      if (d === edge) return P.floor[0]; if (Math.abs(((q + row * 41) % 76 + 76) % 76) < 1) return P.floor[0];
      return p.band(x, y, .36 + .5 * Math.max(0, 1 - Math.hypot((x - 250) / 190, (d - 34) / 60)) + (((q + row * 41) / 76 | 0) % 2) * .06 - (d < 3 ? .2 : 0), P.floor);
    });
    p.rect(L - 9, BASE, R - L + 18, 5, P.paint[1]).rect(L - 9, BASE, R - L + 18, 1, P.paint[4]);
    p.each(44, 0, 473, 90, (x, y) => { const d = y - roof(x); if (d < -4 || d > 9) return 0; if (d > 7) return P.paint[1]; if (d > 6) return P.paint[4]; const k = Math.floor((d + 4) / 5), s = ((x + k * 6) % 12 + 12) % 12; return ((d + 4) % 5 > 3.800) || s === 0 ? P.blue[0] : p.band(x, y, .75 - ((d + 4) % 5) * .08 - (x > 280 ? .22 : 0), P.blue); });
    [[96, 50, 13], [112, 44, 10], [82, 55, 9], [420, 41, 9], [434, 44, 13], [450, 49, 9], [274, 8, 9], [287, 9, 8]].forEach(([x, y, r]) => p.ell(x, y, r, r * .6, P.cloud.slice(2), .08));
    /* lampu tali */
    for (let x = 78; x < 482; x++) { const y = roof(x) + 14 + 7 * Math.sin(((x - 78) % 50.500) / 50.500 * Math.PI); p.set(x, y, "#3a5fb4"); }
    /* karpet */
    p.ell(226, 250, 58, 11, P.blue[1]); p.ell(226, 249, 56, 10, ["#cde2f7", "#e6f3fe"]); p.ell(226, 249, 48, 7.500, ["#8bbcf4", "#a3cdf8"]); p.ell(226, 249, 40, 5.500, ["#b4dafc", "#cde8fe"]);
    p.ell(340, 236, 60, 5, P.floor[0]); p.ell(130, 230, 50, 4, P.floor[0]);
    return p.canvas();
  }
  const front = () => { const p = new Px(W, 60); bank(p, 22, 1, 3, P.cloud, -.06); bank(p, 36, 4, 4, P.cloud, .08); return p.canvas(); };
  const bulbs = []; for (let i = 0; i < 24; i++) { const x = 86 + i * 16.800; bulbs.push([Math.round(x), Math.round(roof(x) + 15 + 7 * Math.sin(((x - 78) % 50.500) / 50.500 * Math.PI))]); }
  const drift = (w, h) => make(w, h, p => { [[.2, .72, .2], [.42, .5, .25], [.65, .58, .22], [.83, .76, .16]].forEach(([a, b, r]) => p.ell(a * w, b * h, r * w, Math.min(r * w * .9, h * .45), P.cloud.slice(1, 5), .08)); p.rect(0, h - 1, w, 1, null); }, null);

  /* Jendela: isi langit digambar terpisah supaya bisa berubah */
  const WIN = { x: 88, y: 84, w: 82, h: 74 };
  const frame = () => make(98, 92, p => { p.box(4, 4, 90, 82, P.paint, 2); p.box(0, 84, 98, 7, P.paint, 1); p.each(8, 8, 82, 74, () => null); for (let y = 8; y < 82; y++) for (let x = 8; x < 90; x++) p.d[y * 98 + x] = 0;
    p.rect(47, 8, 4, 74, P.paint[2]).rect(47, 8, 1, 74, P.paint[4]).rect(8, 42, 82, 4, P.paint[2]).rect(8, 42, 82, 1, P.paint[4]);
    for (const s of [0, 1]) p.each(s ? 78 : 4, 5, 16, 62, (x, y) => { const a = s ? 93 - x : x - 4; return a < 15 - y * .14 + Math.sin(y * .2) ? p.band(x, y, .75 - (a % 5) * .11, P.petal) : 0; }); p.box(1, 1, 96, 5, P.paint, 1); }, null);

  /* ---------- permainan kecil di monitor (buatan sendiri: kelinci lompat awan) ---------- */
  function game(g, x, y, w, h, t) {
    const C = (c, a, b, i, j) => { g.fillStyle = c; const x0 = Math.max(0, a), y0 = Math.max(0, b), x1 = Math.min(w, a + i), y1 = Math.min(h, b + j); if (x1 > x0 && y1 > y0) g.fillRect(x + x0, y + y0, x1 - x0, y1 - y0); };
    const s = Math.max(1, Math.round(h / 32)); C("#8cc4fb", 0, 0, w, h); C("#b4dafc", 0, h * .45 | 0, w, h);
    for (let i = 0; i < w; i += s) C("#7fd0c0", i, h * .72 - Math.round(Math.sin((i / s + t * 6) * .13) * 3) * s | 0, s, h);
    for (let i = 0; i < w; i += s) C((i / s + (t * 22 | 0)) % 8 < 4 ? "#4c79cf" : "#5b98ea", i, h - 6 * s, s, 6 * s); C("#d6f2ff", 0, h - 6 * s, w, s);
    for (let i = 0; i < 3; i++) { const u = Math.round(((i * 30 - t * 22) % 90 + 90) % 90 - 8) * s; C("#f7fcff", u, h - 9 * s, 6 * s, 3 * s); C("#c9def5", u, h - 7 * s, 6 * s, s); const v = u + 14 * s; if (Math.sin(t * 5 + i) > -.6) { C("#ffc866", v, h - 17 * s, 3 * s, 3 * s); C("#fff3c9", v + s, h - 16 * s, s, s); } }
    const ph = ((t * 22 + 72) % 30) / 30, j = Math.round(Math.max(0, Math.sin(ph * Math.PI)) * 9) * s, bx = 13 * s, by = h - 13 * s - j;
    C("#f7fcff", bx, by, 6 * s, 7 * s); C("#b6e1fc", bx, by - 4 * s, 2 * s, 5 * s); C("#b6e1fc", bx + 4 * s, by - 4 * s, 2 * s, 5 * s); C("#97cbf5", bx, by, 6 * s, 4 * s); C("#1d2b57", bx + 4 * s, by + s, s, s * 2);
    C("#22315f", 2 * s, 2 * s, 11 * s, 4 * s); C("#ff8fa9", 3 * s, 3 * s, 2 * s, 2 * s); for (let i = 0; i < 3; i++) C("#fff", (6 + i * 2) * s, 3 * s, s, 2 * s);
  }

  /* ---------- latar popup 320x176 ---------- */
  function stream() {
    const p = new Px(320, 176);
    p.each(0, 0, 320, 176, (x, y) => p.band(x, y, .3 + .55 * Math.max(0, 1 - Math.hypot((x - 110) / 190, (y - 60) / 130)) - (x % 32 < 1 ? .12 : 0), ["#1f3568", "#2b4684", "#3b5ba0", "#4c74bd", "#6592d6"]));
    p.rect(0, 14, 320, 2, "#a9ecfb").rect(0, 16, 320, 1, "#6592d6");
    p.box(12, 62, 50, 5, P.paint, 1); p.box(8, 104, 40, 5, P.paint, 1); p.box(262, 30, 50, 5, P.paint, 1);
    return p.canvas();
  }
  function shop() {
    const p = new Px(320, 176);
    p.each(0, 0, 320, 130, (x, y) => p.band(x, y, .55 + .4 * Math.max(0, 1 - Math.hypot((x - 160) / 200, (y - 50) / 110)), ["#8fb8ea", "#a9cdf4", "#c3def9", "#d9ecfd", "#eef8ff"]));
    p.each(0, 130, 320, 46, (x, y) => (((x + (y - 130) * (x - 160) * -.004) / 26 | 0) + ((y - 130) / 13 | 0)) % 2 ? "#dcebfb" : "#c6dcf5");
    p.box(105, 8, 110, 26, P.blue, 3); word(p, "MINISO", 148, 18, "#ffffff"); p.rows(136, 18, HEART, { 1: P.pink[2], 2: "#fff" }); p.rows(178, 18, HEART, { 1: P.pink[2], 2: "#fff" });
    for (const X of [10, 218]) { p.box(X, 44, 92, 92, P.paint, 1); for (let r = 0; r < 3; r++) { p.rect(X + 4, 48 + r * 29, 84, 25, "#9cc0ee"); p.rect(X + 4, 73 + r * 29, 84, 3, P.paint[4]); } }
    [[14, 73], [30, 73], [222, 102], [238, 102]].forEach(([x, y], i) => { p.box(x, y - 16, 12, 16, i % 2 ? P.pink : P.petal, 1); p.rect(x + 3, y - 10, 6, 5, "#fff"); });
    [[16, 131], [40, 131], [64, 131], [226, 131], [250, 131], [274, 131]].forEach(([x, y], i) => { p.ell(x + 10, y - 9, 10, 9, [P.white, P.petal, P.pink][i % 3]); p.rect(x + 6, y - 11, 1, 2, LINE).rect(x + 13, y - 11, 1, 2, LINE); });
    return p.canvas();
  }

  return { P, Px, make, halo, item, prop, acc, W, H, WIN, backdrop, front, bulbs, drift, frame, game, stream, shop, sky, HEART, hex };
})();
