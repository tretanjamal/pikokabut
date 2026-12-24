/* Peta Pulau (brief 3c): papan di Markas Ekspedisi dengan enam wilayah dan Lab Teropong.
   Wilayah terbuka berurutan (L2 sesudah L1 pulih, dan seterusnya); Lab Teropong terbuka sesudah L1. Tidak ada jalan buntu. */
(function () {
  var IKON = { L1: 'kamus-gunung', L2: 'kamus-bunga', L3: 'kamus-kelinci', L4: 'kamus-rumah', L5: 'kamus-pantai', L6: 'kamus-airterjun', LAB: 'kristal' };
  var LAYAR = { L1: 'ronde', L2: 'ronde', L3: 'ronde', L4: 'poster', L5: 'kartupos', L6: 'badai', LAB: 'ronde' };
  var URUT = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'LAB'];
  function terbuka(id) {
    if (id === 'L1') return true;
    if (id === 'LAB') return Save.selesai('L1');
    return Save.selesai('L' + (+id.charAt(1) - 1));
  }
  Scenes.add('peta', {
    enter: function (root) {
      var T = STR.peta;
      root.insertAdjacentHTML('beforeend', '<img class="lt-latar" src="' + Seni.src('latar-markas') + '" alt="">' +
        '<div class="arahan" id="pt-arahan"><div class="teks" data-cek="arahan peta">' + UI.esc(URUT.every(function (id) { return id === 'LAB' || Save.selesai(id); }) ? T.arahanPulih : T.arahan) + '</div></div>');
      var kembali = UI.tombolIkon('panahKiri', STR.tombol.judul, function () { Scenes.go('judul'); }, { id: 'ke-judul', ukuran: 44 });
      kembali.id = 'pt-judul'; root.appendChild(kembali);
      var grid = U.h('div', 'peta-grid'), berikut = null;
      URUT.forEach(function (id) {
        var buka = terbuka(id), selesai = Save.selesai(id), l = Save.data.level[id];
        var status = id === 'LAB' ? (buka ? T.lab : T.segera) : buka ? (selesai ? T.selesai + ' ' + '★'.repeat(l.bintang) : T.main) : T.segera;
        var jadiBerikut = buka && !selesai && id !== 'LAB' && !berikut;
        var b = U.h('button', 'tiket' + (buka ? '' : ' terkunci') + (jadiBerikut ? ' berikut' : '') + (id === 'LAB' ? ' lab' : ''),
          '<span class="badan-tiket"><img class="ikon-tiket" src="' + Seni.src(IKON[id]) + '" alt=""><span class="nama-tiket" data-cek="tiket ' + id + '">' + UI.esc(STR.wilayah[id]) + '</span>' +
          '<span class="status-tiket">' + (buka ? '' : UI.ikon('kunci', 22, '#8A6A4A')) + UI.esc(status) + '</span></span>');
        b.type = 'button'; b.dataset.id = 'wilayah-' + id;
        b.setAttribute('aria-label', STR.wilayah[id] + ', ' + status);
        b.addEventListener('pointerdown', function () { Aud.init(); Aud.sfx(buka ? 'click' : 'gembok'); });
        b.addEventListener('click', function () { if (buka) Scenes.go(LAYAR[id], { level: id }); else UI.toast(T.terkunci); });
        if (jadiBerikut) berikut = b;
        grid.appendChild(b);
      });
      root.appendChild(grid);
      var galeri = Input.button(UI.ikon('galeri', 38) + '<span class="label-tombol">' + UI.esc(STR.tombol.galeri) + '</span>', 'emas', function () { Scenes.go('galeri'); }, { id: 'galeri' });
      galeri.id = 'pt-galeri'; root.appendChild(galeri);
      Aud.musik('studio');
      setTimeout(function () { UI.fokus(berikut || grid.firstChild); }, 60);
    },
    uji: { keadaan: function () { return { siap: true }; } }
  });
})();
