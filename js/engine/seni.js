/* Seni: sistem gambar "Kartun Pulau Berkilau" (docs/GDD.md bagian 6), dipindah dari mockup Fase 0.
   Benda yang disaring digambar prosedural dari daftar ciri, supaya variasinya terkontrol (beda tepat satu ciri).
   Gaya meniru aset AI kreator: garis plum tebal, isi rata, kilau kiri atas, bayangan lembut di bawah.
   Seni.gambar(kunci) mengambil aset berkas dari ASET.gambar (js/data/aset.js); null bila tidak ada. */
var Seni = (function () {
  'use strict';
  var W = {
    garis: '#3A1F45', langit: '#4CC6EC', daun: '#7FCF3A', daunTua: '#2F8F3E', sepatu: '#EF4B3F',
    kristal: '#8E62E8', kristalMuda: '#C9B4FF', emas: '#FFC83A', kertas: '#FFF4DC', kabut: '#6E5FA8', putih: '#FFFFFF'
  };
  // warna benda (kata Inggris -> hex)
  var WARNA = {
    red: '#EF4B3F', blue: '#3D8BF2', yellow: '#FFD23A', green: '#5CC94A', orange: '#FF9A2E', purple: '#9B62E8',
    pink: '#FF8FC0', brown: '#A8683C', black: '#3B3540', white: '#F8F4EE'
  };
  var G = 5; // tebal garis

  function svg(w, h, isi, extra) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"' + (extra || '') + '>' + isi + '</svg>';
  }
  function gelap(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    f = f || 0.78;
    return '#' + [r, g, b].map(function (c) { return ('0' + Math.round(c * f).toString(16)).slice(-2); }).join('');
  }
  function pasangDefs() {
    if (document.getElementById('seniDefs')) return;
    var d = document.createElement('div');
    d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = svg(0, 0,
      '<defs>' +
      '<filter id="bayangan" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="saturate" values="0.62"/>' +
      '<feComponentTransfer><feFuncR type="linear" slope="0.9" intercept="0.06"/><feFuncG type="linear" slope="0.86" intercept="0.05"/><feFuncB type="linear" slope="0.88" intercept="0.12"/></feComponentTransfer></filter>' +
      '<filter id="lembut" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>' +
      '<filter id="lembutKecil" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>' +
      '<filter id="pendar" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<radialGradient id="cahaya"><stop offset="0" stop-color="#FFF7C2" stop-opacity=".95"/><stop offset=".6" stop-color="#FFE27A" stop-opacity=".45"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sampul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9F74F2"/><stop offset="1" stop-color="#6B43C9"/></linearGradient>' +
      '<linearGradient id="kabutBawah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E5FA8" stop-opacity="0"/><stop offset=".45" stop-color="#6E5FA8" stop-opacity=".78"/><stop offset="1" stop-color="#4C3F86" stop-opacity=".96"/></linearGradient>' +
      '</defs>', ' id="seniDefs"');
    document.body.appendChild(d);
  }

  /* ---------- bagian umum ---------- */
  function kilau(x, y, rx, ry, rot) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" opacity=".55" transform="rotate(' + (rot || -30) + ' ' + x + ' ' + y + ')"/>';
  }
  function alas(y, rx) { return '<ellipse cx="0" cy="' + y + '" rx="' + rx + '" ry="' + Math.round(rx * 0.2) + '" fill="' + W.garis + '" opacity=".22"/>'; }
  function mata(x, y, r) {
    r = r || 7;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + W.garis + '"/><circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.4) + '" r="' + (r * 0.38) + '" fill="#fff"/>';
  }
  function senyum(x, y, w) { return '<path d="M' + (x - w) + ' ' + y + 'Q' + x + ' ' + (y + w * 0.9) + ' ' + (x + w) + ' ' + y + '" fill="none" stroke="' + W.garis + '" stroke-width="4" stroke-linecap="round"/>'; }
  function pipi(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="4.5" fill="#FF7FA0" opacity=".6"/>'; }
  var gs = ' stroke="' + W.garis + '" stroke-width="' + G + '" stroke-linejoin="round" stroke-linecap="round"';

  function pola(jenis, warnaPola, klip, kotak) {
    // kotak: [x, y, w, h]; klip: id clipPath
    if (!jenis || jenis === 'none') return '';
    var s = '<g clip-path="url(#' + klip + ')">', x = kotak[0], y = kotak[1], w = kotak[2], h = kotak[3], i, j;
    if (jenis === 'dots' || jenis === 'spots') {
      var r = jenis === 'dots' ? 6 : 11, step = jenis === 'dots' ? 22 : 34;
      for (j = 0; j < h / step + 1; j++) for (i = 0; i < w / step + 1; i++) {
        s += '<circle cx="' + (x + i * step + (j % 2 ? step / 2 : 0)) + '" cy="' + (y + j * step + 8) + '" r="' + r + '" fill="' + warnaPola + '"/>';
      }
    } else if (jenis === 'stripes') {
      for (i = -h; i < w + h; i += 26) s += '<path d="M' + (x + i) + ' ' + (y + h) + 'L' + (x + i + h * 0.6) + ' ' + y + '" stroke="' + warnaPola + '" stroke-width="10"/>';
    }
    return s + '</g>';
  }
  var nKlip = 0;
  function idKlip() { nKlip += 1; return 'k' + nKlip; }

  /* ---------- benda yang disaring ---------- */
  // Setiap fungsi menggambar di sekitar (0,0), tinggi kira-kira 160, dan menerima ciri {warna, ukuran, pola, ...}.
  var BENDA = {
    kupu: function (c) {
      var f = WARNA[c.warna || 'blue'], fp = WARNA[c.warnaPola || 'yellow'], k1 = idKlip(), ant = c.antena === 'short' ? 22 : 40;
      var sayap = 'M0 -6C-30 -70 -92 -70 -86 -22C-82 6 -40 10 0 0ZM0 -6C30 -70 92 -70 86 -22C82 6 40 10 0 0Z' +
        'M0 4C-20 18 -70 30 -60 62C-48 84 -12 60 0 16ZM0 4C20 18 70 30 60 62C48 84 12 60 0 16Z';
      return '<clipPath id="' + k1 + '"><path d="' + sayap + '"/></clipPath>' + alas(92, 50) +
        '<path d="' + sayap + '" fill="' + f + '"/>' + pola(c.pola, fp, k1, [-95, -75, 190, 160]) +
        '<path d="' + sayap + '" fill="none"' + gs + '/>' + kilau(-52, -40, 16, 8) + kilau(48, -44, 10, 5) +
        '<path d="M-6 -' + (14 + ant) + 'Q-10 -30 -3 -18M6 -' + (14 + ant) + 'Q10 -30 3 -18" fill="none"' + gs + '/>' +
        '<circle cx="-6" cy="-' + (16 + ant) + '" r="5" fill="' + W.garis + '"/><circle cx="6" cy="-' + (16 + ant) + '" r="5" fill="' + W.garis + '"/>' +
        '<rect x="-9" y="-22" width="18" height="86" rx="9" fill="#5A3E66"' + gs + '/>' +
        '<circle cx="0" cy="-24" r="16" fill="#6D4D7A"' + gs + '/>' + mata(-6, -26, 4) + mata(6, -26, 4) + senyum(0, -18, 5);
    },
    layang: function (c) {
      var f = WARNA[c.warna || 'red'], fp = WARNA[c.warnaPola || 'yellow'], k1 = idKlip(), panjang = c.tali === 'short' ? 40 : 110;
      var bentuk = 'M0 -90L62 -20L0 60L-62 -20Z';
      var s = '<clipPath id="' + k1 + '"><path d="' + bentuk + '"/></clipPath>';
      s += '<path d="M0 60C20 ' + (60 + panjang * 0.35) + ' -24 ' + (60 + panjang * 0.7) + ' 6 ' + (60 + panjang) + '" fill="none" stroke="' + W.garis + '" stroke-width="4"/>';
      if (c.pita !== 'no') s += '<path d="M2 ' + (62 + panjang * 0.5) + 'l-18 -10v20zM2 ' + (62 + panjang * 0.5) + 'l18 -10v20z" fill="' + fp + '"' + gs.replace(G, 3) + '/>';
      s += '<path d="' + bentuk + '" fill="' + f + '"/>' + pola(c.pola, fp, k1, [-62, -90, 124, 150]);
      s += '<path d="M0 -90V60M-62 -20H62" stroke="' + gelap(f, 0.7) + '" stroke-width="4" opacity=".7"/>';
      s += '<path d="' + bentuk + '" fill="none"' + gs + '/>' + kilau(-22, -46, 14, 7, -45);
      return s;
    },
    kucing: function (c) {
      var f = WARNA[c.warna || 'orange'], fp = gelap(f, 0.7), k1 = idKlip(), tl = c.telinga === 'big' ? 30 : 18;
      var ekor = c.ekor === 'short' ? 'M38 50Q62 46 64 30' : 'M38 50Q96 50 88 0Q84 -30 104 -44';
      var tubuh = 'M-44 70C-52 20 -30 -4 0 -4C30 -4 52 20 44 70Z';
      var s = alas(74, 56) + '<clipPath id="' + k1 + '"><path d="' + tubuh + '"/><circle cx="0" cy="-34" r="40"/></clipPath>';
      s += '<path d="' + ekor + '" fill="none" stroke="' + W.garis + '" stroke-width="' + (22 + G * 2) + '" stroke-linecap="round"/>' +
        '<path d="' + ekor + '" fill="none" stroke="' + f + '" stroke-width="22" stroke-linecap="round"/>';
      s += '<path d="M-34 -50L-' + (30 + tl * 0.2) + ' -' + (62 + tl) + 'L-8 -70ZM34 -50L' + (30 + tl * 0.2) + ' -' + (62 + tl) + 'L8 -70Z" fill="' + f + '"' + gs + '/>';
      s += '<path d="' + tubuh + '" fill="' + f + '"/><circle cx="0" cy="-34" r="40" fill="' + f + '"/>' + pola(c.pola, fp, k1, [-60, -80, 120, 160]);
      s += '<path d="' + tubuh + '" fill="none"' + gs + '/><circle cx="0" cy="-34" r="40" fill="none"' + gs + '/>';
      s += '<ellipse cx="0" cy="-20" rx="18" ry="12" fill="#FFF1E0"/>' + mata(-15, -40, 7) + mata(15, -40, 7) +
        '<path d="M-4 -26h8l-4 5z" fill="#FF7FA0"/>' + senyum(-5, -19, 5) + senyum(5, -19, 5) + pipi(-26, -26) + pipi(26, -26) +
        kilau(-18, -58, 11, 6) + '<path d="M-20 70V54M20 70V54" stroke="' + W.garis + '" stroke-width="4" stroke-linecap="round"/>';
      return s;
    },
    burung: function (c) {
      var f = WARNA[c.warna || 'green'], fp = WARNA[c.warnaPola || 'white'], k1 = idKlip(), paruh = c.paruh === 'big' ? 36 : 18;
      var ekor = c.ekor === 'long' ? 'M-40 30L-110 50L-100 20L-118 0L-44 6Z' : 'M-40 30L-74 40L-70 14L-44 8Z';
      var badan = 'M-46 20C-50 -40 0 -66 30 -40C56 -18 50 46 6 62C-24 72 -44 52 -46 20Z';
      var s = alas(78, 46) + '<clipPath id="' + k1 + '"><path d="' + badan + '"/></clipPath>';
      s += '<path d="' + ekor + '" fill="' + gelap(f, 0.8) + '"' + gs + '/>';
      s += '<path d="M-6 66V80M12 64V80" stroke="#FF9A2E" stroke-width="6" stroke-linecap="round"/>';
      s += '<path d="' + badan + '" fill="' + f + '"/>' + pola(c.pola, fp, k1, [-50, -66, 104, 140]) + '<path d="' + badan + '" fill="none"' + gs + '/>';
      s += '<path d="M-20 4C-6 -8 22 0 18 26C10 40 -16 34 -20 4Z" fill="' + gelap(f, 0.85) + '"' + gs + '/>';
      s += '<path d="M40 -26L' + (40 + paruh) + ' -16L40 -4Z" fill="#FFB02E"' + gs + '/>' + mata(24, -28, 6) + pipi(22, -12) + kilau(-10, -40, 14, 7);
      return s;
    },
    payung: function (c) {
      var f = WARNA[c.warna || 'yellow'], fp = WARNA[c.warnaPola || 'white'], k1 = idKlip(), g = c.gagang === 'long' ? 80 : 40;
      var kanopi = 'M-86 0C-86 -60 -40 -86 0 -86C40 -86 86 -60 86 0C72 -12 58 -12 43 0C29 -12 14 -12 0 0C-14 -12 -29 -12 -43 0C-58 -12 -72 -12 -86 0Z';
      var s = alas(g + 18, 44) + '<clipPath id="' + k1 + '"><path d="' + kanopi + '"/></clipPath>';
      s += '<path d="M0 -4V' + g + 'Q0 ' + (g + 22) + ' -18 ' + (g + 18) + '" fill="none" stroke="' + W.garis + '" stroke-width="' + (8 + G * 2) + '" stroke-linecap="round"/>' +
        '<path d="M0 -4V' + g + 'Q0 ' + (g + 22) + ' -18 ' + (g + 18) + '" fill="none" stroke="#A8683C" stroke-width="8" stroke-linecap="round"/>';
      s += '<path d="' + kanopi + '" fill="' + f + '"/>' + pola(c.pola, fp, k1, [-86, -86, 172, 90]);
      s += '<path d="M0 -86V0M-43 0Q-40 -60 0 -86M43 0Q40 -60 0 -86" fill="none" stroke="' + gelap(f, 0.7) + '" stroke-width="4" opacity=".7"/>';
      s += '<path d="' + kanopi + '" fill="none"' + gs + '/><circle cx="0" cy="-90" r="6" fill="' + W.garis + '"/>' + kilau(-46, -50, 16, 8, -40);
      return s;
    },
    bola: function (c) {
      var f = WARNA[c.warna || 'red'], fp = WARNA[c.warnaPola || 'white'], k1 = idKlip();
      var s = alas(66, 52) + '<clipPath id="' + k1 + '"><circle cx="0" cy="0" r="62"/></clipPath>';
      s += '<circle cx="0" cy="0" r="62" fill="' + f + '"/>' + pola(c.pola, fp, k1, [-62, -62, 124, 124]);
      s += '<path d="M-62 0Q0 30 62 0M0 -62Q-26 0 0 62" fill="none" stroke="' + gelap(f, 0.7) + '" stroke-width="4" opacity=".6"/>';
      s += '<circle cx="0" cy="0" r="62" fill="none"' + gs + '/>' + kilau(-24, -28, 18, 10);
      return s;
    }
  };

  /* keadaan: 'warna' (pulih), 'bayangan' (di kabut, masih terbaca murid), 'hembus' (tersingkir), 'sorot' (ketemu) */
  function benda(jenis, ciri, x, y, opsi) {
    opsi = opsi || {};
    var sk = (opsi.s || 1) * (ciri.ukuran === 'small' ? 0.68 : 1), keadaan = opsi.keadaan || 'warna';
    if (jenis === 'monyet') return monyet(x, y, opsi.s || 1, opsi.keadaan);
    var isi = BENDA[jenis](ciri), t = 'translate(' + x + ' ' + y + ')';
    if (keadaan === 'hembus') {
      var arah = opsi.arah || 1;
      return '<g transform="' + t + '" opacity=".4">' +
        '<g transform="translate(' + (arah * 60) + ' -30) rotate(' + (arah * 28) + ') scale(' + (sk * 0.72) + ')" filter="url(#bayangan)">' + isi + '</g>' +
        angin(-arah * 40, 0, arah) + '</g>';
    }
    var s = '<g transform="' + t + '">';
    if (keadaan === 'sorot') s += '<circle cx="0" cy="0" r="' + (120 * sk) + '" fill="url(#cahaya)"/>';
    s += '<g transform="scale(' + sk + ')"' + (keadaan === 'bayangan' ? ' filter="url(#bayangan)"' : '') + '>' + isi + '</g>';
    if (keadaan === 'bayangan') s += '<ellipse cx="0" cy="' + (60 * sk) + '" rx="' + (90 * sk) + '" ry="' + (34 * sk) + '" fill="#B9AEE6" opacity=".55" filter="url(#lembutKecil)"/>';
    if (keadaan === 'sorot') s += bintangKecil(-80 * sk, -70 * sk, 12) + bintangKecil(84 * sk, -50 * sk, 9) + bintangKecil(70 * sk, 70 * sk, 10);
    return s + '</g>';
  }
  function angin(x, y, arah) {
    var a = arah || 1, s = '<g transform="translate(' + x + ' ' + y + ') scale(' + a + ' 1)" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9">';
    s += '<path d="M-40 -20H20Q40 -20 40 -36Q40 -52 24 -50"/><path d="M-60 4H40"/><path d="M-36 26H10Q28 26 28 40Q28 54 14 52"/>';
    return s + '</g>';
  }
  function bintangKecil(x, y, r) {
    var p = '', i;
    for (i = 0; i < 8; i++) { var rr = i % 2 ? r * 0.4 : r, a = Math.PI / 4 * i - Math.PI / 2; p += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); }
    return '<path d="' + p + 'Z" fill="#FFF3A8" stroke="' + W.garis + '" stroke-width="2"/>';
  }
  function bintang(x, y, r, isi) {
    var p = '', i;
    for (i = 0; i < 10; i++) { var rr = i % 2 ? r * 0.48 : r, a = Math.PI / 5 * i - Math.PI / 2; p += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); }
    return '<path d="' + p + 'Z" fill="' + (isi === false ? '#D9D2EC' : W.emas) + '" stroke="' + W.garis + '" stroke-width="4" stroke-linejoin="round"/>';
  }

  /* ---------- kabut ---------- */
  function acak(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function kabut(x, y, w, h, seed, rapat) {
    var r = acak(seed || 7), s = '<g filter="url(#lembut)" opacity="' + (rapat || 0.7) + '">', i, n = Math.round(w * h / 9000);
    for (i = 0; i < n; i++) {
      var cx = x + r() * w, cy = y + r() * h, rx = 60 + r() * 110, ry = 30 + r() * 50;
      s += '<ellipse cx="' + cx.toFixed(0) + '" cy="' + cy.toFixed(0) + '" rx="' + rx.toFixed(0) + '" ry="' + ry.toFixed(0) + '" fill="' + (r() > 0.5 ? '#8C7CC6' : '#B3A6E2') + '"/>';
    }
    return s + '</g>';
  }
  // gumpal kabut bergaris (gaya kartun, untuk tepi papan dan pita judul)
  function gumpal(x, y, s, warna) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M-90 20C-110 20 -112 -8 -90 -12C-94 -40 -58 -50 -44 -30C-36 -60 10 -62 18 -32C34 -52 70 -40 66 -14C92 -16 100 20 74 20Z" fill="' + (warna || '#9A8BD6') + '" stroke="' + W.garis + '" stroke-width="3" stroke-opacity=".35"/>';
  }

  /* ---------- Buku Ajaib (sementara, sebelum aset G3) ---------- */
  function buku(x, y, w, h) {
    var s = '<g transform="translate(' + x + ' ' + y + ')">';
    s += '<rect x="0" y="8" width="' + w + '" height="' + h + '" rx="26" fill="' + W.garis + '" opacity=".28"/>';
    s += '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="26" fill="url(#sampul)" stroke="' + W.garis + '" stroke-width="5"/>';
    s += '<rect x="16" y="16" width="' + (w - 32) + '" height="' + (h - 32) + '" rx="16" fill="' + W.kertas + '" stroke="' + W.garis + '" stroke-width="4"/>';
    s += '<path d="M24 ' + (h - 22) + 'H' + (w - 24) + '" stroke="#E8D9B8" stroke-width="5"/>';
    [[6, 6], [w - 6, 6], [6, h - 6], [w - 6, h - 6]].forEach(function (p, i) {
      var sx = i % 2 ? -1 : 1, sy = i > 1 ? -1 : 1;
      s += '<path transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + sx + ' ' + sy + ')" d="M0 0H34L0 34Z" fill="' + W.emas + '" stroke="' + W.garis + '" stroke-width="3" stroke-linejoin="round"/>';
    });
    s += '<path d="M' + (w - 70) + ' ' + (h - 4) + 'v40l14 -10l14 10v-40" fill="' + W.daun + '" stroke="' + W.garis + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<g transform="translate(' + (w + 2) + ' ' + (h / 2) + ')"><rect x="-14" y="-26" width="26" height="52" rx="10" fill="' + W.emas + '" stroke="' + W.garis + '" stroke-width="3"/>' + bintang(0, 0, 10) + '</g>';
    return s + '</g>';
  }

  /* ---------- ikon UI ---------- */
  function ikon(nama, uk, warna) {
    var c = warna || W.garis, s = '', p = ' fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
    switch (nama) {
      case 'peta': s = '<path d="M10 16L28 10L44 16L58 10V48L44 54L28 48L10 54Z"' + p + '/><path d="M28 10V48M44 16V54"' + p + '/>'; break;
      case 'jeda': s = '<path d="M24 16V48M40 16V48"' + p.replace('6', '9') + '/>'; break;
      case 'suara': s = '<path d="M12 26H22L34 14V50L22 38H12Z" fill="' + c + '"/><path d="M42 22Q50 32 42 42M48 16Q60 32 48 48"' + p + '/>'; break;
      case 'layarPenuh': s = '<path d="M12 24V12H24M40 12H52V24M52 40V52H40M24 52H12V40"' + p + '/>'; break;
      case 'atur': s = '<circle cx="32" cy="32" r="9"' + p + '/><path d="M32 8V16M32 48V56M8 32H16M48 32H56M15 15L21 21M43 43L49 49M15 49L21 43M43 21L49 15"' + p + '/>'; break;
      case 'dengar': s = '<path d="M10 26H20L32 14V50L20 38H10Z" fill="' + c + '"/><path d="M40 24Q46 32 40 40M46 18Q56 32 46 46"' + p + '/>'; break;
      case 'panahKiri': s = '<path d="M40 12L20 32L40 52"' + p.replace('6', '8') + '/>'; break;
      case 'panahKanan': s = '<path d="M24 12L44 32L24 52"' + p.replace('6', '8') + '/>'; break;
      case 'kirim': s = '<path d="M10 32H48M34 18L50 32L34 46"' + p.replace('6', '8') + '/>'; break;
      case 'hapus': s = '<path d="M18 18L46 46M46 18L18 46"' + p.replace('6', '7') + '/>'; break;
      case 'teropong': s = '<circle cx="20" cy="38" r="12"' + p + '/><circle cx="44" cy="38" r="12"' + p + '/><path d="M14 28L20 12H26L28 30M50 28L44 12H38L36 30M28 34H36"' + p + '/>'; break;
      case 'bintang': s = bintang(32, 33, 26); break;
      case 'info': s = '<circle cx="32" cy="32" r="22"' + p + '/><path d="M32 30V44M32 20V21"' + p + '/>'; break;
      case 'senyap': s = '<path d="M12 26H22L34 14V50L22 38H12Z" fill="' + c + '"/><path d="M42 24L56 40M56 24L42 40"' + p + '/>'; break;
      case 'kunci': s = '<rect x="14" y="28" width="36" height="28" rx="6" fill="' + c + '"/><path d="M22 28V20Q22 8 32 8T42 20V28"' + p + '/>'; break;
      case 'ulang': s = '<path d="M48 22A20 20 0 1 0 52 36M50 10V22H38"' + p + '/>'; break;
      case 'tutup': s = '<path d="M18 18L46 46M46 18L18 46"' + p.replace('6', '8') + '/>'; break;
      case 'lab': s = '<path d="M24 10H40M27 10V26L12 50Q10 56 16 56H48Q54 56 52 50L37 26V10"' + p + '/><path d="M18 42H46"' + p + '/>'; break;
      case 'centang': s = '<path d="M14 34L27 46L50 20"' + p.replace('6', '8') + '/>'; break;
      case 'lingkaran': s = '<circle cx="32" cy="32" r="18"' + p + '/>'; break;
      case 'salin': s = '<rect x="22" y="20" width="28" height="34" rx="5"' + p + '/><path d="M14 44V14Q14 10 18 10H40"' + p + '/>'; break;
      case 'unduh': s = '<path d="M32 10V40M20 28L32 40L44 28M12 46V54H52V46"' + p + '/>'; break;
      case 'galeri': s = '<rect x="10" y="12" width="44" height="40" rx="5"' + p + '/><path d="M14 46L26 32L36 42L42 36L50 46"' + p + '/><circle cx="42" cy="24" r="4" fill="' + c + '"/>'; break;
      default: s = '';
    }
    return '<svg width="' + uk + '" height="' + uk + '" viewBox="0 0 64 64" aria-hidden="true">' + s + '</svg>';
  }
  function bentukPeran() { return ''; }
  function gambar(k) {
    var G = window.ASET && ASET.gambar && ASET.gambar[k];
    if (!G) return null;
    return typeof G === 'string' ? G : G;
  }
  function src(k) { var g = gambar(k); return g ? (typeof g === 'string' ? g : g.src) : ''; }
  /* satu benda sebagai SVG mandiri (Kristal Kenangan, ikon) */
  function bendaSvg(jenis, ciri, w, h, s) { return svg(w, h, benda(jenis, ciri, w / 2, h / 2 + 4, { s: s || 0.6 })); }
  /* ikon kecil (kotak 0-40) untuk kata di Kristal Kata dan lencana kebiasaan satwa L3 */
  var G2 = ' stroke="#3A1F45" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var IKON_KATA = {
    climb: '<rect x="8" y="4" width="10" height="34" rx="4" fill="#A8683C"' + G2 + '/><path d="M28 30V8M22 14L28 8L34 14" fill="none"' + G2 + '/>',
    swim: '<path d="M4 16Q10 10 16 16T28 16T40 16M4 28Q10 22 16 28T28 28T40 28" fill="none" stroke="#3D8BF2" stroke-width="4" stroke-linecap="round"/>',
    jump: '<path d="M6 34Q20 -4 34 34" fill="none"' + G2 + ' stroke-dasharray="4 4"/><circle cx="20" cy="12" r="5" fill="#FFD23A"' + G2 + '/>',
    fly: '<path d="M4 24Q12 6 20 20Q28 6 36 24Q28 18 20 28Q12 18 4 24Z" fill="#9AD2FF"' + G2 + '/>',
    sing: '<path d="M14 30V8L32 4V26" fill="none"' + G2 + '/><circle cx="10" cy="30" r="5" fill="#3A1F45"/><circle cx="28" cy="26" r="5" fill="#3A1F45"/>',
    'run fast': '<path d="M4 12H20M8 20H24M4 28H18" stroke="#3A1F45" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="20" r="7" fill="#FF9A2E"' + G2 + '/>',
    bananas: '<path d="M8 10Q12 34 34 30Q20 26 16 10Z" fill="#FFD23A"' + G2 + '/>',
    fish: '<path d="M6 20Q16 8 28 20Q16 32 6 20ZM28 20L36 12V28Z" fill="#4CC6EC"' + G2 + '/>',
    leaves: '<path d="M8 32Q8 8 32 8Q32 32 8 32ZM8 32L24 16" fill="#5CC94A"' + G2 + '/>',
    seeds: '<g fill="#A8683C"' + G2 + '><ellipse cx="12" cy="24" rx="5" ry="7"/><ellipse cx="26" cy="16" rx="5" ry="7"/><ellipse cx="28" cy="31" rx="5" ry="6"/></g>',
    carrots: '<path d="M10 14L30 34L22 10Z" fill="#FF9A2E"' + G2 + '/><path d="M24 10L30 2M24 10L34 6" stroke="#2F8F3E" stroke-width="3" stroke-linecap="round"/>',
    'a tree': '<rect x="17" y="22" width="6" height="16" fill="#A8683C"' + G2 + '/><circle cx="20" cy="16" r="12" fill="#5CC94A"' + G2 + '/>',
    'a cave': '<path d="M2 38Q4 6 20 6Q36 6 38 38Z" fill="#A9A2B8"' + G2 + '/><path d="M12 38Q12 20 20 20Q28 20 28 38Z" fill="#3A1F45"/>',
    'the river': '<path d="M2 14Q12 8 20 14T38 14V30Q28 24 20 30T2 30Z" fill="#4CC6EC"' + G2 + '/>',
    'a nest': '<path d="M4 20Q20 40 36 20Z" fill="#A8683C"' + G2 + '/><ellipse cx="15" cy="18" rx="5" ry="6" fill="#fff"' + G2 + '/><ellipse cx="25" cy="18" rx="5" ry="6" fill="#fff"' + G2 + '/>',
    wings: '<path d="M20 22C12 4 2 8 4 16C6 24 14 22 20 22C26 22 34 24 36 16C38 8 28 4 20 22Z" fill="#9AD2FF"' + G2 + '/>',
    dots: '<g fill="#3A1F45"><circle cx="8" cy="20" r="5"/><circle cx="20" cy="20" r="5"/><circle cx="32" cy="20" r="5"/></g>',
    stripes: '<path d="M6 34L16 6M18 34L28 6M30 34L38 12" stroke="#3A1F45" stroke-width="4"/>',
    tail: '<path d="M6 30Q30 32 30 8" fill="none" stroke="#FF9A2E" stroke-width="7" stroke-linecap="round"/>',
    ears: '<path d="M6 34L10 8L20 24ZM34 34L30 8L20 24Z" fill="#FF9A2E"' + G2 + '/>',
    string: '<path d="M6 6Q30 14 10 22T30 36" fill="none"' + G2 + '/>',
    handle: '<path d="M20 4V28Q20 36 12 34" fill="none" stroke="#A8683C" stroke-width="5" stroke-linecap="round"/>',
    beak: '<path d="M6 12L36 20L6 28Z" fill="#FFB02E"' + G2 + '/>',
    antennae: '<path d="M14 36Q10 16 6 6M26 36Q30 16 34 6" fill="none"' + G2 + '/><circle cx="6" cy="6" r="3" fill="#3A1F45"/><circle cx="34" cy="6" r="3" fill="#3A1F45"/>',
    big: '<circle cx="20" cy="20" r="15" fill="none"' + G2 + '/>', small: '<circle cx="20" cy="26" r="7" fill="none"' + G2 + '/>',
    long: '<path d="M2 20H38M30 12L38 20L30 28" fill="none"' + G2 + '/>', short: '<path d="M12 20H28M22 13L28 20L22 27" fill="none"' + G2 + '/>',
    cute: '<path d="M20 34C4 22 4 8 13 7C17 6 20 10 20 12C20 10 23 6 27 7C36 8 36 22 20 34Z" fill="#FF8FC0"' + G2 + '/>'
  };
  IKON_KATA.nice = IKON_KATA.beautiful = IKON_KATA.good = IKON_KATA.lovely = IKON_KATA.cute;
  IKON_KATA.spots = IKON_KATA.dots;
  function ikonKata(kata, uk) {
    uk = uk || 22;
    if (WARNA[kata]) return '<svg width="' + uk + '" height="' + uk + '" viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="' + WARNA[kata] + '" stroke="#3A1F45" stroke-width="5"/></svg>';
    var s = IKON_KATA[kata];
    return s ? '<svg width="' + Math.round(uk * 1.4) + '" height="' + uk + '" viewBox="-6 0 52 40">' + s + '</svg>' : '';
  }
  /* lencana kebiasaan satwa (ikon dalam lingkaran putih), untuk papan SVG */
  function lencanaKata(kata, x, y, r) {
    r = r || 24;
    return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="#fff" stroke="#3A1F45" stroke-width="3"/>' +
      '<g transform="translate(' + (-r * 0.72) + ' ' + (-r * 0.72) + ') scale(' + (r * 1.44 / 40) + ')">' + (IKON_KATA[kata] || '') + '</g></g>';
  }
  /* monyet: gambar kreator (warga-momo) sebagai bayangan yang identik */
  function monyet(x, y, s, keadaan) {
    var g = gambar('warga-momo'); if (!g) return '';
    var w = 150 * s * 1.25, h = w * g.h / g.w;
    return '<g transform="translate(' + x + ' ' + y + ')"' + (keadaan === 'bayangan' ? ' filter="url(#bayangan)"' : '') + '>' +
      (keadaan === 'sorot' ? '<circle r="' + (w * 0.7) + '" fill="url(#cahaya)"/>' : '') +
      '<image href="' + g.src + '" x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '"/></g>';
  }

  return {
    W: W, WARNA: WARNA, svg: svg, pasangDefs: pasangDefs, benda: benda, kabut: kabut, gumpal: gumpal, buku: buku,
    ikon: ikon, bintang: bintang, bintangKecil: bintangKecil, angin: angin, bentukPeran: bentukPeran, gelap: gelap,
    gambar: gambar, src: src, bendaSvg: bendaSvg, JENIS: Object.keys(BENDA), ikonKata: ikonKata, lencanaKata: lencanaKata, monyet: monyet
  };
})();
