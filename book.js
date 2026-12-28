/* =====================================================================
   BOOK — buku pop-up 3D di sampul (three.js). Kalau WebGL tidak ada, dipakai gambar biasa.
   ===================================================================== */
(() => {
  const cv = $("#bookCanvas"), intro = $("#intro"), btn = $("#openBtn");
  let started = false;
  const fallback = () => { cv.remove(); const c = $("#introChar"); c.hidden = false; c.innerHTML = pup(); btn.addEventListener("click", openSite, { once: true }); };
  let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { return fallback(); }
  const T = THREE, dprMax = innerWidth < 760 ? 1.5 : 2;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, dprMax));
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;

  /* ---- Gambar kertas ---- */
  const CLOUD = new Path2D("M45 90a30 30 0 0 1-2-60 40 40 0 0 1 76-8 34 34 0 0 1 40 30 30 30 0 0 1-10 38z");
  const STAR = new Path2D("M50 4c4 0 6 3 8 8l7 16c1 3 3 4 6 4l17 2c8 1 10 7 4 12L79 58c-2 2-3 4-2 7l4 17c2 7-4 11-10 7L55 80c-3-2-7-2-10 0l-16 9c-6 4-12 0-10-7l4-17c1-3 0-5-2-7L8 46c-6-5-4-11 4-12l17-2c3 0 5-1 6-4l7-16c2-5 4-8 8-8z");
  const at = (x, tx, ty, s, f) => { x.save(); x.translate(tx, ty); x.scale(s, s); f(); x.restore(); };
  function drawPup(x) {
    x.lineWidth = 3; x.strokeStyle = "#A9D6F5"; x.fillStyle = "#fff";
    const el = (cx, cy, rx, ry, r = 0, line = true) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, r, 0, 7); x.fill(); if (line) x.stroke(); };
    el(38, 92, 22, 48, .244); el(162, 92, 22, 48, -.244); el(100, 82, 58, 58);
    x.fillStyle = "#4a7fb0"; el(78, 82, 5, 5, 0, false); el(122, 82, 5, 5, 0, false);
    x.fillStyle = "#BFE0F7"; el(66, 98, 9, 5.5, 0, false); el(134, 98, 9, 5.5, 0, false);
    x.strokeStyle = "#4a7fb0"; x.lineCap = "round"; x.beginPath(); x.moveTo(92, 96); x.quadraticCurveTo(100, 104, 108, 96); x.stroke();
  }
  function drawCake(x) {
    const r = (a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
    const sc = (a, b, n, w, c) => { x.fillStyle = c; x.fillRect(a, b, n * w, 10); for (let i = 0; i < n; i++) { x.beginPath(); x.arc(a + w * (i + .5), b + 10, w / 2, 0, Math.PI); x.fill(); } };
    [104, 132, 160, 188, 216].forEach((c, i) => { r(c - 4, i % 2 ? 44 : 38, 8, 40, i % 2 ? "#F7C6D6" : "#2f6fa3"); x.fillStyle = "#FFC35C"; x.beginPath(); x.ellipse(c, i % 2 ? 30 : 24, 7, 12, 0, 0, 7); x.fill(); });
    r(86, 78, 148, 74, "#A9D6F5"); r(160, 78, 74, 74, "#97CBEF"); sc(86, 78, 8, 18.5, "#fff");
    r(42, 152, 236, 92, "#6FAAD8"); r(160, 152, 118, 92, "#5F9ECF"); sc(42, 152, 12, 19.667, "#fff"); r(22, 244, 276, 16, "#2f6fa3");
  }
  function tex(w, h, f) {
    const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); f(x, w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.redo = () => { x.clearRect(0, 0, w, h); f(x, w, h); t.needsUpdate = true; }; return t;
  }
  const cover = tex(768, 1024, (x, w, h) => {
    x.fillStyle = "#8CC4EC"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#6ea8d3"; x.fillRect(0, 0, 54, h); x.fillStyle = "rgba(45,86,121,.18)"; x.fillRect(54, 0, 4, h);
    x.shadowColor = "rgba(30,70,105,.35)"; x.shadowBlur = 18; x.shadowOffsetY = 8;
    [[70, 60, 1.7, "#C6E6FA"], [470, 150, 1.5, "#DCEFFA"], [30, 800, 2.6, "#C6E6FA"], [420, 830, 2.3, "#fff"]].forEach(([a, b, s, c]) => at(x, a, b, s, () => { x.fillStyle = c; x.fill(CLOUD); }));
    at(x, 266, 215, 1.4, () => drawPup(x));
    x.shadowColor = "transparent"; x.textAlign = "center"; x.fillStyle = "#1f4766";
    x.font = "400 92px Fraunces, Georgia, serif"; x.fillText("Happy", w / 2 + 26, 590); x.fillText("Birthday!", w / 2 + 26, 684);
    x.font = "400 38px Fraunces, Georgia, serif"; x.fillText(`for ${C.recipientName}`, w / 2 + 26, 756, w - 150);
  });
  const page = side => tex(512, 700, (x, w, h) => {
    x.fillStyle = "#fff"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "rgba(111,170,216,.28)"; x.lineWidth = 2; for (let y = 60; y < h - 30; y += 36) { x.beginPath(); x.moveTo(36, y); x.lineTo(w - 36, y); x.stroke(); }
    const g = x.createLinearGradient(side ? 0 : w, 0, side ? 90 : w - 90, 0); g.addColorStop(0, "rgba(45,86,121,.28)"); g.addColorStop(1, "rgba(45,86,121,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  const shape = (p, w, h, f) => tex(w, h, (x, W) => { x.scale(W / p, W / p); f(x); });
  const tx = {
    cloud: shape(200, 512, 256, x => { x.fillStyle = "#fff"; x.fill(CLOUD); x.lineWidth = 1; x.strokeStyle = "#C6E6FA"; x.stroke(CLOUD); }),
    pup: shape(200, 512, 435, drawPup), cake: shape(320, 768, 629, drawCake),
    star: shape(100, 256, 246, x => { x.fillStyle = "#FFD27A"; x.fill(STAR); })
  };

  /* ---- Adegan ---- */
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, .1, 60), book = new T.Group(), root = new T.Group();
  root.add(book); scene.add(root);
  scene.add(new T.HemisphereLight(0xffffff, 0xbfdff2, 2.1));
  const sun = new T.DirectionalLight(0xfff4e0, 2); sun.position.set(-4, 9, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0008; sun.shadow.normalBias = .02;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 22 }); scene.add(sun);
  const floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ opacity: .16, color: 0x2d5679 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; root.add(floor);
  const mat = o => new T.MeshStandardMaterial(Object.assign({ roughness: .95 }, o)), W = 3, H = 4, TH = .34;
  const box = (w, h, d, m, x, y, z, p) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b; };
  const blue = mat({ color: 0x6ea8d3 }), white = mat({ color: 0xffffff });
  box(W, .06, H, blue, W / 2, .03, 0, book);                                                                     // sampul belakang
  box(W - .12, TH - .1, H - .16, [white, white, mat({ map: page(1) }), white, white, white], W / 2 - .04, TH / 2, 0, book);   // isi buku
  const hinge = new T.Group(); hinge.position.y = TH; book.add(hinge);
  box(W, .06, H, [blue, blue, mat({ map: cover }), blue, blue, blue], W / 2, 0, 0, hinge);
  const inner = new T.Mesh(new T.PlaneGeometry(W - .12, H - .16), mat({ map: page(0) })); inner.rotation.set(Math.PI / 2, 0, 0); inner.scale.y = -1; inner.material.side = T.DoubleSide; inner.position.set(W / 2 - .04, -.035, 0); inner.receiveShadow = true; hinge.add(inner);
  const pops = new T.Group(); pops.visible = false; book.add(pops);
  const stands = [["cloud", 2.3, 1.15, -1.6, -1.45], ["cloud", 2.0, 1.0, 1.7, -1.5], ["star", .55, .53, -.95, -.9], ["star", .42, .4, 1.55, -.6], ["cake", 2.3, 1.88, .1, -.35], ["pup", 1.15, .98, -1.65, .55], ["cloud", 1.3, .65, 1.75, .85]].map(([k, w, h, x, z]) => {
    const g = new T.Group(), m = new T.Mesh(new T.PlaneGeometry(w, h), mat({ map: tx[k], alphaTest: .5, side: T.DoubleSide, emissive: 0xffffff, emissiveMap: tx[k], emissiveIntensity: .32 }));
    m.position.y = h / 2; m.castShadow = true; g.position.set(x, x < 0 ? .1 : TH, z); g.rotation.x = -Math.PI / 2; g.add(m); pops.add(g); return g;
  });

  /* ---- Kamera: buku di kanan (desktop) atau di atas (HP) ---- */
  const S = { cx: 0, cy: 8.6, cz: 7, ly: 0, open: 0, bx: -W / 2, ry: -.32, off: 1, tx: 0, ty: 0 };
  let far = 1;
  function size() {
    const w = intro.clientWidth, h = intro.clientHeight; R.setSize(w, h, false); cam.aspect = w / h;
    far = w < 760 ? Math.max(1.15, .76 * h / w) : Math.max(1, 1.5 * h / w);
    S.sx = w < 760 ? 0 : w * -.2; S.sy = w < 760 ? h * .17 : 0; S.w = w; S.h = h; cam.updateProjectionMatrix();
  }
  addEventListener("resize", size); size();
  const aim = { x: 0, y: 0 };
  if (!reduce) intro.addEventListener("pointermove", e => { aim.x = e.clientX / innerWidth - .5; aim.y = e.clientY / innerHeight - .5; });
  let raf = 0;
  function frame() {
    raf = requestAnimationFrame(frame);
    S.tx += (aim.x - S.tx) * .06; S.ty += (aim.y - S.ty) * .06;
    cam.setViewOffset(S.w, S.h, S.sx * S.off, S.sy * S.off, S.w, S.h);
    cam.position.set(S.cx, S.cy * far, S.cz * far); cam.lookAt(0, S.ly, 0);
    book.position.x = S.bx; root.rotation.y = S.ry + S.tx * .35; root.rotation.x = S.ty * .12;
    hinge.rotation.z = S.open * Math.PI; hinge.position.y = TH - S.open * (TH - .06);
    R.render(scene, cam);
  }
  frame();
  if (document.fonts) document.fonts.load("400 92px Fraunces").then(() => cover.redo()).catch(() => {});

  /* ---- Membuka ---- */
  function done() { openSite(); setTimeout(() => { cancelAnimationFrame(raf); removeEventListener("resize", size); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); Object.values(tx).concat(cover).forEach(t => t.dispose()); R.dispose(); }, 1000); }
  function open() {
    if (started) return; started = true; btn.disabled = true;
    if (reduce) return done();
    intro.classList.add("opening");
    createTimeline({ onComplete: done })
      .add(S, { open: 1, bx: 0, duration: 1500, ease: "inOut(3)" }, 0)
      .add(S, { cy: 5.2, cz: 9.4, ly: .7, ry: 0, off: 0, duration: 1700, ease: "inOut(3)" }, 0)
      .call(() => { pops.visible = true; }, 1000)
      .add(stands.map(s => s.rotation), { x: [-Math.PI / 2, 0], duration: 1000, delay: stagger(90), ease: "outBack(1.6)" }, 1050)
      .add(S, { cy: 2.6, cz: 5.2, ly: 1, duration: 900, ease: "in(2)" }, 2750);
  }
  btn.addEventListener("click", open); cv.addEventListener("click", open);
})();
