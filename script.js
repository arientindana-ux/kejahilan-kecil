/* =====================================================================
   CONFIG — SEMUA YANG PERLU DIEDIT ADA DI SINI
   Bagian bawah file ("ENGINE") tidak perlu diubah.
   ===================================================================== */
const CONFIG = {
  recipientName: "Jesica Flora Rosalia",   // ganti dengan nama dia
  senderName: "Arient Indana",                     // opsional: namamu (muncul di tanda tangan)
  birthday: "2027-01-12",                       // kosong = aman. Isi format "2027-01-15" (tahun-bulan-tanggal)

  intro: {
    title: "Hey, someone special!",
    sub: "There's a little surprise waiting for you.",
    button: "Open Your Little Surprise",
    fullscreen: true            // layar penuh saat dibuka. false = tetap seperti biasa
  },

  // Aset opsional (kalau file tidak ada, otomatis pakai dekorasi bawaan)
  assets: {
    cinnamoroll: "assets/characters/cinnamoroll.png",
    tsukishima: "assets/characters/tsukishima.jpg",
    oreo: "assets/decorations/oreo-mcflurry.jpg"
  },

  birthdayMessage: {
    title: "Happy Birthday!",
    paragraphs: [
      "Selamat ulang tahun! Semoga hari ini terasa ringan, penuh senyum, dan dikelilingi orang-orang yang bikin kamu nyaman.",
      "Website kecil ini dibuat khusus buat kamu, isinya cuma hal-hal sederhana yang aku ingat dan aku suka dari pertemanan kita. Semoga bisa bikin kamu senyum sebentar.",
      "Terima kasih sudah jadi orang yang baik. Nikmati harimu ya!"
    ]
  },

  perspective: {
    paragraphs: [
      "Kalau aku harus menggambarkan kamu lewat sesuatu, mungkin aku bakal milih warna biru dan Cinnamoroll.",
      "Entah kenapa, ada sesuatu dari keduanya yang bikin aku teringat kamu. Mungkin karena kesan lembutnya, atau mungkin karena ada hal-hal kecil dari kamu yang bikin warna biru terasa punya cerita sendiri.",
      "Dari yang aku lihat, kamu orangnya baik. Kamu lucu, kamu cantik, dan kamu nggak sombong. Itu yang paling aku suka: caramu bersikap ke orang lain, bahkan ke orang yang awalnya cuma lewat kayak aku.",
      "Mungkin kamu nggak sadar, tapi hal-hal kecil itu yang bikin kamu terasa spesial buat orang di sekitarmu."
    ],
    // potongan kalimat di atas yang digarisbawahi pena (harus persis sama)
    marks: ["warna biru dan Cinnamoroll", "kesan lembutnya", "kamu orangnya baik", "caramu bersikap ke orang lain", "hal-hal kecil itu"],
    tags: [
      { text: "Kind", msg: "Being kind never goes out of style." },
      { text: "Funny", msg: "Your jokes are officially approved." },
      { text: "Pretty", msg: "Inside and out." },
      { text: "Humble", msg: "No big ego, just good vibes." },
      { text: "Blue-coded", msg: "Sky blue is basically your color." }
    ]
  },

  beginning: {
    sub: "Cerita kecil tentang bagaimana kita mulai kenal.",
    steps: [
      { icon: "message-circle", title: "Sebuah komentar iseng", text: "Awalnya kita ketemu di live TikTok. Aku cuma iseng komen dan bilang pengin ikut main bareng." },
      { icon: "gamepad-2", title: "Ajakan yang diterima", text: "Aku nggak nyangka kamu mau nerima ajakan dari orang yang benar-benar random." },
      { icon: "user-plus", title: "Follow back", text: "Kamu nambahin akunku dan follow back di TikTok. Hal kecil, tapi aku inget." },
      { icon: "headphones", title: "Pindah ke Discord", text: "Dari situ kita pindah ke Discord, mulai mabar, dan ketawa bareng." },
      { icon: "heart", title: "Momen yang nggak disangka", text: "Hal sesederhana itu jadi salah satu momen paling menyenangkan buatku." }
    ],
    thanks: "Terima kasih sudah ngasih kesempatan ke orang yang awalnya random buat ikut main. Aku beneran menghargai itu."
  },

  likes: {
    cinnamoroll: { title: "Cinnamoroll", text: "Karakter favoritnya. Awan, telinga panjang, dan nuansa lembut yang bikin tenang." },
    blue:        { title: "Blue", text: "Warna kesukaannya, dan jadi warna utama dunia kecil ini." },
    oreo:        { title: "Oreo McFlurry", text: "Menu andalan kalau lagi butuh yang manis-manis." },
    gaming: {
      title: "Gaming",
      text: "Dia suka coba berbagai game, dan mau ikut main kalau diajak.",
      // logo: taruh file SVG/PNG di assets/games/ lalu isi jalurnya. Kosong = ikon gamepad
      games: [
        { name: "Valorant", logo: "assets/games/valorant.svg", msg: "Valorant: aim check, ready?" },
        { name: "PUBG Mobile", logo: "assets/games/pubg.svg", msg: "PUBG Mobile: let's drop together." },
        { name: "Mobile Legends", logo: "", msg: "Mobile Legends: one more match?" },
        { name: "Roblox", logo: "assets/games/roblox.svg", msg: "Roblox: so many worlds to try." },
        { name: "Minecraft", logo: "assets/games/minecraft.svg", msg: "Minecraft: build something cozy." },
        { name: "Genshin Impact", logo: "", msg: "Genshin Impact: adventure awaits." }
      ]
    },
    personality: {
      title: "INFP · Be Kind",
      text: "Dia INFP, dan prinsip hidupnya \"Be Kind\". Label MBTI cuma gambaran seru, bukan penentu siapa dia sebenarnya.",
      line: "Be kind. It suits you."
    }
  },

  character: {
    name: "Kei Tsukishima",
    from: "Haikyu!!",
    note: "Salah satu karakter favoritnya."
  },

  // Foto: taruh file di assets/photos/, lalu ganti "file" dan "caption". Urutan = urutan di array.
  photos: [
    { file: "mabar-01.jpg",  caption: "First squad night",   note: "Awal mabar bareng" },
    { file: "mabar-02.jpg",  caption: "Chaos but fun",       note: "Ketawa nggak berhenti" },
    { file: "mabar-03.jpg",  caption: "One more round",      note: "Katanya terakhir" },
    { file: "mabar-04.jpg",  caption: "Team up",             note: "Kompak (kadang)" },
    { file: "mabar-05.jpg",  caption: "Clutch moment",       note: "Yang ini seru banget" },
    { file: "mabar-06-web.jpg",  caption: "Late night Discord",  note: "Ngobrol sampai lupa waktu" },
    { file: "memory-01.png", caption: "A little memory",     note: "Tim inti survive" },
    { file: "memory-02.png", caption: "Another one",         note: "kok turu miaw" }
  ],
  photoFolder: "assets/photos/",

  // Musik: taruh file di assets/music/ (kamu yang sediakan file audio berlisensi)
  musicFolder: "assets/music/",
  coverFolder: "assets/covers/",
  tracks: [
    { title: "seasons", artist: "wave to earth", file: "seasons.mp3", cover: "seasons.jpg" },
    { title: "Lalu Biru", artist: "Eleanor Whisper", file: "lalu-biru.mp3", cover: "lalu-biru.jpg" },
    {
      title: "Hold Me Down", artist: "Daniel Caesar", file: "hold-me-down.mp3", cover: "hold-me-down.jpg",
      // LIRIK: tempel lirik kamu sendiri di antara tanda backtick di bawah (satu baris = satu baris lirik).
      // Mau lirik yang menyala mengikuti lagu? Pakai format [[detik, "baris"], [detik, "baris"], ...]
            lyrics: [
        [1,   "I never asked for much, only that you stay true"],
        [10, "Need I remind you all the things I do for you?"],
        [18,   "Who can I blame? I played the game, well just for now"],
        [31,   "I was wonderin', can you hold me down?"],
        [37,   "I was wonderin', can you hold me down?"]
      ]
    }
  ],

  wishes: {
    sub: "Bukan tekanan atau target, cuma harapan baik dari aku.",
    items: [
      { text: "I hope every little dream you're keeping finds its way to become something beautiful.", small: "" },
      { text: "May you get into the university you've been dreaming of.", small: "Semoga diterima di kampus impianmu." },
      { text: "May you land the major you truly want.", small: "Jurusan yang benar-benar kamu pilih." },
      { text: "I hope you get to chase engineering, or whatever field calls to you.", small: "Apa pun yang kamu pilih, semoga lancar." },
      { text: "Always healthy, always happy.", small: "Sehat dan bahagia terus." },
      { text: "May you meet so many kind people along the way.", small: "Orang-orang baik di sekitarmu." },
      { text: "Stay exactly who you are, and may good chances keep finding you.", small: "Tetap jadi dirimu sendiri." }
    ]
  },

  // Kejutan tersembunyi "A Little Flower For You": bubble FOR YOU di pojok kiri bawah (muncul beberapa detik setelah halaman pembuka dibuka)
  flower: {
    bubbleText: "FOR YOU PENCET AKU",
    bubbleDelay: 6000,          // ms setelah website dibuka
    label: "FOR YOU ♡",
    title: "For You, Always. ♡",
    paragraphs: [
      "BAAAAAAAAA KAGET GAA???? WKWKWKWK JADI ...Walaupun kita dipisahin jarak, aku tetap berharap kita nggak akan menjadi asing satu sama lain.",
      "Apa pun status dan bagaimana pun perjalanan kita ke depannya, aku akan tetap dukung kmu dan selalu bangga melihatmu tumbuh, mengejar mimpi, dan menemukan hal-hal baik dalam hidupmu.",
      "Aku nggak tahu akan sejauh apa perjalanan ini, tapi selama kamu masih nyaman dengan kehadiranku, aku akan senang untuk tetap ada.",
      "Here's a little flower for you. Keep blooming, okay? ♡"
    ],
    signature: "— From arient is always rooting for you.",
    // cover opsional: taruh gambar di assets/covers/panasea.jpg (kalau belum ada, dipakai artwork abstrak bawaan)
    music: { title: "Panasea", artist: "rumahsakit", file: "assets/music/panasea.mp3", cover: "assets/covers/panasea.jpg" }
  },

  // Video: taruh file .mp4 di assets/videos/ lalu samakan nama file di sini. poster = gambar sampul (opsional, taruh di folder yang sama)
  videos: {
    folder: "assets/videos/",
    sub: "Clip-clip kecil dari kita. Tekan play.",
    items: [
      { file: "collab-01.mp4", poster: "", title: "Collab #1", note: "Tulis cerita singkat video ini" },
      { file: "collab-02.mp4", poster: "", title: "Collab #2", note: "Tulis cerita singkat video ini" },
      { file: "collab-03.mp4", poster: "", title: "Collab #3", note: "Tulis cerita singkat video ini" }
    ]
  },

  // Foto-foto imut: taruh di assets/faces/. Tambah/hapus baris sesuka hati.
  cute: {
    folder: "assets/faces/",
    sub: "Tap fotonya, ada yang nunggu di dalam",
    items: [
      { file: "face-01-web.jpg", title: "SI IMUT", note: "Ci imut pernah gw repost di ig second btw" },
      { file: "face-02.jpg", title: "CANTIKK", note: "gada obat jirr cantiknya" },
      { file: "face-03.jpg", title: "ANIME JIR", note: "KAMUUU ANIMEE YAAAA?" },
      { file: "face-04.jpg", title: "CUTEEEE", note: "Ini foto apa kalender? Kok rasanya pengen lihat setiap hari." },
      { file: "face-05.jpg", title: "GEMASSSSSS", note: "NASA lagi nyari planet baru, padahal keindahan sudah ditemukan di galeri ini." },
      { file: "face-06.jpg", title: "MY REACTION", note: "ketika aku melihat postingan muka imut jeje" }
    ],
    // Ucapan si Cinnamoroll di popup (dipilih acak)
    sayings: [
      "Kyaa~ imut banget!",
      "Cuteness detected, pip pip! 🚨",
      "Boleh disimpan di awan nggak?",
      "Senyumnya bikin langitnya makin biru.",
      "Warning: terlalu lucu ☁️",
      "Awannn, aku ikut senyum juga!",
      "Sertifikat imut: resmi disahkan. ✨"
    ],
    levels: ["100%", "999%", "∞%", "MAX", "over 9000"]
  },

  // Pesan di dalam amplop + popup chat. Satu string = satu bubble.
  note: {
    sub: "Ada yang nitip sesuatu buat kamu.",
    hint: "Tap amplopnya",
    popupTitle: "Pesan baru",
    paragraphs: [
      "Akuuu gatau kenapa, tapi rasanya pengen selalu deket kamu. Bukan soal jarak, tapi setiap kamu mabar, aku tuh selalu pengen ikut. Rasanya gamau ketinggalan momen atau attention dari kamu wkwk",
      "Makasi banyak loh yaaa udah ngasih ruang buat aku bisa main dan deket sama kamu. Aku nggak tau apakah ini terdengar berlebihan atau enggak, tapi emang ini yang aku rasain secara dalam anjay",
      "Kalo kamu baca ini, aku cuma pengen kamu tau apa yang aku rasain. Aku nyaman banget jir. Aku cuma gamau kamu terbebani ekspektasiku sendiri, harus ngerasain hal yang sama. Aku cuma gamau kamu risih hehe",
      "Padahal cuma mabar doang. Bagiku cuma mabar doang itu udah >>>>>> lebih dari cukup banget. Apalagi... ada kolom like di bawah, kamu boleh like aja hehe",
      "Aku juga biasanya dengerin playlist Spotify kamu.",
      "Pokoknyaaa HAVE FUN! Seneng banget rasanya bisa terus punya kesempatan buat main dan deket sama kamu. Makasih yaaaa udah ngasih ruang buat aku jadi bagian dari momen-momen menyenangkan itu. 😄",
      "Intinya, lewat pesan ini aku cuma pengen ngehargai momen kecil yang mungkin buat orang lain biasa aja, tapi buat aku berarti."
    ],
    reactions: [
      { id: "like", icon: "thumbs-up", label: "Like", reply: "Yay, makasih udah like! 😄" },
      { id: "love", icon: "heart", label: "Love", reply: "Eeeh... makasih yaa 💙" }
    ],
    close: "Tutup"
  },

  closing: {
    title: "One More Little Wish",
    paragraphs: ["Terima kasih sudah jadi seseorang yang baik dan menyenangkan untuk dikenal."],
    lines: ["Keep being the kind person you are.", "May this new chapter bring you beautiful things."],
    final: "Happy Birthday! Stay happy, stay kind, and keep chasing your dreams.",
    button: "Back to top"
  },

  // Pesan acak yang muncul saat bubble diklik
  bubbleMessages: [
    "You're someone's favorite little person.",
    "Don't forget to smile today!",
    "Sending you a little happiness.",
    "Drink some water, okay?",
    "You make the sky look bluer.",
    "A tiny cloud says hi ☁️"
  ],

  nav: [
    ["home", "Home"], ["birthday", "Message"], ["perspective", "Perspective"], ["beginning", "Our Beginning"],
    ["likes", "Little Things"], ["character", "Character"], ["moments", "Moments"], ["videos", "Videos"], ["cute", "Cute"], ["portrait", "Portrait"], ["music", "Music"], ["radio", "Little Radio"],
    ["wishes", "Wishes"], ["note", "Note"], ["messages", "Messages"], ["extra", "Surprise"], ["bunny", "Blue Bunny"], ["things", "Never Said"], ["closing", "Closing"], ["credits", "Credits"]
  ]
};

