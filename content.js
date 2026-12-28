/* =====================================================================
   CONTENT — SEMUA TEKS & PENGATURAN FITUR BARU ADA DI SINI
   (Konfigurasi lama tetap di script.js: CONFIG. Pesan bunga/FOR YOU = CONFIG.flower)
   Ganti teks seperlunya. Jangan hapus tanda koma dan kutip.
   ===================================================================== */
const CONTENT = {

  /* ---------- Audio: taruh file di folder yang disebut ---------- */
  audioConfig: {
    clarity: "assets/audio/party-anthem.mp3",         // lagu portrait
    ending: "assets/audio/i-love-you-so.mp3",    // lagu ending credits
    volume: 0.8
  },

  /* ---------- Maskot pembuka (Cinnamoroll-inspired) ---------- */
  mascot: { enabled: true, delay: 900, say: "Surprise!" },

  /* ---------- Portrait ASCII ---------- */
  portrait: {
    photo: "assets/portrait/jeje.jpg",   // ganti dengan fotonya (wajah dekat, pencahayaan jelas, latar polos paling bagus)
    cols: 118,                           // makin besar makin detail (desktop). HP otomatis lebih kecil
    aspect: 0.8,                         // lebar/tinggi area portrait (4:5 = 0.8)
    zoom: 1,                             // 1 = pas, 1.3 = lebih dekat ke wajah
    focus: { x: 0.5, y: 0.45 },          // titik tengah crop (0-1). Geser y kecil = naik
    contrast: 1.25,                      // 1 = normal, makin besar makin tajam
    gamma: 0.9,                          // <1 lebih terang
    sharpen: 0.9,                        // penajam detail mata/bibir
    vignette: 0.75,                      // meredupkan tepi foto (0 = mati)
    invert: false,                       // true kalau latar foto putih dan wajah gelap
    button: "Reveal Her Little Universe",
    cardTitle: "Jeje's Digital Portrait",
    cardText: "Wajahnya dibentuk dari ribuan karakter kecil. Tekan untuk melihat semesta kecilnya terbentuk.",
    sub: "Dibuat dari ribuan karakter kecil, satu per satu.",
    placeholderNote: "Foto belum ditambahkan: taruh di assets/portrait/jeje.jpg"
  },
  portraitTexts: ["KINDNESS", "EMPATHY", "GENTLENESS", "IMAGINATION", "THOUGHTFULNESS", "BE YOURSELF", "LITTLE THINGS MATTER"],

  /* ---------- Message Center ---------- */
  messageCenter: {
    title: "Honest Words & Little Reminders",
    sub: "Beberapa hal yang pengen aku sampaikan dengan jujur. Pilih satu kalau kamu mau baca.",
    openLabel: "Open message"
  },
  messages: [
    {
      id: "wrong", kicker: "Message 01", icon: "🪞", title: "Let Me Tell You When You're Wrong",
      teaser: "Tentang saling jujur, dan saling mengingatkan dengan baik.",
      paragraphs: [
        "Sometimes, I hope you won't take it the wrong way when I point out something you might have done wrong.",
        "I won't always agree with everything you do, and I won't stay silent just to make everything seem okay. If I notice something that could hurt you or others, I'll try to remind you honestly.",
        "Not to judge you, but because I genuinely care and want to see you become a better version of yourself."
      ],
      // Daftar ini tampil setelah paragraf. Kosongkan dengan items: [] kalau tidak mau ditampilkan.
      list: {
        title: "Little things I hope you'll keep in mind",
        items: [
          "Taking care of your health and getting enough rest.",
          "Being mindful of your words and how they might affect others.",
          "Not letting your emotions rush important decisions.",
          "Thinking things through before acting.",
          "Knowing when to step back from things that aren't good for you."
        ]
      },
      signature: "And of course, I hope you can always be honest with me too. We don't have to agree on everything, but we should be able to remind each other when something isn't right.",
      voice: ""     // opsional: "assets/voice/pesan-01.mp3"
    },
    {
      id: "better", kicker: "Message 02", icon: "🌱", title: "Let Me Remind You of Your Potential",
      teaser: "Aku percaya kamu punya banyak potensi.",
      paragraphs: [
        "I hope you never underestimate what you're capable of. I genuinely believe you have so much potential, and I don't want you to stop discovering new things about yourself.",
        "Your kindness, imagination, and the way you see little things differently are beautiful parts of you. But I also hope you never become too comfortable with where you are now. Keep learning, keep exploring, and don't be afraid to recognize the things you still need to work on.",
        "There will always be room to improve, and that's completely okay. Don't ignore your mistakes, be willing to learn from them, and never let your fear of making mistakes stop you from growing.",
        "I hope you continue becoming someone you're proud of, not because you have to prove anything to anyone, but because you deserve to see how far you can go.",
        "You don't have to become someone else to become a better version of yourself."
      ],
      voice: ""
    },
    {
      id: "tellme", kicker: "Message 03", icon: "💬", title: "Please, Just Tell Me.",
      teaser: "Kalau ada yang mengganjal, bilang aja ya.",
      paragraphs: [
        "If something bothers you, please say it. I don't want us to silently misunderstand each other.",
        "I want us to be able to communicate, listen, and work through things when something feels wrong.",
        "I want this to work, and I hope we can be happy while still being honest with each other.",
        "And of course, it goes both ways: you can always count on me to listen too, at a pace and in a way that's comfortable for both of us."
      ],
      voice: ""
    },
    {
      id: "love", kicker: "Message 04", icon: "💙", title: "When Love Finds You Again",
      teaser: "Harapan baik untuk kebahagiaanmu.",
      paragraphs: [
        "And if love finds you again, I just hope he understands you.",
        "I hope he understands that you might sometimes be a little shy when it comes to communication, and that expressing your feelings may not always come easily.",
        "I hope he takes good care of his health, has a funny personality, and shares the little things that make you happy.",
        "I hope he puts genuine effort into understanding you, thinks about you when making plans, and never makes you feel like you're asking for too much.",
        "I hope he's a little nerdy about games too, someone who enjoys exploring different games and sharing new experiences with you.",
        "I hope he notices the little things about you, remembers what makes you happy, and shows his care not only through words but also through actions.",
        "I hope he understands your kindness and gives you the same patience and consideration that you deserve.",
        "Most importantly, I hope you find someone who makes you feel safe being yourself, and the handsome one too."
      ],
      voice: ""
    },
    {
      id: "confession", kicker: "Message 05", icon: "📸", title: "A Little Confession",
      teaser: "Pengakuan kecil. Agak lucu.",
      paragraphs: [
        "Okay, here's a little confession...",
        "By the way, I always feel like reposting your face on Instagram because sometimes your pictures are just too cute.",
        "So maybe this little pixel version of you can be my substitute for now. Humph. Hahaha."
      ],
      miniPortrait: true,      // animasi portrait pixel kecil saat dibuka
      voice: ""
    },
    {
      id: "honest", kicker: "Message 06", icon: "🕊️", title: "One More Honest Thing...",
      teaser: "Yang paling penting.",
      variant: "calm",         // tampilan lebih tenang
      paragraphs: [
        "By the way, Je, if you ever fall in love with someone, please tell me, okay?",
        "I'd rather know from you than make assumptions.",
        "That way, I can be more mindful about the things I share. I'll hold back on reposting sweet little things about you on Instagram, TikTok, and everywhere else if that's what feels more appropriate.",
        "Not because I'll stop appreciating you, but because I want to respect your feelings, your relationship, and the space you deserve.",
        "I'll still be genuinely happy for you. Maybe I'll just admire you a little more quietly from a distance.",
        "And don't worry, I won't make it awkward. I just want you to be happy, Je. That's all."
      ],
      signature: "Your happiness matters, and so does your comfort. Always. ♡",
      voice: ""
    },
    {
      id: "yap", kicker: "Message 07", icon: "🫧", title: "Hey JeJe! A Little Reminder ♡",
      teaser: "Cerita apa pun boleh.",
      paragraphs: [
        "If there's anything happening in your life, you can always tell me.",
        "Random stories, silly things, daily updates, little achievements, frustrating moments, or even the most unnecessary yapping ever.",
        "I genuinely enjoy listening to you, so never feel like your stories are too much.",
        "Your yapping is always welcome here. Hehe."
      ],
      voice: ""
    },
    {
      id: "understanding", kicker: "Message 08", icon: "🤝", title: "Let's Not Give Up on Understanding.",
      teaser: "Tentang saling mendengarkan.",
      paragraphs: [
        "I hope we all learn how to work through the problems we face — in our families, friendships, and relationships.",
        "Instead of simply saying, 'That's your problem,' I hope we choose to listen, understand, and find a way forward together.",
        "Because sometimes, people don't need us to solve everything for them. They just need someone willing to listen and try to understand.",
        "Karena nggak semua masalah harus dihadapi sendirian. Kadang, saling mendengarkan dan mau memperbaiki sesuatu juga merupakan bentuk kepedulian."
      ],
      voice: ""
    },
    {
      id: "keep", kicker: "Message 09", icon: "🌙", title: "I Hope I Keep Understanding You.",
      teaser: "Harapan untuk terus belajar memahami.",
      paragraphs: [
        "And for me, I hope I can keep learning to understand you, even on the days when you don't quite know how to understand yourself.",
        "Aku mungkin nggak selalu punya jawaban, and I know I won't always understand everything.",
        "But I hope I can always try to listen, learn, and understand you a little better.",
        "I hope you never feel like you have to explain every little thing perfectly to be understood."
      ],
      voice: ""
    }
  ],

  /* ---------- Kartu gaya Twitter/X ---------- */
  quoteContent: {
    name: "Arient", handle: "@arient", time: "just now",
    text: "Someone's effort is a reflection of their interest in you. Remember that.",
    likes: 1
  },

  /* ---------- Notifikasi chat "yapping" (muncul sekali per sesi) ---------- */
  popupConfig: {
    yapping: {
      enabled: true, messageId: "yap", delay: 1200, autoHide: 18000,
      from: "Cinnamoroll-inspired friend", lines: [
        "Hey JeJe! A Little Reminder ♡",
        "If there's anything happening in your life, you can always tell me."
      ], open: "Open", storageKey: "jxYappingSeen"
    }
  },

  /* ---------- Mesin pesan kecil (bagian kreatif) ---------- */
  machine: {
    title: "The Tiny Appreciation Machine",
    sub: "Tekan tombolnya. Kumpulkan semua bintangnya.",
    button: "Press me",
    items: [
      "Your kindness is the kind people remember.",
      "Funny, cute, and humble: a rare combo, honestly.",
      "Being kind never goes out of style. You prove it.",
      "Thank you for letting a random commenter join the game.",
      "Someone is rooting for you, quietly and loudly at the same time.",
      "You're allowed to take things slowly today.",
      "Little things matter, and so do you.",
      "The laughs we shared during mabar are core memories.",
      "Keep blooming, okay?",
      "You don't have to become someone else to become a better version of yourself."
    ]
  },

  /* ---------- Credits ---------- */
  creditsContent: {
    video: "assets/video/credits-background.mp4",
    speed: 50,                         // px per detik (kecil = lebih pelan)
    musicTitle: "I Love You So",
    musicArtist: "The Walters",
    startLabel: "Play the ending",
    lines: [
            { t: "big", x: "SEBUAH CERITA KECIL YANG LAYAK DIKENANG" },
      { t: "text", x: "Sebuah dunia kecil, dibuat untuk JeJe." },
      { t: "small", x: "Dibuat dengan penuh perhatian oleh Arient." },
      { t: "gap" },
      { t: "text", x: "Kurasa semuanya berawal dari sesuatu yang sangat sederhana." },
      { t: "text", x: "Sebuah komentar acak di TikTok Live, ketika aku bertanya apakah boleh ikut bermain." },
      { t: "text", x: "Saat itu aku tidak berharap banyak. Kupikir itu hanya interaksi biasa, sesuatu yang mungkin akan terlupakan begitu saja setelah beberapa waktu." },
      { t: "text", x: "Namun, entah bagaimana, momen kecil itu justru berkembang menjadi sesuatu yang benar-benar aku syukuri." },
      { t: "text", x: "Sebuah follow back, percakapan di Discord, sesi bermain game secara acak, tawa yang tidak terduga, dan berbagai momen kecil yang perlahan berubah menjadi kenangan." },
      { t: "text", x: "Dan sekarang, lihatlah aku di sini, membuat sesuatu seperti ini." },
      { t: "text", x: "Lucu, ya? Bagaimana sesuatu yang begitu sederhana bisa membawa kita pada sebuah cerita yang layak dikenang." },
      { t: "gap" },
      { t: "head", x: "UNTUK SESEORANG DI BALIK SEMUA DETAIL KECIL INI" },
      { t: "text", x: "Je, terima kasih." },
      { t: "text", x: "Terima kasih sudah memberikan kesempatan kepada seseorang yang awalnya hanya orang asing dan ingin ikut bermain game." },
      { t: "text", x: "Terima kasih untuk setiap ajakan, setiap pertandingan, setiap percakapan, dan setiap momen kecil yang mungkin tidak pernah kamu pikirkan dua kali." },
      { t: "text", x: "Terima kasih untuk waktu yang kita habiskan bermain bersama, mencoba hal-hal baru, tertawa karena sesuatu yang random, dan sekadar menikmati waktu." },
      { t: "text", x: "Mungkin bagimu semua itu hanyalah momen biasa." },
      { t: "text", x: "Namun, bagiku, semua itu adalah potongan kecil kebahagiaan yang benar-benar ingin kusimpan." },
      { t: "gap" },
      { t: "head", x: "ADA BEBERAPA HAL YANG BERHARAP TIDAK AKAN PERNAH HILANG DARIMU." },
      { t: "text", x: "Kebaikanmu." },
      { t: "text", x: "Caramu memperlakukan orang lain." },
      { t: "text", x: "Imajinasimu, tingkah lucumu, sisi konyolmu, dan caramu membuat momen sederhana terasa sedikit lebih istimewa." },
      { t: "text", x: "Aku harap kamu terus mengeksplorasi hal-hal yang membuatmu penasaran." },
      { t: "text", x: "Aku harap kamu tidak pernah berhenti menjadi dirimu sendiri." },
      { t: "text", x: "Semoga selalu ada lebih banyak alasan untuk tersenyum, lebih banyak game untuk dijelajahi, lebih banyak mimpi untuk dikejar, dan lebih banyak orang yang memperhatikan hal-hal kecil tentang dirimu." },
      { t: "text", x: "Dan ketika hidup terasa sedikit sulit, semoga kamu ingat bahwa kamu tidak harus memahami semuanya sekaligus." },
      { t: "text", x: "Kamu juga pantas mendapatkan kesabaran, pengertian, dan hal-hal baik dalam hidup." },
      { t: "gap" },
      { t: "head", x: "SEBUAH UCAPAN TERIMA KASIH KECIL DARIKU." },
      { t: "text", x: "Aku membuat semua bunga ini karena terkadang, kata-kata saja terasa belum cukup." },
      { t: "text", x: "Setiap bunga yang mekar mewakili sesuatu yang aku apresiasi." },
      { t: "text", x: "Setiap pesan menyimpan sebuah kenangan, pemikiran, atau sesuatu yang ingin kusampaikan kepadamu." },
      { t: "text", x: "Dan versi digital kecil dirimu itu?" },
      { t: "text", x: "Yah, mungkin ini caraku menyimpan semua foto lucu yang sebenarnya selalu ingin aku repost. Humph. Hahaha." },
      { t: "text", x: "Aku harap ada sesuatu di sini yang bisa membuatmu tersenyum." },
      { t: "text", x: "Walaupun hanya sebentar." },
      { t: "gap" },
      { t: "head", x: "DAN TENTANG MASA DEPAN..." },
      { t: "text", x: "Aku tidak tahu seperti apa bab-bab berikutnya akan berjalan." },
      { t: "text", x: "Mungkin kita akan menemukan lebih banyak game, berbagi cerita random, bertemu orang-orang baru, dan mengalami hal-hal yang bahkan belum pernah terpikirkan sebelumnya." },
      { t: "text", x: "Mungkin rutinitas kita akan berubah." },
      { t: "text", x: "Mungkin kehidupan akan menjadi lebih sibuk." },
      { t: "text", x: "Namun, aku sungguh berharap kita tidak pernah melupakan bahwa pernah ada suatu masa ketika sebuah ajakan sederhana untuk bermain game mempertemukan dua orang." },
      { t: "text", x: "Apa pun yang akan dibawa kehidupan kepadamu, aku harap kamu terus tumbuh menjadi seseorang yang kamu banggakan." },
      { t: "text", x: "Dan jika kebahagiaan membawamu ke tempat yang baru, semoga kamu bertemu orang-orang yang memahami dirimu, menghargaimu, dan menyayangimu dengan tulus." },
      { t: "text", x: "Aku akan selalu mendoakan hal-hal baik untukmu." },
      { t: "text", x: "Tanpa tuntutan. Tanpa tekanan." },
      { t: "text", x: "Hanya apresiasi yang tulus untuk seseorang yang aku syukuri pernah kutemui." },
      { t: "gap" },
      { t: "head", x: "SATU HAL TERAKHIR..." },
      { t: "text", x: "Terima kasih sudah menjadi bagian dari cerita kecil ini." },
      { t: "text", x: "Terima kasih untuk kenangan yang sudah ada, dan untuk momen-momen kecil yang belum sempat kita alami." },
      { t: "text", x: "Website ini mungkin akan sampai pada halaman terakhirnya." },
      { t: "text", x: "Namun, bukan berarti setiap cerita kecil harus berakhir di sini." },
      { t: "text", x: "Dan siapa tahu?" },
      { t: "text", x: "Mungkin suatu hari nanti akan ada kejutan kecil lainnya." },
      { t: "text", x: "Hehehe." },
      { t: "text", x: "Sampai saat itu tiba, teruslah mekar, JeJe." },
      { t: "text", x: "Tetaplah menjadi pribadi yang baik." },
      { t: "text", x: "Tetaplah penasaran dengan dunia." },
      { t: "text", x: "Dan tetaplah menjadi dirimu sendiri yang begitu istimewa." },
      { t: "gap" },
      { t: "head", x: "UCAPAN TERIMA KASIH KHUSUS" },
      { t: "text", x: "Untuk JeJe, yang tanpa sadar telah menginspirasi semua detail kecil di dalam website ini." },
      { t: "text", x: "Untuk setiap tawa, setiap permainan, setiap percakapan, dan setiap momen sederhana yang ternyata layak untuk diapresiasi." },
      { t: "text", x: "Dan untuk seseorang yang meluangkan waktu untuk menciptakan dunia kecil ini:" },
      { t: "big", x: "Arient." },
      { t: "small", x: "Dibuat dengan waktu, usaha, dan begitu banyak apresiasi." },
      { t: "gap" }
    ],
    finalLine: "There will never be another you."
  }
};

