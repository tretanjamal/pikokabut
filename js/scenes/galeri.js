/* Galeri Ekspedisi (brief 3c dan 11): bingkai "Teks terbaikku" (benda rancangan L6 + teks murid, bisa dibacakan),
   panel Hasil Belajarku (wilayah pulih, bintang, Kristal, 8 keterampilan dalam bahasa anak), dan tombol Catatan untuk Guru.
   Dibuka dari Peta Pulau kapan saja dan dari layar hasil Badai Kata. Tanpa data pribadi. */
(function () {
  var st = null;
  function $(id) { return document.getElementById(id); }
  Scenes.add('galeri', {
    enter: function (root) {
      var s = st = {}, T = STR.galeri, d = Save.data, teks = d.teksL6, desain = d.desainL6;
      var x = Laporan.data();
      root.insertAdjacentHTML('beforeend', '<img class="lt-latar" src="' + Seni.src('latar-markas') + '" alt="">' +
        '<div class="pita-galeri" data-cek="judul galeri">' + UI.esc(T.judul) + '</div>');

      /* bingkai teks terbaik */
      var bingkai = U.h('div', 'bingkai-galeri');
      bingkai.innerHTML = '<div class="kepala-bingkai">' + UI.esc(T.teksJudul) + '</div>' +
        (teks.length && desain
          ? '<div class="gambar-bingkai">' + Seni.bendaSvg(desain.jenis, desain, 300, 210, 0.78) + '</div>' +
            '<p class="teks-bingkai' + (teks.join(' ').length > 170 ? ' panjang' : '') + '" lang="en" data-cek="teks bingkai">' + UI.esc(teks.join(' ')) + '</p>'
          : '<img class="piko-bingkai" src="' + Seni.src('piko-berpikir') + '" alt=""><p class="kosong-bingkai" data-cek="teks kosong">' + UI.esc(T.teksKosong) + '</p>');
      root.appendChild(bingkai);
      if (teks.length) {
        var dengar = UI.tombolIkon('dengar', STR.tombol.bacakan, function () {
          if (UI.cekSenyap('en-US')) return;
          Voice.stop(); Voice.say(teks.join(' '), { tokoh: 'kalimat', lang: 'en-US' });
        }, { id: 'bacakan-teks', kelasWarna: 'ungu', warna: '#FFFFFF', ukuran: 40 });
        dengar.id = 'gl-dengar'; bingkai.appendChild(dengar);
      }

      /* Hasil Belajarku */
      var panel = U.h('div', 'panel-belajar');
      var angka = [[T.wilayah, U.fmt(T.angka, { n: x.selesai, t: 6 })], [T.bintang, U.fmt(T.angka, { n: x.bintang, t: 18 })], [T.kristal, String(d.kristal)]];
      panel.innerHTML = '<div class="kepala-bingkai">' + UI.esc(T.belajarJudul) + '</div>' +
        '<div class="angka-galeri">' + angka.map(function (a) { return '<div><small>' + UI.esc(a[0]) + '</small><b>' + UI.esc(a[1]) + '</b></div>'; }).join('') + '</div>' +
        '<div class="daftar-galeri">' + Save.TAG.map(function (t) {
          var status = Save.status(t), on = status === 'dikuasai';
          return '<div class="baris-galeri' + (on ? ' dikuasai' : '') + '" data-cek="galeri ' + t + '">' + Seni.svg(36, 36, Seni.bintang(18, 19, 15, on || status === 'berkembang')) +
            '<span>' + UI.esc(T.tag[t]) + '</span><i class="status-chip status-' + status + '">' + UI.esc(T.status[status]) + '</i></div>';
        }).join('') + '</div>';
      root.appendChild(panel);

      var guru = Input.button(UI.ikon('info', 34, '#FFFFFF') + '<span class="label-tombol">' + UI.esc(STR.info.catatan.judul) + '</span>', 'ungu', function () { UI.info('catatan'); }, { id: 'catatan-guru' });
      guru.id = 'gl-guru'; root.appendChild(guru);
      var peta = Input.button(UI.ikon('peta', 36, '#FFFFFF') + '<span class="label-tombol">' + UI.esc(STR.hasil.lanjut) + '</span>', 'utama', function () { Voice.stop(); Scenes.go('peta'); }, { id: 'ke-peta' });
      peta.id = 'gl-peta'; root.appendChild(peta);
      root.insertAdjacentHTML('beforeend', '<img class="abs napas" id="gl-piko" src="' + Seni.src(teks.length ? 'piko-sorak' : 'piko-senang') + '" alt="Piko">');

      Aud.musik('galeri');
      if (teks.length) { Aud.sfx('star', 2); if (!UI.kurangi) Tween.wait(400).then(function () { if (st === s) UI.ledak(290, 300, 16); }); }
      UI.bacakan(x.selesai ? T.ucap : T.ucapAwal);
      setTimeout(function () { UI.fokus(peta); }, 60);
      UI.idle.atur(function () { return peta; });
      s.siap = true;
    },
    exit: function () { st = null; UI.idle.atur(null); Voice.stop(); },
    uji: { keadaan: function () { return { siap: !!(st && st.siap) }; } }
  });
})();