/* =====================================================================
   ENGINE — tidak perlu diubah kalau cuma ganti isi
   script.js : alat bersama (toast, lightbox, musik, daftar isi)
   pages.js  : isi dan interaksi tiap halaman
   book.js   : buku 3D di sampul (three.js)
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clampN = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const C = CONFIG;
const { animate, createTimeline, stagger } = anime;
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* ---- Gambar placeholder (tidak pernah broken image) ---- */
function ph(label = "") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440"><rect width="400" height="440" fill="#DCEFFA"/><path transform="translate(100 130)" d="M45 90a30 30 0 0 1-2-60 40 40 0 0 1 76-8 34 34 0 0 1 40 30 30 30 0 0 1-10 38z" fill="#fff"/><text x="200" y="282" font-size="20" fill="#2d5679" text-anchor="middle" font-family="sans-serif">${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const pup = () => `<svg viewBox="0 0 200 170" role="img" aria-label="Cloud puppy"><use href="#pup"/></svg>`;
const img = (src, alt, label, usePup) =>
  `<img src="${src}" alt="${alt}" loading="lazy" draggable="false" data-ph="${label}"${usePup ? " data-pup" : ""}>`;
const pupImg = () => img(C.assets.cinnamoroll, "Cinnamoroll", "", true);
document.addEventListener("error", e => {
  const t = e.target;
  if (t.tagName !== "IMG" || t.dataset.fb) return;
  t.dataset.fb = 1;
  if ("pup" in t.dataset) t.outerHTML = pup();
  else t.src = ph(t.dataset.ph);
}, true);

