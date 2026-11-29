/* Hasil wilayah (standar studio bagian 4-5): latar pulih berwarna, bintang muncul satu per satu dengan nada bertingkat,
   Kristal Kata menghitung naik, peti kristal, keterampilan yang dikuasai dalam bahasa anak, lalu Ulangi atau Peta Pulau. */
(function () {
  var st = null;
  function $(id) { return document.getElementById(id); }
  Scenes.add('hasil', {
    enter: function (root, p) {
      var s = st = {}, cfg = window[p.level] || window.L1, T = STR.hasil, tags = STR.hasilTag[p.level] || ['sifat', 'pembeda'];
      root.insertAdjacentHTML('beforeend', '<img class="lt-latar" src="' + Seni.src(cfg.latar) + '" alt="">' +
        '<img class="abs napas" id="hs-piko" src="' + Seni.src('piko-sorak') + '" alt="Piko">' +
        '<img class="abs" id="hs-peti" src="' + Seni.src('peti') + '" alt="">');
      var b = '';
      for (var i = 0; i < 3; i++) b += '<span class="satu" id="hs-b' + i + '">' + Seni.svg(90, 90, Seni.bintang(45, 47, 40, i < p.bintang)) + '</span>';
      var panel = U.h('div', 'panel-hasil',
        '<div class="pita-kepala" data-cek="judul hasil">' + UI.esc(U.fmt(T.judul, { w: STR.wilayah[p.level] })) + '</div>' +
        '<div class="bintang-hasil" aria-label="' + p.bintang + ' ' + UI.esc(T.bintang) + '">' + b + '</div>' +
        '<div class="baris-hasil"><img src="' + Seni.src('kristal') + '" alt=""><span>' + UI.esc(T.kristal) + ': <b id="hs-kristal">0</b></span></div>' +
        '<p class="kecil-info">' + UI.esc(T.belajar) + '</p>' +
        '<div class="daftar-belajar">' +
        tags.map(function (t) { var d = Save.status(t) === 'dikuasai' || Save.status(t) === 'berkembang'; return '<div class="baris-belajar' + (d ? ' dikuasai' : '') + '" data-cek="belajar ' + t + '">' + Seni.svg(40, 40, Seni.bintang(20, 21, 17, d)) + '<span>' + UI.esc(T[t]) + '</span></div>'; }).join('') +
        '</div>' + (p.level === 'L6' && Save.data.teksL6 && Save.data.teksL6.length ? '<div class="teks-galeri" lang="en" data-cek="teks galeri"><b>' + UI.esc(T.teksku) + '</b> ' + UI.esc(Save.data.teksL6.join(' ')) + '</div>' : ''));
      var baris = U.h('div', 'baris-tombol');
      baris.appendChild(Input.button(UI.ikon('ulang', 34) + '<span class="label-tombol">' + UI.esc(STR.tombol.ulangi) + '</span>', 'kedua alir', function () { Scenes.go({ L4: 'poster', L5: 'kartupos', L6: 'badai' }[p.level] || 'ronde', { level: p.level }); }, { id: 'ulangi' }));
      /* sesudah Badai Kata ke Galeri Ekspedisi (brief 3c), selain itu ke Peta Pulau */
      var keGaleri = p.level === 'L6';
      var lanjut = Input.button('<span class="label-tombol">' + UI.esc(keGaleri ? STR.tombol.keGaleri : T.lanjut) + '</span>', 'utama alir', function () { Scenes.go(keGaleri ? 'galeri' : 'peta'); }, { id: keGaleri ? 'ke-galeri' : 'ke-peta' });
      baris.appendChild(lanjut); panel.appendChild(baris);
      root.appendChild(panel);
      var guru = Input.button(UI.ikon('info', 32, '#FFFFFF') + '<span class="label-tombol">' + UI.esc(STR.tombol.guru) + '</span>', 'ungu', function () { UI.info('catatan'); }, { id: 'catatan-guru' });
      guru.id = 'hs-guru'; root.appendChild(guru);
      Aud.musik('galeri');
      Aud.jingle('menang', 3);
      var urut = Promise.resolve();
      for (var n = 0; n < 3; n++) (function (n) {
        urut = urut.then(function () { return Tween.wait(320); }).then(function () {
          if (st !== s) return;
          var e = $('hs-b' + n);
          if (n < p.bintang) Aud.sfx('star', n);
          if (UI.kurangi) { e.style.transform = 'none'; return; }
          return Tween.run(360, function (k) { e.style.transform = 'scale(' + Math.max(0, k) + ')'; }, Ease.easeOutBack);
        });
      })(n);
      urut.then(function () { if (st === s) return UI.hitungNaik($('hs-kristal'), 0, p.kristal, function (v) { return String(v); }, 800); })
        .then(function () { if (st === s) { UI.ledak(1105, 420, 16); s.siap = true; } });
      setTimeout(function () { UI.fokus(lanjut); }, 60);
      UI.idle.atur(function () { return lanjut; });
    },
    exit: function () { st = null; UI.idle.atur(null); },
    uji: { keadaan: function () { return { siap: !!(st && st.siap) }; } }
  });
})();
