/* =====================================================================
   THE LITTLE RADIO / CONTENT — semua teks, foto, koleksi, dan playlist.
   File ini satu-satunya yang perlu diedit. Foto: isi jalurnya, misalnya
   "assets/photos/tas-biru.jpg". Kosong ("") = dipakai gambar piksel bawaan.
   ===================================================================== */
CONTENT.radio = {
  title: "The Little Radio",
  sub: "Kamar kecil di atas awan. Pencet barang-barangnya, semuanya ada isinya.",
  swipeHint: "Geser kamarnya ke samping",
  greeting: "Hai Je, pencet apa aja ya",
  bunnyLines: ["Hehe, geli", "Radionya udah dicoba?", "Ada yang ngumpet di kamar ini", "Aku jagain kamarnya kok"],

  /* ---------- Karakter di kamar ----------
     Kosong = kelinci biru bawaan. Mau pakai gambar sendiri? Taruh PNG berlatar transparan
     di assets/characters/, lalu isi "image". "reactions" opsional: gambar khusus tiap benda
     (radio, gaming, diary, collection, shopping, window). Yang kosong memakai "image". */
  character: {
    image: "",                                        // contoh: "assets/characters/karakter.png"
    height: 112,                                      // tinggi karakter, 60 sampai 130
    reactions: { radio: "", gaming: "", diary: "", collection: "", shopping: "", window: "" }
  },

  /* Nama yang muncul di atas benda dan di menu bawah */
  labels: { radio: "Playlist", gaming: "Gaming", diary: "Diary", collection: "Koleksi", shopping: "MINISO", window: "Jendela" },

  /* ---------- A. Radio ---------- */
  radio: {
    title: "WHAT HAVE YOU BEEN LISTENING TO? ♡",
    text: "A little collection of songs you enjoy. I wonder which one is your favorite?",
    playlistId: "1AI4wVnYaCXu8waE35lwzc",            // ganti playlist: cukup ganti ID ini dan link di bawah
    link: "https://open.spotify.com/playlist/1AI4wVnYaCXu8waE35lwzc?si=75f52cb7e5b24113",
    open: "Buka di Spotify",
    offline: "Pemutar Spotify belum bisa dimuat. Cek koneksi, atau buka langsung di Spotify.",
    say: "Dengerin bareng yuk"
  },

  /* ---------- B. Gaming corner ---------- */
  gaming: {
    title: "GAMING CORNER",
    text: "Ilustrasi kecil dari kamu yang lagi main sambil live. Dari komentar iseng di live kayak gini, kita jadi kenal.",
    chat: ["Thank you for joining my little stream!", "Boleh ikut main nggak?", "Gas, satu match lagi", "Be kind, have fun"],
    say: "Sst, lagi fokus"
  },

  /* ---------- C. Koleksi. art: plush | bow | clip | keychain | bag | box ---------- */
  collection: {
    title: "LITTLE THINGS YOU LOVE",
    text: "Pencet satu-satu.",
    back: "Kembali ke rak",
    empty: "Ceritanya belum ditulis. Nanti diisi bareng ya.",
    say: "Yang ini punyaku",
    items: [
      { name: "Boneka awan", art: "plush", photo: "", story: "Penjaga rak ini. Bukan Cinnamoroll favoritmu, tapi mereka sama-sama dari awan." },
      { name: "Pita biru putih", art: "bow", photo: "", story: "Biru warna kesukaanmu, jadi pita ini wajib ada di rak paling atas." },
      { name: "Jepit rambut", art: "clip", photo: "", story: "" },
      { name: "Keychain bintang", art: "keychain", photo: "", story: "" },
      { name: "Tas lucu", art: "bag", photo: "", story: "" },
      { name: "Kotak cerita kecil", art: "box", photo: "", story: "Buat barang-barang kecil yang pernah kamu ceritain. Masih ada tempat di dalamnya." }
    ]
  },

  /* ---------- D. MINISO. Tambah barang = tambah satu baris di entries ---------- */
  shopping: {
    title: "A LITTLE SHOPPING STORY ♡",
    text: "Scrapbook kecil buat cerita belanja kamu.",
    photoEmpty: "Tempat foto barangnya",
    storyEmpty: "Halaman ini masih kosong, nunggu cerita belanja kamu.",
    say: "Belanjaannya aku bawain",
    // Contoh: { item: "Nama barang", photo: "assets/photos/barang.jpg", story: "Cerita belanjanya", comment: "Komentar kecil darimu" }
    entries: [
      { item: "Barang pertama", photo: "", story: "", comment: "Ceritain ya kapan-kapan, biar bisa aku tulis di sini." }
    ]
  },

  /* ---------- E. Diary. Satu bab = dua halaman ---------- */
  diary: {
    title: "JEJE'S LITTLE DIARY",
    say: "Aku bacain pelan-pelan",
    chapters: [
      { art: "plush", title: "Little things I remember about you", lines: ["Biru itu warnamu.", "Cinnamoroll karakter favoritmu.", "Oreo McFlurry kalau lagi pengin yang manis.", "Kamu INFP, dan prinsipmu Be Kind."] },
      { art: "bow", title: "Things I admire about you", lines: ["Kamu baik, bahkan ke orang yang baru kamu kenal.", "Kamu lucu tanpa harus berusaha.", "Kamu nggak sombong.", "Kamu mau nyoba hal baru, termasuk game yang belum pernah kamu mainin."] },
      { art: "keychain", title: "Random memories", lines: ["Aku iseng komen di live TikTok, pengin ikut main.", "Ternyata kamu mau.", "Kamu follow back, terus kita pindah ke Discord.", "Habis itu mabar dan ketawa bareng."] },
      { art: "box", title: "Little messages for you", lines: ["Istirahat kalau capek.", "Pelan-pelan juga nggak apa-apa.", "Makasih udah ngasih tempat buat orang random kayak aku.", "Tetap jadi kamu ya, Je."] }
    ]
  },

  /* ---------- F. Jendela ---------- */
  window: { title: "THE LITTLE WINDOW", text: "Somewhere under the same sky, there are still beautiful things waiting for you.", say: "" },

  /* ---------- G. Rahasia ---------- */
  secrets: {
    found: "rahasia",
    star: "Kamu nemu lampu bintang. Satu permintaan, simpan sendiri ya.",
    flower: "Bunganya mekar tiap ada yang mampir. Hari ini mekar buat kamu.",
    plush: "Ketahuan. Dia ngumpet dari tadi nungguin kamu.",
    letter: "Isi suratnya cuma satu baris: seneng kamu mampir ke sini.",
    all: "Semua rahasia ketemu. Kamarnya resmi jadi punyamu."
  }
};