/* ---- Alat animasi bersama ---- */
// jalankan sekali saat elemen terlihat
function onSee(el, fn, threshold = .35) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold });
  io.observe(el);
}
// 0..1: seberapa jauh elemen melewati layar. Hanya menghitung saat elemen terlihat
const scrubs = [];
function onScrub(el, fn) {
  const s = { el, fn, live: false };
  scrubs.push(s);
  new IntersectionObserver(es => { s.live = es[es.length - 1].isIntersecting; runScrubs(); }, { rootMargin: "20% 0px" }).observe(el);
}
let scrubRaf = 0;
function runScrubs() {
  if (scrubRaf) return;
  scrubRaf = requestAnimationFrame(() => { scrubRaf = 0; scrubs.forEach(s => s.live && s.fn(s.el.getBoundingClientRect(), innerHeight)); });
}
addEventListener("scroll", runScrubs, { passive: true });
addEventListener("resize", runScrubs);
// tarik pada satu sumbu. move(0..1) dipanggil selama ditarik, end(nilai, cumaTap) saat dilepas
function drag1D(el, { axis = "y", max = 80, from = () => 0, move, end }) {
  let start = null, base = 0, v = 0, moved = false;
  el.style.touchAction = "none";
  el.addEventListener("pointerdown", e => { start = axis === "y" ? e.clientY : e.clientX; base = v = from(); moved = false; el.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", e => {
    if (start === null) return;
    const d = (axis === "y" ? e.clientY : e.clientX) - start;
    if (Math.abs(d) > 5) moved = true;
    v = clampN(base + d / max); if (moved) move(v);
  });
  const up = () => { if (start === null) return; start = null; if (moved) end(v, false); };
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  el.addEventListener("click", () => { if (!moved) end(v, true); moved = false; });      // tap, Enter, dan Spasi
}

