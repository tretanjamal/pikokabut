/* Data level L2-L6 dan Lab Teropong (brief bagian 6, 6b, 7c). Diuji oleh test/logic/kabut.js.
   L2 RAKIT dan L3 AMATI dibangkitkan Kabut.buatRondeUmum dengan batas bintang 3 = min kalimat.
   dims: ciri yang berbeda antarbayangan. pengecoh: kata tambahan di baki (miskonsepsi nyata: like/live in tanpa -s, pendapat).
   L4 poster dan L5 kartu pos ditulis tangan; L6 dirancang murid. */
window.L2 = {
  id: 'L2', latar: 'latar-taman', musik: 'pulau', warga: 'lala', mode: 'rel',
  ronde: [
    { jenis: 'kupu', dims: ['warna', 'pola'], n: 6, min: 2, tag: 'is-has', pengecoh: ['is', 'pink', 'cute'] },
    { jenis: 'kucing', dims: ['ekor', 'telinga'], warnaTetap: 'orange', n: 4, min: 2, tag: 'is-has', pengecoh: ['is', 'orange'] },
    { jenis: 'payung', dims: ['warna', 'gagang'], n: 6, min: 2, tag: 'urutan', pengecoh: ['has', 'nice'] },
    { jenis: 'burung', dims: ['ekor', 'paruh'], warnaTetap: 'green', n: 4, min: 2, tag: 'is-has', pengecoh: ['is', 'green', 'cute'] }
  ]
};
window.L3 = {
  id: 'L3', latar: 'latar-rimba', musik: 'pulau', warga: 'mona', mode: 'rel',
  ronde: [
    { jenis: 'monyet', satwa: true, dims: ['bisa', 'makan'], n: 5, min: 2, tag: 'kebiasaan', pengecoh: ['like'] },
    { jenis: 'monyet', satwa: true, dims: ['bisa', 'makan'], n: 4, min: 2, tag: 'kebiasaan', pengecoh: ['is'] },
    { jenis: 'burung', satwa: true, dims: ['makan', 'tinggal'], n: 4, min: 2, tag: 'kebiasaan', pengecoh: ['like'] },
    { jenis: 'burung', satwa: true, dims: ['bisa', 'makan', 'tinggal'], n: 6, min: 2, tag: 'pembeda', pengecoh: ['like', 'live in'] }
  ]
};
window.LAB = {
  id: 'LAB', latar: 'latar-markas', musik: 'studio', warga: 'dara', mode: 'rel', lab: true,
  jenis: [
    { jenis: 'kupu', dims: ['warna', 'pola', 'antena'], n: 8, min: 3, pengecoh: ['is', 'cute'] },
    { jenis: 'kucing', dims: ['warna', 'ekor', 'telinga'], n: 8, min: 3, pengecoh: ['cute'] },
    { jenis: 'payung', dims: ['warna', 'pola', 'gagang'], n: 8, min: 3, pengecoh: ['nice'] },
    { jenis: 'layang', dims: ['warna', 'pola', 'tali'], n: 8, min: 3, pengecoh: ['cute'] }
  ]
};

/* L4 SUSUN: pilih 4 dari 8 kalimat, perkenalan harus di baris 1. tipe: perkenalan | pembeda | pendapat | keliru.
   Setiap poster dirancang supaya keempat kalimat benar diperlukan: tanpa perkenalan, satu barang lain (jenis berbeda) masih cocok. */
