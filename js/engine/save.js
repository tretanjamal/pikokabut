/* Save: progres di localStorage (try/catch); tetap jalan bila penyimpanan diblokir.
   Kerangka dari Teater Kaus Kaki (478; asal Kafe Cilik 483): data dibersihkan saat dimuat supaya simpanan lama atau rusak tidak membuat gim macet.
   Disesuaikan untuk Piko dan Kabut Ungu: wilayah, Kristal, tingkat adaptif per tag (brief 6c), tag keterampilan brief bagian 2,
   dan potongan warna pulau yang sudah pulih. Tidak ada data pribadi. */
(function (root) {
  var KEY = 'pikoKabutUngu.save.v1';
  var memory = null;
  var SETEL = { senyap: false, musik: true, efek: true, suara: true, bacakan: true, santai: false, kurangi: false, arti: true };
  var TAG = ['sifat', 'is-has', 'urutan', 'kebiasaan', 'pembeda', 'struktur', 'tempat', 'sunting'];
  /* ambang "Dikuasai" per tag: [rasio benar coba pertama, minimal kesempatan] */
  var AMBANG = { sifat: [0.8, 5], 'is-has': [0.8, 8], urutan: [0.8, 6], kebiasaan: [0.8, 6], pembeda: [0.75, 6], struktur: [0.8, 4], tempat: [0.8, 4], sunting: [0.8, 6] };
  function fresh() {
    var s = {}, k, t = {};
    for (k in SETEL) s[k] = SETEL[k];
    TAG.forEach(function (n) { t[n] = 1; });
    return {
      settings: s,
      hook: false,          // hook L1 (dipandu tangan penunjuk) sudah dimainkan
      pembuka: false,       // video pembuka sudah diputar
      kristal: 0,           // Kristal Kata yang terkumpul (hadiah)
      level: {},            // id -> { selesai, bintang, petunjuk3, detik, main, santai }
      tingkat: t,           // tingkat penopang 1-3 per tag
      keterampilan: {},     // tag -> { kesempatan, benarAwal, salah, ulang, ulangBenar }
      miskonsepsi: {},      // kode -> jumlah
      teksL6: [],           // teks deskripsi murid di L6 (untuk Galeri dan guru; tanpa data pribadi)
      desainL6: null,       // benda rancangan murid di L6
      kalimat: { ronde: 0, pakai: 0, min: 0 }, // ketepatan deskripsi L1-L3: kalimat terkirim vs minimum
      detik: 0
    };
  }
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  function angka(v) { return typeof v === 'number' && isFinite(v) && v >= 0; }
  function clean(d) {
    var f = fresh(), k;
    if (!isObj(d)) return f;
    if (!isObj(d.settings)) d.settings = f.settings;
    for (k in f.settings) if (typeof d.settings[k] !== 'boolean') d.settings[k] = f.settings[k];
    for (k in d.settings) if (!(k in f.settings)) delete d.settings[k];
    ['hook', 'pembuka'].forEach(function (n) { if (typeof d[n] !== 'boolean') d[n] = false; });
    ['kristal', 'detik'].forEach(function (n) { if (!angka(d[n])) d[n] = 0; d[n] = Math.round(d[n]); });
    if (!isObj(d.tingkat)) d.tingkat = f.tingkat;
    TAG.forEach(function (n) { var v = d.tingkat[n]; d.tingkat[n] = angka(v) && v >= 1 && v <= 3 ? Math.round(v) : 1; });
    Object.keys(d.tingkat).forEach(function (n) { if (TAG.indexOf(n) < 0) delete d.tingkat[n]; });
    ['level', 'keterampilan', 'miskonsepsi'].forEach(function (n) { if (!isObj(d[n])) d[n] = {}; });
    Object.keys(d.level).forEach(function (n) {
      var v = d.level[n];
      if (!/^L[1-6]$/.test(n) || !isObj(v) || !angka(v.bintang) || typeof v.selesai !== 'boolean') { delete d.level[n]; return; }
      v.bintang = Math.min(3, Math.round(v.bintang));
      ['petunjuk3', 'detik', 'main'].forEach(function (k2) { v[k2] = angka(v[k2]) ? Math.round(v[k2]) : 0; });
      v.santai = v.santai === true;
    });
    Object.keys(d.keterampilan).forEach(function (t) {
      var v = d.keterampilan[t];
      if (TAG.indexOf(t) < 0 || !isObj(v) || !angka(v.kesempatan) || !angka(v.benarAwal) || !angka(v.salah)) { delete d.keterampilan[t]; return; }
      ['ulang', 'ulangBenar', 'petunjuk'].forEach(function (k) { if (!angka(v[k])) v[k] = 0; });
    });
    if (!isObj(d.kalimat)) d.kalimat = f.kalimat;
    ['ronde', 'pakai', 'min'].forEach(function (k) { if (!angka(d.kalimat[k])) d.kalimat[k] = 0; });
    if (!Array.isArray(d.teksL6)) d.teksL6 = [];
    d.teksL6 = d.teksL6.filter(function (x) { return typeof x === 'string'; }).slice(0, 12).map(function (x) { return x.replace(/[<>]/g, '').slice(0, 60); });
    if (!isObj(d.desainL6) || typeof d.desainL6.jenis !== 'string' || !/^(kucing|burung|kupu|layang|payung|bola)$/.test(d.desainL6.jenis)) d.desainL6 = null;
    else Object.keys(d.desainL6).forEach(function (k) { if (typeof d.desainL6[k] !== 'string' || !/^[a-z]{1,10}$/.test(d.desainL6[k])) delete d.desainL6[k]; });
    Object.keys(d.miskonsepsi).forEach(function (t) { if (!angka(d.miskonsepsi[t]) || !/^[a-z0-9-]{1,24}$/.test(t)) delete d.miskonsepsi[t]; });
    return d;
  }
  function slot(tag) { return Save.data.keterampilan[tag] || (Save.data.keterampilan[tag] = { kesempatan: 0, benarAwal: 0, salah: 0, ulang: 0, ulangBenar: 0, petunjuk: 0 }); }

  var Save = {
    data: fresh(),
    TAG: TAG, AMBANG: AMBANG,
    load: function () {
      try {
        var raw = root.localStorage.getItem(KEY);
        if (raw) Save.data = clean(JSON.parse(raw));
      } catch (e) { Save.data = memory || fresh(); }
    },
    save: function () {
      memory = Save.data;
      try { root.localStorage.setItem(KEY, JSON.stringify(Save.data)); } catch (e) { /* diblokir: abaikan */ }
    },
    clean: clean,
    catat: function (tag, langsung) { var s = slot(tag); s.kesempatan++; if (langsung) s.benarAwal++; },
    catatSalah: function (tag) { slot(tag).salah++; },
    catatPetunjuk: function (tag) { slot(tag).petunjuk++; },
    catatKalimat: function (pakai, min) { var k = Save.data.kalimat; k.ronde++; k.pakai += pakai; k.min += min; },
    catatUlang: function (tag, benar) { var s = slot(tag); s.ulang++; if (benar) s.ulangBenar++; },
    catatMis: function (kode) { if (kode) Save.data.miskonsepsi[kode] = (Save.data.miskonsepsi[kode] || 0) + 1; },
    status: function (tag) {
      var s = Save.data.keterampilan[tag], a = AMBANG[tag] || [0.8, 5];
      if (!s || !s.kesempatan) return 'belum';
      var r = s.benarAwal / s.kesempatan;
      if (r >= a[0] && s.kesempatan >= a[1]) return 'dikuasai';
      return r >= 0.5 || s.kesempatan < 2 ? 'berkembang' : 'latihan';
    },
    selesai: function (id) { var l = Save.data.level[id]; return !!(l && l.selesai); },
    catatLevel: function (id, isi) {
      var lama = Save.data.level[id] || { selesai: false, bintang: 0, petunjuk3: 0, detik: 0, main: 0 };
      Save.data.level[id] = {
        selesai: lama.selesai || !!isi.selesai, bintang: Math.max(lama.bintang, isi.bintang || 0),
        petunjuk3: isi.petunjuk3 || 0, detik: isi.detik || 0, main: (lama.main || 0) + 1, santai: !!isi.santai
      };
      Save.save();
    },
    tingkat: function (tag) { var t = Save.data.tingkat[tag] || 1; return Save.data.settings.santai ? Math.min(2, t) : t; },
    aturTingkat: function (tag, t) { Save.data.tingkat[tag] = Math.max(1, Math.min(3, t)); },
    /* Murid baru di perangkat yang sama: progres dihapus, pengaturan tetap */
    newStudent: function () { var s = Save.data.settings; Save.data = fresh(); Save.data.settings = s; Save.save(); }
  };
  root.Save = Save;
  if (typeof module !== 'undefined') module.exports = Save;
})(typeof window !== 'undefined' ? window : globalThis);