/* ---- Toast ---- */
let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
const randomMsg = () => pick(C.bubbleMessages);

/* ---- Serpihan kertas ---- */
const BITS = ["#ffffff", "#C6E6FA", "#A9D6F5", "#6FAAD8", "#FFE3A6", "#F7C6D6"];
function burst(x, y, n = 8, spread = 90) {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const b = document.createElement("i");
    b.className = "bit";
    b.style.cssText = `left:${x}px;top:${y}px;background:${pick(BITS)};width:${rand(6, 12)}px;height:${rand(6, 14)}px`;
    $("#fx").appendChild(b);
    const a = rand(-Math.PI, 0), d = rand(.4, 1) * spread;
    animate(b, {
      x: Math.cos(a) * d, y: [{ to: Math.sin(a) * d, duration: 420, ease: "out(3)" }, { to: Math.sin(a) * d + rand(80, 180), duration: 900, ease: "in(2)" }],
      rotateX: rand(-540, 540), rotateZ: rand(-360, 360), opacity: [{ to: 1, duration: 900 }, { to: 0, duration: 420 }],
      duration: 1320, ease: "out(2)", onComplete: () => b.remove()
    });
  }
}
const burstAt = (el, n, spread) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n, spread); };

/* ---- Tanggal ---- */
function formatBirthday() {
  if (!C.birthday) return { label: "In January", count: "" };
  const d = new Date(C.birthday + "T00:00:00");
  if (isNaN(d)) return { label: "In January", count: "" };
  const label = d.toLocaleDateString("en-US", { month: "long", day: "numeric" });
  const now = new Date(); now.setHours(0, 0, 0, 0);
  let next = new Date(now.getFullYear(), d.getMonth(), d.getDate());
  if (next < now) next.setFullYear(next.getFullYear() + 1);
  const days = Math.round((next - now) / 864e5);
  return { label, count: days === 0 ? "today's the day" : `${days} day${days > 1 ? "s" : ""} to go` };
}

