/* =====================================================================
   BLUE BUNNY / ART — menggambar kelinci piksel dari sebuah "pose".
   Tidak tahu soal tombol, waktu, atau musik. BunnyArt.draw(pose) -> canvas kecil.
   Koordinat: (0,0) = titik tengah di tanah, y negatif = ke atas.
   ===================================================================== */
window.BunnyArt = (() => {
  const W = 168, H = 152, OX = 84, OY = 144;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d"), im = ctx.createImageData(W, H), px = new Uint32Array(im.data.buffer);
  const hex = h => { const n = parseInt(h.slice(1), 16); return (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0; };
  const ramp = (...a) => a.map(hex);
  const mixC = (a, b, t) => { let o = 0xff000000; for (let s = 0; s < 24; s += 8) { const x = a >>> s & 255, y = b >>> s & 255; o |= Math.round(x + (y - x) * t) << s; } return o >>> 0; };

  /* Gelap condong ke indigo, terang condong ke cyan */
  const FUR = ramp("#4a6fc0", "#5f8dd6", "#79aee8", "#97cbf5", "#b6e1fc", "#d6f2ff");
  const WHITE = ramp("#a9c4ea", "#c9def5", "#e4f1fc", "#f7fcff", "#ffffff");
  const PINK = ramp("#d58fb4", "#eeaec8", "#f9cbd9", "#fde0e6");
  const LEAF = ramp("#2f7f8c", "#4fa9a8", "#7fd0c0");
  const PETAL = ramp("#3b6fd0", "#5b98ea", "#8cc4fb", "#c2e6ff");
  const GOLD = ramp("#e0a24a", "#ffd27a", "#fff0bd");
  const LINE = hex("#34508f"), LIT = hex("#5b84c9"), EYE = hex("#1d2b57"), EYE2 = hex("#41589c"), SHINE = hex("#ffffff");
  const BOARD = hex("#fbfeff"), BOARD2 = hex("#d5e8f8"), STICK = hex("#c79a6b");
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);
  // pita warna rata; dither hanya di garis pertemuan dua pita
  const band = (r, v, x, y) => { const f = v * r.length + BAYER[(y & 3) * 4 + (x & 3)] * .42; return r[f < 0 ? 0 : f >= r.length ? r.length - 1 : f | 0]; };
  const put = (x, y, c) => { x = Math.round(x) + OX; y = Math.round(y) + OY; if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c; };
  const at = (x, y) => x >= 0 && y >= 0 && x < W && y < H ? px[y * W + x] : 0;
  const LX = -.48, LY = -.66, LZ = .58;
  const light = (nx, ny) => { const q = nx * nx + ny * ny; return .43 + .5 * (nx * LX + ny * LY + Math.sqrt(Math.max(0, 1 - q)) * LZ); };

  /* Elips berputar. o.rim = garis dalam di tepi, o.on = hanya menimpa piksel yang sudah ada, o.mix = tembus pandang */
  function ell(cx, cy, rx, ry, rot, r, o = {}) {
    if (rx < .4 || ry < .4) return;
    const c = Math.cos(rot), s = Math.sin(rot), R = Math.max(rx, ry) + 1;
    for (let y = Math.max(0, Math.floor(cy - R + OY)); y <= Math.min(H - 1, cy + R + OY); y++) for (let x = Math.max(0, Math.floor(cx - R + OX)); x <= Math.min(W - 1, cx + R + OX); x++) {
      const dx = x - OX - cx, dy = y - OY - cy, u = (dx * c + dy * s) / rx, w = (dy * c - dx * s) / ry, q = u * u + w * w;
      if (q > 1) continue;
      const i = y * W + x; if (o.on && !px[i]) continue;
      if (o.mix) { px[i] = mixC(px[i], r, o.mix * (q > .55 ? (BAYER[(y & 3) * 4 + (x & 3)] > 0 ? .75 : .35) : 1)); continue; }
      let v = light(u * c - w * s, u * s + w * c) + (o.add || 0);
      if (o.ao) v -= o.ao(x - OX, y - OY);
      if (o.rim && q > (1 - 1.25 / Math.min(rx, ry)) ** 2 && u * c * .5 + w > -.35) px[i] = o.rim; else px[i] = band(r, v, x, y);
    }
  }
  /* Tabung melengkung dari titik {x,y,r} */
  function tube(p, r, o = {}) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    p.forEach(q => { x0 = Math.min(x0, q.x - q.r); x1 = Math.max(x1, q.x + q.r); y0 = Math.min(y0, q.y - q.r); y1 = Math.max(y1, q.y + q.r); });
    for (let y = Math.max(0, Math.floor(y0 + OY)); y <= Math.min(H - 1, y1 + OY + 1); y++) for (let x = Math.max(0, Math.floor(x0 + OX)); x <= Math.min(W - 1, x1 + OX + 1); x++) {
      const X = x - OX, Y = y - OY; let best = 9, bx = 0, by = 0, br = 1;
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1], b = p[i], ex = b.x - a.x, ey = b.y - a.y, k = Math.max(0, Math.min(1, ((X - a.x) * ex + (Y - a.y) * ey) / (ex * ex + ey * ey || 1)));
        const R = a.r + (b.r - a.r) * k, dx = X - a.x - ex * k, dy = Y - a.y - ey * k, d = Math.hypot(dx, dy) / R;
        if (d < best) { best = d; bx = dx / R; by = dy / R; br = R; }
      }
      if (best > 1) continue;
      px[y * W + x] = o.rim && best > 1 - 1.2 / br ? o.rim : band(r, light(bx, by) + (o.add || 0), x, y);
    }
  }
  function dots(x, y, rows, col) { rows.forEach((s, j) => { for (let i = 0; i < s.length; i++) if (s[i] !== ".") put(x + i, y + j, typeof col === "function" ? col(s[i]) : col); }); }
  function curve(x0, y0, x1, y1, sag, col, h, thick) {          // lengkung tipis: mulut, mata senyum, alis
    let ly = null;
    for (let x = Math.round(x0); x <= Math.round(x1); x++) {
      const t = (x - x0) / (x1 - x0 || 1), y = Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)), q = h(x, y);
      put(q.x, q.y, col); if (thick) put(q.x, q.y + 1, col);
      if (ly !== null && Math.abs(y - ly) > 1) for (let k = Math.min(y, ly) + 1; k < Math.max(y, ly); k++) { const z = h(x, k); put(z.x, z.y, col); }
      ly = y;
    }
  }

  /* Huruf 5x7 untuk papan */
  const F = { A: "01110100011000111111100011000110001", B: "11110100011000111110100011000111110", C: "01110100011000010000100001000101110", D: "11110100011000110001100011000111110", E: "11111100001000011110100001000011111", I: "11111001000010000100001000010011111", L: "10000100001000010000100001000011111", N: "10001110011010110011100011000110001", O: "01110100011000110001100011000101110", T: "11111001000010000100001000010000100", U: "10001100011000110001100011000101110", V: "10001100011000110001100010101000100", Y: "10001100010101000100001000010000100", "!": "00100001000010000100001000000000100" };
  const textW = s => [...s].reduce((w, c) => w + (c === " " ? 4 : c === "!" ? 4 : 6), -1);
  function text(s, x, y, col) {
    for (const c of s) {
      if (c === " ") { x += 4; continue; }
      const g = F[c], off = c === "!" ? -2 : 0;
      if (g) for (let i = 0; i < 35; i++) if (g[i] === "1") put(x + off + i % 5, y + (i / 5 | 0), col);
      x += c === "!" ? 4 : 6;
    }
  }

  function outline() {
    const src = px.slice(), g = (x, y) => x >= 0 && y >= 0 && x < W && y < H ? src[y * W + x] : 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (src[y * W + x]) continue;
      const r = g(x + 1, y), b = g(x, y + 1), l = g(x - 1, y), t = g(x, y - 1);
      if (l || t) px[y * W + x] = LINE; else if (r || b) px[y * W + x] = LIT;       // sisi kena cahaya lebih muda
    }
  }

  function draw(p) {
    px.fill(0);
    const sq = p.squash, sx = 1 + sq * .5, sy = 1 - sq, br = p.breath;
    const low = p.sit * 7;
    const T = (x, y) => ({ x: x * sx, y: y * sy });
    // kepala berputar di leher
    const ca = Math.cos(p.tilt), sa = Math.sin(p.tilt), ny = -42;
    const Hd = (x, y) => { const Y = y - ny; return T(x * ca - Y * sa, x * sa + Y * ca + ny + low + p.headY - br * .8); };

    // bentuk kecil (mata, mulut) ikut pindah tapi tidak ikut diputar per piksel, supaya garisnya tidak patah
    const At = (x, y) => { const q = Hd(x, y), a = Math.round(q.x), b = Math.round(q.y); return (X, Y) => ({ x: a + X - x, y: b + Y - y }); };

    /* ekor */
    { const q = T(19, -15 + low * .5); ell(q.x, q.y, 6.5, 6, 0, WHITE); }

    /* telinga: tiga ruas, ujungnya bisa terkulai */
    for (const s of [-1, 1]) {
      const a0 = s < 0 ? p.earL : p.earR, bend = s < 0 ? p.bendL : p.bendR, pts = [], inn = [];
      let x = s * 13, y = -80, a = s * a0;
      const R = [6.2, 7.8, 8.2, 7, 4.2];
      for (let i = 0; i < 5; i++) {
        const q = Hd(x, y); pts.push({ x: q.x, y: q.y, r: R[i] });
        if (i) inn.push({ x: q.x, y: q.y + (i === 4 ? 1.500 : 0), r: Math.max(1.2, R[i] - 4.1) });
        a += s * bend * .5; x += Math.sin(a) * 10; y -= Math.cos(a) * 10;
      }
      tube(pts, FUR, { add: s > 0 ? -.05 : 0 });
      tube(inn, PINK, { add: .12 });
    }

    /* badan dan perut */
    const b = T(0, -25 + low);
    ell(b.x, b.y, 20.5 * sx + br * .5, (21 - low * .25) * sy + br * .4, 0, FUR, { ao: (x, y) => Math.max(0, (y + 46 - low) / -10 + .9) * .3 });
    const be = T(-.5, -23 + low);
    ell(be.x, be.y, 13 * sx + br * .4, (15.5 - low * .3) * sy + br * .4, 0, WHITE, { on: 1, add: .16, ao: (x, y) => Math.max(0, (y + 41 - low) / -8 + .8) * .25 });

    /* kaki: berdiri -> duduk selonjor dengan telapak */
    for (const s of [-1, 1]) {
      const q = T(s * (10.5 + p.sit * 5.5), -4.6 - p.sit * 3.2);
      ell(q.x, q.y, (9.4 - p.sit * .8) * sx, 5.2 + p.sit * 3.6, 0, FUR, { rim: FUR[1], add: .05 });
      if (p.sit > .6) { ell(q.x, q.y + 1.5, 3.4, 2.8, 0, PINK, { add: .15 }); for (const k of [-1, 0, 1]) put(q.x + k * 3.4, q.y - 3.4 + Math.abs(k), PINK[1]), put(q.x + k * 3.4 + 1, q.y - 3.4 + Math.abs(k), PINK[2]); }
    }

    /* kepala: dahi + pipi */
    { const q = Hd(0, -63), m = Hd(0, -57);
      ell(m.x, m.y, 30.5 * sx, 19 * sy, p.tilt, FUR, { rim: FUR[1], add: .02 });
      ell(q.x, q.y, 27.5 * sx, 24 * sy, p.tilt, FUR, { ao: (x, y) => Math.max(0, (y - m.y) / 18) * .1 });
      const w = Hd(0, -49.500); ell(w.x, w.y, 11, 7.8, p.tilt, WHITE, { on: 1, add: .2 }); }
    // jambul kecil: ciri khasnya
    { const q = Hd(-1, -86), e = Hd(-5, -91), r = Hd(4, -90); tube([{ ...q, r: 3 }, { ...e, r: 1.2 }], FUR, { add: .15 }); tube([{ ...q, r: 3 }, { ...r, r: 1.2 }], FUR, { add: .02 }); }

    /* pipi */
    for (const s of [-1, 1]) { const q = Hd(s * 20.5, -51.500); ell(q.x, q.y, 5.4, 3.2, 0, hex("#f7a9c4"), { on: 1, mix: .35 + .5 * p.cheek }); }

    /* mata: bulat -> menutup -> lengkung senyum */
    const open = (1 - p.blink) * Math.max(0, 1 - p.happy * 2), arc = Math.max(0, p.happy * 2 - 1);
    for (const s of [-1, 1]) {
      const cx = s * 12.5, cy = -58 + p.look;
      if (arc > .02) curve(cx - 4, cy + 1, cx + 4, cy + 1, -3.4 * arc, EYE, At(cx, cy), true);
      else if (open < .16) curve(cx - 3.5, cy + 1, cx + 3.5, cy + 1, 1.2, EYE, At(cx, cy), true);
      else {
        const q = Hd(cx, cy), ry = 5 * open;
        const flat = [EYE, EYE]; ell(q.x, q.y, 3.8, ry, 0, flat);
        if (open > .5) { ell(q.x + .5, q.y + 2.4 * open, 2, 1.500 * open, 0, [EYE2, EYE2], { on: 1 });
          const k = Hd(cx - 1.500, cy - 2.300); put(k.x, k.y, SHINE); put(k.x + 1, k.y, SHINE); put(k.x, k.y + 1, SHINE); put(k.x + 1, k.y + 1, SHINE); put(k.x + 3, k.y + 4, SHINE);
          if (p.sad > .4) { put(q.x - 1, q.y + 3, SHINE); put(q.x, q.y + 3, SHINE); } }
      }
      if (p.sad > .12) { const o = 3.4 * p.sad; s < 0 ? curve(cx - 4, -66 + o * .55, cx + 3, -66 - o * .75, 0, FUR[0], Hd) : curve(cx - 3, -66 - o * .75, cx + 4, -66 + o * .55, 0, FUR[0], Hd); }
    }

    /* hidung dan mulut */
    { const n = Hd(0, -53); dots(Math.round(n.x) - 2, Math.round(n.y) - 1, ["11111", ".111.", "..1.."], PINK[0]); put(n.x - 1, n.y - 1, PINK[2]);
      if (p.open > .15) {                                        // mulut tertawa: atas rata, bawah bulat
        const lip = At(0, -49), rw = 3 + 3 * p.open, rh = 1.500 + 5 * p.open;
        for (let y = 0; y <= rh; y++) { const w = rw * Math.sqrt(1 - (y / (rh + .6)) ** 2); for (let x = -Math.round(w); x <= Math.round(w); x++) { const q = lip(x, -49 + y); put(q.x, q.y, y > rh * .5 && Math.abs(x) < w - 1 ? PINK[y > rh * .75 ? 1 : 0] : EYE); } }
      }
      else { const s = p.smile * 2.4; if (p.smile > .1) { const m = At(0, -50); curve(-4, -50, 0, -50, s, EYE, m); curve(0, -50, 4, -50, s, EYE, m); } else curve(-3, -47, 3, -47, -1.2 + s, EYE, At(0, -47)); } }

    /* bunga biru */
    const hl = T(p.hlx, p.hly + low), hr = T(p.hrx, p.hry + low);
    if (p.flower > .05) {
      const f = p.flower, mx = (hl.x + hr.x) / 2, my = (hl.y + hr.y) / 2, fx = mx + 1, fy = my - 13 * f;
      tube([{ x: mx, y: my + 7 * f, r: 1.3 }, { x: mx - .6, y: my, r: 1.3 }, { x: fx, y: fy, r: 1.2 }], LEAF, { add: .1 });
      ell(mx + 4 * f, my - 3 * f, 3.6 * f, 1.700 * f, -.6, LEAF, { add: .2 });
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .4; ell(fx + Math.cos(a) * 5 * f, fy + Math.sin(a) * 5 * f, 4.1 * f, 3.500 * f, a, PETAL, { rim: f > .7 ? PETAL[0] : 0, add: .1 }); }
      ell(fx, fy, 2.700 * f, 2.700 * f, 0, GOLD, { add: .15 });
    }

    /* papan bertuliskan */
    if (p.sign > .04 && p.words) {
      const k = p.sign, w = Math.max(...p.words.map(textW)) + 12, hw = w / 2 * k, bh = 26 * k, top = -92 - 24 * k + low, cy = (hl.y + hr.y) / 2;
      for (const h of [hl, hr]) for (let y = Math.round(top + bh); y <= h.y + 3; y++) { put(h.x * .82, y, STICK); put(h.x * .82 + 1, y, mixC(STICK, LINE, .35)); }
      for (let y = Math.round(top); y <= Math.round(top + bh); y++) for (let x = Math.round(-hw); x <= Math.round(hw); x++) {
        const ex = Math.min(x - Math.round(-hw), Math.round(hw) - x), ey = Math.min(y - Math.round(top), Math.round(top + bh) - y);
        if (ex + ey < 2) continue;
        put(x, y, ex === 0 || ey === 0 || ex + ey === 2 ? LIT : ey === 1 && y > top + 4 ? BOARD2 : BOARD);
      }
      if (k > .86) p.words.forEach((t, i) => text(t, Math.round(-textW(t) / 2), Math.round(top) + 5 + i * 10, i ? hex("#2f6fa3") : EYE));
    }

    /* tangan paling depan */
    for (const s of [-1, 1]) {
      const h = s < 0 ? hl : hr, a = T(s * 16.500, -37 + low), up = Math.max(0, Math.min(1, (-h.y - 40) / 24)), mx = (a.x + h.x) / 2 + s * (3 + up * 3), my = (a.y + h.y) / 2 + 1;
      tube([{ x: a.x, y: a.y, r: 4.6 }, { x: mx, y: my, r: 4.900 }, { x: h.x, y: h.y, r: 5 }], FUR, { rim: FUR[1], add: .04 });
    }
    outline();
    ctx.putImageData(im, 0, 0);
    return cv;
  }
  return { draw, W, H, OX, OY };
})();