window.L4 = {
  id: 'L4', latar: 'latar-desa', musik: 'studio', warga: 'dara', mode: 'poster',
  poster: [
    {
      pemilik: 'Pak Dara', sasaran: { jenis: 'payung', warna: 'yellow', pola: 'dots', warnaPola: 'white', ukuran: 'small' },
      calon: [{ jenis: 'payung', warna: 'yellow', pola: 'dots', warnaPola: 'white', ukuran: 'big' }, { jenis: 'payung', warna: 'blue', pola: 'dots', warnaPola: 'white', ukuran: 'small' },
        { jenis: 'payung', warna: 'yellow', pola: 'stripes', warnaPola: 'white', ukuran: 'small' }, { jenis: 'bola', warna: 'yellow', pola: 'dots', warnaPola: 'white', ukuran: 'small' },
        { jenis: 'layang', warna: 'green', ukuran: 'small' }],
      kartu: [
        { kal: { pola: 'this', kata: 'umbrella' }, tipe: 'perkenalan' }, { kal: { pola: 'is', kata: 'yellow' }, tipe: 'pembeda' },
        { kal: { pola: 'has', sifat: 'white', bagian: 'dots' }, tipe: 'pembeda' }, { kal: { pola: 'is', kata: 'small' }, tipe: 'pembeda' },
        { kal: { pola: 'pendapat', kata: 'nice' }, tipe: 'pendapat', teks: 'It is very nice.' }, { kal: { pola: 'this', kata: 'ball' }, tipe: 'keliru' },
        { kal: { pola: 'is', kata: 'big' }, tipe: 'keliru' }, { kal: { pola: 'has', bagian: 'stripes' }, tipe: 'keliru' }
      ]
    },
    {
      pemilik: 'Mama Mona', sasaran: { jenis: 'kucing', warna: 'orange', pola: 'stripes', ekor: 'long' },
      calon: [{ jenis: 'kucing', warna: 'orange', pola: 'stripes', ekor: 'short' }, { jenis: 'kucing', warna: 'orange', pola: 'none', ekor: 'long' },
        { jenis: 'kucing', warna: 'black', pola: 'stripes', ekor: 'long' }, { jenis: 'burung', warna: 'orange', pola: 'stripes', warnaPola: 'yellow', ekor: 'long' },
        { jenis: 'payung', warna: 'blue' }],
      kartu: [
        { kal: { pola: 'this', kata: 'cat' }, tipe: 'perkenalan' }, { kal: { pola: 'is', kata: 'orange' }, tipe: 'pembeda' },
        { kal: { pola: 'has', bagian: 'stripes' }, tipe: 'pembeda' }, { kal: { pola: 'has', sifat: 'long', bagian: 'tail' }, tipe: 'pembeda' },
        { kal: { pola: 'pendapat', kata: 'cute' }, tipe: 'pendapat', teks: 'It is very cute.' }, { kal: { pola: 'has', sifat: 'short', bagian: 'tail' }, tipe: 'keliru' },
        { kal: { pola: 'this', kata: 'bird' }, tipe: 'keliru' }, { kal: { pola: 'is', kata: 'black' }, tipe: 'keliru' }
      ]
    },
    {
      pemilik: 'Tuki', sasaran: { jenis: 'layang', warna: 'green', pola: 'dots', warnaPola: 'yellow', ukuran: 'small' },
      calon: [{ jenis: 'layang', warna: 'green', pola: 'dots', warnaPola: 'yellow', ukuran: 'big' }, { jenis: 'layang', warna: 'red', pola: 'dots', warnaPola: 'yellow', ukuran: 'small' },
        { jenis: 'layang', warna: 'green', pola: 'dots', warnaPola: 'white', ukuran: 'small' }, { jenis: 'payung', warna: 'green', pola: 'dots', warnaPola: 'yellow', ukuran: 'small' },
        { jenis: 'bola', warna: 'blue' }],
      kartu: [
        { kal: { pola: 'this', kata: 'kite' }, tipe: 'perkenalan' }, { kal: { pola: 'is', kata: 'green' }, tipe: 'pembeda' },
        { kal: { pola: 'has', sifat: 'yellow', bagian: 'dots' }, tipe: 'pembeda' }, { kal: { pola: 'is', kata: 'small' }, tipe: 'pembeda' },
        { kal: { pola: 'pendapat', kata: 'lovely' }, tipe: 'pendapat', teks: 'It is lovely.' }, { kal: { pola: 'is', kata: 'big' }, tipe: 'keliru' },
        { kal: { pola: 'this', kata: 'umbrella' }, tipe: 'keliru' }, { kal: { pola: 'has', sifat: 'white', bagian: 'dots' }, tipe: 'keliru' }
      ]
    },
    {
      pemilik: 'Nek Penyu', sasaran: { jenis: 'bola', warna: 'blue', pola: 'stripes', warnaPola: 'white', ukuran: 'small' },
      calon: [{ jenis: 'bola', warna: 'blue', pola: 'stripes', warnaPola: 'white', ukuran: 'big' }, { jenis: 'bola', warna: 'red', pola: 'stripes', warnaPola: 'white', ukuran: 'small' },
        { jenis: 'bola', warna: 'blue', pola: 'stripes', warnaPola: 'yellow', ukuran: 'small' }, { jenis: 'payung', warna: 'blue', pola: 'stripes', warnaPola: 'white', ukuran: 'small' },
        { jenis: 'layang', warna: 'blue' }],
      kartu: [
        { kal: { pola: 'this', kata: 'ball' }, tipe: 'perkenalan' }, { kal: { pola: 'is', kata: 'blue' }, tipe: 'pembeda' },
        { kal: { pola: 'has', sifat: 'white', bagian: 'stripes' }, tipe: 'pembeda' }, { kal: { pola: 'is', kata: 'small' }, tipe: 'pembeda' },
        { kal: { pola: 'pendapat', kata: 'good' }, tipe: 'pendapat', teks: 'It is very good.' }, { kal: { pola: 'has', sifat: 'yellow', bagian: 'stripes' }, tipe: 'keliru' },
        { kal: { pola: 'this', kata: 'umbrella' }, tipe: 'keliru' }, { kal: { pola: 'is', kata: 'big' }, tipe: 'keliru' }
      ]
    }
  ]
};

