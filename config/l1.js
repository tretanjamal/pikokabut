/* L1 Padang Kristal: SEBUT (brief 6 dan 6b). Satu ketukan Kristal Kata = satu kalimat "It is ___.".
   Ronde 1 adalah hook yang tetap (dipandu tangan penunjuk); ronde lain dibangkitkan Kabut.buatRonde dengan batas bintang 3 = 1 kalimat.
   jenisSoal 'ukuran': hanya sasaran yang berukuran itu, dan satu bayangan berwarna sama dengan sasaran (warna saja tidak cukup).
   tingkat (adaptif tag sifat): 1 = n dan nKristal apa adanya, 2 = +1 bayangan, 3 = +1 bayangan dan +1 kristal. */
window.L1 = {
  id: 'L1', latar: 'latar-padang', musik: 'pulau', warga: 'tuki',
  hook: {
    jenis: 'layang', jenisSoal: 'warna',
    sasaran: { jenis: 'layang', warna: 'red', ukuran: 'big' },
    calon: ['blue', 'yellow', 'green', 'purple', 'orange'],
    kristal: ['blue', 'red', 'yellow', 'green']
  },
  ronde: [
    { jenis: 'bola', jenisSoal: 'warna', n: 5, nKristal: 4, pola: 'stripes', tag: 'sifat' },
    { jenis: 'payung', jenisSoal: 'warna', n: 6, nKristal: 5, pendapat: true, warna: ['purple', 'pink', 'blue', 'yellow', 'orange', 'green', 'red'], tag: 'sifat' },
    { jenis: 'bola', jenisSoal: 'ukuran', n: 5, nKristal: 4, tag: 'pembeda' },
    { jenis: 'kupu', jenisSoal: 'ukuran', n: 5, nKristal: 4, pendapat: true, tag: 'pembeda' }
  ]
};
