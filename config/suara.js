/* Suara lewat speechSynthesis (pola Teater Kaus Kaki 478). Ubah angkanya di sini bila kurang pas.
   jenis: p pria, w wanita; pitch: nada bila suaranya sejenis, pitchLain: bila perangkat hanya punya suara lawan jenis; rate: kecepatan.
   narasi = arahan dan ucapan Piko berbahasa Indonesia (id-ID); kalimat = kalimat deskripsi bahasa Inggris (en-US), sengaja pelan. */
window.SUARA = {
  namaPria: /david|mark|guy|james|george|daniel|fred|ryan|andrew|brian|christopher|eric|roger|steffan|thomas|andika|ardi|\bmale\b|pria|laki/i,
  narasi: { jenis: 'w', pitch: 1.12, pitchLain: 1.15, rate: 0.98 },
  tokoh: {
    piko: { jenis: 'w', pitch: 1.15, pitchLain: 1.18, rate: 1.0 },
    kalimat: { jenis: 'w', pitch: 1.05, pitchLain: 1.08, rate: 0.85 }
  },
  nama: { piko: 'Piko', kalimat: 'Kalimat' }
};
