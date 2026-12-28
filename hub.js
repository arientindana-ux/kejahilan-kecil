/* =====================================================================
   AUDIO HUB — satu pintu supaya hanya SATU audio yang berbunyi.
   Daftarkan audio baru dengan AudioHub.register("nama", elemenAudio).
   Saat salah satu play, yang lain otomatis di-pause. Video bersuara ikut diatur.
   ===================================================================== */
window.AudioHub = (() => {
  const list = new Map();
  const videos = () => $$("video").filter(v => !v.muted);   // video background (muted) tidak ikut
  function pauseOthers(except) {
    list.forEach(el => { if (el !== except && !el.paused) el.pause(); });
    videos().forEach(v => { if (v !== except && !v.paused) v.pause(); });
  }
  function register(name, el) {
    if (list.get(name) === el) return el;
    list.set(name, el);
    el.addEventListener("play", () => pauseOthers(el));
    return el;
  }
  document.addEventListener("play", e => { if (e.target.tagName === "VIDEO" && !e.target.muted) pauseOthers(e.target); }, true);
  register("main", audio);                                   // player utama dari script.js
  return { register, pauseOthers, pauseAll: () => pauseOthers(null), get: n => list.get(n) };
})();

/* Helper kecil dipakai fitur-fitur baru */
window.JX = {
  pick: a => a[Math.floor(Math.random() * a.length)],
  ph: (s) => s,
  // reveal untuk elemen .reveal yang dibuat belakangan
  reveal(root = document) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".reveal:not(.in)", root).forEach(el => io.observe(el));
  },
  // buat audio baru yang sudah terdaftar di hub
  audio(name, src, volume = .8) {
    const a = new Audio(); a.preload = "none"; a.src = src; a.volume = volume;
    return AudioHub.register(name, a);
  },
  fmt: s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00"
};
