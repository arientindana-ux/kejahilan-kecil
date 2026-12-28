/* =====================================================================
   THE LITTLE RADIO / PANELS — isi tiap popup. Setiap fungsi mengisi satu
   kotak dan mengembalikan { open, close } bila perlu tahu kapan terlihat.
   ===================================================================== */
window.RadioPanels = (() => {
  const R = CONTENT.radio, A = RadioArt;
  const sprite = (cv, scale) => { const c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height; c.getContext("2d").drawImage(cv, 0, 0); c.className = "lr-px"; c.style.width = cv.width * scale + "px"; c.setAttribute("aria-hidden", "true"); return c; };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const picture = (src, alt, art, scale) => { if (!src) return sprite(art, scale); const i = el("img"); i.src = src; i.alt = alt; i.loading = "lazy"; i.dataset.ph = alt; return i; };
  const stage = (body, kind, label) => { const c = el("canvas", "lr-px lr-mini"); c.setAttribute("role", "img"); c.setAttribute("aria-label", label); body.append(c); return new RadioMini(c, kind, reduce); };

  function gaming(body) {
    const wrap = el("div", "lr-stream"); body.append(wrap); const mini = stage(wrap, "gaming", "Kelinci biru memakai headset, main game sambil live");
    const chat = el("div", "lr-chat"); wrap.append(chat); body.append(el("p", "", R.gaming.text)); let i = 0, timer;
    const next = () => { const b = el("span", "", R.gaming.chat[i++ % R.gaming.chat.length]); chat.append(b); while (chat.children.length > 2) chat.firstChild.remove(); if (!reduce) animate(b, { opacity: [0, 1], y: [8, 0], duration: 320, ease: "out(3)" }); };
    return { open() { i = 0; chat.replaceChildren(); next(); if (!reduce) timer = setInterval(next, 2800); }, close() { clearInterval(timer); }, live: on => mini.run(on) };
  }

  function collection(body) {
    const K = R.collection, grid = el("div", "lr-grid"), card = el("div", "lr-item"); card.hidden = true; body.append(el("p", "", K.text), grid, card); const intro = body.firstChild; let from;
    const show = on => { grid.hidden = intro.hidden = on; card.hidden = !on; };
    K.items.forEach(it => {
      const b = el("button"); b.type = "button"; b.append(sprite(A.item[it.art](), 2), el("span", "", it.name)); grid.append(b);
      b.addEventListener("click", () => {
        RadioSfx.play("tap"); from = b; const back = el("button", "lr-back"); back.type = "button"; back.innerHTML = ic("chevron-left"); back.append(K.back); back.addEventListener("click", () => { RadioSfx.play("close"); show(false); from.focus({ preventScroll: true }); });
        const fig = el("div", "lr-shot"); fig.append(picture(it.photo, it.name, A.item[it.art](), 5)); card.replaceChildren(back, fig, el("h4", "", it.name), el("p", it.story ? "" : "quiet", it.story || K.empty)); show(true); back.focus({ preventScroll: true });
        if (!reduce) animate(fig, { scale: [.94, 1], opacity: [0, 1], duration: 320, ease: "out(4)" });
      });
    });
    return { open() { show(false); } };
  }

  function shopping(body) {
    const K = R.shopping, mini = stage(body, "shopping", "Kelinci biru membawa tas belanja di toko"), page = el("div", "lr-scrap"), nav = el("div", "lr-turn"); body.append(el("p", "", K.text), page); let i = 0;
    const draw = () => { const e = K.entries[i], pol = el("figure", "lr-polaroid"), cap = el("figcaption", "", e.photo ? e.item : K.photoEmpty); pol.append(picture(e.photo, e.item, A.prop.shopping(), 2), cap); const t = el("div"); t.append(el("h4", "", e.item), el("p", e.story ? "" : "quiet", e.story || K.storyEmpty)); if (e.comment) t.append(el("p", "lr-memo", e.comment)); page.replaceChildren(pol, t); if (count) count.textContent = `${i + 1} / ${K.entries.length}`; };
    let count; if (K.entries.length > 1) { count = el("span"); const mk = (n, d, l) => { const b = el("button", "icon-btn"); b.type = "button"; b.innerHTML = ic(n); b.setAttribute("aria-label", l); b.addEventListener("click", () => { i = (i + d + K.entries.length) % K.entries.length; RadioSfx.play("flip"); draw(); }); return b; }; nav.append(mk("chevron-left", -1, "Barang sebelumnya"), count, mk("chevron-right", 1, "Barang berikutnya")); body.append(nav); }
    if (K.entries.length) draw(); return { live: on => mini.run(on) };
  }

  /* Buku: dua halaman di layar lebar, satu halaman di HP */
  function diary(body) {
    const pages = R.diary.chapters.flatMap((c, n) => [{ ...c, n, cover: true }, { ...c, n }]), book = el("div", "lr-book"), nav = el("div", "lr-turn"), count = el("span"); count.setAttribute("aria-live", "polite"); let at = 0, busy = false, per = 2;
    const face = i => { const d = el("div", "lr-page"), p = pages[i]; if (!p) return d; if (p.cover) { d.classList.add("cov"); d.append(sprite(A.item[p.art](), 3), el("h4", "", p.title)); } else { const u = el("ul"); p.lines.forEach(l => u.append(el("li", "", l))); d.append(u); } d.append(el("small", "", String(i + 1))); return d; };
    const btn = (n, d, l) => { const b = el("button", "icon-btn"); b.type = "button"; b.innerHTML = ic(n); b.setAttribute("aria-label", l); b.addEventListener("click", () => turn(d)); return b; }, prev = btn("chevron-left", -1, "Halaman sebelumnya"), next = btn("chevron-right", 1, "Halaman berikutnya");
    nav.append(prev, count, next); body.append(book, nav);
    const lay = () => { book.style.setProperty("--per", per); book.replaceChildren(...Array.from({ length: per }, (_, k) => face(at + k))); count.textContent = per === 2 ? `${at + 1}-${at + 2} / ${pages.length}` : `${at + 1} / ${pages.length}`; prev.disabled = at === 0; next.disabled = at + per >= pages.length; };
    function turn(d) {
      const to = at + d * per; if (busy || to < 0 || to >= pages.length) return; RadioSfx.play("flip"); if (reduce) { at = to; return lay(); }
      busy = true; const old = at, leaf = el("div", "lr-leaf"), two = per === 2, f = face(two ? (d > 0 ? old + 1 : to + 1) : (d > 0 ? old : to)), b = two ? face(d > 0 ? to : old) : el("div", "lr-page"); b.classList.add("rear"); leaf.append(f, b);
      if (two) book.replaceChildren(face(d > 0 ? old : to), face(d > 0 ? to + 1 : old + 1), leaf); else book.replaceChildren(face(d > 0 ? to : old), leaf);
      animate(leaf, { rotateY: d > 0 ? [0, -180] : [-180, 0], duration: 620, ease: "inOut(3)", onComplete: () => { at = to; busy = false; lay(); } });
    }
    let x0 = null; book.addEventListener("pointerdown", e => x0 = e.clientX); book.addEventListener("pointerup", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) turn(e.clientX < x0 ? 1 : -1); x0 = null; }); book.addEventListener("pointercancel", () => x0 = null);
    const fit = () => { const n = body.clientWidth >= 520 ? 2 : 1; if (n !== per && !busy) { per = n; at -= at % per; lay(); } }; lay();
    return { open: fit, resize: fit, key(e) { if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); } };
  }

  function radio(body, { onMusic }) {
    const K = R.radio, box = el("div", "lr-spotify"), a = el("a", "btn"); body.append(el("p", "", K.text), box, a); a.href = K.link; a.target = "_blank"; a.rel = "noopener"; a.append(K.open); a.insertAdjacentHTML("beforeend", ic("arrow-up-right"));
    const sp = RadioSpotify(box, K, onMusic), off = el("p", "quiet", K.offline); off.hidden = true; box.after(off);
    return { open() { sp.start(); off.hidden = navigator.onLine; }, toggle: () => sp.toggle() };
  }
  const windowPanel = body => { body.append(el("p", "lr-quote", R.window.text)); };
  return { radio, gaming, collection, shopping, diary, window: windowPanel, sprite };
})();