/* =====================================================================
   THINGS I NEVER SAID — musik diary, peta "Maybe One Day", refleksi "The Way I Choose to Care"
   Semua teks, lagu, lokasi, dan jalur audio ada di sini.
   ===================================================================== */
CONTENT.things = {
  title: "Things I Never Said",
  sub: "Tiga ruangan kecil. Ambil waktumu.",
  enter: "Step inside",
  teaser: "Tiga ruangan kecil berisi hal-hal yang selama ini belum sempat kuucapkan.",
  volume: 0.8,

  rooms: {
    music: { title: "A Little Music Diary", hint: "Songs that remind me of you" },
    map:   { title: "Maybe One Day", hint: "A little map between two places" },
    care:  { title: "The Way I Choose to Care", hint: "A personal reflection" }
  },

  /* ---------- 01. Music Diary ---------- */
  music: {
    title: "A Little Music Diary",
    sub: "Songs That Remind Me of You",
    intro: "Delapan lagu, delapan bab kecil. Pilih satu.",
    chapter: "Chapter",
    playLabel: "Play", pauseLabel: "Pause",
    listenLabel: "Listen on Spotify",
    missing: "Audio belum ditambahkan. Kamu bisa mendengarkannya lewat tautan di bawah.",
    // audio = file lokal milikmu (taruh di folder yang disebut). link = tautan streaming (kosong = pencarian Spotify otomatis)
    songs: [
      { title: "love.", artist: "wave to earth", audio: "assets/diary/love.mp3", link: "", cover: "", hue: 200,
        meaning: ["This song reminds me of the hope that a heart which was once uncertain might slowly open up. Somehow, her presence makes the world feel a little more complete, as if ordinary things could become something beautiful."] },
      { title: "M.", artist: "Anıl Emre Daldal", audio: "assets/diary/m.mp3", link: "", cover: "", hue: 218,
        meaning: ["This represents the phase when my thoughts, smiles, and little daydreams have already become filled with someone. Even when we haven't truly become each other's, somehow she has already found a place in my thoughts."] },
      { title: "Panasea", artist: "rumahsakit", audio: "assets/music/panasea.mp3", link: "", cover: "", hue: 190,
        meaning: ["To me, she feels like a calming presence in the middle of restless days. This song represents the quiet admiration I carry, and the hope that those feelings can remain sincere even when we cannot always be together."] },
      { title: "I Love You So", artist: "The Walters", audio: "assets/audio/i-love-you-so.mp3", link: "", cover: "", hue: 232,
        meaning: ["This song represents the complicated side of having deep feelings for someone while understanding that there are boundaries and uncertainties I cannot ignore.", "Sometimes, admiration and affection can be genuine, even when the future remains unclear."] },
      { title: "Sempurna", artist: "Andra And The Backbone", audio: "assets/diary/sempurna.mp3", link: "", cover: "", hue: 205,
        meaning: ["This represents the most straightforward form of admiration.", "In my eyes, she has something special about her. It's not about expecting perfection, but appreciating the little things that make her who she is."] },
      { title: "Futile Devices (Doveman Remix)", artist: "Sufjan Stevens", audio: "assets/diary/futile-devices.mp3", link: "", cover: "", hue: 222,
        meaning: ["For those moments when words simply aren't enough.", "Sometimes, there are feelings and thoughts that are difficult to explain, no matter how carefully I try to put them into words."] },
      { title: "No. 1 Party Anthem", artist: "Arctic Monkeys", audio: "assets/audio/party-anthem.mp3", link: "", cover: "", hue: 245,
        meaning: ["This reminds me of those quiet moments in a crowded place, when someone unexpectedly catches your attention.", "The feeling of noticing someone from a distance, becoming curious about them, and secretly hoping for an opportunity to get closer."] },
      { title: "D>E>A>T>H>M>E>T>A>L", artist: "Panchiko", audio: "assets/diary/deathmetal.mp3", link: "", cover: "", hue: 185,
        meaning: ["This represents being fascinated by someone who feels unique and has a world of her own.", "Someone whose personality makes me curious to learn more, discover the little things about her, and appreciate the way she sees the world."] }
    ]
  },

  /* ---------- 02. Maybe One Day (peta) ---------- */
  map: {
    title: "Maybe One Day",
    // Koordinat hanya perkiraan wilayah (pusat kota), BUKAN alamat. Jangan isi alamat rumah.
    from: { lon: 104.75, lat: -2.98, name: "Palembang", sub: "South Sumatra" },
    to:   { lon: 109.0,  lat: -7.6,  name: "Somewhere around Cilacap", sub: "Central Java" },
    main: "Maybe one day, we'll get to play together, Je.",
    sub: "Until that day comes, we're just two people living in different places, sharing little moments from our own corners of the world.",
    closing: "Different skies, different places, but maybe one day, the same destination.",
    audio: { title: "Futile Devices (Doveman Remix)", artist: "Sufjan Stevens", file: "assets/diary/futile-devices.mp3" },
    playLabel: "Play", replay: "Replay",
    missing: "Audio belum ditambahkan: taruh di assets/diary/futile-devices.mp3"
  },

  /* ---------- 03. The Way I Choose to Care ---------- */
  care: {
    title: "The Way I Choose to Care",
    hint: "Tap the flower",
    paragraphs: [
      "The way I care about someone is by supporting the things that are good for them.",
      "I want to make an effort to be there, to encourage them, and to let them grow into the person they want to become.",
      "I don't want to judge them unnecessarily, limit their happiness, or make them feel they have to change their life just to make room for my feelings.",
      "Caring should never mean taking someone's freedom away.",
      "I would rather watch them grow, explore, make their own decisions, and live life in their own way, at their own pace.",
      "And even when things don't go the way I hoped, I still want to respect what is best for them."
    ],
    // Dua baris di bawah ini penutup kerendahan hati: bukan janji, bukan utang. Hapus kalau tidak mau.
    closing: [
      "I won't always get this right, and I don't pretend to know what's best for anyone.",
      "This isn't a promise, and it isn't something anyone owes me. It's simply how I choose to care."
    ],
    close: "Close the flower"
  }
};

