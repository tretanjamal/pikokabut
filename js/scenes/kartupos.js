/* L5 Pantai Ajaib: SUNTING (brief 6b). Kartu pos Piko berisi 3 kesalahan (kapital, There is/are, fakta, a/an, urutan, titik).
   Murid mengetuk kata yang salah lalu memilih perbaikannya. Kata yang sudah benar hanya bergoyang lembut.
   Kirim: bila masih ada kesalahan, perahu tamu berputar balik; bila semua benar, tamu tiba di tempat yang digambarkan.
   Bintang: 1 terkirim, +1 tanpa pilihan perbaikan yang salah, +1 tanpa ketukan acak dan tanpa kirim terlalu cepat. */
(function () {
  var st = null;
  function $(id) { return document.getElementById(id); }
  function hidup(s) { return st === s; }
  function gambarPiko(e) { var g = Seni.gambar('piko-' + e) || Seni.gambar('piko-senang'); if (g) $('kp-piko').src = g.src; }
  function ucap(teks, e) {
    gambarPiko(e || 'senang');
    var u = $('kp-ucap'); u.innerHTML = '<span class="isi-ucap" data-cek="ucapan Piko">' + UI.esc(teks) + '</span>';
    u.classList.remove('tampil'); void u.offsetWidth; u.classList.add('tampil');
    return UI.bacakan(teks);
  }
  /* "kata {salah|benar|lain} kata" -> token: { teks } atau { salah, benar, lain, jenis, beres } */
  function urai(k) {
    var out = [], i = 0;
    k.teks.split(/(\{[^}]+\})/).forEach(function (bagian) {
      if (!bagian) return;
      if (bagian.charAt(0) === '{') { var p = bagian.slice(1, -1).split('|'); out.push({ salah: p[0], benar: p[1], lain: p[2], jenis: k.jenis[i++], beres: false }); return; }
      /* tanda baca yang terpisah (sesudah kata yang bisa disunting) menempel pada kata sebelumnya */
      bagian.split(/\s+/).forEach(function (w) { if (!w) return; if (/^[.,!?]+$/.test(w) && out.length) out[out.length - 1].tanda = w; else out.push({ teks: w }); });
    });
    return out;
  }
  function teksJadi(s) { return s.token.map(function (t) { return (t.teks || (t.beres ? t.benar : t.salah)) + (t.tanda || ''); }).join(' '); }
  function bangun(root, s) {
    var latar = Seni.src(s.cfg.latar);
    root.insertAdjacentHTML('beforeend',
      '<img class="lt-latar rd-abu" src="' + latar + '" alt=""><img class="lt-latar" id="kp-warna" src="' + latar + '" alt="" style="opacity:0;transition:opacity .8s">' +
      '<div class="lapis rd-selubung tembus"></div>' +
      '<img class="abs" id="kp-kartu-img" src="' + Seni.src('kartu-pos') + '" alt="">' +
      /* kertas senada menutup garis tengah dan garis alamat kartu, supaya kalimat tidak melintasi garis */
      '<div id="kp-tutup" class="tembus"><span class="tutup-a"></span><span class="tutup-b"></span></div>' +
      '<div id="kp-teks" lang="en"></div>' +
      '<div id="kp-tempat"><span class="judul-k" data-cek="judul tempat" id="kp-tempat-judul"></span><img id="kp-tempat-img" alt=""></div>' +
      '<img class="abs" id="kp-perahu" src="' + Seni.src('perahu-tamu') + '" alt="">' +
      '<img class="abs napas" id="kp-warga" alt="">' +
      '<div class="lencana" id="rd-label" data-cek="label"></div><div class="abs" id="rd-bintang"></div>' +
      '<div class="arahan" id="kp-arahan"><div class="teks" id="kp-arahan-teks" data-cek="arahan">' + UI.esc(STR.kartupos.arahan) + '</div></div>' +
      '<img class="abs napas" id="kp-piko" alt="Piko"><div class="gelembung ekor-kanan" id="kp-ucap" aria-live="polite"></div>' +
      '<div id="kp-pilihan" class="tersembunyi-pilihan"></div>');
    var peta = UI.tombolIkon('peta', STR.ikon.peta, function () { Voice.stop(); Scenes.go('peta'); }, { id: 'peta', ukuran: 44 }); peta.id = 'rd-peta'; root.appendChild(peta);
    var jeda = UI.tombolIkon('jeda', STR.ikon.jeda, function () { UI.jeda({ ulangi: function () { Scenes.go('kartupos', { level: 'L5' }); }, peta: function () { Scenes.go('peta'); } }); }, { id: 'jeda', ukuran: 44 });
    jeda.id = 'rd-jeda'; root.appendChild(jeda);
    $('kp-arahan').appendChild(UI.tombolIkon('dengar', STR.ikon.dengar, function () { UI.bacakan(STR.kartupos.arahan, true); }, { id: 'dengar', kelasWarna: 'ungu', warna: '#FFFFFF', ukuran: 36 }));
    var kirim = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.kirim) + '</span>' + UI.ikon('kirim', 30, '#FFFFFF'), 'utama', function () { kirimKartu(s); }, { id: 'kirim' });
    kirim.id = 'kp-kirim'; root.appendChild(kirim);
  }
  function bintangHud(n) { var b = ''; for (var i = 0; i < 3; i++) b += Seni.bintang(32 + i * 62, 32, 26, i < n); $('rd-bintang').innerHTML = Seni.svg(190, 64, b); }
  function mulai(s) {
    var k = s.k = s.cfg.kartu[s.no];
    s.token = urai(k); s.salahPilih = 0; s.salahKetuk = 0; s.kirimDini = 0; s.selesai = false; s.sibuk = false; s.coba = 0; s.tMulai = performance.now();
    $('rd-label').textContent = U.fmt(Stage.hp ? STR.kartupos.labelHp : STR.kartupos.label, { n: s.no + 1, t: s.cfg.kartu.length });
    bintangHud(0);
    $('kp-tempat-judul').textContent = U.fmt(STR.kartupos.kenangan, { t: k.nama });
    $('kp-tempat-img').src = Seni.src(k.tempat);
    var w = Seni.gambar('warga-penyu-bingung'); if (w) $('kp-warga').src = w.src;
    $('kp-perahu').style.left = ''; $('kp-perahu').style.transform = '';
    Input.label($('kp-kirim'), '<span class="label-tombol">' + UI.esc(STR.tombol.kirim) + '</span>' + UI.ikon('kirim', 30, '#FFFFFF'));
    $('kp-kirim').dataset.id = 'kirim';
    teks(s); tutupPilihan();
    ucap(STR.kartupos.ucapAwal, 'menunjuk');
    UI.idle.atur(function () { return langkahEl(s); });
  }
  function teks(s) {
    var w = $('kp-teks'); w.innerHTML = '';
    s.token.forEach(function (t, i) {
      var isi = t.teks || (t.beres ? t.benar : t.salah);
      var b = U.h('button', 'kata-kp' + (t.beres ? ' beres' : '') + (s.sorot && !t.teks && !t.beres ? ' sorot' : ''), UI.esc(isi));
      b.type = 'button'; b.dataset.id = 'kata-' + i;
      b.addEventListener('pointerdown', function () { Aud.init(); });
      b.addEventListener('click', function () { ketuk(s, i, b); });
      b.disabled = s.selesai;
      if (t.tanda) { var g = U.h('span', 'kata-grup'); g.appendChild(b); g.insertAdjacentHTML('beforeend', '<span class="tanda-kp">' + UI.esc(t.tanda) + '</span>'); w.appendChild(g); }
      else w.appendChild(b);
    });
  }
  /* fakta tempat dan There is/are melatih deskripsi tempat; sisanya menyunting */
  function tagKata(t) { return t.jenis === 'fakta' || t.jenis === 'there' ? 'tempat' : 'sunting'; }
  function tutupPilihan() { var p = $('kp-pilihan'); p.innerHTML = ''; p.className = 'tersembunyi-pilihan'; }
  function ketuk(s, i, el) {
    if (s.sibuk || s.selesai) return;
    UI.sembunyiTangan(true);
    var t = s.token[i];
    if (t.teks || t.beres) {
      s.salahKetuk++; Aud.sfx('tap'); UI.goyang(el); UI.toast(STR.kartupos.benar); tutupPilihan();
      return;
    }
    Aud.sfx('pilih');
    var rnd = U.TEST ? U.rng(i + 3) : Math.random, opsi = rnd() < 0.5 ? [t.benar, t.lain] : [t.lain, t.benar];
    var p = $('kp-pilihan'); p.className = 'pilihan-kp';
    p.innerHTML = '<span class="judul-pilihan">' + UI.esc(STR.kartupos.pilih) + '</span>';
    opsi.forEach(function (o, n) {
      var b = Input.button('<span class="label-tombol" lang="en">' + UI.esc(o) + '</span>', 'kedua alir', function () { pilihOpsi(s, i, o, b); }, { id: 'opsi-' + n });
      p.appendChild(b);
    });
    var r = el.getBoundingClientRect(), a = Stage.toLocal(r.left, r.bottom);
    p.style.left = Math.max(10, Math.min(1280 - (Stage.hp ? 760 : 700), a.x - 40)) + 'px';
    p.style.top = Math.min(720 - (Stage.hp ? 230 : 180), a.y + 8) + 'px';
    s.pilihAktif = i;
  }
  function pilihOpsi(s, i, o, b) {
    var t = s.token[i];
    if (o === t.benar) {
      t.beres = true; tutupPilihan(); Aud.sfx('good');
      Save.catat(tagKata(t), !t.salahSekali);
      teks(s);
      var sisa = s.token.filter(function (x) { return !x.teks && !x.beres; }).length;
      ucap(sisa ? U.fmt(STR.kartupos.sisa, { n: sisa }) + ' ' + STR.kartupos.jenis[t.jenis] : STR.kartupos.semua, sisa ? 'senang' : 'sorak');
      return;
    }
    s.salahPilih++; t.salahSekali = true; Save.catatMis('sunting-' + t.jenis); Save.catatSalah(tagKata(t));
    Aud.sfx('hmm'); UI.goyang(b);
    ucap(STR.kartupos.jenis[t.jenis], 'berpikir');
  }
  function kirimKartu(s) {
    if (s.selesai) { lanjut(s); return; }
    /* ketuk ganda pada Lanjut: ketukan kedua jatuh di tombol Kirim kartu berikutnya, jangan dihitung kirim dini */
    if (s.sibuk || performance.now() - s.tMulai < 500) return;
    s.sibuk = true; tutupPilihan(); UI.sembunyiTangan(true); s.coba++;
    var sisa = s.token.filter(function (x) { return !x.teks && !x.beres; }).length, perahu = $('kp-perahu');
    Aud.sfx('whoosh');
    if (sisa) {
      s.kirimDini++; Save.catatMis('kirim-dini');
      var jalan = UI.kurangi ? Promise.resolve() : Tween.run(900, function (e) { perahu.style.transform = 'translateX(' + (Math.sin(e * Math.PI) * 260) + 'px) rotate(' + (Math.sin(e * Math.PI * 4) * 4) + 'deg)'; }, Ease.linear);
      jalan.then(function () {
        if (!hidup(s)) return;
        perahu.style.transform = '';
        Aud.sfx('oops'); ucap(U.fmt(STR.kartupos.tersesat, { n: sisa }), 'terkejut');
        if (s.coba >= 2) { s.sorot = true; teks(s); }
        s.sibuk = false;
      });
      return;
    }
    if (UI.bisaSuara(teksJadi(s), 'kalimat', 'en-US') && Save.data.settings.suara) Voice.say(teksJadi(s), { tokoh: 'kalimat', lang: 'en-US' });
    var jalan2 = UI.kurangi ? Promise.resolve() : Tween.run(1300, function (e) { perahu.style.transform = 'translateX(' + (e * 390) + 'px) translateY(' + (-Math.sin(e * Math.PI) * 30) + 'px)'; }, Ease.easeInOutCubic);
    jalan2.then(function () { if (hidup(s)) selesai(s); });
  }
  function selesai(s) {
    s.selesai = true; s.sibuk = false;
    var b = 1 + (s.salahPilih ? 0 : 1) + (!s.salahKetuk && !s.kirimDini ? 1 : 0);
    s.bintang.push(b); Save.data.kristal += b; Save.save();
    Aud.sfx('ketemu'); UI.ledak(1010, 230, 16);
    var w = Seni.gambar('warga-penyu-senang'); if (w) $('kp-warga').src = w.src;
    UI.lompat($('kp-warga')); bintangHud(b);
    for (var n = 0; n < b; n++) (function (n) { Tween.wait(n * 160).then(function () { Aud.sfx('star', n); }); })(n);
    if (s.no === s.cfg.kartu.length - 1) $('kp-warna').style.opacity = 1;
    ucap(U.fmt(STR.kartupos.tiba, { t: s.k.nama }), 'sorak');
    teks(s);
    Input.label($('kp-kirim'), '<span class="label-tombol">' + UI.esc(STR.tombol.lanjut) + '</span>' + UI.ikon('kirim', 30, '#FFFFFF'));
    $('kp-kirim').dataset.id = 'lanjut';
    UI.idle.atur(function () { return $('kp-kirim'); });
    setTimeout(function () { UI.fokus($('kp-kirim')); }, 60);
  }
  function lanjut(s) {
    Voice.stop();
    if (s.no + 1 < s.cfg.kartu.length) { s.no++; mulai(s); return; }
    var jml = s.bintang.reduce(function (a, b) { return a + b; }, 0), bintang = Math.max(1, Math.round(jml / s.bintang.length));
    Save.catatLevel('L5', { selesai: true, bintang: bintang, detik: Math.round((performance.now() - s.t0) / 1000), santai: Save.data.settings.santai });
    Scenes.go('hasil', { level: 'L5', bintang: bintang, kristal: jml });
  }
  function langkahId(s) {
    if (s.selesai) return 'lanjut';
    var p = $('kp-pilihan');
    if (p.className === 'pilihan-kp' && s.pilihAktif != null) {
      var t = s.token[s.pilihAktif], btn = Array.prototype.filter.call(p.querySelectorAll('[data-id^="opsi-"]'), function (b) { return b.textContent === t.benar; })[0];
      if (btn) return btn.dataset.id;
    }
    var i = s.token.findIndex(function (t) { return !t.teks && !t.beres; });
    return i >= 0 ? 'kata-' + i : 'kirim';
  }
  function langkahEl(s) { return document.querySelector('[data-id="' + langkahId(s) + '"]'); }

  Scenes.add('kartupos', {
    enter: function (root) {
      var s = st = { cfg: window.L5, no: 0, bintang: [], t0: performance.now() };
      bangun(root, s);
      Aud.musik(s.cfg.musik);
      mulai(s);
    },
    exit: function () { st = null; UI.idle.atur(null); },
    tata: function () { if (st) tutupPilihan(); if (st) $('rd-label').textContent = U.fmt(Stage.hp ? STR.kartupos.labelHp : STR.kartupos.label, { n: st.no + 1, t: st.cfg.kartu.length }); },
    uji: {
      keadaan: function () { var s = st; return s ? { siap: !s.sibuk, kartu: s.no, selesai: s.selesai, bintang: s.bintang.slice() } : { siap: false }; },
      benar: function () { return st ? langkahId(st) : null; },
      /* satu kesalahan per kartu: kirim terlalu cepat */
      salah: function () { var s = st; if (!s || s.selesai || s.coba) return null; return 'kirim'; }
    }
  });
})();
