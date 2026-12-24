/* Kabut: logika inti Piko dan Kabut Ungu (brief 7b). Tanpa DOM, jadi bisa diuji di Node (test/logic/kabut.js).
   - Benda = { jenis, warna, ukuran, pola, warnaPola, ekor, telinga, tali, gagang, paruh, antena, pita, bisa, makan, tinggal }.
   - Kalimat terstruktur = { pola: 'is'|'has'|'can'|'likes'|'lives'|'this'|'pendapat', kata, sifat, bagian }.
   - periksaRel(kata[]): kata-kata yang dirakit murid sesudah "It" -> { kal } atau { kode } (kode miskonsepsi brief bagian 8).
   - cocok(kalimat, benda): benar/salah; null untuk pendapat (tidak menyaring apa pun).
   - nilai(kalimat, sasaran, calon): 'baik' | 'umum' | 'pendapat' | 'keliru' (sasaran ikut terhembus).
   - buatRonde (L1), buatRondeUmum (L2, L3, Lab), tiruanBadai (L6), kalimatMinimum (solver). */
(function (root) {
  var WARNA = ['red', 'blue', 'yellow', 'green', 'orange', 'purple', 'pink', 'brown', 'black', 'white'];
  var UKURAN = ['big', 'small'];
  var PANJANG = ['long', 'short'];
  var PENDAPAT = ['cute', 'nice', 'beautiful', 'good', 'lovely'];
  var KERJA = ['climb', 'swim', 'jump', 'fly', 'run fast', 'sing'];
  var MAKANAN = ['bananas', 'fish', 'leaves', 'seeds', 'carrots'];
  var RUMAH = ['a tree', 'a cave', 'the river', 'a nest'];
  var JENIS_EN = { kite: 'layang', umbrella: 'payung', ball: 'bola', butterfly: 'kupu', cat: 'kucing', bird: 'burung', monkey: 'monyet' };
  var EN_JENIS = {}; Object.keys(JENIS_EN).forEach(function (k) { EN_JENIS[JENIS_EN[k]] = k; });
  /* nilai bawaan tiap jenis (sama dengan cara Seni menggambar bila ciri tidak diisi) */
  var BAWAAN = {
    kupu: { warna: 'blue', ukuran: 'big', pola: 'none', antena: 'long' },
    layang: { warna: 'red', ukuran: 'big', pola: 'none', tali: 'long', pita: 'yes' },
    bola: { warna: 'red', ukuran: 'big', pola: 'none' },
    payung: { warna: 'yellow', ukuran: 'big', pola: 'none', gagang: 'short' },
    kucing: { warna: 'orange', ukuran: 'big', pola: 'none', ekor: 'long', telinga: 'small' },
    burung: { warna: 'green', ukuran: 'big', pola: 'none', ekor: 'short', paruh: 'small' },
    monyet: { warna: 'brown', ukuran: 'big' }
  };
  /* bagian (kata Inggris) -> ciri benda, jenis yang punya bagian itu, dan sifat yang boleh dipakai */
  var BAGIAN = {
    wings: { ciri: 'warna', jenis: ['kupu'], sifat: WARNA }, dots: { ciri: 'pola', sifat: WARNA }, spots: { ciri: 'pola', sifat: WARNA },
    stripes: { ciri: 'pola', sifat: WARNA }, tail: { ciri: 'ekor', jenis: ['kucing', 'burung'], sifat: PANJANG, a: true },
    string: { ciri: 'tali', jenis: ['layang'], sifat: PANJANG, a: true }, handle: { ciri: 'gagang', jenis: ['payung'], sifat: PANJANG, a: true },
    antennae: { ciri: 'antena', jenis: ['kupu'], sifat: PANJANG }, ears: { ciri: 'telinga', jenis: ['kucing'], sifat: UKURAN },
    beak: { ciri: 'paruh', jenis: ['burung'], sifat: UKURAN, a: true }
  };
  /* ciri yang bisa ditulis per jenis (dimensi generator) dan nilainya */
  var DIM = {
    kupu: ['warna', 'pola', 'antena'], layang: ['warna', 'pola', 'tali'], payung: ['warna', 'pola', 'gagang'], bola: ['warna', 'pola', 'ukuran'],
    kucing: ['warna', 'pola', 'ekor', 'telinga'], burung: ['warna', 'ekor', 'paruh'],
    monyet: ['bisa', 'makan', 'tinggal'], burungSatwa: ['bisa', 'makan', 'tinggal']
  };
  var NILAI = {
    warna: ['red', 'blue', 'yellow', 'green', 'orange', 'purple', 'pink'], pola: ['none', 'dots', 'stripes'], warnaPola: ['yellow', 'white'],
    antena: PANJANG, tali: PANJANG, gagang: PANJANG, ekor: PANJANG, telinga: UKURAN, paruh: UKURAN, ukuran: UKURAN
  };
  /* satwa L3: kemampuan, makanan, dan tempat tinggal yang masuk akal (isi akurat, brief 5) */
  var SATWA = {
    monyet: { bisa: ['climb', 'swim', 'jump'], makan: ['bananas', 'leaves', 'seeds'], tinggal: ['a tree'] },
    burung: { bisa: ['fly', 'sing', 'swim'], makan: ['seeds', 'fish', 'bananas'], tinggal: ['a nest', 'a tree'] }
  };
  function lengkap(b) {
    var o = {}, d = BAWAAN[b.jenis] || {}, k;
    for (k in d) o[k] = d[k];
    for (k in b) if (b[k] != null) o[k] = b[k];
    if (o.pola === 'spots') o.pola = 'dots';
    return o;
  }
  function kelas(w) {
    if (w === 'is' || w === 'has' || w === 'can' || w === 'likes' || w === 'like' || w === 'lives in' || w === 'live in' || w === 'this is my') return 'kerja';
    if (WARNA.indexOf(w) >= 0 || UKURAN.indexOf(w) >= 0 || PANJANG.indexOf(w) >= 0) return 'sifat';
    if (BAGIAN[w]) return 'bagian';
    if (PENDAPAT.indexOf(w) >= 0) return 'pendapat';
    if (KERJA.indexOf(w) >= 0) return 'aksi';
    if (MAKANAN.indexOf(w) >= 0) return 'makanan';
    if (RUMAH.indexOf(w) >= 0) return 'rumah';
    if (JENIS_EN[w]) return 'benda';
    return 'lain';
  }
  /* kata-kata sesudah "It" -> kalimat atau kode kesalahan */
  function periksaRel(t) {
    if (!t || !t.length) return { kode: 'kosong' };
    var v = t[0], r = t.slice(1), k0 = r.map(kelas);
    if (v === 'is') {
      if (r.length === 1) {
        if (WARNA.indexOf(r[0]) >= 0 || UKURAN.indexOf(r[0]) >= 0) return { kal: { pola: 'is', kata: r[0] } };
        if (k0[0] === 'pendapat') return { kal: { pola: 'pendapat', kata: r[0] } };
        if (k0[0] === 'bagian') return { kode: BAGIAN[r[0]].ciri === 'pola' ? 'is-pola' : 'is-bagian' };
        if (PANJANG.indexOf(r[0]) >= 0) return { kode: 'is-panjang' };
        if (k0[0] === 'aksi') return { kode: 'is-kerja' };
        return { kode: 'susunan' };
      }
      /* pola (dots, stripes) adalah sesuatu yang dimiliki: pesan khusus is-pola */
      if (r.length === 2 && k0[1] === 'bagian') return { kode: BAGIAN[r[1]].ciri === 'pola' ? 'is-pola' : 'is-bagian' };
      if (r.length === 2 && k0[0] === 'bagian') return { kode: BAGIAN[r[0]].ciri === 'pola' ? 'is-pola' : 'is-bagian' };
      return { kode: 'susunan' };
    }
    if (v === 'has') {
      if (r.length === 1 && k0[0] === 'bagian') return { kal: { pola: 'has', bagian: r[0] } };
      if (r.length === 1 && k0[0] === 'sifat') return { kode: 'has-sifat' };
      if (r.length === 2 && k0[0] === 'sifat' && k0[1] === 'bagian') {
        if (BAGIAN[r[1]].sifat.indexOf(r[0]) < 0) return { kode: 'sifat-bagian' };
        return { kal: { pola: 'has', sifat: r[0], bagian: r[1] } };
      }
      if (r.length === 2 && k0[0] === 'bagian' && k0[1] === 'sifat') return { kode: 'urutan' };
      if (r.length === 1 && k0[0] === 'aksi') return { kode: 'has-kerja' };
      return { kode: 'susunan' };
    }
    if (v === 'can') {
      if (r.length === 1 && k0[0] === 'aksi') return { kal: { pola: 'can', kata: r[0] } };
      return { kode: 'susunan' };
    }
    if (v === 'likes' || v === 'like') {
      if (r.length === 1 && k0[0] === 'makanan') return v === 'like' ? { kode: 's-orang3' } : { kal: { pola: 'likes', kata: r[0] } };
      return { kode: 'susunan' };
    }
    if (v === 'lives in' || v === 'live in') {
      if (r.length === 1 && k0[0] === 'rumah') return v === 'live in' ? { kode: 's-orang3' } : { kal: { pola: 'lives', kata: r[0] } };
      return { kode: 'susunan' };
    }
    if (k0.length === 0 && kelas(v) !== 'kerja') return { kode: 'tanpa-kerja' };
    return { kode: 'susunan' };
  }
  function cocok(kal, benda) {
    var b = lengkap(benda);
    if (!kal || kal.pola === 'pendapat' || PENDAPAT.indexOf(kal.kata) >= 0) return null;
    if (kal.pola === 'is') {
      if (WARNA.indexOf(kal.kata) >= 0) return b.warna === kal.kata;
      if (UKURAN.indexOf(kal.kata) >= 0) return b.ukuran === kal.kata;
      return false;
    }
    if (kal.pola === 'has') {
      var bg = BAGIAN[kal.bagian];
      if (!bg) return false;
      if (bg.jenis && bg.jenis.indexOf(b.jenis) < 0) return false;
      if (bg.ciri === 'pola') {
        var p = kal.bagian === 'spots' ? 'dots' : kal.bagian;
        return b.pola === p && (!kal.sifat || b.warnaPola === kal.sifat);
      }
      if (bg.ciri === 'warna') return !kal.sifat || b.warna === kal.sifat;
      return !kal.sifat || b[bg.ciri] === kal.sifat;
    }
    if (kal.pola === 'can') return b.bisa === kal.kata;
    if (kal.pola === 'likes') return b.makan === kal.kata;
    if (kal.pola === 'lives') return b.tinggal === kal.kata;
    if (kal.pola === 'this') return b.jenis === JENIS_EN[kal.kata];
    return false;
  }
  function saring(kalimat, calon) {
    return calon.filter(function (b) { return kalimat.every(function (k) { return cocok(k, b) !== false; }); });
  }
  function nilai(kal, sasaran, calon) {
    var c = cocok(kal, sasaran);
    if (c === null) return 'pendapat';
    if (!c) return 'keliru';
    var buang = calon.filter(function (b) { return cocok(kal, b) === false; }).length;
    return buang ? 'baik' : 'umum';
  }
  function teks(kal) {
    switch (kal.pola) {
      case 'is': case 'pendapat': return 'It is ' + kal.kata + '.';
      case 'can': return 'It can ' + kal.kata + '.';
      case 'likes': return 'It likes ' + kal.kata + '.';
      case 'lives': return 'It lives in ' + kal.kata + '.';
      case 'this': return 'This is my ' + kal.kata + '.';
    }
    var bg = BAGIAN[kal.bagian] || {};
    return 'It has ' + (bg.a ? 'a ' : '') + (kal.sifat ? kal.sifat + ' ' : '') + kal.bagian + '.';
  }
  /* teks rel apa adanya (termasuk yang salah), untuk pratinjau */
  function teksRel(t) { return 'It ' + t.join(' '); }
  function sama(a, b) {
    var x = lengkap(a), y = lengkap(b), k;
    for (k in x) if (x[k] !== y[k]) return false;
    for (k in y) if (x[k] !== y[k]) return false;
    return true;
  }
  /* semua kalimat yang bisa ditulis untuk dimensi suatu jenis (dasar solver) */
  function kalimatDim(jenis, dims) {
    var out = [];
    dims.forEach(function (d) {
      if (d === 'warna') NILAI.warna.forEach(function (w) { out.push({ pola: 'is', kata: w }); if (jenis === 'kupu') out.push({ pola: 'has', sifat: w, bagian: 'wings' }); });
      else if (d === 'ukuran') UKURAN.forEach(function (w) { out.push({ pola: 'is', kata: w }); });
      else if (d === 'pola') ['dots', 'stripes'].forEach(function (p) { out.push({ pola: 'has', bagian: p }); NILAI.warnaPola.forEach(function (w) { out.push({ pola: 'has', sifat: w, bagian: p }); }); });
      else if (d === 'bisa') KERJA.forEach(function (w) { out.push({ pola: 'can', kata: w }); });
      else if (d === 'makan') MAKANAN.forEach(function (w) { out.push({ pola: 'likes', kata: w }); });
      else if (d === 'tinggal') RUMAH.forEach(function (w) { out.push({ pola: 'lives', kata: w }); });
      else {
        var bagian = Object.keys(BAGIAN).filter(function (k) { return BAGIAN[k].ciri === d; })[0];
        if (bagian) BAGIAN[bagian].sifat.forEach(function (w) { out.push({ pola: 'has', sifat: w, bagian: bagian }); });
      }
    });
    return out;
  }
  /* jumlah kalimat terkecil (dari daftar kalimat yang bisa ditulis) yang menyisakan tepat sasaran; Infinity bila tidak bisa */
  function kalimatMinimum(sasaran, calon, kalimatBisa, maks) {
    var benar = kalimatBisa.filter(function (k) { return cocok(k, sasaran) === true; });
    maks = maks || 3;
    function cari(mulai, dipakai, sisa) {
      if (sisa.length === 1) return dipakai;
      if (dipakai >= maks) return Infinity;
      var terbaik = Infinity;
      for (var i = mulai; i < benar.length; i++) {
        var s2 = sisa.filter(function (b) { return cocok(benar[i], b) !== false; });
        if (s2.length < sisa.length) terbaik = Math.min(terbaik, cari(i + 1, dipakai + 1, s2));
      }
      return terbaik;
    }
    return cari(0, 0, calon);
  }
  function acak(rnd, a) { return a[Math.floor(rnd() * a.length)]; }
  function kocok(rnd, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* L1 (lihat config/l1.js) */
  function buatRonde(spec, rnd) {
    rnd = rnd || Math.random;
    var palet = (spec.warna || WARNA).slice(), n = spec.n || 5, calon = [], sasaran, kristal = [];
    if (spec.jenisSoal === 'ukuran') {
      var uk = acak(rnd, UKURAN), lawan = uk === 'big' ? 'small' : 'big', w = acak(rnd, palet);
      sasaran = { jenis: spec.jenis, warna: w, ukuran: uk };
      calon.push({ jenis: spec.jenis, warna: w, ukuran: lawan });
      kocok(rnd, palet.filter(function (x) { return x !== w; })).slice(0, n - 2).forEach(function (x) { calon.push({ jenis: spec.jenis, warna: x, ukuran: lawan }); });
      kristal = [w, uk, lawan].concat(kocok(rnd, palet.filter(function (x) { return x !== w; })).slice(0, Math.max(0, (spec.nKristal || 4) - 3)));
    } else {
      var semua = kocok(rnd, palet).slice(0, n);
      sasaran = { jenis: spec.jenis, warna: semua[0], ukuran: 'big' };
      semua.slice(1).forEach(function (x) { calon.push({ jenis: spec.jenis, warna: x, ukuran: 'big' }); });
      kristal = [semua[0]].concat(kocok(rnd, semua.slice(1)).slice(0, Math.max(0, (spec.nKristal || 4) - 1)));
    }
    if (spec.pola) { sasaran.pola = spec.pola; sasaran.warnaPola = 'white'; calon.forEach(function (b) { b.pola = spec.pola; b.warnaPola = 'white'; }); }
    calon.push(sasaran);
    kristal = kocok(rnd, kristal);
    if (spec.pendapat) kristal.push(acak(rnd, ['cute', 'nice', 'beautiful']));
    var bisa = kristal.map(function (k) { return { pola: PENDAPAT.indexOf(k) >= 0 ? 'pendapat' : 'is', kata: k }; });
    return { sasaran: sasaran, calon: kocok(rnd, calon), kristal: kristal, minimum: kalimatMinimum(sasaran, calon, bisa) };
  }

  /* ---------- generator umum (L2, L3, Lab) ---------- */
  function nilaiDim(jenisAsli, satwa, d) {
    if (satwa) return SATWA[jenisAsli][d];
    return NILAI[d];
  }
  function acakBenda(spec, rnd, dims) {
    var b = { jenis: spec.jenis };
    dims.forEach(function (d) {
      b[d] = acak(rnd, nilaiDim(spec.jenis, spec.satwa, d));
      if (d === 'pola' && b.pola !== 'none') b.warnaPola = acak(rnd, NILAI.warnaPola);
    });
    if (spec.warnaTetap) b.warna = spec.warnaTetap;
    return b;
  }
  /* ubah sasaran pada 1-2 dimensi */
  function varian(spec, rnd, dims, sasaran) {
    var b = {}, k;
    for (k in sasaran) b[k] = sasaran[k];
    var ubah = kocok(rnd, dims).slice(0, rnd() < 0.55 ? 1 : 2);
    ubah.forEach(function (d) {
      var pil = nilaiDim(spec.jenis, spec.satwa, d).filter(function (x) { return x !== sasaran[d]; });
      if (d === 'pola' && sasaran.pola !== 'none' && rnd() < 0.4) { b.warnaPola = sasaran.warnaPola === 'yellow' ? 'white' : 'yellow'; return; }
      b[d] = acak(rnd, pil);
      if (d === 'pola') { if (b.pola === 'none') delete b.warnaPola; else b.warnaPola = b.warnaPola || acak(rnd, NILAI.warnaPola); }
    });
    return b;
  }
  /* kata-kata di baki: semua kata untuk kalimat yang benar tentang sasaran + pengecoh tata bahasa (spec.pengecoh)
     + maksimal 2 pengecoh isi: ciri milik bayangan lain yang tidak dimiliki sasaran (supaya murid harus mengamati dan memilih ciri pembeda) */
  function kataBaki(spec, sasaran, dims, rnd, calon) {
    var kata = [];
    function tambah(w) { if (w && kata.indexOf(w) < 0) kata.push(w); }
    dims.forEach(function (d) {
      var v = sasaran[d];
      if (d === 'warna') { tambah(spec.jenis === 'kupu' ? 'has' : 'is'); tambah(v); if (spec.jenis === 'kupu') tambah('wings'); }
      else if (d === 'ukuran') { tambah('is'); tambah(v); }
      else if (d === 'pola') { tambah('has'); if (v !== 'none') { tambah(v); tambah(sasaran.warnaPola); } }
      else if (d === 'bisa') { tambah('can'); tambah(v); }
      else if (d === 'makan') { tambah('likes'); tambah(v); }
      else if (d === 'tinggal') { tambah('lives in'); tambah(v); }
      else { var bg = Object.keys(BAGIAN).filter(function (k) { return BAGIAN[k].ciri === d; })[0]; tambah('has'); tambah(v); tambah(bg); }
    });
    (spec.pengecoh || []).forEach(tambah);
    if (calon) {
      var milik = {}, lk = lengkap(sasaran), k2, isi = [];
      for (k2 in lk) milik[lk[k2]] = 1;
      kocok(rnd, dims).forEach(function (d) {
        var lain = [];
        calon.forEach(function (c) { (d === 'pola' ? [c.pola, c.warnaPola] : [c[d]]).forEach(function (v) { if (v && v !== 'none' && !milik[v] && kata.indexOf(v) < 0 && lain.indexOf(v) < 0) lain.push(v); }); });
        if (lain.length && isi.length < 2) isi.push(acak(rnd, lain));
      });
      isi.forEach(tambah);
    }
    return kata;
  }
  /* banyaknya benda berbeda yang bisa dibuat dari dims (pola: polos, atau 2 pola x 2 warna pola) */
  function banyakBenda(spec, dims) {
    return dims.reduce(function (a, d) { return a * (d === 'pola' ? 1 + (NILAI.pola.length - 1) * NILAI.warnaPola.length : nilaiDim(spec.jenis, spec.satwa, d).length); }, 1);
  }
  function buatRondeUmum(spec, rnd) {
    rnd = rnd || Math.random;
    var dims = spec.dims || DIM[spec.satwa ? spec.jenis === 'burung' ? 'burungSatwa' : spec.jenis : spec.jenis];
    /* tingkat penopang menambah satu bayangan; jumlahnya tidak boleh melebihi benda berbeda yang mungkin (kucing ekor x telinga = 4) */
    var n = Math.min(spec.n || 6, banyakBenda(spec, dims)), min = spec.min || 2, terakhir = null;
    for (var coba = 0; coba < 400; coba++) {
      var sasaran = acakBenda(spec, rnd, dims), calon = [sasaran], gagal = 0;
      while (calon.length < n && gagal < 60) {
        var v = varian(spec, rnd, dims, sasaran);
        if (calon.some(function (c) { return sama(c, v); })) { gagal++; continue; }
        calon.push(v);
      }
      if (calon.length < n) continue;
      var bisa = kalimatDim(spec.jenis, dims), m = kalimatMinimum(sasaran, calon, bisa, 3);
      terakhir = { sasaran: sasaran, calon: kocok(rnd, calon), minimum: m };
      if (m === min) {
        terakhir.kristal = kataBaki(spec, sasaran, dims, rnd, spec.lab ? null : calon);
        return terakhir;
      }
    }
    terakhir.kristal = kataBaki(spec, terakhir.sasaran, dims, rnd, spec.lab ? null : terakhir.calon);
    return terakhir;
  }

  /* rancangan L6 dari simpanan: nilai yang tidak dikenal diganti nilai bawaan; null bila jenisnya tidak dikenal */
  function desainSah(d) {
    if (!d || !BAWAAN[d.jenis] || d.jenis === 'monyet') return null;
    var o = { jenis: d.jenis }, a = lengkap({ jenis: d.jenis });
    ['warna', 'ukuran'].concat(DIM[d.jenis]).forEach(function (k) { o[k] = NILAI[k].indexOf(d[k]) >= 0 ? d[k] : NILAI[k].indexOf(a[k]) >= 0 ? a[k] : NILAI[k][0]; });
    if (o.pola && o.pola !== 'none') o.warnaPola = NILAI.warnaPola.indexOf(d.warnaPola) >= 0 ? d.warnaPola : NILAI.warnaPola[0];
    return o;
  }

  /* ---------- L6: tiruan badai, masing-masing beda tepat satu ciri dari benda murid ---------- */
  function tiruanBadai(desain, rnd, n) {
    rnd = rnd || Math.random; n = n || 7;
    var dims = DIM[desain.jenis].concat(desain.jenis === 'bola' ? [] : ['ukuran']), out = [], asli = lengkap(desain), coba = 0;
    while (out.length < n && coba < 500) {
      coba++;
      var d = dims[out.length % dims.length], b = {}, k;
      if (coba > 50) d = acak(rnd, dims);
      for (k in asli) b[k] = asli[k];
      if (d === 'pola') {
        /* benda polos: tiruan tidak boleh diberi pola (murid tidak bisa menulis "tidak bertitik"); kucing: warna pola tidak tampak */
        if (asli.pola === 'none') continue;
        if (rnd() < 0.5 && asli.jenis !== 'kucing') b.warnaPola = asli.warnaPola === 'yellow' ? 'white' : 'yellow';
        else b.pola = asli.pola === 'dots' ? 'stripes' : 'dots';
      } else {
        b[d] = acak(rnd, NILAI[d].filter(function (x) { return x !== asli[d]; }));
      }
      if (sama(b, asli) || out.some(function (x) { return sama(x, b); })) continue;
      out.push(b);
    }
    return out;
  }

  var Kabut = {
    WARNA: WARNA, UKURAN: UKURAN, PANJANG: PANJANG, PENDAPAT: PENDAPAT, KERJA: KERJA, MAKANAN: MAKANAN, RUMAH: RUMAH,
    JENIS_EN: JENIS_EN, EN_JENIS: EN_JENIS, BAWAAN: BAWAAN, BAGIAN: BAGIAN, DIM: DIM, NILAI: NILAI, SATWA: SATWA,
    lengkap: lengkap, kelas: kelas, periksaRel: periksaRel, cocok: cocok, saring: saring, nilai: nilai, teks: teks, teksRel: teksRel,
    sama: sama, kalimatDim: kalimatDim, kalimatMinimum: kalimatMinimum, buatRonde: buatRonde, buatRondeUmum: buatRondeUmum, desainSah: desainSah, tiruanBadai: tiruanBadai
  };
  root.Kabut = Kabut;
  if (typeof module !== 'undefined') module.exports = Kabut;
})(typeof window !== 'undefined' ? window : globalThis);
