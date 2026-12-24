/* L4 Desa Kabut: SUSUN (brief 6b). Murid memilih 4 dari 8 kalimat untuk Poster HILANG! dan mengurutkannya: perkenalan di baris 1.
   Tempel: bila baris 1 bukan perkenalan, warga bingung (struktur). Bila benar, barang warga yang tidak cocok dengan salah satu baris
   pulang (terhembus). Tinggal barang yang dicari = ketemu. Kartu keliru membuat barang yang dicari ikut pulang.
   Bintang: 1 ketemu, +1 tanpa kartu keliru, +1 berhasil pada Tempel pertama. */
(function () {
  var st = null;
  function $(id) { return document.getElementById(id); }
  function hidup(s) { return st === s; }
  var SK = { layang: 0.5, payung: 0.5, bola: 0.55, kupu: 0.52, kucing: 0.52, burung: 0.52 };

  function teksKartu(k) { return k.teks || Kabut.teks(k.kal); }
  /* poster 3-4: kartu perkenalan dirakit murid ("This is my ___.") sebelum bisa ditaruh */
  function teksK(s, k) { return s.rakit && k.tipe === 'perkenalan' ? (s.bendaRakit ? 'This is my ' + s.bendaRakit + '.' : STR.poster.rakitKartu) : teksKartu(k); }
  function bendaBenar(s) { return Kabut.EN_JENIS[s.p.sasaran.jenis]; }
  function pilihBenda(s, ki) {
    var T = STR.poster, benar = bendaBenar(s), lain = ['kite', 'umbrella', 'ball', 'cat', 'bird'].filter(function (w) { return w !== benar; });
    var keliru = s.p.kartu.filter(function (k) { return k.kal.pola === 'this' && k.kal.kata !== benar; }).map(function (k) { return k.kal.kata; });
    var pil = [benar].concat(keliru.slice(0, 1)), rnd = U.TEST ? U.rng(70 + s.no) : Math.random;
    lain.forEach(function (w) { if (pil.length < 3 && pil.indexOf(w) < 0) pil.push(w); });
    for (var i = pil.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = pil[i]; pil[i] = pil[j]; pil[j] = t; }
    var o = UI.overlay(T.rakitJudul, 'panel-rakit');
    o.body.insertAdjacentHTML('beforeend', '<div class="rakit-isi"><div class="rakit-gambar">' + Seni.bendaSvg(s.p.sasaran.jenis, s.p.sasaran, 200, 170, 0.6) + '</div>' +
      '<div class="rakit-kanan"><p class="sorot-info" id="ps-rakit-teks" data-cek="arahan rakit">' + UI.esc(T.rakitArahan) + '</p><p class="pratinjau-rakit" lang="en">This is my <span class="kosong">&nbsp;</span>.</p></div></div>');
    var bar = U.h('div', 'baris-tombol baris-rakit');
    pil.forEach(function (w) {
      var b = Input.button('<span class="label-tombol" lang="en">' + w + '</span>', 'kedua alir kristal-rakit', function () {
        if (w === benar) {
          s.bendaRakit = w; s.pilihan = null; Aud.sfx('ting');
          o.close(); taruh(s, ki);
          return;
        }
        s.salah++; Save.catatMis('perkenalan-keliru'); Save.catatSalah('struktur');
        Aud.sfx('hmm'); UI.goyang(b); b.disabled = true;
        document.getElementById('ps-rakit-teks').textContent = T.rakitSalah;
        UI.bacakan(T.rakitSalah);
      }, { id: 'benda-' + w });
      bar.appendChild(b);
    });
    o.body.appendChild(bar);
    UI.tombolTutup(o);
    o.onClose = function () { s.pilihan = null; };
    s.pilihan = { benar: benar, salah: pil.filter(function (w) { return w !== benar; })[0] };
    UI.bacakan(T.rakitArahan);
    setTimeout(function () { UI.fokus(bar.firstChild); }, 40);
  }
  function gambarPiko(s, e) { var g = Seni.gambar('piko-' + e) || Seni.gambar('piko-senang'); if (g) $('ps-piko').src = g.src; }
  function ucap(s, teks, e) {
    gambarPiko(s, e || 'senang');
    var u = $('ps-ucap'); u.innerHTML = '<span class="isi-ucap" data-cek="ucapan Piko">' + UI.esc(teks) + '</span>';
    u.classList.remove('tampil'); void u.offsetWidth; u.classList.add('tampil');
    return UI.bacakan(teks);
  }
  function bangun(root, s) {
    var latar = Seni.src(s.cfg.latar);
    root.insertAdjacentHTML('beforeend',
      '<img class="lt-latar rd-abu" src="' + latar + '" alt=""><img class="lt-latar" id="ps-warna" src="' + latar + '" alt="" style="opacity:0;transition:opacity .8s">' +
      '<div class="lapis rd-selubung tembus" id="ps-selubung"></div>' +
      '<img class="abs" id="ps-papan" src="' + Seni.src('papan-desa') + '" alt="">' +
      '<div id="ps-poster"><div class="judul-poster">' + UI.esc(STR.poster.judulPoster) + '</div><div id="ps-baris"></div></div>' +
      '<div class="lapis tembus" id="ps-barang"></div>' +
      '<img class="abs napas" id="rd-warga" alt="">' +
      '<div class="lencana" id="rd-label" data-cek="label"></div><div class="abs" id="rd-bintang"></div>' +
      '<div class="arahan" id="ps-arahan"><div class="teks" id="ps-arahan-teks" data-cek="arahan">' + UI.esc(STR.poster.arahan) + '</div></div>' +
      '<div id="ps-kartu"></div>' +
      '<img class="abs napas" id="ps-piko" alt="Piko"><div class="gelembung ekor-kanan" id="ps-ucap" aria-live="polite"></div>');
    var ken = U.h('div', '', '<span class="judul-k" id="ps-ken-judul" data-cek="judul kenangan"></span><span class="gambar-k" id="ps-ken-gambar"></span><span class="nama-k" id="ps-ken-nama" data-cek="nama kenangan"></span>');
    ken.id = 'rd-kenangan'; root.appendChild(ken);
    var peta = UI.tombolIkon('peta', STR.ikon.peta, function () { Voice.stop(); Scenes.go('peta'); }, { id: 'peta', ukuran: 44 }); peta.id = 'rd-peta'; root.appendChild(peta);
    var jeda = UI.tombolIkon('jeda', STR.ikon.jeda, function () { UI.jeda({ ulangi: function () { Scenes.go('poster', { level: 'L4' }); }, peta: function () { Scenes.go('peta'); } }); }, { id: 'jeda', ukuran: 44 });
    jeda.id = 'rd-jeda'; root.appendChild(jeda);
    $('ps-arahan').appendChild(UI.tombolIkon('dengar', STR.ikon.dengar, function () { UI.bacakan(STR.poster.arahan, true); }, { id: 'dengar', kelasWarna: 'ungu', warna: '#FFFFFF', ukuran: 36 }));
    var tempel = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.tempel) + '</span>', 'utama', function () { tempelPoster(s); }, { id: 'tempel' });
    tempel.id = 'ps-tempel'; root.appendChild(tempel);
  }
  function bintangHud(n) {
    var b = ''; for (var i = 0; i < 3; i++) b += Seni.bintang(32 + i * 62, 32, 26, i < n);
    $('rd-bintang').innerHTML = Seni.svg(190, 64, b);
  }
  function mulai(s) {
    var p = s.p = s.cfg.poster[s.no];
    s.slot = [null, null, null, null]; s.salah = 0; s.keliru = false; s.tempelKe = 0; s.selesai = false; s.sibuk = false;
    s.rakit = s.no >= 2; s.bendaRakit = null; s.pilihan = null; s.salahRakitUji = false; s.salahUji = false;
    var rnd = U.TEST ? U.rng(40 + s.no) : Math.random;
    s.urut = p.kartu.map(function (k, i) { return i; });
    for (var i = s.urut.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = s.urut[i]; s.urut[i] = s.urut[j]; s.urut[j] = t; }
    s.calon = p.calon.concat([p.sasaran]);
    var acakC = s.calon.map(function (c, i) { return i; });
    for (i = acakC.length - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); t = acakC[i]; acakC[i] = acakC[j]; acakC[j] = t; }
    s.calon = acakC.map(function (i) { return s.calon[i]; });
    $('rd-label').textContent = U.fmt(Stage.hp ? STR.poster.labelHp : STR.poster.label, { n: s.no + 1, t: s.cfg.poster.length });
    bintangHud(0);
    var w = Seni.gambar('warga-dara-cemas'); if (w) $('rd-warga').src = w.src;
    $('ps-ken-judul').textContent = STR.ronde.kenangan;
    $('ps-ken-gambar').innerHTML = Seni.bendaSvg(p.sasaran.jenis, p.sasaran, 184, 160, 0.6);
    $('ps-ken-nama').textContent = U.fmt(STR.poster.kenangan, { p: p.pemilik });
    barang(s); kartu(s); poster(s);
    $('ps-tempel').classList.remove('tampil-lanjut');
    Input.label($('ps-tempel'), '<span class="label-tombol">' + UI.esc(STR.tombol.tempel) + '</span>');
    ucap(s, s.rakit ? STR.poster.rakitUcap : U.fmt(STR.poster.ucapAwal, { p: p.pemilik }), 'menunjuk');
    UI.idle.atur(function () { return langkahEl(s); });
  }
  function posBarang(n) { var out = []; for (var i = 0; i < n; i++) out.push([300 + i * (Stage.hp ? 112 : 118), 640]); return out; }
  function barang(s) {
    var pos = s.pos = posBarang(s.calon.length), isi = '';
    s.calon.forEach(function (c, i) { isi += '<g id="ps-b' + i + '" transform="translate(' + pos[i][0] + ' ' + pos[i][1] + ')">' + Seni.benda(c.jenis, c, 0, 0, { s: SK[c.jenis] || 0.5, keadaan: 'bayangan' }) + '</g>'; });
    $('ps-barang').innerHTML = Seni.svg(1280, 720, isi);
  }
  function kartu(s) {
    var w = $('ps-kartu'); w.innerHTML = '';
    s.urut.forEach(function (ki) {
      var k = s.p.kartu[ki], dipakai = s.slot.indexOf(ki) >= 0;
      var rakitIni = s.rakit && k.tipe === 'perkenalan' && !s.bendaRakit;
      var b = Input.button('<span class="teks-kartu" lang="en" data-cek="kartu">' + UI.esc(teksK(s, k)) + '</span>', 'kedua alir kartu-poster' + (dipakai ? ' dipakai' : '') + (s.sorot === ki ? ' sorot' : '') + (rakitIni ? ' rakit' : ''), function () { taruh(s, ki); }, { id: 'kartu-' + ki });
      b.disabled = dipakai || s.selesai;
      w.appendChild(b);
    });
  }
  function poster(s) {
    var w = $('ps-baris'); w.innerHTML = '';
    s.slot.forEach(function (ki, i) {
      if (ki == null) { w.insertAdjacentHTML('beforeend', '<div class="baris-poster kosong"><span class="no">' + (i + 1) + '</span><span>' + (i === 0 ? '' : '') + '</span></div>'); return; }
      var b = Input.button('<span class="no">' + (i + 1) + '</span><span class="teks-kartu" lang="en" data-cek="baris poster">' + UI.esc(teksK(s, s.p.kartu[ki])) + '</span>' + UI.ikon('hapus', 24),
        'kedua alir baris-poster', function () { lepas(s, i); }, { id: 'slot-' + i, aria: STR.ikon.lepasKartu });
      b.disabled = s.selesai;
      w.appendChild(b);
    });
    var penuh = s.slot.every(function (x) { return x != null; });
    $('ps-tempel').disabled = !penuh && !s.selesai;
  }
  function taruh(s, ki) {
    if (s.sibuk || s.selesai) return;
    var i = s.slot.indexOf(null);
    if (i < 0) { UI.toast(STR.poster.penuh); return; }
    UI.sembunyiTangan(true);
    if (s.rakit && s.p.kartu[ki].tipe === 'perkenalan' && !s.bendaRakit) { Aud.sfx('tap'); pilihBenda(s, ki); return; }
    Aud.sfx('lompat'); s.slot[i] = ki; s.sorot = null;
    kartu(s); poster(s);
    if (UI.bisaSuara(teksK(s, s.p.kartu[ki]), 'kalimat', 'en-US') && Save.data.settings.suara) Voice.say(teksK(s, s.p.kartu[ki]), { tokoh: 'kalimat', lang: 'en-US' });
  }
  function lepas(s, i) {
    if (s.sibuk || s.selesai) return;
    Aud.sfx('tap'); s.slot[i] = null;
    /* rapatkan ke atas */
    s.slot = s.slot.filter(function (x) { return x != null; }); while (s.slot.length < 4) s.slot.push(null);
    kartu(s); poster(s);
  }
  function animasiPulang(s, ids) {
    return Promise.all(ids.map(function (i, n) {
      var g = $('ps-b' + i), p = s.pos[i];
      return Tween.wait(n * 110).then(function () {
        if (!hidup(s)) return;
        Aud.sfx('fuh', n);
        if (UI.kurangi) { g.style.opacity = 0; return; }
        return Tween.run(480, function (e) { g.setAttribute('transform', 'translate(' + p[0] + ' ' + (p[1] + 90 * e) + ') scale(' + (1 - 0.3 * e) + ')'); g.style.opacity = 1 - e; }, Ease.easeInOutCubic);
      });
    }));
  }
  function kembalikan(s) {
    s.calon.forEach(function (c, i) { var g = $('ps-b' + i); g.setAttribute('transform', 'translate(' + s.pos[i][0] + ' ' + s.pos[i][1] + ')'); g.style.opacity = 1; });
    Aud.sfx('balik');
  }
  function tempelPoster(s) {
    if (s.selesai) { lanjut(s); return; }
    if (s.sibuk || s.slot.indexOf(null) >= 0) return;
    s.sibuk = true; s.tempelKe++; UI.sembunyiTangan(true);
    var kartuP = s.slot.map(function (ki) { return s.p.kartu[ki]; });
    Aud.sfx('pilih');
    if (kartuP[0].tipe !== 'perkenalan') {
      /* perkenalan ada tetapi menyebut barang lain: pesannya berbeda dari poster tanpa perkenalan */
      var salahBenda = kartuP[0].kal.pola === 'this';
      s.salah++; Save.catatMis(salahBenda ? 'perkenalan-keliru' : 'tanpa-perkenalan'); Save.catatSalah('struktur');
      var w = Seni.gambar('warga-dara-cemas'); if (w) $('rd-warga').src = w.src;
      Aud.sfx('hmm'); UI.goyang($('ps-poster'));
      ucap(s, salahBenda ? STR.poster.perkenalanSalah : STR.poster.tanpaPerkenalan, 'berpikir');
      if (s.salah >= 2) { s.sorot = s.p.kartu.findIndex(function (k) { return k.tipe === 'perkenalan'; }); kartu(s); }
      s.sibuk = false;
      return;
    }
    ucap(s, STR.poster.datang, 'terbang');
    var kal = kartuP.map(function (k) { return k.kal; });
    var buang = [];
    s.calon.forEach(function (c, i) { if (kal.some(function (k) { return Kabut.cocok(k, c) === false; })) buang.push(i); });
    var iS = s.calon.indexOf(s.p.sasaran);
    Tween.wait(500).then(function () { return animasiPulang(s, buang); }).then(function () {
      if (!hidup(s)) return;
      var sisa = s.calon.length - buang.length;
      if (buang.indexOf(iS) >= 0) {
        s.salah++; s.keliru = true; Save.catatMis('kartu-keliru'); Save.catatSalah('pembeda');
        Aud.sfx('oops'); ucap(s, STR.poster.keliru, 'terkejut');
        if (s.salah >= 2) { s.sorot = s.slot.filter(function (ki) { return s.p.kartu[ki].tipe === 'keliru'; })[0]; }
        return Tween.wait(1400).then(function () { if (hidup(s)) { kembalikan(s); kartu(s); s.sibuk = false; } });
      }
      if (sisa > 1) {
        s.salah++; var adaPendapat = kartuP.some(function (k) { return k.tipe === 'pendapat'; });
        Save.catatMis(adaPendapat ? 'pendapat' : 'kurang-pembeda');
        Aud.sfx('hmm'); ucap(s, adaPendapat ? STR.poster.pendapat + ' ' + U.fmt(STR.poster.lebih, { n: sisa - 1 }) : U.fmt(STR.poster.lebih, { n: sisa - 1 }), 'berpikir');
        if (s.salah >= 2) { s.sorot = s.slot.filter(function (ki) { return s.p.kartu[ki].tipe === 'pendapat'; })[0]; }
        return Tween.wait(1400).then(function () { if (hidup(s)) { kembalikan(s); kartu(s); s.sibuk = false; } });
      }
      ketemu(s, iS);
    });
  }
  function ketemu(s, i) {
    s.selesai = true; s.sibuk = false;
    var b = 1 + (s.keliru ? 0 : 1) + (s.tempelKe === 1 ? 1 : 0);
    s.bintang.push(b);
    Save.catat('struktur', s.tempelKe === 1); Save.catat('pembeda', !s.keliru);
    Save.data.kristal += b; Save.save();
    var c = s.calon[i], g = $('ps-b' + i);
    g.innerHTML = Seni.benda(c.jenis, c, 0, 0, { s: SK[c.jenis] || 0.5, keadaan: 'sorot' });
    Aud.sfx('ketemu'); UI.ledak(s.pos[i][0], s.pos[i][1] - 30, 16);
    var w = Seni.gambar('warga-dara-senang'); if (w) $('rd-warga').src = w.src;
    UI.lompat($('rd-warga'));
    bintangHud(b);
    for (var n = 0; n < b; n++) (function (n) { Tween.wait(n * 160).then(function () { Aud.sfx('star', n); }); })(n);
    if (s.no === s.cfg.poster.length - 1) $('ps-warna').style.opacity = 1;
    ucap(s, STR.poster.ketemu, 'sorak');
    kartu(s); poster(s);
    Input.label($('ps-tempel'), '<span class="label-tombol">' + UI.esc(STR.tombol.lanjut) + '</span>' + UI.ikon('kirim', 30, '#FFFFFF'));
    $('ps-tempel').disabled = false; $('ps-tempel').dataset.id = 'lanjut';
    UI.idle.atur(function () { return $('ps-tempel'); });
    setTimeout(function () { UI.fokus($('ps-tempel')); }, 60);
  }
  function lanjut(s) {
    Voice.stop();
    $('ps-tempel').dataset.id = 'tempel';
    if (s.no + 1 < s.cfg.poster.length) { s.no++; mulai(s); return; }
    var jml = s.bintang.reduce(function (a, b) { return a + b; }, 0), bintang = Math.max(1, Math.round(jml / s.bintang.length));
    Save.catatLevel('L4', { selesai: true, bintang: bintang, detik: Math.round((performance.now() - s.t0) / 1000), santai: Save.data.settings.santai });
    Scenes.go('hasil', { level: 'L4', bintang: bintang, kristal: jml });
  }
  /* langkah benar berikutnya (isyarat 8 detik dan bot) */
  function langkahId(s) {
    if (s.selesai) return 'lanjut';
    if (s.pilihan) return 'benda-' + s.pilihan.benar;
    var benar = s.p.kartu.map(function (k, i) { return i; }).filter(function (i) { return s.p.kartu[i].tipe === 'perkenalan' || s.p.kartu[i].tipe === 'pembeda'; });
    benar.sort(function (a, b) { return (s.p.kartu[a].tipe === 'perkenalan' ? -1 : 0) - (s.p.kartu[b].tipe === 'perkenalan' ? -1 : 0); });
    for (var i = 0; i < 4; i++) {
      var ki = s.slot[i];
      if (ki == null) return 'kartu-' + benar.filter(function (x) { return s.slot.indexOf(x) < 0; })[0];
      if (i === 0 ? s.p.kartu[ki].tipe !== 'perkenalan' : benar.indexOf(ki) < 0) return 'slot-' + i;
    }
    return 'tempel';
  }
  function langkahEl(s) { return document.querySelector('[data-id="' + langkahId(s) + '"]'); }

  Scenes.add('poster', {
    enter: function (root) {
      var s = st = { cfg: window.L4, no: 0, bintang: [], t0: performance.now() };
      bangun(root, s);
      Aud.musik(s.cfg.musik);
      mulai(s);
    },
    exit: function () { st = null; UI.idle.atur(null); },
    tata: function () { if (st) $('rd-label').textContent = U.fmt(Stage.hp ? STR.poster.labelHp : STR.poster.label, { n: st.no + 1, t: st.cfg.poster.length }); },
    uji: {
      keadaan: function () { var s = st; return s ? { siap: !s.sibuk, poster: s.no, selesai: s.selesai, slot: s.slot.slice(), bintang: s.bintang.slice() } : { siap: false }; },
      benar: function () { return st ? langkahId(st) : null; },
      /* satu kesalahan per poster: perkenalan di baris terakhir */
      salah: function () {
        var s = st; if (!s || s.selesai || s.salahUji) return null;
        if (s.pilihan) { if (!s.salahRakitUji) { s.salahRakitUji = true; return 'benda-' + s.pilihan.salah; } return 'benda-' + s.pilihan.benar; }
        var benar = s.p.kartu.map(function (k, i) { return i; }).filter(function (i) { return s.p.kartu[i].tipe === 'pembeda'; });
        var per = s.p.kartu.findIndex(function (k) { return k.tipe === 'perkenalan'; });
        var urut = benar.concat([per]);
        for (var i = 0; i < 4; i++) if (s.slot[i] == null) return 'kartu-' + urut[i];
        s.salahUji = true; return 'tempel';
      }
    }
  });
})();
