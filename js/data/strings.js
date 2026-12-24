/* Semua teks UI Piko dan Kabut Ungu (standar studio bagian 2: mudah ditinjau guru).
   Bahasa Indonesia untuk arahan; bahasa Inggris hanya untuk kalimat deskripsi. Tanpa fase dan kelas. */
window.STR = {
  putar: { hp: 'Putar HP-mu supaya gambarnya lebih besar, ya.', komputer: 'Lebarkan jendela supaya gambarnya lebih besar, ya.', tombol: 'Layar Lebar' },
  muat: 'Memuat',
  muatTahu: 'Tahukah kamu?',
  muatTips: [
    'Burung tukan memakai paruh besarnya untuk mengatur suhu tubuh.',
    'Kupu-kupu mencicipi rasa dengan kakinya.',
    'Burung kenari bernyanyi untuk berbicara dengan temannya.',
    'Deskripsi yang baik membuat pembaca bisa menebak bendanya tanpa melihat.'
  ],
  judul: { nama: 'Piko dan Kabut Ungu', pita: 'Describe It, Find It!', lengkap: 'Piko dan Kabut Ungu: Describe It, Find It!' },
  tombol: {
    mulai: 'MULAI', lanjut: 'Lanjut', lewati: 'Lewati', ulangi: 'Ulangi', peta: 'Peta', info: 'Informasi', referensi: 'Referensi',
    pengembang: 'Pengembang', tutup: 'Tutup', main: 'Main', judul: 'Judul', kirim: 'Kirim', tempel: 'Tempel', siap: 'Siap', galeri: 'Galeri', tulisLagi: 'Tambah kalimat', bacakan: 'Bacakan!', baru: 'Soal baru',
    keGaleri: 'Ke Galeri', guru: 'Catatan Guru', bandingkan: 'Bandingkan'
  },
  ikon: {
    pengaturan: 'Pengaturan', layarPenuh: 'Layar penuh', keluarPenuh: 'Keluar dari layar penuh', suaraMati: 'Nyalakan suara',
    suaraNyala: 'Matikan semua suara', suaraSenyap: 'Suara sedang dimatikan.', suaraTokohMati: 'Suara kalimat sedang dimatikan di Pengaturan.',
    fsDitolak: 'Layar penuh tidak tersedia di perangkat ini.', peta: 'Peta Pulau', jeda: 'Jeda', dengar: 'Dengarkan arahan',
    kenangan: 'Buka Kristal Kenangan', tarik: 'Tarik kembali kalimat ini', hapusKata: 'Hapus kata terakhir', lepasKartu: 'Lepas kalimat dari poster'
  },
  pengaturan: {
    judul: 'Pengaturan', nyala: 'Nyala', mati: 'Mati',
    musik: 'Musik', efek: 'Efek suara', suara: 'Suara kalimat Inggris', suaraCatatan: 'Kalimat tetap tampil sebagai tulisan.',
    bacakan: 'Bacakan arahan', santai: 'Mode Santai', santaiCatatan: 'Soal tidak menjadi terlalu sulit.',
    arti: 'Tampilkan arti', artiCatatan: 'Tekan lama Kristal Kata untuk arti.',
    kurangi: 'Kurangi animasi', kurangiCatatan: 'Mengikuti pengaturan perangkat.',
    muridBaru: 'Murid baru', muridBaruCatatan: 'Hapus progres di perangkat ini.', hapus: 'Hapus progres', yakin: 'Yakin? Ketuk lagi'
  },
  jeda: { judul: 'Jeda', lanjut: 'Lanjut', ulangi: 'Ulangi wilayah', peta: 'Ke Peta Pulau', pengaturan: 'Pengaturan', keJudul: 'Ke layar judul' },

  /* takarir Piko di atas dua video pembuka (detik mulai di video masing-masing) */
  pembuka: [
    { video: 'pembuka', mulai: 0.6, teks: 'Halo! Aku Piko. Ini Pulau Pelangi, pulau paling berwarna.' },
    { video: 'kabut', mulai: 1.0, teks: 'Oh tidak! Badai Kata menyedot semua kata dari pulau.' },
    { video: 'kabut', mulai: 5.0, teks: 'Kabut Ungu datang. Aku tidak bisa melihat apa-apa!' }
  ],

  wilayah: {
    L1: 'Padang Kristal', L2: 'Taman Warna', L3: 'Rimba Satwa', L4: 'Desa Kabut', L5: 'Pantai Ajaib', L6: 'Badai Kata', LAB: 'Lab Teropong'
  },
  ronde: {
    label: '{w} · Ronde {n}/{t}', labelHp: '{w} {n}/{t}',
    kenangan: 'Kristal Kenangan', kalimatku: 'Kalimatku', masihCocok: '{n} masih cocok', ketemuMeter: '1, ketemu!', hilangMeter: 'Yang dicari hilang!',
    halamanKanan: 'Ketuk satu Kristal Kata.', kosong: 'Belum ada kalimat.',
    arahanHook: 'Ketuk kristal merah untuk Piko.',
    arahan: { warna: 'Apa warnanya? Ketuk satu Kristal Kata.', ukuran: 'Apa yang hanya dimiliki benda itu?' },
    arahanTarik: 'Ketuk tanda silang untuk menarik kalimat itu.',
    ucapAwal: { warna: 'Aku tidak bisa melihat warnanya!', ukuran: 'Mereka mirip sekali!' },
    ketemu: ['Ketemu! Terima kasih!', 'Hore, ketemu!', 'Itu dia!'],
    tersisa: 'Fuh! Masih ada {n} yang cocok.',
    umpan: {
      pendapat: 'Semua terlihat lucu bagiku! Ciri apa yang bisa kulihat?',
      /* ciri umum per pola kalimat: is, has, can, likes, lives in */
      umum: { is: 'Semuanya {kata}. Cari yang berbeda.', has: 'Semuanya punya {kata}. Cari yang berbeda.', can: 'Semuanya bisa {kata}. Cari yang berbeda.',
        likes: 'Semuanya suka {kata}. Cari yang berbeda.', lives: 'Semuanya tinggal di {kata}. Cari yang berbeda.' },
      keliru: 'Oh! Yang kita cari ikut hilang. Lihat lagi Kristal Kenangan.',
      sebagian: 'Bagus! Tapi masih ada {n}. Apa bedanya?'
    },
    petunjuk2: 'Lihat Kristal Kenangan. Apa bedanya?',
    petunjuk3: 'Coba kristal ini.',
    bintang3: 'Satu kalimat sudah cukup. Hebat!', bintang3Banyak: 'Cukup {n} kalimat. Hebat!',
    lebih: 'Ketemu dengan {n} kalimat.',
    warga: { L1: 'Tuki' },
    arahanRel: {
      L2: 'Rakit kalimat: is untuk sifat, has untuk bagian.',
      L3: 'Ketuk Kristal Kenangan. Apa kebiasaan Momo?',
      LAB: 'Kalimat mana yang meniup paling banyak?'
    },
    ucapAwalRel: { L2: 'Bantu aku menemukan adik Lala!', L3: 'Momo sedang main petak umpet!', LAB: 'Ayo bereksperimen di Lab!' },
    nama: {
      L2: { kupu: 'Adik Lala', kucing: 'Kucing Lala', payung: 'Payung Lala', burung: 'Burung Lala', x: 'Milik Lala' },
      L3: { monyet: 'Momo', burung: 'Kiki si burung', x: 'Teman Mona' },
      LAB: { x: 'Benda rahasia' }
    },
    relPenuh: 'Kalimatnya sudah panjang. Kirim, atau hapus satu kata.',
    petunjuk3Rel: 'Coba rakit: {k}',
    labInfo: '{n} kalimat dipakai. Paling sedikit: {m}.',
    benda: { layang: 'layang-layang', bola: 'bola', payung: 'payung', kupu: 'kupu-kupu', kucing: 'kucing', burung: 'burung' },
    kenanganNama: '{benda} {warga}',
    satwaArti: { bisa: 'bisa', makan: 'suka makan', tinggal: 'tinggal di' }
  },
  /* umpan balik tata bahasa (kode dari Kabut.periksaRel, brief bagian 8) */
  tata: {
    kosong: 'Ketuk Kristal Kata dulu.',
    'is-bagian': 'Itu bagian tubuh atau benda. Untuk bagian, pakai <span class="en">has</span>: <span class="en">It has ...</span>',
    'is-pola': 'Bintik dan garis itu pola yang dimiliki. Pakai <span class="en">has</span>: <span class="en">It has stripes.</span>',
    'is-panjang': 'Panjang apanya? Sebut bagiannya: <span class="en">It has a long tail.</span>',
    'is-kerja': 'Itu kemampuan. Pakai <span class="en">can</span>: <span class="en">It can swim.</span>',
    'has-sifat': 'Itu sifat. Pakai <span class="en">is</span>, atau sebut bagiannya: <span class="en">It has blue wings.</span>',
    'has-kerja': 'Itu kemampuan. Pakai <span class="en">can</span>.',
    'sifat-bagian': 'Kata itu tidak cocok untuk bagian ini. Ekor itu panjang atau pendek, sayap itu berwarna.',
    urutan: 'Dalam bahasa Inggris, kata ciri (warna, ukuran, panjang) di depan benda: <span class="en">a long tail</span>.',
    's-orang3': 'Untuk <span class="en">It</span>, tambahkan -s: <span class="en">likes, lives</span>.',
    'tanpa-kerja': 'Sesudah <span class="en">It</span>, pilih dulu <span class="en">is, has, can,</span> atau <span class="en">likes</span>.',
    susunan: 'Hmm, aku belum paham kalimat ini. Coba susun lagi.'
  },
  arti: {
    red: 'merah', blue: 'biru', yellow: 'kuning', green: 'hijau', orange: 'oranye', purple: 'ungu', pink: 'merah muda', brown: 'cokelat',
    black: 'hitam', white: 'putih', big: 'besar', small: 'kecil', cute: 'lucu (pendapat)', nice: 'bagus (pendapat)', beautiful: 'indah (pendapat)',
    lovely: 'manis (pendapat)', good: 'baik (pendapat)', long: 'panjang', short: 'pendek', is: 'adalah (untuk sifat)', has: 'punya (untuk bagian)',
    can: 'bisa', likes: 'suka', like: 'suka (untuk I/you)', 'lives in': 'tinggal di', 'live in': 'tinggal di (untuk I/you)',
    wings: 'sayap', dots: 'bintik', stripes: 'garis', tail: 'ekor', ears: 'telinga', string: 'tali', handle: 'gagang', beak: 'paruh', antennae: 'antena',
    climb: 'memanjat', swim: 'berenang', jump: 'melompat', fly: 'terbang', sing: 'bernyanyi', 'run fast': 'berlari cepat',
    bananas: 'pisang', fish: 'ikan', leaves: 'daun', seeds: 'biji', carrots: 'wortel', 'a tree': 'pohon', 'a cave': 'gua', 'the river': 'sungai', 'a nest': 'sarang'
  },
  hasil: {
    judul: '{w} pulih!', bintang: 'Bintang', kristal: 'Kristal Kata', belajar: 'Yang kamu kuasai',
    sifat: 'Aku bisa menyebut warna dan ukuran benda dalam bahasa Inggris.',
    pembeda: 'Aku bisa memilih ciri yang membedakan.',
    'is-has': 'Aku tahu kapan memakai is dan kapan has.',
    urutan: 'Aku menaruh kata warna dan ukuran sebelum benda.',
    kebiasaan: 'Aku bisa menceritakan kemampuan dan kesukaan hewan.',
    struktur: 'Aku bisa memulai teks dengan perkenalan, lalu cirinya.',
    tempat: 'Aku bisa mendeskripsikan tempat.',
    sunting: 'Aku bisa memperbaiki huruf besar, titik, dan kata yang salah.',
    lanjut: 'Ke Peta Pulau', teksku: 'Teks deskripsiku:'
  },
  /* keterampilan yang ditampilkan di layar hasil tiap wilayah */
  hasilTag: { L1: ['sifat', 'pembeda'], L2: ['is-has', 'urutan'], L3: ['kebiasaan', 'pembeda'], L4: ['struktur', 'pembeda'], L5: ['sunting', 'tempat'], L6: ['struktur', 'is-has'] },
  poster: {
    label: 'Desa Kabut · Poster {n}/{t}', labelHp: 'Desa Kabut {n}/{t}',
    arahan: 'Pilih 4 kalimat. Perkenalan dulu!', judulPoster: 'HILANG!',
    kosong: 'Ketuk kalimat di kiri untuk menaruhnya di sini.', kenangan: 'Barang {p}',
    ucapAwal: '{p} kehilangan barangnya. Ayo buat poster!',
    tanpaPerkenalan: 'Warga bingung: "Ini poster tentang apa?" Taruh perkenalan (This is my ...) di baris pertama.',
    perkenalanSalah: 'Perkenalannya menyebut barang lain. Lihat gambar di Kristal Kenangan.',
    penuh: 'Poster sudah penuh. Ketuk satu kalimat di poster untuk melepasnya.',
    keliru: 'Oh! Barang yang dicari ikut pulang. Ada kalimat yang tidak cocok dengan gambarnya.',
    lebih: 'Masih ada {n} warga yang membawa barang serupa. Ganti kalimat yang tidak membantu.',
    pendapat: 'Kalimat pendapat tidak membantu warga mencari.', ketemu: 'Ketemu! Terima kasih, Penulis Ekspedisi!',
    datang: 'Warga datang membawa barang yang mirip...',
    /* poster 3-4: murid melengkapi perkenalan sendiri (brief 6b) */
    rakitKartu: 'This is my ___.', rakitJudul: 'Lengkapi perkenalan', rakitArahan: 'Barang apa yang hilang? Lihat Kristal Kenangan.',
    rakitSalah: 'Bukan itu. Lihat lagi gambar di Kristal Kenangan.', rakitUcap: 'Kali ini kamu yang menulis perkenalannya!'
  },
  kartupos: {
    label: 'Pantai Ajaib · Kartu Pos {n}/{t}', labelHp: 'Pantai Ajaib {n}/{t}',
    arahan: 'Kartu pos Piko punya 3 kesalahan. Ketuk kata yang salah.', kenangan: 'Tempat: {t}',
    ucapAwal: 'Kartu posku punya 3 kesalahan. Ketuk kata yang salah, ya!', pilih: 'Ganti dengan:', benar: 'Kata ini sudah benar.',
    sisa: 'Masih ada {n} kesalahan.', kirim: 'Kirim kartu pos', tersesat: 'Tamu bingung! Masih ada {n} kesalahan di kartu pos.',
    tiba: 'Tamu sampai di {t}. Terima kasih!', semua: 'Semua kesalahan sudah diperbaiki. Kirim!',
    jenis: { kapital: 'Awal kalimat pakai huruf besar.', there: 'Banyak benda: There are. Satu benda: There is.', fakta: 'Lihat gambar tempatnya!', 'a-an': 'Sebelum bunyi vokal pakai an, selain itu a.', urutan: 'Kata ciri (seperti tall) di depan benda.', titik: 'Akhiri kalimat dengan titik.' }
  },
  badai: {
    label: 'Badai Kata · {t}', tahap: { rancang: 'Rancang', tulis: 'Tulis', baca: 'Baca' },
    arahanRancang: 'Rancang bendamu sendiri.', arahanTulis: 'Perkenalan dulu, lalu semua ciri bendamu.',
    arahanBaca: 'Hembus semua tiruan badai!',
    jenis: 'Jenis', warna: 'Warna', ukuran: 'Ukuran', pola: 'Pola', warnaPola: 'Warna pola', bagian: 'Bagian',
    nilai: { none: 'polos', dots: 'bintik', stripes: 'garis', big: 'besar', small: 'kecil', long: 'panjang', short: 'pendek', yellow: 'kuning', white: 'putih' },
    namaBagian: { ekor: 'Ekor', telinga: 'Telinga', paruh: 'Paruh', antena: 'Antena', tali: 'Tali', gagang: 'Gagang' },
    ucapRancang: 'Badai akan meniru bendamu. Buat yang istimewa!', ucapTulis: 'Mulai dengan This is my ..., lalu ceritakan cirinya.',
    perluPerkenalan: 'Kalimat pertama harus perkenalan: This is my ...', kurangCiri: 'Tulis minimal {n} ciri.',
    keliru: 'Hmm, bendamu tidak begitu. Lihat lagi bendamu.', sudahAda: 'Kalimat itu sudah ada.',
    meniru: 'Badai membuat 7 tiruan bendamu!', sisa: 'Masih ada {n} tiruan yang cocok. Apa bedanya?', menang: 'Badai Kata pecah! Pulau Pelangi pulih!',
    teksku: 'Teksku', perkenalan: 'This is my {j}.',
    ciriJudul: 'Ciri bendaku', belumCiri: 'Bagus! Belum ditulis: {c}.', semuaCiri: 'Semua ciri sudah ditulis. Bacakan!'
  },
  /* Lab Teropong: perbandingan berdampingan (brief 6b "Percobaan Kabut") */
  lab: {
    judul: 'Bandingkan Kalimat', pengantar: 'Kalau kalimat ini dipakai sendirian, berapa bayangan yang tersisa?',
    kalimatmu: 'Kalimatmu', saran: 'Kalimat paling membedakan', sisa: '{n} tersisa', satu: '1 tersisa!', pendapat: 'tidak menghembus'
  },
  galeri: {
    judul: 'Galeri Ekspedisi', teksJudul: 'Teks terbaikku', teksKosong: 'Pulihkan Badai Kata, lalu teksmu dipajang di sini.',
    belajarJudul: 'Hasil Belajarku', wilayah: 'Wilayah pulih', bintang: 'Bintang', kristal: 'Kristal Kata', angka: '{n}/{t}',
    status: { dikuasai: 'Sudah hebat', berkembang: 'Hampir bisa', latihan: 'Ayo latihan', belum: 'Belum dicoba' },
    /* keterampilan dalam bahasa anak, pendek supaya muat satu baris */
    tag: {
      sifat: 'Menyebut warna dan ukuran', 'is-has': 'Memakai is dan has', urutan: 'Kata ciri di depan benda', kebiasaan: 'Menceritakan kebiasaan hewan',
      pembeda: 'Memilih ciri pembeda', struktur: 'Perkenalan, lalu ciri', tempat: 'Mendeskripsikan tempat', sunting: 'Memperbaiki tulisan'
    },
    ucap:'Ini semua hasil ekspedisimu!', ucapAwal: 'Galeri masih sepi. Ayo pulihkan pulau!'
  },
  pulih: [
    { mulai: 0.5, teks: 'Badai Kata pecah! Warna kembali ke Pulau Pelangi.' },
    { mulai: 4.2, teks: 'Ayo ke Galeri. Tulisanmu dipajang di sana!' }
  ],
  peta: {
    judul: 'Peta Pulau', arahan: 'Pilih wilayah yang masih berkabut.', arahanPulih: 'Semua wilayah pulih! Main lagi yang kamu suka.', terkunci: 'Masih berkabut. Pulihkan wilayah sebelumnya dulu.', segera: 'Berkabut',
    selesai: 'Pulih', main: 'Main', lab: 'Bebas mencoba'
  },

  info: {
    /* Catatan untuk Guru (brief 13b): dari Save.data di perangkat ini, tanpa data pribadi. Ekspor: Salin Ringkasan dan berkas teks. */
    catatan: {
      judul: 'Catatan untuk Guru',
      tab: { ringkasan: 'Ringkasan', keterampilan: 'Keterampilan', kesalahan: 'Kesalahan', teks: 'Teks Murid' },
      ringkasanJudul: 'Ringkasan bermain di perangkat ini',
      baris: { level: 'Wilayah pulih', bintang: 'Bintang', waktu: 'Waktu bermain', kalimat: 'Kalimat per soal L1-L3', petunjuk: 'Dibantu contoh (petunjuk ke-3)', santai: 'Mode Santai' },
      nilai: { level: '{n} dari 6', bintang: '{n} dari 18', waktu: '{m} menit', kalimat: 'rata-rata {p}, minimum {m}', petunjuk: '{n} soal', santai: { ya: 'Pernah dipakai', tidak: 'Tidak dipakai' } },
      kolom: { keterampilan: 'Keterampilan', tepat: 'Tepat coba pertama', petunjuk: 'Petunjuk', status: 'Status' },
      tepat: '{b} dari {n} ({p}%)', belum: 'Belum ada data',
      status: { dikuasai: 'Dikuasai', berkembang: 'Berkembang', latihan: 'Perlu latihan', belum: 'Belum dicoba' },
      tag: {
        sifat: 'Menyebut warna dan ukuran (It is red.)',
        'is-has': 'is untuk sifat, has untuk bagian',
        urutan: 'Kata sifat sebelum benda (a long tail)',
        kebiasaan: 'Kemampuan dan kebiasaan hewan (can, likes)',
        pembeda: 'Memilih ciri pembeda, bukan pendapat',
        struktur: 'Struktur teks: perkenalan, lalu ciri',
        tempat: 'Mendeskripsikan tempat (There is/are)',
        sunting: 'Menyunting huruf besar, titik, a/an'
      },
      kesalahanPengantar: 'Kesalahan yang paling sering muncul, beserta saran kegiatan:',
      tanpaKesalahan: 'Belum ada kesalahan yang berulang. Bagus!', kali: '{n} kali',
      /* kode miskonsepsi (Save.data.miskonsepsi) -> [nama, saran untuk guru] */
      mis: {
        'is-bagian': ['Memakai is untuk bagian (It is long tail.)', 'Pilah kata bagian (tail, ears, wings) dan kata sifat. Bagian memakai has: It has a long tail.'],
        'is-pola': ['Memakai is untuk pola (It is stripes.)', 'Pola adalah sesuatu yang dimiliki: It has stripes. It has yellow dots.'],
        'is-panjang': ['Panjang/pendek tanpa bagian (It is long.)', 'Tanyakan "panjang apanya?", lalu lengkapi: It has a long tail.'],
        'is-kerja': ['Memakai is untuk kemampuan (It is swim.)', 'Peragakan gerakannya. Kemampuan memakai can: It can swim.'],
        'has-sifat': ['Memakai has untuk sifat (It has red.)', 'Sifat memakai is: It is red. Dengan has, sebut bagiannya: It has red wings.'],
        'has-kerja': ['Memakai has untuk kemampuan (It has fly.)', 'Kemampuan memakai can: It can fly.'],
        'sifat-bagian': ['Kata sifat tidak cocok dengan bagiannya', 'Cocokkan sifat dengan bagian: ekor panjang atau pendek, sayap berwarna.'],
        urutan: ['Kata sifat sesudah benda (It has tail long.)', 'Bandingkan: ekor panjang = long tail. Dalam bahasa Inggris kata sifat di depan.'],
        's-orang3': ['Lupa -s pada likes/lives (It like bananas.)', 'Latih pasangan It likes, It lives in, tetapi It can swim (tanpa -s).'],
        'tanpa-kerja': ['Kalimat tanpa kata kerja (It red.)', 'Ingatkan rumusnya: It + is/has/can/likes.'],
        susunan: ['Susunan kata belum lengkap', 'Rakit bersama di papan tulis: It + kata kerja + kata sifat + bagian.'],
        kosong: ['Mengirim kalimat kosong', 'Tunjukkan cara mengetuk Kristal Kata satu per satu.'],
        'warna-keliru': ['Menyebut warna yang tidak sesuai gambar', 'Ajak melihat gambar sasaran dulu; ulangi kosakata warna.'],
        'ukuran-keliru': ['Tertukar big dan small', 'Bandingkan dua benda nyata di kelas: big dan small.'],
        'ciri-keliru': ['Ciri tidak sesuai gambar bendanya', 'Minta murid memeriksa gambar bendanya sebelum menulis.'],
        pendapat: ['Menulis pendapat (It is cute.) sebagai ciri', 'Bedakan pendapat dan ciri yang terlihat. Pendapat tidak membantu teman menebak.'],
        'ciri-umum': ['Menyebut ciri yang dimiliki semua (It has two eyes.)', 'Tanyakan: "Apa yang hanya dimiliki benda ini?"'],
        'tanpa-perkenalan': ['Teks tanpa perkenalan di awal', 'Tekankan Resep Teks: kalimat pertama This is my ...'],
        'perkenalan-keliru': ['Perkenalan menyebut benda yang salah', 'Lihat gambarnya dulu, lalu sebut namanya: This is my kite.'],
        'kartu-keliru': ['Memilih kalimat poster yang tidak sesuai gambar', 'Cocokkan setiap kalimat dengan gambar sebelum ditempel.'],
        'kurang-pembeda': ['Poster kurang ciri pembeda', 'Tanyakan: "Hanya dengan membaca poster ini, bisakah barangnya dikenali?"'],
        'sunting-kapital': ['Perbaikan huruf besar keliru', 'Awal kalimat memakai huruf besar, kata lain huruf kecil.'],
        'sunting-there': ['Tertukar There is dan There are', 'Satu benda: There is. Banyak benda: There are.'],
        'sunting-fakta': ['Kalimat tidak sesuai gambar tempat', 'Ajak membaca ulang sambil melihat gambar tempatnya.'],
        'sunting-a-an': ['Tertukar a dan an', 'an sebelum bunyi vokal (an old cave), a untuk lainnya (a big mushroom).'],
        'sunting-urutan': ['Urutan kata sifat dan benda', 'Kata sifat di depan benda: a tall waterfall.'],
        'sunting-titik': ['Tanda baca akhir kalimat', 'Kalimat pernyataan diakhiri titik.'],
        'kirim-dini': ['Mengirim sebelum memeriksa', 'Biasakan membaca ulang tulisan sebelum dikirim.']
      },
      teksPengantar: 'Teks deskripsi yang ditulis murid di Badai Kata:', teksKosong: 'Murid belum menyelesaikan Badai Kata.',
      benda: 'Benda rancangan', bendaKosong: 'Belum ada',
      catatanTetap: [
        'Data hanya tersimpan di perangkat ini, tanpa nama murid.',
        'Kalimat dirakit dari Kristal Kata, jadi ejaan tidak dinilai. Yang dilatih: pola kalimat dan memilih ciri pembeda.',
        'Dikuasai: minimal 75-80% tepat pada coba pertama dan sudah cukup soal (4-8, tergantung keterampilan). Sebelum itu statusnya Berkembang.'
      ],
      salin: 'Salin Ringkasan', tersalin: 'Ringkasan disalin. Tempel di catatan atau pesan.', gagalSalin: 'Tidak bisa menyalin di perangkat ini. Pakai Simpan berkas.',
      simpan: 'Simpan berkas', tersimpan: 'Catatan disimpan sebagai berkas teks.', gagalSimpan: 'Perangkat ini tidak mengizinkan menyimpan berkas.',
      berkas: 'catatan-guru-piko-kabut-ungu.txt'
    },
    info: {
      judul: 'Informasi',
      tab: { tujuan: 'Tujuan', cara: 'Cara Main', teks: 'Resep Teks', guru: 'Untuk Guru' },
      pengantar: 'Pulau Pelangi butuh Penulis Ekspedisi!',
      tujuanJudul: 'Tujuan pembelajaran',
      tujuan: 'Murid mampu menulis teks deskripsi pendek berbahasa Inggris yang memperkenalkan sebuah benda, hewan, atau tempat, lalu menjelaskan ciri-cirinya dengan tepat sehingga pembaca dapat mengenalinya.',
      meta: 'Bahasa Inggris. Enam wilayah, sekitar 4 menit per wilayah. Progres tersimpan di perangkat ini.',
      cara: [
        'Lihat Kristal Kenangan: itu benda yang dicari warga.',
        'Ketuk atau rakit Kristal Kata menjadi kalimat untuk Piko.',
        'Bayangan yang tidak cocok terhembus. Sisakan satu, maka Piko menemukannya.',
        'Salah? Tidak apa-apa. Tarik kembali kalimatnya, lalu coba lagi.'
      ],
      caraCatatan: 'Pendapat seperti "It is cute." tidak membantu Piko, karena ia hanya bisa melihat ciri.',
      teksJudul: 'Teks deskripsi punya dua bagian:',
      teks: [
        ['Perkenalan', 'Apa atau siapa yang dideskripsikan. This is my kite. Its name is Mumu.'],
        ['Ciri', 'Rupa (warna, ukuran, bentuk, bagian), lalu kemampuan atau kebiasaan.'],
        ['is', 'Untuk sifat: It is red. It is small.'],
        ['has', 'Untuk bagian yang dimiliki: It has a long tail.']
      ],
      contoh: 'This is my kite. It is red and yellow. It has a long string. It can fly very high.',
      guru: [
        'Pemanasan 5 menit: main "Tebak Benda di Kelas". Murid menyebut ciri, teman menebak.',
        'Bermain 15-20 menit. Progres tersimpan, jadi bisa dicicil.',
        'Sesudahnya, murid menulis teks deskripsi benda miliknya dengan Resep Teks.',
        'Semua data hanya di perangkat ini. Tidak ada data pribadi yang diminta atau dikirim.'
      ]
    },
    referensi: {
      judul: 'Referensi',
      tab: { sumber: 'Sumber Materi', ka: 'Kecerdasan Artifisial' },
      sumberPengantar: 'Sumber materi gim ini:',
      sumber: [
        ['Badan Standar, Kurikulum, dan Asesmen Pendidikan (2025).', 'Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran.', 'Kementerian Pendidikan Dasar dan Menengah Republik Indonesia.'],
        ['Emilia, E., Wijayanti, M.A., dkk. (2025).', 'Panduan Mata Pelajaran Bahasa Inggris Fase B-F dan Fase F Tingkat Lanjut.', 'Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kementerian Pendidikan Dasar dan Menengah Republik Indonesia.']
      ],
      topik: 'Topik: Writing, Writing Short Descriptive Texts (memperkenalkan benda dan menjelaskan cirinya).',
      huruf: 'Huruf: DynaPuff dan Andika (SIL Open Font License).',
      kaPengantar: 'Pengembang memakai kecerdasan artifisial (KA) sebagai alat bantu.',
      ka: [
        ['Gambar', 'Latar, tokoh, prop: ChatGPT. Benda di kabut: kode.'],
        ['Musik dan video', 'Musik dan video dibuat kreator dengan alat KA.'],
        ['Suara', 'Kalimat dibacakan suara perangkat (TTS).'],
        ['Kode dan teks', 'Disusun dengan bantuan Claude (Anthropic).'],
        ['Pengujian', 'Diuji otomatis dan ditinjau pengembang.'],
        ['Saat bermain', 'Tanpa KA dan internet. Tidak ada data murid yang dikirim.']
      ],
      kaRujukanJudul: 'Rujukan',
      kaRujukan: ['Purwarianti, A., dkk. (2025).', 'Panduan Pemanfaatan Kecerdasan Artifisial untuk Guru PAUD, Pendidikan Dasar, dan Pendidikan Menengah.', 'Jakarta: Pusat Kurikulum dan Pembelajaran & Pusat Standar dan Kebijakan Pendidikan.']
    },
    pengembang: {
      judul: 'Pengembang',
      tahun: 'Tahun pembuatan: 2026', urutan: 'Pengembang {n} dari {t}',
      sebelumnya: 'Pengembang sebelumnya', berikutnya: 'Pengembang berikutnya',
      profil: [
        {
          nama: 'Jamaluddin', foto: 'pengembang', fotoAlt: 'Foto Jamaluddin',
          baris: ['UPTD SMPN 2 Robatal', 'jamaluddin551@guru.smp.belajar.id', { ikon: 'instagram', alt: 'Instagram', teks: 'tretanjamal' }],
          daftarJudul: 'Prestasi dan Pengalaman',
          daftar: ['Narasumber Digitalisasi Pembelajaran Kemendikdasmen', 'Guru Pejuang Digital', 'Juara 1 Lomba Inovasi Guru SMP Kabupaten Sampang 2026',
            'Juara 1 Guru Inspiratif SMP Kabupaten Sampang 2026', 'Komunitas Belajar Terbaik BLPT Kemendikdasmen 2024'],
          situs: [['Pengembang', 'taneyan.com'], ['CV', 'yukmain.id/tretanjamal']]   // teks biasa, bukan tautan (standar studio: tanpa tautan keluar)
        },
        { nama: 'Abdul Karim, S.Pd.SD', foto: 'pengembang-2', fotoAlt: 'Foto Abdul Karim', baris: ['Guru UPTD SDN Jelgung 1'] }
      ]
    }
  }
};
