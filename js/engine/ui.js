/* UI: komponen bersama. Disalin dari Teater Kaus Kaki (478; asal Ding Dong Delivery 231, Kafe Cilik 483, Lompat Waktu): overlay, sakelar,
   Pengaturan, Jeda, Informasi/Referensi/Pengembang (kartu digeser panah), toast, tangan penunjuk dan isyarat 8 detik,
   partikel, hitung naik, goyang, lompat, dan pemeriksa uji (teks meluap, huruf kecil, target sentuh).
   Disesuaikan untuk Piko dan Kabut Ungu: tanpa mikrofon dan Buku Naskah; tab Informasi "Resep Teks". */
(function (root) {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function stage() { return document.getElementById('stage'); }
  /* titik di panggung untuk elemen atau {x, y}; fy = letak vertikal (0 atas, 1 bawah) */
  function titik(sasaran, fy) {
    if (!sasaran) return null;
    if (sasaran.x != null && !sasaran.getBoundingClientRect) return sasaran;
    var r = sasaran.getBoundingClientRect();
    if (!r.width && !r.height) return null;
    return Stage.toLocal(r.left + r.width / 2, r.top + r.height * (fy == null ? 0.4 : fy));
  }

  var UI = {
    prefersReduced: !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches),
    kurangi: false,
    esc: esc,
    titik: titik,
    applySettings: function () {
      var s = Save.data.settings;
      Aud.setMuted(s.senyap); Aud.setBus('musik', s.musik); Aud.setBus('sfx', s.efek);
      UI.kurangi = s.kurangi || UI.prefersReduced;
      document.body.classList.toggle('kurangi-gerak', UI.kurangi);
      Tween.speed = UI.kurangi ? 0.4 : (U.TEST ? 0.3 : 1);
    },
    ikon: function (nama, ukuran, warna) { return Seni.ikon(nama, ukuran || 40, warna); },
    tombolIkon: function (nama, aria, onTap, o) {
      o = o || {}; o.aria = aria;
      return Input.button(UI.ikon(nama, o.ukuran || 40, o.warna), (o.kelasWarna || 'kedua') + ' ikon ' + (o.cls || ''), onTap, o);
    },
    adaSuara: function (lang) { return Voice.available() && !!Voice.voice(lang, 'w'); },
    bisaSuara: function (teks, tokoh, lang) {
      if (U.TEST) return !/[?&]tanpasuara=1/.test(location.search);
      return !!(teks && Voice.rekaman(teks, tokoh)) || UI.adaSuara(lang);
    },
    cekSenyap: function (lang) {
      if (Aud.muted) { UI.toast(STR.ikon.suaraSenyap); return true; }
      if (/^en/.test(lang) && Save.data.settings.suara === false) { UI.toast(STR.ikon.suaraTokohMati); return true; }
      return false;
    },
    /* arahan bahasa Indonesia dibacakan bila diizinkan; tanpa suara id-ID tidak ada jeda kosong */
    bacakan: function (teks, paksa, pelan) {
      if (!teks || (!paksa && !Save.data.settings.bacakan) || !UI.bisaSuara(teks, null, 'id-ID')) return Promise.resolve();
      return Voice.say(teks, { lang: 'id-ID', info: true, rate: pelan ? 0.7 : undefined });
    },
    barisTab: function (daftar, tutup) { var b = U.h('div', 'tab-buku'); b.appendChild(daftar); if (tutup) b.appendChild(tutup); return b; },
    fokus: function (el) { if (el && el.focus && !el.disabled) { try { el.focus({ preventScroll: true }); } catch (e) { } } },

    /* ikon pojok kanan atas layar judul: suara, layar penuh, pengaturan. Mengembalikan fungsi pembersih. */
    pojok: function (parent) {
      var s = Save.data.settings, fs = null;
      var atur = UI.tombolIkon('atur', STR.ikon.pengaturan, function () { UI.pengaturan(); }, { id: 'pengaturan', cls: 'pojok pojok-0' });
      if (FS.supported()) fs = UI.tombolIkon('layarPenuh', STR.ikon.layarPenuh, function () { FS.toggle(function () { UI.toast(STR.ikon.fsDitolak); }); }, { id: 'layar-penuh', cls: 'pojok pojok-1' });
      var snd = UI.tombolIkon(s.senyap ? 'senyap' : 'suara', '', function () { s.senyap = !s.senyap; Save.save(); UI.applySettings(); segar(); }, { id: 'suara', cls: 'pojok ' + (fs ? 'pojok-2' : 'pojok-1') });
      function segar() {
        Input.label(snd, UI.ikon(s.senyap ? 'senyap' : 'suara'));
        snd.setAttribute('aria-label', s.senyap ? STR.ikon.suaraMati : STR.ikon.suaraNyala);
        if (fs) fs.setAttribute('aria-label', FS.isFull() ? STR.ikon.keluarPenuh : STR.ikon.layarPenuh);
      }
      [snd, fs, atur].forEach(function (b) { if (b) parent.appendChild(b); });
      segar();
      FS.onChange(segar);
      return function () { FS.offChange(segar); };
    },

    /* panel modal flanel. Mengembalikan {el, body, panel, close} */
    overlay: function (judul, cls) {
      var ov = U.h('div', 'overlay'), panel = U.h('div', 'panel kertas ' + (cls || '')), opener = document.activeElement;
      panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', judul);
      document.getElementById('scene-root').inert = true;
      document.querySelectorAll('.overlay').forEach(function (x) { x.inert = true; });
      document.querySelectorAll('.toast').forEach(function (x) { x.parentNode.removeChild(x); });
      panel.innerHTML = '<div class="pita-kepala">' + esc(judul) + '</div>';
      var body = U.h('div', 'isi-panel'); panel.appendChild(body); ov.appendChild(panel);
      stage().appendChild(ov);
      UI.sembunyiTangan(true);
      if (!UI.kurangi) panel.classList.add('panel-muncul');
      /* Escape menutup panel teratas (sama dengan tombol Tutup) */
      ov.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov === document.querySelectorAll('.overlay')[document.querySelectorAll('.overlay').length - 1]) { e.stopPropagation(); api.close(); } });
      var api = {
        el: ov, body: body, panel: panel,
        close: function () {
          if (ov.parentNode) ov.parentNode.removeChild(ov);
          var rest = document.querySelectorAll('.overlay');
          if (rest.length) rest[rest.length - 1].inert = false; else document.getElementById('scene-root').inert = false;
          if (opener && opener.isConnected && !opener.disabled) { try { opener.focus({ preventScroll: true }); } catch (e) { } }
          if (api.onClose) api.onClose();
        }
      };
      return api;
    },
    closeOverlays: function () {
      document.querySelectorAll('.overlay, .toast').forEach(function (x) { x.parentNode.removeChild(x); });
      UI._p.list = [];
      document.getElementById('scene-root').inert = false;
      UI.idle.fn = null;
      UI.sembunyiTangan(true);
    },
    tombolTutup: function (o, teks) {
      var b = Input.button('<span class="label-tombol">' + esc(teks || STR.tombol.tutup) + '</span>', 'kedua alir lebar', function () { o.close(); }, { id: 'tutup' });
      b.style.width = '320px';
      o.body.appendChild(b);
      setTimeout(function () { UI.fokus(b); }, 30);
      return b;
    },
    /* sakelar Nyala/Mati dengan label teks (bukan hanya warna) */
    barisSakelar: function (label, get, set, id, catatan, nonaktif) {
      var row = U.h('div', 'baris-sakelar');
      row.innerHTML = '<span class="label-sakelar">' + esc(label) + (catatan ? '<small>' + esc(catatan) + '</small>' : '') + '</span>';
      var b = Input.button('', 'sakelar alir', function () { set(!get()); cat(); }, { id: id, aria: label });
      function cat() {
        var on = get();
        b.classList.toggle('nyala', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        Input.label(b, '<span class="kenop"></span><span class="teks-sakelar">' + (on ? STR.pengaturan.nyala : STR.pengaturan.mati) + '</span>');
      }
      if (nonaktif) b.disabled = true;
      cat(); row.appendChild(b);
      row.segar = cat;
      return row;
    },
    pengaturan: function (onClose) {
      var T = STR.pengaturan, s = Save.data.settings, o = UI.overlay(T.judul, 'panel-pengaturan');
      var grid = U.h('div', 'grid-sakelar');
      function simpan() { Save.save(); UI.applySettings(); }
      grid.appendChild(UI.barisSakelar(T.musik, function () { return s.musik; }, function (v) { s.musik = v; simpan(); }, 'sw-musik'));
      grid.appendChild(UI.barisSakelar(T.efek, function () { return s.efek; }, function (v) { s.efek = v; simpan(); }, 'sw-efek'));
      grid.appendChild(UI.barisSakelar(T.suara, function () { return s.suara; }, function (v) { s.suara = v; simpan(); if (!v) Voice.stop(); }, 'sw-suara', T.suaraCatatan));
      grid.appendChild(UI.barisSakelar(T.bacakan, function () { return s.bacakan; }, function (v) { s.bacakan = v; simpan(); }, 'sw-bacakan'));
      grid.appendChild(UI.barisSakelar(T.santai, function () { return s.santai; }, function (v) { s.santai = v; simpan(); }, 'sw-santai', T.santaiCatatan));
      grid.appendChild(UI.barisSakelar(T.arti, function () { return s.arti; }, function (v) { s.arti = v; simpan(); }, 'sw-arti', T.artiCatatan));
      grid.appendChild(UI.barisSakelar(T.kurangi, function () { return s.kurangi || UI.prefersReduced; }, function (v) { s.kurangi = v; simpan(); }, 'sw-kurangi', UI.prefersReduced ? T.kurangiCatatan : '', UI.prefersReduced));
      var row = U.h('div', 'baris-sakelar'), yakin = false;
      row.innerHTML = '<span class="label-sakelar">' + esc(T.muridBaru) + '<small>' + esc(T.muridBaruCatatan) + '</small></span>';
      var hapus = Input.button(esc(T.hapus), 'kedua alir hapus', function () {
        if (!yakin) { yakin = true; Input.label(hapus, esc(T.yakin)); return; }
        Save.newStudent(); Scenes.go('judul');
      }, { id: 'murid-baru' });
      row.appendChild(hapus); grid.appendChild(row);
      o.body.appendChild(grid);
      UI.tombolTutup(o);
      o.onClose = onClose;
      return o;
    },
    /* menu jeda: permainan, suara, dan mikrofon berhenti selama panel terbuka */
    jeda: function (opsi) {
      var T = STR.jeda, o = UI.overlay(T.judul, 'panel-jeda');
      Voice.jeda(); Tween.paused = true;
      function tombol(label, cls, id, fn) { var b = Input.button('<span class="label-tombol">' + esc(label) + '</span>', cls + ' alir lebar', fn, { id: id }); o.body.appendChild(b); return b; }
      var lanjut = tombol(T.lanjut, 'utama', 'jeda-lanjut', function () { o.close(); });
      if (opsi.ulangi) tombol(T.ulangi, 'kedua', 'jeda-ulangi', function () { Voice.buangTertahan(); o.close(); opsi.ulangi(); });
      if (opsi.peta) tombol(T.peta, 'kedua', 'jeda-peta', function () { Voice.buangTertahan(); o.close(); opsi.peta(); });
      tombol(T.pengaturan, 'kedua', 'jeda-pengaturan', function () { UI.pengaturan(); });
      tombol(T.keJudul, 'kedua', 'jeda-judul', function () { Voice.buangTertahan(); o.close(); Scenes.go('judul'); });
      o.onClose = function () { Tween.paused = false; Voice.lanjutTertahan(); if (opsi.lanjut) opsi.lanjut(); };
      setTimeout(function () { UI.fokus(lanjut); }, 30);
      return o;
    },
    /* Informasi (Tujuan, Cara Main, Ungkapan, Untuk Guru) dan Referensi (Sumber Materi, Kecerdasan Artifisial) bertab,
       Pengembang berfoto dan digeser dengan panah (brief bagian 10). Tanpa tautan keluar. */
    info: function (jenis) {
      var D = STR.info[jenis], o = UI.overlay(D.judul, 'panel-info panel-' + jenis), HAL = null;
      function daftar(a, tag) { return '<' + (tag || 'ul') + ' class="daftar-info">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</' + (tag || 'ul') + '>'; }
      function baris(a) { return '<div class="baris-info">' + a.map(function (r) { return '<div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join('') + '</div>'; }
      function pustaka(r) { return '<p class="pustaka">' + esc(r[0]) + ' <i>' + esc(r[1]) + '</i> ' + esc(r[2]) + '</p>'; }
      if (jenis === 'info') HAL = {
        tujuan: function () { return '<p class="sorot-info">' + esc(D.pengantar) + '</p><p><b>' + esc(D.tujuanJudul) + '</b></p><p class="tujuan-info">' + esc(D.tujuan) + '</p><p class="kecil-info">' + esc(D.meta) + '</p>'; },
        cara: function () { return daftar(D.cara, 'ol') + '<p class="kecil-info">' + esc(D.caraCatatan) + '</p>'; },
        teks: function () { return '<p><b>' + esc(D.teksJudul) + '</b></p>' + baris(D.teks) + '<p class="contoh-teks" lang="en">' + esc(D.contoh) + '</p>'; },
        guru: function () { return daftar(D.guru); }
      };
      if (jenis === 'referensi') HAL = {
        sumber: function () { return '<p><b>' + esc(D.sumberPengantar) + '</b></p>' + D.sumber.map(pustaka).join('') + '<p>' + esc(D.topik) + '</p><p class="kecil-info">' + esc(D.huruf) + '</p>'; },
        ka: function () { return '<p>' + esc(D.kaPengantar) + '</p>' + baris(D.ka) + '<p><b>' + esc(D.kaRujukanJudul) + '</b></p>' + pustaka(D.kaRujukan); }
      };
      if (jenis === 'catatan') HAL = Laporan.hal();
      if (!HAL) {
        var P = D.profil, ke = 0, wadah = U.h('div', 'geser-pengembang'), kartu = U.h('div', 'kartu-pengembang'), bawah = U.h('div', 'halaman-pengembang');
        var urutan = U.h('p', 'urutan-pengembang'), titikH = U.h('div', 'titik-halaman');
        kartu.setAttribute('data-cek', 'info pengembang');
        kartu.setAttribute('aria-live', 'polite');
        var barisData = function (x) {
          if (typeof x === 'string') return '<span>' + esc(x) + '</span>';
          var src = Seni.gambar(x.ikon);
          return '<span class="baris-ikon">' + (src ? '<img src="' + src + '" alt="' + esc(x.alt) + '" width="34" height="34">' : esc(x.alt) + ': ') + esc(x.teks) + '</span>';
        };
        var tampil = function (i) {
          ke = (i + P.length) % P.length;
          var p = P[ke], foto = Seni.gambar(p.foto);
          kartu.innerHTML = '<div class="foto-pengembang">' + (foto ? '<img src="' + foto + '" alt="' + esc(p.fotoAlt) + '">' : '') + '</div>' +
            '<div class="data-pengembang"><b class="nama-pengembang">' + esc(p.nama) + '</b>' + p.baris.map(barisData).join('') + '<span>' + esc(D.tahun) + '</span></div>' +
            (p.daftar ? '<div class="prestasi"><b>' + esc(p.daftarJudul) + '</b>' + daftar(p.daftar) + '</div>' : '') +
            (p.situs ? '<div class="situs-pengembang">' + p.situs.map(function (r) { return '<span>' + esc(r[0]) + ' <b>' + esc(r[1]) + '</b></span>'; }).join('') + '</div>' : '');
          urutan.textContent = U.fmt(D.urutan, { n: ke + 1, t: P.length });
          titikH.innerHTML = P.map(function (x, j) { return '<span class="' + (j === ke ? 'aktif' : '') + '"></span>'; }).join('');
        };
        var kiri = UI.tombolIkon('panahKiri', D.sebelumnya, function () { tampil(ke - 1); }, { id: 'pengembang-kiri', cls: 'alir panah', kelasWarna: 'ungu', warna: '#FFFFFF', ukuran: 52 });
        var kanan = UI.tombolIkon('panahKanan', D.berikutnya, function () { tampil(ke + 1); }, { id: 'pengembang-kanan', cls: 'alir panah', kelasWarna: 'ungu', warna: '#FFFFFF', ukuran: 52 });
        wadah.appendChild(kiri); wadah.appendChild(kartu); wadah.appendChild(kanan);
        o.body.appendChild(wadah); bawah.appendChild(urutan); bawah.appendChild(titikH); o.body.appendChild(bawah);
        tampil(0);
        /* panah papan ketik dan geser di layar sentuh */
        var x0 = null;
        kartu.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
        kartu.addEventListener('pointerup', function (e) { if (x0 != null && Math.abs(e.clientX - x0) > 40 * Stage.scale) tampil(ke + (e.clientX < x0 ? 1 : -1)); x0 = null; });
        UI.tombolTutup(o);
        return o;
      }
      var tabs = U.h('div', 'daftar-tab'), isi = U.h('div', 'teks-info isi-tab');
      isi.setAttribute('data-cek', 'info ' + jenis);
      var pilih = function (k) {
        isi.innerHTML = HAL[k]();
        if (HAL.pasang) HAL.pasang(k, isi);
        Array.prototype.forEach.call(tabs.children, function (b) { var on = b.dataset.id === 'tab-' + k; b.classList.toggle('aktif', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
      };
      Object.keys(D.tab).forEach(function (k) {
        var b = Input.button('<span class="label-tombol">' + esc(D.tab[k]) + '</span>', 'kedua alir tab', function () { pilih(k); }, { id: 'tab-' + k });
        b.setAttribute('role', 'tab');
        tabs.appendChild(b);
      });
      tabs.setAttribute('role', 'tablist');
      var tutup = Input.button('<span class="label-tombol">' + esc(STR.tombol.tutup) + '</span>', 'kedua alir tab tutup-tab', function () { o.close(); }, { id: 'tutup' });
      o.body.appendChild(UI.barisTab(tabs, tutup)); o.body.appendChild(isi);
      pilih(Object.keys(D.tab)[0]);
      setTimeout(function () { UI.fokus(tutup); }, 30);
      return o;
    },
    /* teks yang meluap dari kotaknya: elemen bertanda data-cek, badan tombol, dan teks SVG bertanda data-maxw (dipakai uji) */
    cekLuap: function () {
      var hasil = [];
      Array.prototype.forEach.call(document.querySelectorAll('#stage [data-cek], #stage .tombol .badan, #stage .kartu'), function (el) {
        if (!el.offsetParent) return;
        if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 8) hasil.push((el.getAttribute('data-cek') || el.textContent.trim().slice(0, 30)) + ': ' + el.scrollWidth + 'x' + el.scrollHeight + ' > ' + el.clientWidth + 'x' + el.clientHeight);
      });
      /* tulisan tombol lebih lebar dari badannya (badan berpusat, luapan kiri tidak terhitung scrollWidth) */
      Array.prototype.forEach.call(document.querySelectorAll('#stage .tombol .label-tombol'), function (l) {
        var bd = l.closest('.badan'); if (!bd || !l.offsetParent) return;
        var a = l.getBoundingClientRect(), c = bd.getBoundingClientRect();
        if (a.width > c.width - 4 * (Stage.scale || 1)) hasil.push('tulisan tombol melewati kotaknya: ' + l.textContent.trim().slice(0, 30));
      });
      Array.prototype.forEach.call(document.querySelectorAll('#stage .baki'), function (w) {
        if (!w.offsetParent) return;
        var b = w.getBoundingClientRect(), s = Stage.scale || 1;
        Array.prototype.forEach.call(w.children, function (k) { var a = k.getBoundingClientRect(); if (a.right > b.right + 2 * s) hasil.push('kartu melewati ' + (w.id || 'wadah') + ': ' + k.textContent.trim().slice(0, 24)); });
      });
      /* isi yang lebih tinggi dari kotaknya: arahan (teks berpusat, luapannya tidak terhitung scrollHeight), panel, dan label dua kolom */
      Array.prototype.forEach.call(document.querySelectorAll('#stage .arahan .teks, #stage .isi-panel, #stage .baris-info b, #rd-kiri .isi-kalimat'), function (el) {
        var w = el.closest('.arahan, .panel, #rd-kiri'); if (!w || !el.offsetParent) return;
        var a = el.getBoundingClientRect(), c = w.getBoundingClientRect(), s = Stage.scale || 1;
        if (a.top < c.top - s || a.bottom > c.bottom - (w.id ? 0 : 4 * s)) hasil.push('isi melewati kotak: ' + el.textContent.trim().slice(0, 40));
        if (el.scrollWidth > el.clientWidth + 1) hasil.push('label melewati kolom: ' + el.textContent.trim().slice(0, 30));
      });
      /* tombol, panel, dan teks bertanda yang terpotong tepi panggung (mis. panel terlalu tinggi) */
      var tepi = Stage.el.getBoundingClientRect(), sk = Stage.scale || 1;
      Array.prototype.forEach.call(document.querySelectorAll('#stage .tombol, #stage [data-cek], #stage .panel, #stage .panel-hasil, #stage .pita-kepala'), function (el) {
        if (!el.offsetParent) return;
        var r = el.getBoundingClientRect();
        if (r.width && (r.left < tepi.left - 2 * sk || r.top < tepi.top - 2 * sk || r.right > tepi.right + 2 * sk || r.bottom > tepi.bottom + 2 * sk))
          hasil.push('keluar layar: ' + (el.getAttribute('data-cek') || el.dataset.id || el.className.split(' ')[0] + ' ' + el.textContent.trim().slice(0, 20)));
      });
      Array.prototype.forEach.call(document.querySelectorAll('#stage text[data-maxw]'), function (t) {
        var w = t.getComputedTextLength(), m = +t.getAttribute('data-maxw');
        if (w > m) hasil.push('svg "' + t.textContent + '": ' + Math.round(w) + ' > ' + m);
      });
      return hasil;
    },
    /* teks HTML di bawah 20 px logis (standar studio bagian 3) */
    hurufKecil: function () {
      var hasil = [];
      Array.prototype.forEach.call(document.querySelectorAll('#stage *'), function (el) {
        if (el.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;
        var teks = Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim(); });
        if (!teks || !el.getClientRects().length) return;
        var cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return;
        var uk = parseFloat(cs.fontSize);
        if (uk < 19.5) hasil.push((el.className || el.tagName) + ' "' + el.textContent.trim().slice(0, 24) + '" ' + uk + ' px');
      });
      return hasil;
    },
    /* target sentuh terkecil dalam piksel fisik (batas mutlak 44 px) */
    targetKecil: function () {
      var s = Stage.scale || 1, kecil = [];
      Array.prototype.forEach.call(document.querySelectorAll('#stage .tombol, #stage .kristal, #stage .tiket, #stage .area-ketuk'), function (el) {
        if (!el.offsetParent || el.disabled) return;
        var r = el.getBoundingClientRect(), m = Math.min(r.width, r.height);
        if (m > 0 && m < 44) kecil.push((el.getAttribute('aria-label') || el.dataset.id || el.textContent.trim().slice(0, 20)) + ' ' + Math.round(m) + ' px');
      });
      return { skala: Math.round(s * 1000) / 1000, kecil: kecil };
    },
    toast: function (text) {
      document.querySelectorAll('.toast').forEach(function (x) { x.parentNode.removeChild(x); });
      var t = U.h('div', 'toast', esc(text));
      t.setAttribute('role', 'status');
      stage().appendChild(t);
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2600);
    },

    /* tangan penunjuk: ujung telunjuk di titik sasaran. sumber 'idle' hilang saat murid bergerak. */
    tangan: null, sumberTangan: '',
    tunjuk: function (sasaran, o) {
      o = o || {};
      var p = titik(sasaran, o.fy);
      if (!p) return;
      var g = Seni.gambar('tangan');
      if (!UI.tangan) {
        UI.tangan = U.h('div', 'tangan-penunjuk tangan-gambar', '<span class="tunjuk"><img src="' + g.src + '" width="' + g.w + '" height="' + g.h + '" alt=""></span>');
        UI.tangan.setAttribute('aria-hidden', 'true');
      }
      stage().appendChild(UI.tangan);
      UI.tanganBawah = o.bawah != null ? o.bawah : p.y > 560;
      UI.tangan.classList.toggle('bawah', !!UI.tanganBawah);
      /* sasaran di tepi kanan: tangan dicerminkan supaya badannya di kiri sasaran, tidak terpotong tepi panggung */
      var cermin = p.x + g.w - g.ujung[0] > 1270;
      UI.tangan.classList.toggle('cermin', cermin);
      UI.tangan.style.left = Math.round(cermin ? p.x - (g.w - g.ujung[0]) : p.x - g.ujung[0]) + 'px';
      UI.tangan.style.top = Math.round(UI.tanganBawah ? p.y - (g.h - g.ujung[1]) : p.y - g.ujung[1]) + 'px';
      UI.tangan.classList.add('tampil');
      UI.sumberTangan = o.sumber || 'petunjuk';
    },
    sembunyiTangan: function (semua) {
      if (!UI.tangan) return;
      if (semua || UI.sumberTangan === 'idle') { UI.tangan.classList.remove('tampil'); UI.sumberTangan = ''; }
    },
    /* isyarat bila 8 detik tanpa aksi (standar studio bagian 4). fn mengembalikan elemen tempat aksi berikutnya. */
    idle: {
      fn: null, t: 0,
      atur: function (fn) { UI.idle.fn = fn; UI.idle.reset(); },
      reset: function () { UI.idle.t = performance.now(); UI.sembunyiTangan(false); },
      cek: function () {
        var I = UI.idle;
        if (!I.fn || Loop.paused || Tween.paused || Scenes.busy || document.querySelector('.overlay')) return;
        if (Voice.sibuk()) { I.t = performance.now(); return; }
        if (UI.sumberTangan === 'petunjuk') return;
        if (performance.now() - I.t > 8000 && UI.sumberTangan !== 'idle') { var el = I.fn(); if (el) UI.tunjuk(el, { sumber: 'idle' }); }
      }
    },

    /* baki yang isinya lebih lebar dari tempatnya: kristal dirapatkan */
    muatBaki: function (w) {
      if (!w) return;
      w.classList.remove('padat');
      var cs = getComputedStyle(w), isi = 0, n = w.children.length;
      Array.prototype.forEach.call(w.children, function (k) { isi += k.offsetWidth; });
      isi += (n - 1) * (parseFloat(cs.columnGap) || 0) + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      w.classList.toggle('padat', isi > w.clientWidth);
    },

    /* partikel kecil saat benar: satu kanvas untuk semua */
    _p: { kanvas: null, ctx: null, list: [], jalan: false },
    ledak: function (x, y, n) {
      if (UI.kurangi) return;
      var P = UI._p, W = Seni.W, warna = [W.emas, W.daun, W.kristal, '#FF8FC0', W.kertas, W.langit];
      if (!P.kanvas) {
        P.kanvas = U.h('canvas', 'kanvas-partikel'); P.kanvas.width = 1280; P.kanvas.height = 720;
        P.ctx = P.kanvas.getContext('2d');
      }
      if (!P.kanvas.parentNode) stage().appendChild(P.kanvas);
      for (var i = 0; i < (n || 14); i++) {
        var a = Math.random() * Math.PI * 2, v = 160 + Math.random() * 260;
        P.list.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 180, umur: 0, maks: 0.7 + Math.random() * 0.4, r: 5 + Math.random() * 6, w: warna[i % warna.length], b: i % 3 === 0 });
      }
      if (P.list.length > 40) P.list.splice(0, P.list.length - 40);
      if (P.jalan) return;
      P.jalan = true;
      var akhir = performance.now();
      (function tick(ts) {
        var dt = Math.min(0.05, (ts - akhir) / 1000); akhir = ts;
        var c = P.ctx;
        c.clearRect(0, 0, 1280, 720);
        if (!Loop.paused) P.list.forEach(function (q) { q.umur += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 520 * dt; });
        P.list = P.list.filter(function (q) { return q.umur < q.maks; });
        P.list.forEach(function (q) {
          var k = 1 - q.umur / q.maks;
          c.globalAlpha = Math.min(1, k * 1.5);
          c.fillStyle = q.w; c.strokeStyle = W.garis; c.lineWidth = 2.5;
          c.beginPath();
          if (q.b) { for (var j = 0; j < 10; j++) { var rr = j % 2 ? q.r * 0.45 : q.r * 1.2, aa = j * Math.PI / 5 - Math.PI / 2; c.lineTo(q.x + rr * Math.cos(aa), q.y + rr * Math.sin(aa)); } c.closePath(); }
          else c.arc(q.x, q.y, q.r * 0.7, 0, Math.PI * 2);
          c.fill(); c.stroke();
        });
        c.globalAlpha = 1;
        if (P.list.length) requestAnimationFrame(tick); else { P.jalan = false; c.clearRect(0, 0, 1280, 720); }
      })(akhir);
    },
    /* angka menghitung naik dengan bunyi detak */
    hitungNaik: function (el, dari, ke, fmt, ms) {
      var lalu = dari;
      el.textContent = fmt(dari);
      return Tween.run(ms || 700, function (e) {
        var v = Math.round(dari + (ke - dari) * e);
        if (v !== lalu) { lalu = v; el.textContent = fmt(v); Aud.sfx('tick', 1 + e * 0.5); }
      }, Ease.easeOutCubic).then(function () { el.textContent = fmt(ke); });
    },
    /* goyang lembut untuk jawaban salah */
    goyang: function (el) {
      if (UI.kurangi || !el) return Promise.resolve();
      return Tween.run(380, function (e, k) { el.style.translate = (Math.sin(k * Math.PI * 5) * 9 * (1 - k)).toFixed(1) + 'px 0'; }, Ease.linear).then(function () { el.style.translate = ''; });
    },
    /* lompatan kecil untuk langkah benar */
    lompat: function (el) {
      if (UI.kurangi || !el) return Promise.resolve();
      return Tween.run(420, function (e, k) { el.style.translate = '0 ' + (-Math.sin(k * Math.PI) * 18).toFixed(1) + 'px'; el.style.scale = (1 + Math.sin(k * Math.PI) * 0.08).toFixed(3); }, Ease.linear)
        .then(function () { el.style.translate = ''; el.style.scale = ''; });
    }
  };
  document.addEventListener('pointerdown', function () { UI.idle.reset(); }, true);
  document.addEventListener('keydown', function () { UI.idle.reset(); }, true);
  setInterval(function () { UI.idle.cek(); }, 500);
  root.UI = UI;
})(window);