/* ---- Gelembung di belakang halaman ---- */
let bubbleCount = 0;
function spawnBubble() {
  if (reduce || document.hidden || bubbleCount >= (innerWidth < 720 ? 2 : 5) || !document.body.classList.contains("opened")) return;
  const b = document.createElement("div"), s = rand(24, 56);
  b.className = "bubble";
  // di layar lebar hanya di pinggir, supaya tidak lewat di bawah teks
  b.style.cssText = `width:${s}px;height:${s}px;left:${Math.random() < .5 ? rand(1, 9) : rand(88, 96)}%;--sway:${rand(-30, 30)}px;animation-duration:${rand(18, 28)}s`;
  bubbleCount++;
  const kill = () => { if (b.isConnected) { b.remove(); bubbleCount--; } };
  b.addEventListener("animationend", kill);
  b.addEventListener("pointerdown", e => { burst(e.clientX, e.clientY, 6); toast(randomMsg()); kill(); });
  $("#bubbles").appendChild(b);
}

/* ---- Daftar isi ---- */
function buildNav() {
  const btn = $("#navBtn"), panel = $("#navIn");
  panel.innerHTML = C.nav.map(([id, t], i) => `<a href="#${id}" data-id="${id}"><span>${t}</span><small>${i + 1}</small></a>`).join("");
  const show = on => {
    btn.setAttribute("aria-expanded", on);
    if (on) {
      panel.hidden = false;
      if (!reduce) {
        animate(panel, { rotateX: [-80, 0], opacity: [0, 1], duration: 380, ease: "out(4)" });
        animate($$("a", panel), { opacity: [0, 1], y: [-6, 0], duration: 260, delay: stagger(14, { start: 90 }), ease: "out(3)" });
      }
      const a = $("a.active", panel); if (a) a.scrollIntoView({ block: "nearest" });
    } else panel.hidden = true;
  };
  btn.addEventListener("click", () => show(panel.hidden));
  panel.addEventListener("click", e => { if (e.target.closest("a")) show(false); });
  document.addEventListener("pointerdown", e => { if (!panel.hidden && !e.target.closest("#nav")) show(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { show(false); btn.focus(); } });

  const setNow = id => {
    const i = C.nav.findIndex(n => n[0] === id); if (i < 0) return;
    $("#navNow").textContent = C.nav[i][1];
    $("#navNum").textContent = `${i + 1} / ${C.nav.length}`;
    $$("a", panel).forEach(a => a.classList.toggle("active", a.dataset.id === id));
  };
  setNow("home");
  const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setNow(e.target.id); }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section").forEach(s => so.observe(s));
}

