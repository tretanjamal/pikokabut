/* Layar ronde (brief 6b, GDD bagian 9) untuk dua mode:
   - SEBUT (L1): satu ketukan Kristal Kata = kalimat "It is ___." yang langsung dikirim.
   - REL (L2 RAKIT, L3 AMATI, Lab Teropong): murid merakit kata sesudah "It" di halaman kanan Buku Ajaib, lalu Kirim.
     Tata bahasa diperiksa Kabut.periksaRel lebih dulu: kalimat yang salah tidak dibaca Piko dan tidak menghembus apa pun.
   Kalimat yang sah masuk Buku Ajaib, terbang ke teropong Piko, lalu bayangan yang tidak cocok terhembus. Tinggal satu = ketemu.
   - Pendapat (cute) dan ciri umum tidak menghembus apa pun; ciri keliru menghembus sasaran dan harus ditarik kembali.
   - Petunjuk bertingkat per ronde: salah 1 umpan spesifik, salah 2 Kristal Kenangan berdenyut, salah 3 tangan menunjuk kristal.
   - Bintang ronde: 1 ketemu, +1 tanpa ciri keliru, +1 kalimat paling sedikit. Ronde yang ada salahnya diulang sekali di akhir. */
(function () {
  var st = null;
  function $(id) { return document.getElementById(id); }
  function hidup(s) { return st === s; }
  var SKALA = { layang: 0.7, payung: 0.72, bola: 0.78, kupu: 0.74, kucing: 0.74, burung: 0.74, monyet: 0.72 };

  /* dua baris di antara warga dan Buku Ajaib. 7-8 bayangan diperkecil supaya tidak saling menindih atau tertutup buku;
     di HP baris atas diturunkan supaya antena dan telinga tidak tertutup Meter Kabut. */
  function posisi(n) {
    var a = Stage.hp ? 346 : 320, b = Stage.hp ? 508 : 500, x = n <= 4 ? [380, 580] : n <= 6 ? (Stage.hp ? [320, 450, 580] : [330, 475, 620]) : Stage.hp ? [298, 398, 498, 598] : [300, 410, 520, 630];
    var bawah = n === 7 ? [0, 1, 2].map(function (i) { return (x[i] + x[i + 1]) / 2; }) : x;
    return x.map(function (v) { return [v, a]; }).concat(bawah.map(function (v) { return [v, b]; })).slice(0, n);
  }
  function skala(r, jenis) { return (SKALA[jenis] || 0.6) * (r.calon.length > 6 ? (Stage.hp ? 0.78 : 0.84) : 1); }
  function gambarPiko(s, ekspresi) {
    s.ekspresi = ekspresi;
    var g = Seni.gambar('piko-' + ekspresi) || Seni.gambar('piko-senang');
    if (g) $('rd-piko').src = g.src;
  }
  function ucap(s, teks, ekspresi, tanpaSuara) {
    if (!hidup(s)) return Promise.resolve();
    gambarPiko(s, ekspresi || 'senang');
    var u = $('rd-ucap');
    u.innerHTML = '<span class="isi-ucap" data-cek="ucapan Piko">' + teks + '</span>';
    u.classList.remove('tampil'); void u.offsetWidth; u.classList.add('tampil');
    return tanpaSuara ? Promise.resolve() : UI.bacakan(u.textContent);
  }
  function arahan(s, teks) { $('rd-arahan-teks').textContent = teks; s.arahan = teks; }

  /* ---------------------------------------------------------------- data ronde */
  function rondeHook(cfg) {
    var h = cfg.hook, calon = h.calon.map(function (w) { return { jenis: h.jenis, warna: w, ukuran: 'big' }; });
    calon.splice(2, 0, h.sasaran);
    return { spec: { jenis: h.jenis, jenisSoal: 'warna', tag: 'sifat', hook: true }, sasaran: h.sasaran, calon: calon, kristal: h.kristal.slice(), minimum: 1 };
  }
  function rondeBaru(spec) {
    var t = spec.lab ? 1 : Save.tingkat(spec.tag || 'sifat'), sp = {}, k;
    for (k in spec) sp[k] = spec[k];
    if (t >= 2) sp.n = Math.min(7, (sp.n || 5) + 1);
    if (t >= 3) sp.nKristal = (sp.nKristal || 4) + 1;
    var rnd = U.TEST ? U.rng(4860 + (st ? st.no : 0) * 7 + (st ? st.cfg.id.charCodeAt(1) : 0)) : Math.random;
    if (st && st.cfg.mode === 'rel') {
      /* satwa berlencana kebiasaan paling banyak 6 supaya lencananya tidak bertindihan */
      if (t >= 2) sp.n = Math.min(spec.satwa ? 6 : 7, (spec.n || 5) + 1);
      var u = Kabut.buatRondeUmum(sp, rnd); u.spec = sp; return u;
    }
    for (var coba = 0; coba < 20; coba++) {
      var r = Kabut.buatRonde(sp, rnd);
      if (r.minimum === 1) { r.spec = sp; return r; }
    }
    r.spec = sp; return r;
  }

  /* ---------------------------------------------------------------- tampilan */
  function bangun(root, s) {
    var hp = Stage.hp, latar = Seni.src(s.cfg.latar);
    root.insertAdjacentHTML('beforeend',
      '<img class="lt-latar rd-abu" id="rd-abu" src="' + latar + '" alt="">' +
      '<img class="lt-latar" id="rd-warna" src="' + latar + '" alt="">' +
      '<div class="lapis rd-selubung tembus" id="rd-selubung"></div>' +
      '<img class="rd-kabut geser-kabut" id="rd-kabut1" src="' + Seni.src('kabut-3') + '" alt="" style="left:250px;top:230px;width:480px;opacity:.55">' +
      '<img class="rd-kabut geser-kabut balik" id="rd-kabut2" src="' + Seni.src('kabut-2') + '" alt="" style="left:520px;top:300px;width:220px;opacity:.5">' +
      '<div class="lapis tembus" id="rd-papan"></div>' +
      '<img class="rd-kabut geser-kabut balik" id="rd-kabut3" src="' + Seni.src('kabut-1') + '" alt="" style="left:210px;top:572px;width:560px;opacity:.7">' +
      '<div class="lapis tembus" id="rd-sinar"></div>' +
      '<img class="abs napas" id="rd-warga" alt="">' +
      '<div class="lencana" id="rd-label" data-cek="label wilayah"></div>' +
      '<div class="abs" id="rd-bintang"></div>' +
      '<div class="arahan" id="rd-arahan"><div class="teks" id="rd-arahan-teks" data-cek="arahan"></div></div>' +
      '<div class="lencana" id="rd-meter"></div>' +
      '<img class="abs" id="rd-buku" src="' + Seni.src('buku-ajaib') + '" alt="">' +
      '<div id="rd-kiri"></div><div id="rd-kanan"></div>' +
      '<img class="abs napas" id="rd-piko" alt="Piko">' +
      '<div class="gelembung ekor-kanan" id="rd-ucap" aria-live="polite"></div>' +
      '<div class="baki" id="rd-baki"></div>');
    var ken = U.h('button', '', '<span class="judul-k">' + UI.esc(STR.ronde.kenangan) + '</span><span class="gambar-k" id="rd-ken-gambar"></span><span class="nama-k" id="rd-ken-nama" data-cek="nama kenangan"></span>');
    ken.id = 'rd-kenangan'; ken.type = 'button'; ken.setAttribute('aria-label', STR.ikon.kenangan);
    ken.addEventListener('click', function () {
      Aud.sfx('tap'); ken.classList.remove('denyut');
      var r = s.r; if (!r) return;
      /* L3: lencana kebiasaan dijelaskan dalam bahasa Indonesia (murid tetap menulis kalimat Inggrisnya) */
      var teks = $('rd-ken-nama').textContent;
      if (r.spec.satwa) teks += ': ' + r.spec.dims.map(function (d) { return STR.ronde.satwaArti[d] + ' ' + (STR.arti[r.sasaran[d]] || r.sasaran[d]); }).join(', ') + '.';
      ucap(s, UI.esc(teks), 'menunjuk');
    });
    root.appendChild(ken);
    var peta = UI.tombolIkon('peta', STR.ikon.peta, function () { Voice.stop(); Scenes.go('peta'); }, { id: 'peta', ukuran: 44 });
    peta.id = 'rd-peta'; root.appendChild(peta);
    var jeda = UI.tombolIkon('jeda', STR.ikon.jeda, function () {
      UI.jeda({ ulangi: function () { Scenes.go('ronde', { level: s.cfg.id }); }, peta: function () { Scenes.go('peta'); } });
    }, { id: 'jeda', ukuran: 44 });
    jeda.id = 'rd-jeda'; root.appendChild(jeda);
    var dengar = UI.tombolIkon('dengar', STR.ikon.dengar, function () { UI.bacakan(s.arahan, true); }, { id: 'dengar', kelasWarna: 'ungu', warna: '#FFFFFF', ukuran: 36 });
    $('rd-arahan').appendChild(dengar);
    var b = '';
    for (var i = 0; i < 3; i++) b += '<g id="rd-b' + i + '">' + Seni.bintang(32 + i * 62, 32, 26, false) + '</g>';
    $('rd-bintang').innerHTML = Seni.svg(190, 64, b);
    if (s.cfg.lab) $('rd-bintang').style.display = 'none';   /* Lab: eksperimen bebas tanpa bintang */
    aturMask(s);
  }
  function aturMask(s) {
    var m = s.pulih.length ? s.pulih.map(function (p) { return 'radial-gradient(circle at ' + p[0] + 'px ' + p[1] + 'px, #000 ' + Math.round(p[2]) + 'px, transparent ' + Math.round(p[2] + 50) + 'px)'; }).join(',')
      : 'linear-gradient(transparent, transparent)';
    var w = $('rd-warna'); w.style.webkitMaskImage = m; w.style.maskImage = m;
  }
  function labelWilayah(s) {
    $('rd-label').textContent = s.cfg.lab ? STR.wilayah.LAB : U.fmt(Stage.hp ? STR.ronde.labelHp : STR.ronde.label, { w: STR.wilayah[s.cfg.id], n: Math.min(s.no + 1, s.total), t: s.total });
  }
  function aturBintangHud(n) {
    for (var i = 0; i < 3; i++) { var g = $('rd-b' + i); if (g) g.innerHTML = Seni.bintang(32 + i * 62, 32, 26, i < n); }
  }
  function meter(s) {
    var n = s.r.aktif.length;
    var hilang = s.r.aktif.indexOf(s.r.iSasaran) < 0;
    $('rd-meter').innerHTML = UI.ikon('teropong', 32, '#FFFFFF') + '<span>' + UI.esc(hilang ? STR.ronde.hilangMeter : n === 1 ? STR.ronde.ketemuMeter : U.fmt(STR.ronde.masihCocok, { n: n })) + '</span>';
  }
  function gambarCalon(s, i, keadaan) {
    var r = s.r, c = r.calon[i], g = $('rd-c' + i);
    if (g) g.innerHTML = Seni.benda(c.jenis, c, 0, r.spec.satwa ? -14 : 0, { s: skala(r, c.jenis), keadaan: keadaan || 'bayangan' }) + lencana(r, c, 0, 62, 20);
  }
  function aturTransform(g, p, dx, dy, rot, k, op) {
    g.setAttribute('transform', 'translate(' + (p[0] + dx).toFixed(1) + ' ' + (p[1] + dy).toFixed(1) + ') rotate(' + rot.toFixed(1) + ') scale(' + k.toFixed(3) + ')');
    g.style.opacity = op;
  }
  function papan(s) {
    var r = s.r, pos = posisi(r.calon.length), isi = '';
    r.pos = pos;
    r.calon.forEach(function (c, i) { isi += '<g id="rd-c' + i + '" transform="translate(' + pos[i][0] + ' ' + pos[i][1] + ')"></g>'; });
    $('rd-papan').innerHTML = Seni.svg(1280, 720, isi);
    r.calon.forEach(function (c, i) { gambarCalon(s, i, 'bayangan'); });
    /* muncul: easeOutBack */
    r.calon.forEach(function (c, i) {
      var g = $('rd-c' + i);
      if (UI.kurangi) return;
      aturTransform(g, pos[i], 0, 0, 0, 0.01, 0);
      Tween.wait(i * 60).then(function () { if (hidup(s)) return Tween.run(320, function (e) { aturTransform(g, pos[i], 0, 0, 0, Math.max(0.01, e), Math.min(1, e * 2)); }, Ease.easeOutBack); });
    });
  }
  function kristal(kata, polos) {
    var k = Kabut.kelas(kata), kelas = k === 'kerja' || k === 'sifat' || k === 'pendapat' ? k : 'bagian', t = polos ? '' : Seni.ikonKata(kata, 22);
    var b = U.h('button', 'kristal' + (t ? '' : ' tanpa-tanda'), (t ? '<span class="tanda">' + t + '</span>' : '') + '<span class="kata" lang="en">' + kata + '</span>');
    b.type = 'button'; b.dataset.kelas = kelas; b.dataset.kata = kata; b.dataset.id = 'kristal-' + kata;
    b.setAttribute('aria-label', kata + (STR.arti[kata] ? ', ' + STR.arti[kata] : ''));
    return b;
  }
  function baki(s) {
    var w = $('rd-baki'); w.innerHTML = '';
    w.classList.toggle('rapat', s.r.kristal.length > 8);
    /* tingkat penopang 2+ (brief 6c): kristal tanpa gambar, kata saja; ronde hook dan Lab tetap bergambar */
    var polos = !s.r.spec.hook && !s.cfg.lab && Save.tingkat(s.r.spec.tag || 'sifat') >= 2;
    s.r.kristal.forEach(function (kata) {
      var b = kristal(kata, polos), tahan = 0, ditahan = false;
      b.addEventListener('pointerdown', function () {
        Aud.init(); ditahan = false;
        tahan = setTimeout(function () { if (Save.data.settings.arti && STR.arti[kata]) { ditahan = true; Aud.sfx('tap'); UI.toast(kata + ' = ' + STR.arti[kata]); } }, 550);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { b.addEventListener(n, function () { clearTimeout(tahan); }); });
      b.addEventListener('click', function () { if (ditahan) { ditahan = false; return; } pilih(s, kata, b); });
      w.appendChild(b);
    });
    UI.muatBaki(w);
  }
  function bakiAktif(s, on) { Array.prototype.forEach.call($('rd-baki').children, function (b) { b.disabled = !on; }); }
  function halamanKanan(s, mode, info) {
    var k = $('rd-kanan');
    if (mode === 'lanjut') {
      k.innerHTML = '<p class="petunjuk-kanan" data-cek="info ketemu">' + UI.esc(info) + '</p>';
      if (s.cfg.lab) {
        /* Lab Teropong: bandingkan kalimat berdampingan (brief 6b, Percobaan Kabut) */
        k.innerHTML = '';
        var bd = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.bandingkan) + '</span>', 'ungu alir', function () { banding(s); }, { id: 'bandingkan' });
        bd.id = 'rd-banding'; k.appendChild(bd);
      }
      var b = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.lanjut) + '</span>' + UI.ikon('kirim', 34, '#FFFFFF'), 'utama alir', function () { lanjut(s); }, { id: 'lanjut' });
      b.id = 'rd-lanjut'; k.appendChild(b);
      setTimeout(function () { UI.fokus(b); }, 60);
      return;
    }
    if (s.cfg.mode === 'rel') {
      k.innerHTML = '<p class="pratinjau rel" lang="en" id="rd-rel" data-cek="rel">It ' + s.rel.map(function (w) { return '<b>' + UI.esc(w) + '</b>'; }).join(' ') + ' <span class="kosong">&nbsp;</span></p>';
      var baris = U.h('div', 'baris-rel');
      var hapus = UI.tombolIkon('hapus', STR.ikon.hapusKata, function () { if (s.sibuk || !s.rel.length) return; s.rel.pop(); Aud.sfx('tap'); halamanKanan(s); }, { id: 'hapus-kata', ukuran: 34, cls: 'alir' });
      var kirim = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.kirim) + '</span>', 'utama alir', function () { kirimRel(s); }, { id: 'kirim' });
      kirim.id = 'rd-kirim'; hapus.disabled = !s.rel.length; kirim.disabled = !s.rel.length;
      baris.appendChild(hapus); baris.appendChild(kirim); k.appendChild(baris);
      return;
    }
    k.innerHTML = '<p class="pratinjau" lang="en">It is <span class="kosong">&nbsp;</span>.</p><p class="petunjuk-kanan" data-cek="petunjuk kanan">' + UI.esc(STR.ronde.halamanKanan) + '</p>';
  }
  function daftarKalimat(s) {
    var k = $('rd-kiri');
    k.innerHTML = '<div class="kepala-buku">' + UI.esc(STR.ronde.kalimatku) + '</div>';
    if (!s.r.kalimat.length) k.insertAdjacentHTML('beforeend', '<p class="kalimat-kosong">' + UI.esc(STR.ronde.kosong) + '</p>');
    var tampil = s.r.kalimat.slice(-3);
    s.r.kalimat.forEach(function (row) { row.el = null; });
    tampil.forEach(function (row) {
      var d = U.h('div', 'kalimat' + (row.redup ? ' dihapus' : '') + (row.keliru ? ' bertombol' : ''), '<span class="isi-kalimat" lang="en" data-cek="kalimat">' + UI.esc(Kabut.teks(row.kal)) + '</span>');
      if (row.keliru) {
        var x = UI.tombolIkon('hapus', STR.ikon.tarik, function () { tarik(s, row); }, { id: 'tarik', ukuran: 34, cls: 'tarik' });
        row.tombol = x; d.appendChild(x);
      }
      row.el = d; k.appendChild(d);
    });
  }

  /* ---------------------------------------------------------------- alur */
  function mulaiRonde(s) {
    var r = s.r = s.antre[s.no];
    r.kalimat = []; r.salah = 0; r.keliru = false; r.selesai = false; r.ditulis = 0; r.petunjuk3 = false;
    r.aktif = r.calon.map(function (c, i) { return i; });
    r.iSasaran = r.calon.indexOf(r.sasaran);
    s.tungguTarik = null; s.sibuk = false;
    labelWilayah(s); aturBintangHud(0); meter(s);
    ['rd-kabut1', 'rd-kabut2', 'rd-kabut3'].forEach(function (id) { var e = $(id); if (e) e.style.transition = 'opacity .5s'; e.style.opacity = id === 'rd-kabut2' ? 0.5 : (id === 'rd-kabut3' ? 0.7 : 0.55); });
    var w = Seni.gambar('warga-' + s.cfg.warga + '-cemas'); if (w) $('rd-warga').src = w.src;
    $('rd-ken-gambar').innerHTML = Seni.svg(184, 160, Seni.benda(r.sasaran.jenis, r.sasaran, 92, r.spec.satwa ? 66 : 84, { s: r.spec.satwa ? 0.55 : 0.62 }) + lencana(r, r.sasaran, 92, 128, 18));
    $('rd-ken-nama').textContent = STR.ronde.nama[s.cfg.id] ? STR.ronde.nama[s.cfg.id][r.sasaran.jenis] || STR.ronde.nama[s.cfg.id].x
      : U.fmt(STR.ronde.kenanganNama, { benda: cap(STR.ronde.benda[r.sasaran.jenis]), warga: STR.ronde.warga[s.cfg.id] });
    papan(s); baki(s); daftarKalimat(s); halamanKanan(s);
    var hook = r.spec.hook && !Save.data.hook;
    s.rel = []; s.ujiSalah = null;
    arahan(s, hook ? STR.ronde.arahanHook : arahanDasar(s));
    ucap(s, UI.esc(s.rel !== null && s.cfg.mode === 'rel' ? STR.ronde.ucapAwalRel[s.cfg.id] : STR.ronde.ucapAwal[r.spec.jenisSoal]), 'berpikir', true);
    bakiAktif(s, true);
    UI.bacakan(s.arahan);
    if (hook) setTimeout(function () { if (hidup(s) && !r.ditulis) UI.tunjuk(kristalEl(r.sasaran.warna), { fy: 0.2 }); }, U.TEST ? 50 : 700);
    UI.idle.atur(function () { return s.tungguTarik ? s.tungguTarik.tombol : langkahBerikut(s); });
  }
  function arahanDasar(s) { return s.cfg.mode === 'rel' ? STR.ronde.arahanRel[s.cfg.id] : STR.ronde.arahan[s.r.spec.jenisSoal]; }
  /* lencana kebiasaan satwa L3 di bawah gambar */
  function lencana(r, b, x, y, rr) {
    if (!r.spec.satwa) return '';
    var d = r.spec.dims, out = '', w = (rr || 22) * 2 + 6;
    d.forEach(function (dim, i) { out += Seni.lencanaKata(b[dim], x + (i - (d.length - 1) / 2) * w, y, rr || 22); });
    return out;
  }
  /* kalimat terbaik yang benar tentang sasaran (paling banyak menghembus), sebagai kalimat dan urutan kata */
  function kalimatTerbaik(s) {
    var r = s.r, sisaB = sisa(s), terbaik = null, nT = 99;
    var calon = s.cfg.mode === 'rel' ? Kabut.kalimatDim(r.sasaran.jenis, r.spec.dims || Kabut.DIM[r.sasaran.jenis]) : r.kristal.map(function (k) { return { pola: Kabut.PENDAPAT.indexOf(k) >= 0 ? 'pendapat' : 'is', kata: k }; });
    calon.forEach(function (kal) {
      if (Kabut.cocok(kal, r.sasaran) !== true) return;
      var kata = kataKalimat(kal);
      if (s.cfg.mode === 'rel' && !kata.every(function (w) { return r.kristal.indexOf(w) >= 0; })) return;
      var n = Kabut.saring([kal], sisaB).length;
      if (n < nT) { nT = n; terbaik = { kal: kal, kata: kata }; }
    });
    return terbaik;
  }
  function kataKalimat(kal) {
    if (kal.pola === 'is' || kal.pola === 'pendapat') return ['is', kal.kata];
    if (kal.pola === 'has') return kal.sifat ? ['has', kal.sifat, kal.bagian] : ['has', kal.bagian];
    if (kal.pola === 'can') return ['can', kal.kata];
    if (kal.pola === 'likes') return ['likes', kal.kata];
    if (kal.pola === 'lives') return ['lives in', kal.kata];
    return [];
  }
  /* langkah berikutnya menuju kalimat terbaik: data-id elemen (dipakai isyarat 8 detik, petunjuk ke-3, dan bot) */
  function langkahId(s) {
    var r = s.r;
    if (r.selesai) return 'lanjut';
    if (s.tungguTarik) return 'tarik';
    var t = kalimatTerbaik(s);
    if (!t) return null;
    if (s.cfg.mode !== 'rel') return 'kristal-' + t.kata[1];
    var cocokAwal = s.rel.every(function (w, i) { return t.kata[i] === w; });
    if (!cocokAwal) return 'hapus-kata';
    if (s.rel.length === t.kata.length) return 'kirim';
    return 'kristal-' + t.kata[s.rel.length];
  }
  function langkahBerikut(s) { var id = langkahId(s); return id ? document.querySelector('[data-id="' + id + '"]') : null; }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function kristalEl(kata) { return document.querySelector('#rd-baki [data-kata="' + kata + '"]'); }
  function sisa(s) { return s.r.aktif.map(function (i) { return s.r.calon[i]; }); }
  function kataTerbaik(s) { var t = kalimatTerbaik(s); return t ? t.kata[1] : null; }
  function terbangKristal(s, btn) {
    if (UI.kurangi || !btn) { Aud.sfx('lompat'); return Promise.resolve(); }
    var a = btn.getBoundingClientRect(), p = Stage.toLocal(a.left, a.top), kiri = $('rd-kiri');
    var tujuan = { x: parseFloat(getComputedStyle(kiri).left) + 10, y: parseFloat(getComputedStyle(kiri).top) + 50 + Math.min(2, s.r.kalimat.length) * (Stage.hp ? 62 : 66) };
    var c = btn.cloneNode(true); c.className = 'kristal kristal-terbang'; c.removeAttribute('data-id');
    c.style.left = p.x + 'px'; c.style.top = p.y + 'px';
    $('scene-root').appendChild(c);
    Aud.sfx('lompat');
    return Tween.run(380, function (e) {
      var x = p.x + (tujuan.x - p.x) * e, y = p.y + (tujuan.y - p.y) * e - Math.sin(e * Math.PI) * 120;
      c.style.left = x + 'px'; c.style.top = y + 'px'; c.style.transform = 'scale(' + (1 - 0.3 * e) + ') rotate(' + (-10 * Math.sin(e * Math.PI)) + 'deg)';
    }, Ease.easeInOutCubic).then(function () { c.remove(); });
  }
  function sinar(s) {
    if (UI.kurangi) return Tween.wait(120);
    var l = $('rd-sinar'), dari = [850, 250], ke = [1110, 520], papanP = [470, 400];
    Aud.sfx('sinar');
    l.innerHTML = Seni.svg(1280, 720, '<path id="rd-sinar1" d="M' + dari + 'L' + dari + '" stroke="#FFE27A" stroke-width="12" stroke-linecap="round" opacity=".9"/>' +
      '<path id="rd-sinar2" d="M' + ke + 'L' + ke + '" stroke="#FFF3A8" stroke-width="30" stroke-linecap="round" opacity="0"/>');
    var a = $('rd-sinar1'), b = $('rd-sinar2');
    return Tween.run(260, function (e) { a.setAttribute('d', 'M' + dari + 'L' + (dari[0] + (ke[0] - dari[0]) * e) + ' ' + (dari[1] + (ke[1] - dari[1]) * e)); })
      .then(function () {
        return Tween.run(300, function (e) {
          b.setAttribute('d', 'M' + ke + 'L' + (ke[0] + (papanP[0] - ke[0]) * e) + ' ' + (ke[1] + (papanP[1] - ke[1]) * e));
          b.setAttribute('opacity', (0.7 * (1 - e * 0.3)).toFixed(2)); a.setAttribute('opacity', (0.9 * (1 - e)).toFixed(2));
        });
      }).then(function () { return Tween.run(200, function (e) { b.setAttribute('opacity', (0.5 * (1 - e)).toFixed(2)); }); })
      .then(function () { l.innerHTML = ''; });
  }
  function hembus(s, ids) {
    var r = s.r;
    return Promise.all(ids.map(function (i, n) {
      var g = $('rd-c' + i), p = r.pos[i], arah = p[0] >= 470 ? 1 : -1;
      return Tween.wait(n * 90).then(function () {
        if (!hidup(s)) return;
        Aud.sfx('fuh', n);
        if (UI.kurangi) { aturTransform(g, p, 0, 0, 0, 1, 0); return; }
        return Tween.run(520, function (e) { aturTransform(g, p, arah * 150 * e, -60 * e, arah * 30 * e, 1 + 0.1 * Math.sin(e * Math.PI) - 0.3 * e, 1 - e); }, Ease.easeOutQuad);
      });
    }));
  }
  function kembalikan(s, ids) {
    var r = s.r;
    Aud.sfx('balik');
    return Promise.all(ids.map(function (i) {
      var g = $('rd-c' + i), p = r.pos[i], arah = p[0] >= 470 ? 1 : -1;
      if (UI.kurangi) { aturTransform(g, p, 0, 0, 0, 1, 1); return Promise.resolve(); }
      return Tween.run(420, function (e) { var k = 1 - e; aturTransform(g, p, arah * 150 * k, -60 * k, arah * 30 * k, 1 - 0.3 * k, e); }, Ease.easeOutBack);
    }));
  }
  function pilih(s, kata, btn) {
    var r = s.r;
    if (!r || s.sibuk || r.selesai || s.tungguTarik || Scenes.busy) return;
    UI.sembunyiTangan(true);
    if (s.cfg.mode === 'rel') {
      Aud.sfx('ting');
      /* ketuk ganda pada kristal yang sama dihitung satu kali */
      if (s.rel[s.rel.length - 1] === kata && performance.now() - s.tKata < 400) return;
      if (s.rel.length >= 3) { UI.toast(STR.ronde.relPenuh); UI.goyang($('rd-rel')); return; }
      s.tKata = performance.now();
      s.rel.push(kata); halamanKanan(s); UI.lompat($('rd-rel'));
      return;
    }
    kirimKalimat(s, { pola: Kabut.PENDAPAT.indexOf(kata) >= 0 ? 'pendapat' : 'is', kata: kata }, btn);
  }
  function kirimRel(s) {
    var r = s.r;
    if (!r || s.sibuk || r.selesai || s.tungguTarik || !s.rel.length) return;
    var h = Kabut.periksaRel(s.rel);
    if (h.kode) {
      /* salah tata bahasa: teropong berkabut, tidak ada yang terhembus */
      r.salah++;
      if (!s.cfg.lab) { Save.catatMis(h.kode); Save.catatSalah(h.kode === 'urutan' ? 'urutan' : (h.kode === 's-orang3' ? 'kebiasaan' : 'is-has')); }
      Aud.sfx('hmm');
      UI.goyang($('rd-rel'));
      ucap(s, STR.tata[h.kode] || STR.tata.susunan, 'berpikir');
      petunjuk(s);
      return;
    }
    s.rel = [];
    halamanKanan(s);
    kirimKalimat(s, h.kal, $('rd-kirim'));
  }
  function kirimKalimat(s, kal, btn) {
    var r = s.r;
    s.sibuk = true; bakiAktif(s, false);
    Voice.stop();
    Aud.sfx('ting');
    terbangKristal(s, s.cfg.mode === 'rel' ? null : btn).then(function () {
      if (!hidup(s)) return;
      var row = { kal: kal };
      r.kalimat.push(row); r.ditulis++;
      daftarKalimat(s);
      UI.lompat(row.el);
      if (UI.bisaSuara(Kabut.teks(kal), 'kalimat', 'en-US') && Save.data.settings.suara) Voice.say(Kabut.teks(kal), { tokoh: 'kalimat', lang: 'en-US' });
      return sinar(s).then(function () { return nilaiKalimat(s, row); });
    });
  }
  /* ciri yang dimiliki semua bayangan: pesan sesuai pola kalimatnya ("Semuanya punya sayap biru.") */
  function pesanUmum(kal) {
    var a = function (w) { return STR.arti[w] || w; };
    return U.fmt(STR.ronde.umpan.umum[kal.pola] || STR.ronde.umpan.umum.is, { kata: kal.pola === 'has' ? a(kal.bagian) + (kal.sifat ? ' ' + a(kal.sifat) : '') : a(kal.kata) });
  }
  /* kode miskonsepsi untuk ciri yang tidak sesuai sasaran, menurut kata yang ditulis murid */
  function misCiri(kal) {
    var w = kal.pola === 'is' ? kal.kata : kal.sifat;
    if (kal.pola === 'is' && Kabut.UKURAN.indexOf(w) >= 0) return 'ukuran-keliru';
    return Kabut.WARNA.indexOf(w) >= 0 ? 'warna-keliru' : 'ciri-keliru';
  }
  function nilaiKalimat(s, row) {
    if (!hidup(s)) return;
    var r = s.r, kal = row.kal, hasil = Kabut.nilai(kal, r.sasaran, sisa(s));
    var buang = r.aktif.filter(function (i) { return Kabut.cocok(kal, r.calon[i]) === false; });
    row.dibuang = buang;
    r.aktif = r.aktif.filter(function (i) { return buang.indexOf(i) < 0; });
    return hembus(s, buang).then(function () {
      if (!hidup(s)) return;
      meter(s);
      var tag = r.spec.tag || 'sifat';
      if (hasil === 'keliru') {
        r.salah++; r.keliru = true; row.keliru = true;
        if (!s.cfg.lab) { Save.catatMis(misCiri(kal)); Save.catatSalah(tag); }
        Aud.sfx('oops');
        s.tungguTarik = row; daftarKalimat(s);
        arahan(s, STR.ronde.arahanTarik);
        ucap(s, UI.esc(STR.ronde.umpan.keliru), 'terkejut').then(function () { if (hidup(s) && s.tungguTarik === row) UI.tunjuk(row.tombol, { fy: 0.3 }); });
        UI.goyang(row.el);
        s.sibuk = false;
        return;
      }
      if (hasil === 'pendapat' || hasil === 'umum') {
        r.salah++; row.redup = true; daftarKalimat(s);
        if (!s.cfg.lab) Save.catatMis(hasil === 'pendapat' ? 'pendapat' : 'ciri-umum');
        Aud.sfx('hmm');
        ucap(s, UI.esc(hasil === 'pendapat' ? STR.ronde.umpan.pendapat : pesanUmum(kal)), 'berpikir');
        petunjuk(s);
        s.sibuk = false; bakiAktif(s, true);
        return;
      }
      if (r.aktif.length === 1) { ketemu(s); return; }
      Aud.sfx('good');
      ucap(s, UI.esc(U.fmt(STR.ronde.umpan.sebagian, { n: r.aktif.length })), 'berpikir');
      s.sibuk = false; bakiAktif(s, true);
    });
  }
  function petunjuk(s) {
    var r = s.r;
    var tag = r.spec.tag || 'sifat';
    if (r.salah === 2) { $('rd-kenangan').classList.add('denyut'); arahan(s, STR.ronde.petunjuk2); UI.bacakan(STR.ronde.petunjuk2); if (!s.cfg.lab) Save.catatPetunjuk(tag); }
    if (r.salah >= 3) {
      if (!r.petunjuk3 && !s.cfg.lab) Save.catatPetunjuk(tag);
      r.petunjuk3 = true;
      var t = kalimatTerbaik(s), el = t ? kristalEl(t.kata[s.cfg.mode === 'rel' ? 0 : 1]) : null;
      if (t && s.cfg.mode === 'rel') t.kata.forEach(function (w) { var e = kristalEl(w); if (e) e.classList.add('sorot'); });
      if (el) {
        el.classList.add('sorot');
        arahan(s, s.cfg.mode === 'rel' ? U.fmt(STR.ronde.petunjuk3Rel, { k: Kabut.teks(t.kal) }) : STR.ronde.petunjuk3);
        setTimeout(function () { if (hidup(s)) UI.tunjuk(langkahBerikut(s) || el, { fy: 0.2 }); }, 400);
      }
    }
  }
  function tarik(s, row) {
    var r = s.r;
    if (!r || s.tungguTarik !== row || s.sibuk) return;
    s.sibuk = true;
    UI.sembunyiTangan(true);
    var lain = r.kalimat.filter(function (x) { return x !== row; });
    var balik = row.dibuang.filter(function (i) { return lain.every(function (x) { return Kabut.cocok(x.kal, r.calon[i]) !== false; }); });
    r.kalimat = lain;
    r.aktif = r.aktif.concat(balik).sort(function (a, b) { return a - b; });
    daftarKalimat(s);
    kembalikan(s, balik).then(function () {
      if (!hidup(s)) return;
      s.tungguTarik = null; meter(s);
      arahan(s, arahanDasar(s));
      petunjuk(s);
      if (r.salah < 3) ucap(s, UI.esc(STR.ronde.petunjuk2), 'menunjuk');
      s.sibuk = false; bakiAktif(s, true);
    });
  }
  function ketemu(s) {
    var r = s.r, i = r.iSasaran, p = r.pos[i];
    r.selesai = true;
    if (r.spec.hook) { Save.data.hook = true; }
    var b = 1 + (r.keliru ? 0 : 1) + (r.ditulis <= r.minimum ? 1 : 0);
    s.bintangRonde.push(b);
    var tag = r.spec.tag || 'sifat', tepat = r.salah === 0;
    if (!s.cfg.lab) {
      Save.catat(tag, tepat);
      Save.catatKalimat(r.ditulis, r.minimum);
      if (r.spec.ulang) Save.catatUlang(tag, tepat);
    }
    /* Lab: eksperimen bebas, tidak mengubah tingkat penopang */
    if (!s.cfg.lab) {
      var ad = s.adaptif[tag] || (s.adaptif[tag] = new Adaptif(1, 3, Save.tingkat(tag)));
      Save.aturTingkat(tag, ad.catat(tepat));
    }
    if (!tepat && !r.spec.ulang && !s.sudahUlang) {
      s.sudahUlang = true;
      var sp = {}, k, asal = r.spec.hook ? s.cfg.ronde[0] : r.spec;
      if (s.cfg.lab) asal = null;
      if (asal) {
        for (k in asal) sp[k] = asal[k];
        sp.ulang = true; delete sp.hook;
        s.antre.push(rondeBaru(sp)); s.total = s.antre.length;
      }
    }
    Save.data.kristal += b; Save.save();
    Aud.sfx('ketemu');
    /* Piko menukik ke sasaran lalu kembali */
    var piko = $('rd-piko'), x0 = parseFloat(getComputedStyle(piko).left), y0 = parseFloat(getComputedStyle(piko).top);
    gambarPiko(s, 'terbang'); Aud.sfx('terbang');
    var ke = { x: p[0] - 120, y: p[1] - 150 };
    var jalan = UI.kurangi ? Promise.resolve() : Tween.run(520, function (e) {
      piko.style.left = (x0 + (ke.x - x0) * e) + 'px'; piko.style.top = (y0 + (ke.y - y0) * e - Math.sin(e * Math.PI) * 80) + 'px';
    }, Ease.easeInOutCubic);
    jalan.then(function () {
      if (!hidup(s)) return;
      gambarCalon(s, i, 'sorot');
      UI.ledak(p[0], p[1], 18);
      ['rd-kabut1', 'rd-kabut2', 'rd-kabut3'].forEach(function (id) { $(id).style.opacity = 0; });
      var c = [p[0], p[1], 0]; s.pulih.push(c);
      Tween.run(700, function (e) { c[2] = 260 * e; aturMask(s); }, Ease.easeOutCubic);
      var w = Seni.gambar('warga-' + s.cfg.warga + '-senang'); if (w) $('rd-warga').src = w.src;
      UI.lompat($('rd-warga'));
      return UI.kurangi ? null : Tween.run(520, function (e) { piko.style.left = (ke.x + (x0 - ke.x) * e) + 'px'; piko.style.top = (ke.y + (y0 - ke.y) * e) + 'px'; }, Ease.easeInOutCubic);
    }).then(function () {
      if (!hidup(s)) return;
      piko.style.left = ''; piko.style.top = '';
      Aud.sfx('sorak');
      aturBintangHud(b);
      for (var n = 0; n < b; n++) (function (n) { Tween.wait(n * 160).then(function () { Aud.sfx('star', n); }); })(n);
      ucap(s, UI.esc(STR.ronde.ketemu[s.no % STR.ronde.ketemu.length]), 'sorak');
      var info = s.cfg.lab ? U.fmt(STR.ronde.labInfo, { n: r.ditulis, m: r.minimum }) : r.ditulis > r.minimum ? U.fmt(STR.ronde.lebih, { n: r.ditulis })
        : r.ditulis === 1 ? STR.ronde.bintang3 : U.fmt(STR.ronde.bintang3Banyak, { n: r.ditulis });
      arahan(s, info); halamanKanan(s, 'lanjut', info);
      UI.idle.atur(function () { return $('rd-lanjut'); });
      s.sibuk = false;
    });
  }
  function lanjut(s) {
    if (s.sibuk) return;
    Voice.stop();
    if (s.cfg.lab && s.no + 1 >= s.antre.length) s.antre.push(rondeLab(s));
    if (s.no + 1 < s.antre.length) {
      s.sibuk = true;
      var r = s.r;
      Promise.all(r.calon.map(function (c, i) {
        var g = $('rd-c' + i); if (!g || UI.kurangi) return null;
        return Tween.run(220, function (e) { g.style.opacity = (parseFloat(g.style.opacity || 1) * (1 - e)).toFixed(2); });
      })).then(function () { if (!hidup(s)) return; s.no++; mulaiRonde(s); });
      return;
    }
    var jml = s.bintangRonde.reduce(function (a, b) { return a + b; }, 0), bintang = Math.max(1, Math.round(jml / s.bintangRonde.length));
    var p3 = s.antre.filter(function (r) { return r.petunjuk3; }).length;
    Save.catatLevel(s.cfg.id, { selesai: true, bintang: bintang, petunjuk3: p3, detik: Math.round((performance.now() - s.t0) / 1000), santai: Save.data.settings.santai });
    Scenes.go('hasil', { level: s.cfg.id, bintang: bintang, kristal: jml });
  }

  /* Lab: setiap kalimat dicoba sendirian pada papan awal, berdampingan dengan kalimat yang paling membedakan */
  function banding(s) {
    var r = s.r, T = STR.lab, baris = [], sudah = {};
    r.kalimat.forEach(function (row) { var t = Kabut.teks(row.kal); if (!sudah[t]) { sudah[t] = 1; baris.push({ kal: row.kal, label: T.kalimatmu }); } });
    var terbaik = null, nT = 99;
    Kabut.kalimatDim(r.sasaran.jenis, r.spec.dims || Kabut.DIM[r.sasaran.jenis]).forEach(function (kal) {
      if (Kabut.cocok(kal, r.sasaran) !== true) return;
      var n = Kabut.saring([kal], r.calon).length; if (n < nT) { nT = n; terbaik = kal; }
    });
    if (terbaik && !sudah[Kabut.teks(terbaik)]) baris.push({ kal: terbaik, label: T.saran });
    baris = baris.slice(-4);
    var min = Math.min.apply(null, baris.map(function (b) { return b.kal.pola === 'pendapat' ? 99 : Kabut.saring([b.kal], r.calon).length; }));
    var o = UI.overlay(T.judul, 'panel-banding'), lebar = Math.min(70, Math.floor(500 / r.calon.length));
    o.body.insertAdjacentHTML('beforeend', '<p class="sorot-info" data-cek="pengantar banding">' + UI.esc(T.pengantar) + '</p>');
    var daftar = U.h('div', 'banding-daftar');
    baris.forEach(function (b) {
      var sisaB = Kabut.saring([b.kal], r.calon), n = sisaB.length, isi = '';
      r.calon.forEach(function (c, i) {
        var tinggal = sisaB.indexOf(c) >= 0;
        isi += '<g opacity="' + (tinggal ? 1 : 0.18) + '">' + Seni.benda(c.jenis, c, lebar * i + lebar / 2, 44, { s: 0.3, keadaan: c === r.sasaran ? 'sorot' : 'warna' }) + '</g>';
      });
      daftar.insertAdjacentHTML('beforeend', '<div class="banding-baris' + (n === min && b.kal.pola !== 'pendapat' ? ' terbaik' : '') + '"><span class="kal"><small>' + UI.esc(b.label) + '</small><span lang="en" data-cek="kalimat banding">' + UI.esc(Kabut.teks(b.kal)) + '</span></span>' +
        '<span class="papan-kecil">' + Seni.svg(lebar * r.calon.length, 88, isi) + '</span><span class="jumlah">' + UI.esc(b.kal.pola === 'pendapat' ? T.pendapat : n === 1 ? T.satu : U.fmt(T.sisa, { n: n })) + '</span></div>');
    });
    o.body.appendChild(daftar);
    UI.tombolTutup(o);
    Aud.sfx('tap');
  }
  function rondeLab(s) {
    var sp = s.cfg.jenis[Math.floor((U.TEST ? U.rng(s.antre.length + 9)() : Math.random()) * s.cfg.jenis.length)], k, c = { lab: true };
    for (k in sp) c[k] = sp[k];
    var r = rondeBaru(c); s.total = 0; return r;
  }
  Scenes.add('ronde', {
    enter: function (root, p) {
      var cfg = window[p.level || 'L1'] || window.L1;
      var s = st = { cfg: cfg, no: 0, antre: [], bintangRonde: [], pulih: [], adaptif: {}, sudahUlang: false, t0: performance.now(), ekspresi: 'senang', kedip: 3, rel: [] };
      if (cfg.lab) s.antre.push(rondeLab(s));
      else {
        if (cfg.hook) s.antre.push(rondeHook(cfg));
        cfg.ronde.forEach(function (sp) { s.no = s.antre.length; s.antre.push(rondeBaru(sp)); });
      }
      s.no = 0; s.total = s.antre.length;
      bangun(root, s);
      Aud.musik(cfg.musik);
      mulaiRonde(s);
    },
    exit: function () { st = null; UI.idle.atur(null); },
    update: function (dt) {
      var s = st; if (!s || UI.kurangi) return;
      s.kedip -= dt;
      if (s.ekspresi === 'senang' || s.ekspresi === 'berpikir') {
        if (s.kedip < 0 && s.kedip > -0.14 && s.ekspresi === 'senang') { var g = Seni.gambar('piko-kedip'); if (g && $('rd-piko').src.indexOf('kedip') < 0) $('rd-piko').src = g.src; }
        if (s.kedip <= -0.14) { gambarPiko(s, s.ekspresi); s.kedip = 3 + Math.random() * 2.5; }
      }
    },
    tata: function () { if (st) { labelWilayah(st); UI.muatBaki($('rd-baki')); } },
    uji: {
      keadaan: function () {
        var s = st; if (!s || !s.r) return { siap: false };
        return { siap: !s.sibuk, ronde: s.no, total: s.total, selesai: s.r.selesai, tungguTarik: !!s.tungguTarik, sisa: s.r.aktif.length, bintang: s.bintangRonde.slice(), salah: s.r.salah };
      },
      /* langkah benar berikutnya (diklik bot lewat DOM): data-id elemen */
      benar: function () { var s = st; if (!s || !s.r) return null; return langkahId(s); },
      pesan: pesanUmum,
      /* satu kesalahan per ronde: SEBUT = ciri keliru; REL = salah tata bahasa (is + bagian, atau like tanpa -s) */
      salah: function () {
        var s = st; if (!s || !s.r || s.r.selesai || s.tungguTarik) return null;
        if (s.cfg.mode !== 'rel') {
          var k = s.r.kristal.filter(function (kata) { return Kabut.PENDAPAT.indexOf(kata) < 0 && Kabut.cocok({ pola: 'is', kata: kata }, s.r.sasaran) === false; });
          return k.length ? 'kristal-' + k[0] : null;
        }
        if (!s.ujiSalah) {
          var kr = s.r.kristal, bagian = kr.filter(function (w) { return Kabut.kelas(w) === 'bagian'; })[0];
          if (kr.indexOf('is') >= 0 && bagian) s.ujiSalah = ['is', bagian];
          else if (kr.indexOf('like') >= 0) s.ujiSalah = ['like', kr.filter(function (w) { return Kabut.kelas(w) === 'makanan'; })[0]];
          else if (kr.indexOf('live in') >= 0) s.ujiSalah = ['live in', kr.filter(function (w) { return Kabut.kelas(w) === 'rumah'; })[0]];
          else return null;
          if (s.rel.length) return 'hapus-kata';
        }
        if (s.ujiSalah.dikirim) return null;
        if (s.rel.length < s.ujiSalah.length) return 'kristal-' + s.ujiSalah[s.rel.length];
        s.ujiSalah.dikirim = true; return 'kirim';
      }
    }
  });
})();
