/* Layar judul (mockup Fase 0, latar key art v2 kreator): judul di langit kiri atas, tombol di pita bawah yang tidak menutupi
   Buku Ajaib di tangan anak tengah. MULAI pertama kali ke video pembuka, berikutnya ke Peta Pulau. */
(function () {
  var st = null;
  function judulSvg() {
    var g = Seni.W.garis, tj = 'font-family="DynaPuff, Trebuchet MS, sans-serif" font-weight="700" text-anchor="middle"', s = '';
    /* nama gim satu ukuran dan pita bahasa Inggris yang besar, sama dengan gambar sampul (tools/thumbnail.html) */
    s += '<text x="462" y="86" ' + tj + ' font-size="86" fill="#B48CFF" stroke="' + g + '" stroke-width="18" stroke-linejoin="round" paint-order="stroke" data-maxw="910">' + UI.esc(STR.judul.nama) + '</text>';
    s += '<path d="M14 116H562L542 152L562 188H14L34 152Z" fill="' + Seni.W.emas + '" stroke="' + g + '" stroke-width="6" stroke-linejoin="round"/>';
    s += '<text x="288" y="169" ' + tj + ' font-size="50" fill="' + g + '" data-maxw="500">' + UI.esc(STR.judul.pita) + '</text>';
    return Seni.svg(930, 200, s);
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