/* ---- Membuka website (dipanggil book.js setelah buku terbuka) ---- */
function openSite() {
  $("#intro").classList.add("leaving");
  document.body.classList.remove("locked");
  document.body.classList.add("opened");
  window.scrollTo(0, 0);
  $("#fab").hidden = false;
  document.dispatchEvent(new Event("site:open"));
  setTimeout(() => $("#intro").remove(), reduce ? 0 : 900);
}

/* ---- Layar penuh saat buku dibuka. Browser yang tidak mendukung (iPhone) lanjut seperti biasa ---- */
function goFull() {
  const d = document, el = d.documentElement, ask = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!C.intro.fullscreen || !ask || d.fullscreenElement || d.webkitFullscreenElement) return;
  try { const p = ask.call(el, { navigationUI: "hide" }); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ditolak browser: tidak apa-apa */ }
}

/* ---- Menutup buku: sampul menutup, kembali ke halaman pertama, terbuka lagi ---- */
let covering = false;
function closeBook() {
  if (covering) return;
  const jump = () => { document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, 0); document.documentElement.style.scrollBehavior = ""; };
  if (reduce) { jump(); return; }
  covering = true;
  const cv = $("#cover"), leaf = $(".cover-leaf", cv);
  cv.hidden = false;
  createTimeline({ onComplete: () => { cv.hidden = true; covering = false; } })
    .add(leaf, { rotateY: [-115, 0], duration: 1000, ease: "inOut(3)" })
    .call(jump, 1050)
    .add(leaf, { rotateY: -115, duration: 1000, ease: "inOut(3)" }, 1700);
}