/* =====================================================================
   BLUE BUNNY — "THIS IS ME WHEN I SEE YOU"
   Tiap pilihan: label tombol, emosi (sad/happy/cheer/warm), balon kata, atau tulisan papan.
   Papan: maksimal 2 baris pendek, huruf yang tersedia A B C D E I L N O T U V Y dan !
   ===================================================================== */
CONTENT.bunny = {
  title: "THIS IS ME WHEN I SEE YOU ♡",
  sub: "A tiny reminder for someone who deserves to believe in herself.",
  choices: [
    { label: "I'm feeling down", mood: "sad", bubble: "Hey, don't be too hard on yourself..." },
    { label: "I did something good!", mood: "happy", bubble: "WAIT!! I'M SO PROUD OF YOU!!" },
    { label: "I'm trying my best", mood: "cheer", sign: ["YOU CAN", "DO IT!"] },
    { label: "Just being me ♡", mood: "warm", bubble: "Please never lose that kindness." }
  ],
  noteButton: "Read this little note ♡",
  noteClose: "Tutup catatannya",
  note: [
    "Inget yaa, Je.",
    "Ketika kamu fokus ngebangun diri sendiri, semesta pasti bakal kirim orang-orang yang cocok. Ketika kamu hidup jujur, semesta kirim peluang yang tulus. Ketika kamu kerja sungguh-sungguh, Tuhan kirim hasil yang nggak disangka-sangka, jadi tolong jangan lagi kecilin diri, jangan lagi ngeremehin potensi kamu, jangan lagi nunggu validasi karena langit udah merestui kamu, semesta sudah nunggu kamu gerak dan dunia butuh banget energi tulus kayak kamu, aku percaya kamu bisaaaa"
  ],
  finalSign: ["I BELIEVE", "IN YOU!"],
  song: { title: "Mrs Magic", artist: "Strawberry Guy", file: "assets/music/Mrs Magic — Strawberry Guy.mp3", volume: 0.6 }
};