/* L5 SUNTING: kartu pos Piko berisi tepat 3 kesalahan. {salah|benar|pengecoh} = kata yang salah, perbaikannya, dan satu pilihan lain.
   jenis: kapital, there (is/are), fakta (tidak sesuai gambar tempat), a-an, urutan (kata sifat sebelum benda), titik. */
window.L5 = {
  id: 'L5', latar: 'latar-pantai', musik: 'pulau', warga: 'penyu', mode: 'kartupos',
  kartu: [
    { tempat: 'latar-pantai', nama: 'Pantai Ajaib', teks: 'Come to the beach! {there|There|THERE} are many shells. The sea is {red|blue|black}. {There is|There are|There am} many rocks.', jenis: ['kapital', 'fakta', 'there'] },
    { tempat: 'latar-taman', nama: 'Taman Warna', teks: 'Visit the garden! There {is|are|am} many flowers. {the|The|THE} pond is small. There is {an|a|am} big mushroom.', jenis: ['there', 'kapital', 'a-an'] },
    { tempat: 'latar-padang', nama: 'Padang Kristal', teks: 'Come to the meadow! The grass is {purple|green|black}. There is a {waterfall tall|tall waterfall|tall waterfalls}. You can see a {volcano|volcano.|volcano?}', jenis: ['fakta', 'urutan', 'titik'] },
    { tempat: 'latar-rimba', nama: 'Rimba Satwa', teks: 'Visit the forest! There are {trees tall|tall trees|tall tree}. {monkeys|Monkeys|MONKEYS} live in the trees. There is {a|an|am} old cave.', jenis: ['urutan', 'kapital', 'a-an'] }
  ]
};

/* L6 TULIS: murid merancang bendanya sendiri. Ciri yang bisa diatur per jenis (sama dengan Kabut.DIM). */
window.L6 = {
  id: 'L6', latar: 'latar-badai', musik: 'badai', warga: null, mode: 'badai',
  jenis: ['kucing', 'burung', 'kupu', 'layang', 'payung', 'bola'],
  warna: ['red', 'blue', 'yellow', 'green', 'orange', 'purple', 'pink'],
  minCiri: 3, tiruan: 7
};