/* ---- Lightbox ---- */
let lbIndex = 0;
function showPhoto(i) {
  lbIndex = (i + C.photos.length) % C.photos.length;
  const p = C.photos[lbIndex], im = $("#lbImg");
  delete im.dataset.fb;
  im.dataset.ph = p.caption;
  im.src = C.photoFolder + p.file; im.alt = p.caption;
  $("#lbCap").innerHTML = `${p.caption}<small>${p.note || ""}</small>`;
}
function lightbox(open, i) {
  $("#lightbox").hidden = !open;
  document.body.classList.toggle("locked", open);
  if (open) { showPhoto(i); $(".lb-x").focus({ preventScroll: true }); }
}

/* ---- Musik ---- */
const audio = new Audio();
audio.preload = "none";
let tIdx = 0;
const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
function setRange(el) { el.style.setProperty("--v", (el.value - el.min) / (el.max - el.min) * 100 + "%"); }
function loadTrack(i) {
  tIdx = (i + C.tracks.length) % C.tracks.length;
  const t = C.tracks[tIdx], cover = `url("${C.coverFolder + t.cover}")`;
  audio.src = C.musicFolder + t.file;
  $("#tTitle").textContent = t.title;
  $("#tArtist").textContent = t.artist;
  $("#sleeve").style.backgroundImage = cover;
  $("#discLabel").style.backgroundImage = cover;
  $$(".track").forEach((b, k) => { b.classList.toggle("on", k === tIdx); b.setAttribute("aria-current", k === tIdx); });
  $("#seek").value = 0; setRange($("#seek")); $("#cur").textContent = "0:00"; $("#dur").textContent = "0:00";
  $("#pStatus").textContent = "";
  renderLyrics(t);
}
/* Lirik: string biasa = statis, [[detik,"baris"],...] = menyala mengikuti lagu */
let lyricLines = [], lyricActive = -1;
function renderLyrics(t) {
  const box = $("#lyrics"), src = t.lyrics;
  if (!src || (typeof src === "string" && !src.trim())) { box.hidden = true; box.innerHTML = ""; lyricLines = []; return; }
  lyricLines = Array.isArray(src) ? src.map(([s, text]) => ({ s, text })) : src.trim().split("\n").map(text => ({ s: null, text }));
  lyricActive = -1;
  box.innerHTML = lyricLines.map(l => `<p class="${l.s === null ? "st" : ""}">${l.text}</p>`).join("");
  box.scrollTop = 0; box.hidden = false;
}
function syncLyrics() {
  if (!lyricLines.length || lyricLines[0].s === null) return;
  let a = -1;
  lyricLines.forEach((l, i) => { if (audio.currentTime >= l.s) a = i; });
  if (a === lyricActive) return;
  lyricActive = a;
  const box = $("#lyrics"), el = box.children[a];
  $$("p", box).forEach((p, i) => p.classList.toggle("on", i === a));
  if (el) box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, behavior: reduce ? "auto" : "smooth" });
}
function setPlaying(on) {
  [$("#player"), $("#fab")].forEach(e => e && e.classList.toggle("playing", on));
  $("#play").innerHTML = ic(on ? "pause" : "play");
  $("#play").setAttribute("aria-label", on ? "Jeda" : "Putar");
  $("#fab").innerHTML = ic(on ? "pause" : "play");
}
const togglePlay = () => audio.paused ? audio.play().catch(noFile) : audio.pause();
function noFile(e) {
  if (e && e.name === "AbortError") return;                 // lagu diganti sebelum sempat mulai
  setPlaying(false);
  const t = C.tracks[tIdx];
  $("#pStatus").textContent = `File belum ada: ${C.musicFolder}${t.file}. Taruh file audionya di folder itu.`;
}
audio.addEventListener("play", () => setPlaying(true));
audio.addEventListener("pause", () => setPlaying(false));
audio.addEventListener("error", () => noFile());
audio.addEventListener("ended", () => { loadTrack(tIdx + 1); audio.play().catch(() => {}); });
audio.addEventListener("loadedmetadata", () => { $("#dur").textContent = fmt(audio.duration); });
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const s = $("#seek"); s.value = audio.currentTime / audio.duration * 100; setRange(s);
  $("#cur").textContent = fmt(audio.currentTime);
  syncLyrics();
});

