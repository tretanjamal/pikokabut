/* L6 Badai Kata: TULIS (brief 6b). Tiga tahap:
   1. Rancang: murid memilih jenis dan ciri bendanya sendiri.
   2. Tulis: Buku Ajaib. Kalimat pertama wajib perkenalan (This is my ...), lalu minimal 3 ciri. Tata bahasa diperiksa
      Kabut.periksaRel; kalimat yang tidak sesuai bendanya sendiri ditolak dengan lembut.
   3. Baca: badai membuat 7 tiruan (Kabut.tiruanBadai, masing-masing beda satu ciri). Piko membacakan teks kalimat demi kalimat
      dan tiruan yang tidak cocok terhembus. Masih ada tiruan: murid menambah kalimat. Semua terhembus: badai pecah, video pulih.
   Teks murid disimpan (Save.data.teksL6) untuk layar hasil dan Galeri. */
(function () {
  var st = null;
  function $(id) { return document.getElementById(id); }
  function hidup(s) { return st === s; }
  var T = function () { return STR.badai; };
  var BAGIAN = { kucing: ['ekor', 'telinga'], burung: ['ekor', 'paruh'], kupu: ['antena'], layang: ['tali'], payung: ['gagang'], bola: [] };
  var KATA_BAGIAN = { ekor: 'tail', telinga: 'ears', paruh: 'beak', antena: 'antennae', tali: 'string', gagang: 'handle' };
  var SK = { layang: 0.62, payung: 0.62, bola: 0.66, kupu: 0.64, kucing: 0.64, burung: 0.64 };

  function gambarPiko(e) { var g = Seni.gambar('piko-' + e) || Seni.gambar('piko-senang'); if (g) $('bd-piko').src = g.src; }
  function ucap(teks, e, html) {
    gambarPiko(e || 'senang');
    var u = $('bd-ucap'); u.innerHTML = '<span class="isi-ucap" data-cek="ucapan Piko">' + (html ? teks : UI.esc(teks)) + '</span>';
    u.classList.remove('tampil'); void u.offsetWidth; u.classList.add('tampil');
    return UI.bacakan(u.textContent);
  }
  function arahan(t) { $('bd-arahan-teks').textContent = t; st.arahan = t; }
  function bangun(root, s) {
    var latar = Seni.src(s.cfg.latar);
    root.insertAdjacentHTML('beforeend',
      '<img class="lt-latar rd-abu" id="bd-abu" src="' + latar + '" alt=""><img class="lt-latar" id="bd-warna" src="' + latar + '" alt="" style="opacity:0;transition:opacity 1s">' +
      '<div class="lapis rd-selubung tembus" id="bd-selubung"></div>' +
      '<div class="lapis tembus" id="bd-papan"></div>' +
      '<div class="lencana" id="rd-label" data-cek="label"></div>' +
      '<div class="arahan" id="bd-arahan"><div class="teks" id="bd-arahan-teks" data-cek="arahan"></div></div>' +
      '<div id="bd-isi"></div>' +
      '<img class="abs napas" id="bd-piko" alt="Piko"><div class="gelembung ekor-kanan" id="bd-ucap" aria-live="polite"></div>');
    var peta = UI.tombolIkon('peta', STR.ikon.peta, function () { Voice.stop(); Scenes.go('peta'); }, { id: 'peta', ukuran: 44 }); peta.id = 'rd-peta'; root.appendChild(peta);
    var jeda = UI.tombolIkon('jeda', STR.ikon.jeda, function () { UI.jeda({ ulangi: function () { Scenes.go('badai', { level: 'L6' }); }, peta: function () { Scenes.go('peta'); } }); }, { id: 'jeda', ukuran: 44 });
    jeda.id = 'rd-jeda'; root.appendChild(jeda);
    $('bd-arahan').appendChild(UI.tombolIkon('dengar', STR.ikon.dengar, function () { UI.bacakan(st.arahan, true); }, { id: 'dengar', kelasWarna: 'ungu', warna: '#FFFFFF', ukuran: 36 }));
  }
  /* tahap Rancang: Piko di kiri bawah supaya tidak menutupi pilihan ciri */
  function posisiPiko(kiri) {
    var p = $('bd-piko'), u = $('bd-ucap');
    p.style.left = kiri ? '24px' : ''; p.style.top = kiri ? (Stage.hp ? '560px' : '540px') : ''; p.style.height = kiri ? (Stage.hp ? '120px' : '150px') : '';
    u.style.left = kiri ? '170px' : ''; u.style.top = kiri ? (Stage.hp ? '590px' : '560px') : ''; u.style.width = kiri ? (Stage.hp ? '560px' : '420px') : '';
    u.classList.toggle('ekor-kiri', kiri); u.classList.toggle('ekor-kanan', !kiri);
  }
  function label(s) { $('rd-label').textContent = U.fmt(T().label, { t: T().tahap[s.tahap] }); }

  /* ---------------------------------------------------------------- 1. Rancang */
  function rancang(s) {
    s.tahap = 'rancang'; label(s); arahan(T().arahanRancang);
    posisiPiko(true);
    document.body.classList.remove('bd-tulis');
    var d = s.desain, isi = $('bd-isi');
    isi.className = 'bd-rancang'; $('bd-arahan').className = 'arahan rancang';
    var html = '<div id="bd-pratinjau"></div><div id="bd-pilihan">';
    html += baris('jenis', T().jenis, s.cfg.jenis.map(function (j) { return { v: j, ikon: Seni.bendaSvg(j, { jenis: j }, 64, 56, 0.26) }; }));
    html += baris('warna', T().warna, s.cfg.warna.map(function (w) { return { v: w, ikon: '<svg width="40" height="40"><circle cx="20" cy="20" r="15" fill="' + Seni.WARNA[w] + '" stroke="#3A1F45" stroke-width="4"/></svg>' }; }));
    var bar = '<div class="baris-pilih ganda">' + grup('ukuran', T().ukuran, ['big', 'small']);
    if (Kabut.DIM[d.jenis].indexOf('pola') >= 0) bar += grup('pola', T().pola, ['none', 'dots', 'stripes']);
    html += bar + '</div>';
    if (d.pola && d.pola !== 'none' && d.jenis !== 'kucing') html += '<div class="baris-pilih ganda">' + grup('warnaPola', T().warnaPola, ['yellow', 'white']) + '</div>';
    var bg = BAGIAN[d.jenis];
    if (bg.length) html += '<div class="baris-pilih ganda">' + bg.map(function (b) { return grup(b, T().namaBagian[b], Kabut.NILAI[b]); }).join('') + '</div>';
    html += '</div>';
    isi.innerHTML = html;
    Array.prototype.forEach.call(isi.querySelectorAll('[data-ciri]'), function (b) {
      b.addEventListener('pointerdown', function () { Aud.init(); Aud.sfx('click'); });
      b.addEventListener('click', function () { pilihCiri(s, b.dataset.ciri, b.dataset.v); });
    });
    var siap = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.siap) + '</span>' + UI.ikon('kirim', 30, '#FFFFFF'), 'utama', function () { tulis(s); }, { id: 'siap' });
    siap.id = 'bd-siap'; isi.appendChild(siap);
    pratinjau(s);
    function baris(ciri, judul, opsi) {
      return '<div class="baris-pilih"><span class="judul-pilih">' + UI.esc(judul) + '</span>' + opsi.map(function (o) {
        return '<button type="button" class="opsi-ciri' + (d[ciri] === o.v ? ' aktif' : '') + '" data-ciri="' + ciri + '" data-v="' + o.v + '" data-id="ciri-' + ciri + '-' + o.v + '" aria-label="' + o.v + '">' + o.ikon + '</button>';
      }).join('') + '</div>';
    }
    function grup(ciri, judul, nilai) {
      return '<span class="grup-pilih"><span class="judul-pilih">' + UI.esc(judul) + '</span>' + nilai.map(function (v) {
        return '<button type="button" class="opsi-ciri teks' + (d[ciri] === v ? ' aktif' : '') + '" data-ciri="' + ciri + '" data-v="' + v + '" data-id="ciri-' + ciri + '-' + v + '">' + UI.esc(T().nilai[v] || v) + '</button>';
      }).join('') + '</span>';
    }
  }
  function salinDesain(d) { return JSON.parse(JSON.stringify(d)); }
  function desainBaru(jenis, lama) {
    var d = { jenis: jenis, warna: (lama && lama.warna) || 'blue', ukuran: (lama && lama.ukuran) || 'big' };
    if (Kabut.DIM[jenis].indexOf('pola') >= 0) d.pola = 'none';
    BAGIAN[jenis].forEach(function (b) { d[b] = Kabut.NILAI[b][0]; });
    return d;
  }
  function pilihCiri(s, ciri, v) {
    if (ciri === 'jenis') s.desain = desainBaru(v, s.desain);
    else { s.desain[ciri] = v; if (ciri === 'pola') { if (v === 'none') delete s.desain.warnaPola; else s.desain.warnaPola = s.desain.warnaPola || 'yellow'; } }
    Aud.sfx('ting');
    rancang(s);
  }
  function pratinjau(s) {
    var d = s.desain;
    $('bd-pratinjau').innerHTML = Seni.svg(420, 380, '<circle cx="210" cy="200" r="170" fill="url(#cahaya)"/>' + Seni.benda(d.jenis, d, 210, 200, { s: 1.15 }));
  }

  /* ---------------------------------------------------------------- 2. Tulis */
  function kataBaki(s) {
    var d = Kabut.lengkap(s.desain), kata = ['is', 'has'];
    function t(w) { if (kata.indexOf(w) < 0) kata.push(w); }
    t(d.warna);
    t('big'); t('small');
    if (d.pola && d.pola !== 'none') { t(d.pola); if (d.jenis !== 'kucing') t(d.warnaPola); }
    if (d.jenis === 'kupu') t('wings');
    BAGIAN[d.jenis].forEach(function (b) { t(KATA_BAGIAN[b]); t(d[b]); });
    t('cute');
    /* pengecoh warna hanya bila baki masih muat (kupu-kupu berpola sudah 12 kristal termasuk perkenalan) */
    if (kata.length < 11) kata.splice(kata.indexOf(d.warna) + 1, 0, s.cfg.warna.filter(function (w) { return w !== d.warna && kata.indexOf(w) < 0; })[0]);
    return kata;
  }
  function tulis(s) {
    s.tahap = 'tulis'; label(s); arahan(T().arahanTulis);
    posisiPiko(false);
    s.tTulis = performance.now();
    var d = s.desain, isi = $('bd-isi');
    isi.className = 'bd-tulis'; $('bd-arahan').className = 'arahan';
    s.rel = s.rel || [];
    isi.innerHTML = '<div id="bd-bendaku"><span class="judul-k">' + UI.esc(T().teksku) + '</span>' + Seni.svg(200, 170, Seni.benda(d.jenis, d, 100, 90, { s: 0.55 })) + '</div>' +
      '<img class="abs" id="bd-buku" src="' + Seni.src('buku-ajaib') + '" alt="">' +
      '<div id="bd-kiri"></div><div id="bd-kanan"></div><div class="baki" id="bd-baki"></div><div id="bd-ciri" aria-live="polite"></div>';
    $('bd-papan').innerHTML = '';
    var w = $('bd-baki');
    var jenisEn = Kabut.EN_JENIS[d.jenis], per = U.fmt(T().perkenalan, { j: jenisEn });
    var bp = U.h('button', 'kristal perkenalan', '<span class="kata" lang="en">' + UI.esc(per.replace(/\.$/, '')).replace(' my ', ' my<br>') + '</span>');
    bp.type = 'button'; bp.dataset.kelas = 'kerja'; bp.dataset.id = 'kristal-perkenalan';
    bp.addEventListener('click', function () { tambahKalimat(s, { pola: 'this', kata: jenisEn }); });
    w.appendChild(bp);
    kataBaki(s).forEach(function (kata) {
      var k = Kabut.kelas(kata), kelas = k === 'kerja' || k === 'sifat' || k === 'pendapat' ? k : 'bagian', ik = Seni.ikonKata(kata, 22);
      var b = U.h('button', 'kristal', (ik ? '<span class="tanda">' + ik + '</span>' : '') + '<span class="kata" lang="en">' + kata + '</span>');
      b.type = 'button'; b.dataset.kelas = kelas; b.dataset.kata = kata; b.dataset.id = 'kristal-' + kata;
      b.addEventListener('click', function () {
        /* ketuk ganda pada Siap atau Tulis lagi, atau pada kristal yang sama, tidak menulis kata tambahan */
        var kini = performance.now();
        if (s.sibuk || kini - s.tTulis < 400 || (s.rel[s.rel.length - 1] === kata && kini - s.tKata < 400)) return;
        Aud.sfx('ting');
        if (s.rel.length >= 3) { UI.toast(STR.ronde.relPenuh); return; }
        s.tKata = kini; s.rel.push(kata); halamanKanan(s);
      });
      w.appendChild(b);
    });
    w.classList.toggle('rapat', w.children.length > 8); UI.muatBaki(w);
    daftar(s); halamanKanan(s);
    ucap(T().ucapTulis, 'menunjuk');
    UI.idle.atur(function () { return langkahEl(s); });
  }
  function daftar(s) {
    var k = $('bd-kiri');
    k.innerHTML = '<div class="kepala-buku">' + UI.esc(STR.ronde.kalimatku) + '</div><div class="isi-kalimat-bd" id="bd-kalimat">' + s.kalimat.map(function (kal, i) {
      return '<div class="kalimat-bd' + (kal.pola === 'pendapat' ? ' redup' : '') + '" lang="en" data-cek="kalimat L6">' + UI.esc(Kabut.teks(kal)) + '</div>';
    }).join('') + '</div>';
    /* teks panjang: huruf dirapatkan, lalu digulir ke kalimat terbaru */
    var isi = $('bd-kalimat');
    isi.classList.toggle('rapat', isi.scrollHeight > isi.clientHeight); isi.scrollTop = isi.scrollHeight;
    daftarCiri(s);
  }
  /* Ciri yang harus ditulis supaya semua tiruan bisa terhembus: setiap ciri yang dipakai badai (Kabut.tiruanBadai).
     Untuk tiap ciri dibuat semua tiruan yang mungkin; ciri "tertulis" bila setiap tiruan itu ditolak oleh salah satu kalimat murid. */
  function varianCiri(s, d) {
    var asli = Kabut.lengkap(s.desain), out = [];
    function salin(k, v) { var b = {}, x; for (x in asli) b[x] = asli[x]; b[k] = v; return b; }
    if (d === 'pola') {
      out.push(salin('pola', asli.pola === 'dots' ? 'stripes' : 'dots'));
      if (asli.jenis !== 'kucing') out.push(salin('warnaPola', asli.warnaPola === 'yellow' ? 'white' : 'yellow'));
      return out;
    }
    Kabut.NILAI[d].filter(function (v) { return v !== asli[d]; }).forEach(function (v) { out.push(salin(d, v)); });
    return out;
  }
  function syarat(s) {
    var asli = Kabut.lengkap(s.desain), dims = Kabut.DIM[asli.jenis].concat(asli.jenis === 'bola' ? [] : ['ukuran']), B = T();
    return dims.filter(function (d) { return d !== 'pola' || asli.pola !== 'none'; }).map(function (d) {
      var v = varianCiri(s, d), ok = v.every(function (x) { return s.kalimat.some(function (k) { return Kabut.cocok(k, x) === false; }); });
      var nama = B.namaBagian[d] || B[d] || d, nilai = d === 'pola' ? (B.nilai[asli.pola] || asli.pola) + (asli.jenis !== 'kucing' ? ' ' + (STR.arti[asli.warnaPola] || '') : '') : (STR.arti[asli[d]] || asli[d]);
      return { d: d, label: nama + ' ' + nilai, ok: ok, varian: v };
    });
  }
  function daftarCiri(s) {
    var w = $('bd-ciri'); if (!w) return;
    var sy = syarat(s);
    w.innerHTML = '<div class="kepala-ciri">' + UI.esc(T().ciriJudul) + '</div><div class="isi-ciri">' + sy.map(function (c) {
      return '<span class="ciri' + (c.ok ? ' ok' : '') + '" data-cek="ciri ' + c.d + '">' + Seni.ikon(c.ok ? 'centang' : 'lingkaran', 28, c.ok ? '#FFFFFF' : '#8A6A4A') + UI.esc(c.label) + '</span>';
    }).join('') + '</div>';
  }
  function jumlahCiri(s) { return s.kalimat.filter(function (k) { return k.pola !== 'this' && k.pola !== 'pendapat'; }).length; }
  function halamanKanan(s) {
    var k = $('bd-kanan'), cukup = s.kalimat.length && s.kalimat[0].pola === 'this' && jumlahCiri(s) >= s.cfg.minCiri;
    k.innerHTML = '<p class="pratinjau rel" lang="en" id="bd-rel" data-cek="rel">It ' + s.rel.map(function (w) { return '<b>' + UI.esc(w) + '</b>'; }).join(' ') + ' <span class="kosong">&nbsp;</span></p>';
    var baris = U.h('div', 'baris-rel');
    var hapus = UI.tombolIkon('hapus', STR.ikon.hapusKata, function () {
      if (s.rel.length) s.rel.pop(); else if (s.kalimat.length) { s.kalimat.pop(); daftar(s); }
      Aud.sfx('tap'); halamanKanan(s);
    }, { id: 'hapus-kata', ukuran: 34, cls: 'alir' });
    var kirim = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.kirim) + '</span>', 'utama alir', function () { kirimRel(s); }, { id: 'kirim' });
    hapus.disabled = !s.rel.length && !s.kalimat.length; kirim.disabled = !s.rel.length;
    baris.appendChild(hapus); baris.appendChild(kirim); k.appendChild(baris);
    var tBaca = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.bacakan) + '</span>', 'emas alir', function () { baca(s); }, { id: 'bacakan' });
    tBaca.id = 'bd-baca'; tBaca.disabled = !cukup; k.appendChild(tBaca);
  }
  function kirimRel(s) {
    if (s.sibuk || !s.rel.length) return;
    var h = Kabut.periksaRel(s.rel);
    if (h.kode) {
      s.salah++; Save.catatMis(h.kode); Save.catatSalah('is-has');
      Aud.sfx('hmm'); UI.goyang($('bd-rel'));
      ucap(STR.tata[h.kode] || STR.tata.susunan, 'berpikir', true);
      return;
    }
    if (tambahKalimat(s, h.kal)) { s.rel = []; halamanKanan(s); }
  }
  function tambahKalimat(s, kal) {
    if (s.sibuk) return false;
    var teks = Kabut.teks(kal);
    if (s.kalimat.some(function (k) { return Kabut.teks(k) === teks; })) { Aud.sfx('hmm'); ucap(T().sudahAda, 'berpikir'); return false; }
    if (kal.pola === 'this' && s.kalimat.length) { s.kalimat.unshift(kal); Aud.sfx('lompat'); daftar(s); halamanKanan(s); return true; }
    if (kal.pola !== 'this' && (!s.kalimat.length || s.kalimat[0].pola !== 'this')) {
      s.salah++; Save.catatMis('tanpa-perkenalan'); Save.catatSalah('struktur');
      Aud.sfx('hmm'); ucap(T().perluPerkenalan, 'berpikir');
      var e = document.querySelector('[data-id="kristal-perkenalan"]'); if (e) e.classList.add('sorot');
      return false;
    }
    if (Kabut.cocok(kal, s.desain) === false) {
      s.salah++; Save.catatMis('ciri-keliru'); Aud.sfx('oops'); ucap(T().keliru, 'terkejut'); return false;
    }
    s.kalimat.push(kal); Aud.sfx('lompat');
    if (UI.bisaSuara(teks, 'kalimat', 'en-US') && Save.data.settings.suara) Voice.say(teks, { tokoh: 'kalimat', lang: 'en-US' });
    if (kal.pola === 'pendapat') ucap(STR.ronde.umpan.pendapat, 'berpikir');
    else {
      var belum = syarat(s).filter(function (c) { return !c.ok; });
      if (belum.length) ucap(U.fmt(T().belumCiri, { c: belum[0].label.toLowerCase() }), 'senang');
      else ucap(T().semuaCiri, 'sorak');
    }
    daftar(s); halamanKanan(s);
    return true;
  }

  /* ---------------------------------------------------------------- 3. Baca */
  function baca(s) {
    if (s.sibuk) return;
    s.sibuk = true; s.coba++;
    s.tahap = 'baca'; label(s); arahan(T().arahanBaca);
    var rnd = U.TEST ? U.rng(66 + s.coba) : Math.random;
    if (!s.tiruan) s.tiruan = Kabut.tiruanBadai(s.desain, rnd, s.cfg.tiruan);
    var semua = s.tiruan.concat([s.desain]);
    if (!s.urutPapan) { s.urutPapan = semua.map(function (c, i) { return i; }); for (var i = s.urutPapan.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = s.urutPapan[i]; s.urutPapan[i] = s.urutPapan[j]; s.urutPapan[j] = t; } }
    s.calon = s.urutPapan.map(function (i) { return semua[i]; });
    var pos = s.pos = s.calon.map(function (c, i) { return [190 + (i % 4) * 150, i < 4 ? 260 : 450]; }), isi = '';
    s.calon.forEach(function (c, i) { isi += '<g id="bd-c' + i + '" transform="translate(' + pos[i][0] + ' ' + pos[i][1] + ')">' + Seni.benda(c.jenis, c, 0, 0, { s: SK[c.jenis] || 0.6, keadaan: 'bayangan' }) + '</g>'; });
    $('bd-papan').innerHTML = Seni.svg(1280, 720, isi);
    $('bd-isi').className = 'bd-baca'; $('bd-arahan').className = 'arahan';
    $('bd-isi').querySelectorAll('#bd-baki, #bd-kanan, #bd-bendaku, #bd-ciri').forEach(function (e) { e.style.display = 'none'; });
    ucap(T().meniru, 'terkejut');
    var aktif = s.calon.map(function (c, i) { return i; }), urut = Promise.resolve(Tween.wait(1200));
    s.kalimat.forEach(function (kal, n) {
      urut = urut.then(function () {
        if (!hidup(s)) return;
        var baris = document.querySelectorAll('#bd-kiri .kalimat-bd')[n]; if (baris) { baris.classList.add('dibaca'); $('bd-kalimat').scrollTop = baris.offsetTop - 60; }
        var p = UI.bisaSuara(Kabut.teks(kal), 'kalimat', 'en-US') && Save.data.settings.suara ? Voice.say(Kabut.teks(kal), { tokoh: 'kalimat', lang: 'en-US' }) : Tween.wait(500);
        var buang = aktif.filter(function (i) { return Kabut.cocok(kal, s.calon[i]) === false; });
        aktif = aktif.filter(function (i) { return buang.indexOf(i) < 0; });
        return Promise.all([p, hembus(s, buang)]);
      });
    });
    urut.then(function () {
      if (!hidup(s)) return;
      s.sibuk = false;
      if (aktif.length === 1) { menang(s); return; }
      Aud.sfx('hmm');
      aktif.forEach(function (i) { if (s.calon[i] !== s.desain) { var g = $('bd-c' + i); g.innerHTML = Seni.benda(s.calon[i].jenis, s.calon[i], 0, 0, { s: SK[s.calon[i].jenis] || 0.6, keadaan: 'sorot' }); } });
      ucap(U.fmt(T().sisa, { n: aktif.length - 1 }), 'berpikir');
      var k = $('bd-isi'), lagi = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.tulisLagi) + '</span>', 'utama', function () { s.tahap = 'tulis'; tulis(s); }, { id: 'tulis-lagi' });
      lagi.id = 'bd-lagi'; k.appendChild(lagi);
      UI.idle.atur(function () { return lagi; });
    });
  }
  function hembus(s, ids) {
    return Promise.all(ids.map(function (i, n) {
      var g = $('bd-c' + i), p = s.pos[i], arah = p[0] > 420 ? 1 : -1;
      return Tween.wait(n * 90).then(function () {
        if (!hidup(s)) return;
        Aud.sfx('fuh', n);
        if (UI.kurangi) { g.style.opacity = 0; return; }
        return Tween.run(520, function (e) { g.setAttribute('transform', 'translate(' + (p[0] + arah * 160 * e) + ' ' + (p[1] - 70 * e) + ') rotate(' + (arah * 30 * e) + ') scale(' + (1 - 0.3 * e) + ')'); g.style.opacity = 1 - e; }, Ease.easeOutQuad);
      });
    }));
  }
  function menang(s) {
    s.sibuk = true;
    var b = 1 + (s.salah <= 1 ? 1 : 0) + (s.coba === 1 ? 1 : 0);
    Save.catat('struktur', s.coba === 1); Save.catat('is-has', s.salah === 0);
    Save.data.teksL6 = s.kalimat.map(function (k) { return Kabut.teks(k); }); Save.data.desainL6 = salinDesain(s.desain);
    Save.data.kristal += b * 2; Save.save();
    Aud.sfx('ketemu');
    var i = s.calon.indexOf(s.desain), g = $('bd-c' + i);
    g.innerHTML = Seni.benda(s.desain.jenis, s.desain, 0, 0, { s: (SK[s.desain.jenis] || 0.6) * 1.2, keadaan: 'sorot' });
    UI.ledak(s.pos[i][0], s.pos[i][1], 24);
    $('bd-warna').style.opacity = 1; $('bd-selubung').style.opacity = 0;
    ucap(T().menang, 'sorak');
    Tween.wait(2200).then(function () {
      if (!hidup(s)) return;
      Save.catatLevel('L6', { selesai: true, bintang: b, detik: Math.round((performance.now() - s.t0) / 1000), santai: Save.data.settings.santai });
      Scenes.go('video', { video: 'pulih', takarir: 'pulih', lalu: 'hasil', params: { level: 'L6', bintang: b, kristal: b * 2 } });
    });
  }
  function langkahId(s) {
    if (s.tahap === 'rancang') return 'siap';
    if (s.tahap === 'baca') return $('bd-lagi') ? 'tulis-lagi' : null;
    if (!s.kalimat.length || s.kalimat[0].pola !== 'this') return 'kristal-perkenalan';
    /* kalimat ciri berikutnya yang benar tentang benda murid dan belum ditulis; utamakan yang menghembus tiruan tersisa */
    var d = s.desain, dims = Kabut.DIM[d.jenis].concat(['ukuran']), baki = kataBaki(s);
    /* sebelum dibaca: tiruan yang mungkin dari ciri yang belum tertulis; sesudahnya: tiruan badai yang tersisa */
    var bakal = s.tiruan || syarat(s).reduce(function (a, c) { return a.concat(c.varian); }, []);
    var sisa = bakal.filter(function (x) { return s.kalimat.every(function (k) { return Kabut.cocok(k, x) !== false; }); });
    var calon = Kabut.kalimatDim(d.jenis, dims).filter(function (k) {
      if (Kabut.cocok(k, d) !== true) return false;
      if (s.kalimat.some(function (x) { return Kabut.teks(x) === Kabut.teks(k); })) return false;
      return kataKal(k).every(function (w) { return baki.indexOf(w) >= 0; });
    });
    calon.sort(function (a, b) { return sisa.filter(function (x) { return Kabut.cocok(b, x) === false; }).length - sisa.filter(function (x) { return Kabut.cocok(a, x) === false; }).length; });
    var perlu = jumlahCiri(s) < s.cfg.minCiri || sisa.length;
    if (!perlu || !calon.length) return 'bacakan';
    var kata = kataKal(calon[0]);
    if (!s.rel.every(function (w, i) { return kata[i] === w; })) return 'hapus-kata';
    if (s.rel.length === kata.length) return 'kirim';
    return 'kristal-' + kata[s.rel.length];
  }
  function kataKal(k) {
    if (k.pola === 'is') return ['is', k.kata];
    if (k.pola === 'has') return k.sifat ? ['has', k.sifat, k.bagian] : ['has', k.bagian];
    return [];
  }
  function langkahEl(s) { var id = langkahId(s); return id ? document.querySelector('[data-id="' + id + '"]') : null; }

  Scenes.add('badai', {
    enter: function (root) {
      var s = st = { cfg: window.L6, desain: Save.data.desainL6 ? salinDesain(Save.data.desainL6) : desainBaru('kucing'), kalimat: [], rel: [], salah: 0, coba: 0, t0: performance.now(), tahap: 'rancang' };
      bangun(root, s);
      Aud.musik(s.cfg.musik);
      rancang(s);
      ucap(T().ucapRancang, 'menunjuk');
      UI.idle.atur(function () { return langkahEl(s); });
    },
    exit: function () { st = null; UI.idle.atur(null); },
    tata: function () { if (st) { posisiPiko(st.tahap === 'rancang'); UI.muatBaki($('bd-baki')); if ($('bd-kiri') && st.tahap === 'tulis') daftar(st); } },
    uji: {
      keadaan: function () { var s = st; return s ? { siap: !s.sibuk, tahap: s.tahap, kalimat: s.kalimat.length } : { siap: false }; },
      benar: function () { return st ? langkahId(st) : null; },
      /* satu kesalahan: ciri sebelum perkenalan */
      salah: function () { var s = st; if (!s || s.tahap !== 'tulis' || s.salahUji || s.kalimat.length) return null; if (!s.rel.length) return 'kristal-is'; if (s.rel.length === 1) return 'kristal-' + s.desain.warna; s.salahUji = true; return 'kirim'; }
    }
  });
})();
