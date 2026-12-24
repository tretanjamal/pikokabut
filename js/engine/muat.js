/* Layar muat: Piko mini terbang di atas batang kemajuan dan satu "Tahukah kamu?".
   Pola Teater Kaus Kaki (478; asal Lompat Waktu): tampil minimal MIN ms supaya sempat terbaca, kemajuan tidak pernah mundur. */
(function (root) {
  var MIN = U.TEST && !/[?&]muat=1/.test(location.search) ? 0 : 1600, el = null, t0 = 0, nilai = 0;
  var Muat = {
    buka: function () {
      t0 = performance.now(); nilai = 0;
      var tips = STR.muatTips, piko = Seni.gambar('piko-terbang');
      el = U.h('div', '',
        '<div class="muat-judul">' + '<b>' + UI.esc(STR.judul.nama) + '</b>' + UI.esc(STR.judul.pita) + '</div>' +
        '<div class="muat-jalan"><div class="muat-isi"></div>' + (piko ? '<img class="muat-piko" src="' + piko.src + '" alt="">' : '') + '</div>' +
        '<div class="muat-teks"></div>' +
        '<div class="muat-tip"><b>' + UI.esc(STR.muatTahu) + '</b> ' + UI.esc(tips[Math.floor(Math.random() * tips.length)]) + '</div>');
      el.id = 'muat';
      Stage.el.appendChild(el);
      Muat.atur(0);
    },
    atur: function (k) {
      if (!el) return;
      nilai = Math.max(nilai, k);
      var isi = el.querySelector('.muat-isi'), p = el.querySelector('.muat-piko');
      isi.style.width = Math.round(560 * nilai) + 'px';
      if (p) p.style.left = Math.round(560 * nilai - 50) + 'px';
      el.querySelector('.muat-teks').textContent = STR.muat + '... ' + Math.round(nilai * 100) + '%';
    },
    tunggu: function () { return new Promise(function (ok) { setTimeout(ok, Math.max(0, MIN - (performance.now() - t0))); }); },
    tutup: function () {
      if (!el) return;
      var e = el;
      el = null;
      if (!MIN) { e.remove(); return; }
      e.classList.add('tutup');
      setTimeout(function () { e.remove(); }, 420);
    }
  };
  root.Muat = Muat;
})(window);