/* ---- Klik dan tombol umum ---- */
document.addEventListener("click", e => {
  const lb = e.target.closest("[data-lb]");
  if (lb) {
    const a = lb.dataset.lb;
    if (a === "close") lightbox(false); else showPhoto(lbIndex + (a === "next" ? 1 : -1));
  } else if (e.target.id === "lightbox") lightbox(false);
  if (e.target.closest("[data-closebook]")) closeBook();
});
document.addEventListener("keydown", e => {
  if ($("#lightbox").hidden) return;
  if (e.key === "Escape") lightbox(false);
  if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
  if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
});

/* ---- Mulai setelah semua file dimuat ---- */
document.addEventListener("DOMContentLoaded", () => {
  document.title = `Happy Birthday, ${C.recipientName}!`;
  $("#introTitle").textContent = C.intro.title;
  $("#introSub").textContent = C.intro.sub;
  $("#openBtn").textContent = C.intro.button;
  $(".cover-leaf p").textContent = `for ${C.recipientName}`;
  $("#foot").textContent = `Made with a little care, for ${C.recipientName}`;
  $("#fab").addEventListener("click", togglePlay);
  $("#intro").addEventListener("click", e => { if (e.target.closest("#openBtn,#bookCanvas")) goFull(); });
  buildNav();
  setInterval(spawnBubble, 4200);
});
