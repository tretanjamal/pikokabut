/* Layar judul (mockup Fase 0, latar key art v2 kreator): judul di langit kiri atas, tombol di pita bawah yang tidak menutupi
   Buku Ajaib di tangan anak tengah. MULAI pertama kali ke video pembuka, berikutnya ke Peta Pulau. */
(function () {
  var st = null;
  function judulSvg() {
    var g = Seni.W.garis, tj = 'font-family="DynaPuff, Trebuchet MS, sans-serif" font-weight="700" text-anchor="middle"', s = '';
    s += '<g transform="translate(250 0)">';
    s += '<text x="0" y="56" ' + tj + ' font-size="44" fill="#fff" stroke="' + g + '" stroke-width="12" stroke-linejoin="round" paint-order="stroke" data-maxw="400">' + UI.esc(STR.judul.atas) + '</text>';
    s += '<text x="0" y="132" ' + tj + ' font-size="78" fill="#B48CFF" stroke="' + g + '" stroke-width="15" stroke-linejoin="round" paint-order="stroke" data-maxw="480">' + UI.esc(STR.judul.utama) + '</text>';
    s += '<path d="M-200 148H200L186 170L200 192H-200L-186 170Z" fill="' + Seni.W.emas + '" stroke="' + g + '" stroke-width="5" stroke-linejoin="round"/>';
    s += '<text x="0" y="180" ' + tj + ' font-size="28" fill="' + g + '" data-maxw="360">' + UI.esc(STR.judul.pita) + '</text>';
    s += Seni.bintangKecil(-236, 92, 14) + Seni.bintangKecil(232, 60, 11);
    return Seni.svg(500, 200, s + '</g>');
  }
  function tombol(id, label, cls, fn) {
    var b = Input.button('<span class="label-tombol">' + UI.esc(label) + '</span>', cls, fn, { id: id, aria: label });
    b.id = 'jd-' + id;
    return b;
  }
  Scenes.add('judul', {
    enter: function (root) {
      st = {};
      root.insertAdjacentHTML('beforeend', '<img class="jd-latar" src="' + Seni.src('judul') + '" alt="">' +
        '<div class="lapis tembus">' + Seni.svg(1280, 720, '<rect x="0" y="560" width="1280" height="160" fill="url(#kabutBawah)"/>') + '</div>');
      var j = U.h('div', 'jd-judul tembus', judulSvg()); j.setAttribute('role', 'heading'); j.setAttribute('aria-label', STR.judul.lengkap); root.appendChild(j);
      var mulai = tombol('mulai', STR.tombol.mulai, 'utama', function () { Scenes.go(Save.data.pembuka ? 'peta' : 'pembuka'); });
      root.appendChild(tombol('info', STR.tombol.info, 'kedua', function () { UI.info('info'); }));
      root.appendChild(tombol('ref', STR.tombol.referensi, 'kedua', function () { UI.info('referensi'); }));
      root.appendChild(mulai);
      root.appendChild(tombol('dev', STR.tombol.pengembang, 'kedua', function () { UI.info('pengembang'); }));
      st.lepas = UI.pojok(root);
      Aud.musik('pulau');
      setTimeout(function () { UI.fokus(mulai); }, 60);
    },
    exit: function () { if (st && st.lepas) st.lepas(); st = null; },
    uji: { keadaan: function () { return { siap: true }; } }
  });
})();
