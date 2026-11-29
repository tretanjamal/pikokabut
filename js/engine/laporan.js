/* Laporan belajar (brief 13b, standar studio bagian 5): Hasil Belajarku di Galeri dan panel Catatan untuk Guru
   (Ringkasan, Keterampilan, Kesalahan, Teks Murid) dengan ekspor Salin Ringkasan dan berkas teks.
   Kerangka dari Teater Kaus Kaki (478, catatan.js), disesuaikan dengan tag dan miskonsepsi Piko dan Kabut Ungu.
   Semua dari Save.data di perangkat ini: tanpa nama murid, tanpa fase dan kelas. */
(function (root) {
  var LV = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'];
  function C() { return STR.info.catatan; }
  function esc(s) { return UI.esc(s); }

  /* angka ringkas dari simpanan */
  function data() {
    var d = Save.data, selesai = 0, bintang = 0, petunjuk = 0, santai = !!d.settings.santai;
    LV.forEach(function (id) { var l = d.level[id]; if (!l) return; if (l.selesai) selesai++; bintang += l.bintang || 0; petunjuk += l.petunjuk3 || 0; if (l.santai) santai = true; });
    var mis = Object.keys(d.miskonsepsi).map(function (k) { return [k, d.miskonsepsi[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
    return { selesai: selesai, bintang: bintang, petunjuk: petunjuk, santai: santai, menit: Math.round(d.detik / 60), mis: mis, kalimat: d.kalimat };
  }
  function satuDesimal(x) { return (Math.round(x * 10) / 10).toString().replace('.', ','); }
  function tepat(tag) {
    var T = C(), s = Save.data.keterampilan[tag];
    if (!s || !s.kesempatan) return T.belum;
    return U.fmt(T.tepat, { b: s.benarAwal, n: s.kesempatan, p: Math.round(100 * s.benarAwal / s.kesempatan) });
  }
  function petunjukTag(tag) { var s = Save.data.keterampilan[tag]; return s && s.kesempatan ? String(s.petunjuk || 0) : '-'; }
  function namaMis(k) { return C().mis[k] || [k, '']; }
  function ringkasan() {
    var T = C(), B = T.baris, N = T.nilai, x = data(), k = x.kalimat;
    return [
      [B.level, U.fmt(N.level, { n: x.selesai })],
      [B.bintang, U.fmt(N.bintang, { n: x.bintang })],
      [B.waktu, U.fmt(N.waktu, { m: x.menit })],
      [B.kalimat, k.ronde ? U.fmt(N.kalimat, { p: satuDesimal(k.pakai / k.ronde), m: satuDesimal(k.min / k.ronde) }) : T.belum],
      [B.petunjuk, U.fmt(N.petunjuk, { n: x.petunjuk })],
      [B.santai, x.santai ? N.santai.ya : N.santai.tidak]
    ];
  }
  /* benda rancangan L6 sebagai teks bahasa Indonesia: "kucing, oranye, kecil, ..." */
  function desainTeks() {
    var d = Save.data.desainL6, B = STR.badai;
    if (!d) return C().bendaKosong;
    var out = [STR.ronde.benda[d.jenis] || d.jenis];
    Object.keys(d).forEach(function (k) { if (k !== 'jenis') out.push((B.namaBagian[k] ? B.namaBagian[k].toLowerCase() + ' ' : '') + (STR.arti[d[k]] || B.nilai[d[k]] || d[k])); });
    return out.join(', ');
  }

  var Laporan = {
    data: data, LV: LV,
    /* halaman untuk UI.info('catatan') */
    hal: function () {
      var T = C();
      return {
        ringkasan: function () {
          return '<p><b>' + esc(T.ringkasanJudul) + '</b></p><div class="ringkasan-catatan">' +
            ringkasan().map(function (r) { return '<div><small>' + esc(r[0]) + '</small><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div>' +
            '<ul class="daftar-info kecil-info">' + T.catatanTetap.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
        },
        keterampilan: function () {
          var K = T.kolom;
          return '<div class="tabel-catatan" role="table"><div class="kepala" role="row"><b role="columnheader">' + esc(K.keterampilan) + '</b><b role="columnheader">' + esc(K.tepat) +
            '</b><b role="columnheader">' + esc(K.petunjuk) + '</b><b role="columnheader">' + esc(K.status) + '</b></div>' +
            Save.TAG.map(function (t) {
              var s = Save.status(t);
              return '<div role="row"><span role="cell">' + esc(T.tag[t]) + '</span><span role="cell">' + esc(tepat(t)) + '</span><span role="cell">' + esc(petunjukTag(t)) +
                '</span><span role="cell"><i class="status-chip status-' + s + '">' + esc(T.status[s]) + '</i></span></div>';
            }).join('') + '</div>';
        },
        kesalahan: function () {
          var x = data().mis.slice(0, 4);
          if (!x.length) return '<p class="sorot-info">' + esc(T.tanpaKesalahan) + '</p>';
          return '<p>' + esc(T.kesalahanPengantar) + '</p><div class="daftar-kesalahan">' + x.map(function (m) {
            var n = namaMis(m[0]);
            return '<div><b>' + esc(n[0]) + ' <small>' + esc(U.fmt(T.kali, { n: m[1] })) + '</small></b>' + (n[1] ? '<span>' + esc(n[1]) + '</span>' : '') + '</div>';
          }).join('') + '</div>';
        },
        teks: function () {
          var d = Save.data.desainL6, teks = Save.data.teksL6;
          var gambar = d ? '<div class="gambar-teks-murid">' + Seni.bendaSvg(d.jenis, d, 200, 180, 0.62) + '</div>' : '';
          return '<p><b>' + esc(T.teksPengantar) + '</b></p><div class="teks-murid">' + gambar + '<div class="isi-teks-murid">' +
            (teks.length ? '<p class="contoh-teks" lang="en" data-cek="teks murid">' + esc(teks.join(' ')) + '</p>' : '<p class="sorot-info">' + esc(T.teksKosong) + '</p>') +
            '<p><b>' + esc(T.benda) + ':</b> ' + esc(desainTeks()) + '</p></div></div>';
        },
        /* tombol ekspor di bawah Ringkasan */
        pasang: function (k, isi) {
          if (k !== 'ringkasan') return;
          var bar = U.h('div', 'baris-tombol baris-ekspor');
          var salin = Input.button(UI.ikon('salin', 34, '#FFFFFF') + '<span class="label-tombol">' + esc(T.salin) + '</span>', 'ungu alir', function () { Laporan.salin(); }, { id: 'salin-ringkasan' });
          var simpan = Input.button(UI.ikon('unduh', 34) + '<span class="label-tombol">' + esc(T.simpan) + '</span>', 'kedua alir', function () { Laporan.simpan(); }, { id: 'simpan-catatan' });
          bar.appendChild(salin); bar.appendChild(simpan); isi.appendChild(bar);
        }
      };
    },
    /* teks ekspor: dibaca guru di aplikasi apa pun */
    teks: function () {
      var T = C(), x = data(), L = [], d = new Date();
      L.push(T.judul + ': ' + STR.judul.lengkap);
      L.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2));
      L.push('');
      L.push('[' + T.tab.ringkasan + ']');
      ringkasan().forEach(function (r) { L.push('- ' + r[0] + ': ' + r[1]); });
      LV.forEach(function (id) {
        var l = Save.data.level[id];
        L.push('  ' + STR.wilayah[id] + ': ' + (l && l.selesai ? l.bintang + '/3, ' + l.main + 'x, ' + Math.max(1, Math.round((l.detik || 0) / 60)) + ' menit' : '-'));
      });
      L.push('');
      L.push('[' + T.tab.keterampilan + ']');
      Save.TAG.forEach(function (t) { L.push('- ' + T.tag[t] + ': ' + tepat(t) + ', ' + T.kolom.petunjuk.toLowerCase() + ' ' + petunjukTag(t) + ', ' + T.status[Save.status(t)]); });
      L.push('');
      L.push('[' + T.tab.kesalahan + ']');
      if (!x.mis.length) L.push('- ' + T.tanpaKesalahan);
      x.mis.forEach(function (m) { var n = namaMis(m[0]); L.push('- ' + n[0] + ' (' + U.fmt(T.kali, { n: m[1] }) + ')' + (n[1] ? '. ' + n[1] : '')); });
      L.push('');
      L.push('[' + T.tab.teks + ']');
      L.push('- ' + T.benda + ': ' + desainTeks());
      L.push('- ' + (Save.data.teksL6.length ? Save.data.teksL6.join(' ') : T.teksKosong));
      L.push('');
      T.catatanTetap.forEach(function (t) { L.push('* ' + t); });
      return L.join('\r\n') + '\r\n';
    },
    /* Salin Ringkasan: Clipboard API, cadangan textarea + execCommand (pengaman salin di index.html mengizinkan TEXTAREA) */
    salin: function () {
      var teks = Laporan.teks(), T = C();
      function cadangan() {
        var ok = false, ta = document.createElement('textarea');
        ta.value = teks; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        UI.toast(ok ? T.tersalin : T.gagalSalin);
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(teks).then(function () { UI.toast(T.tersalin); }, cadangan);
        else cadangan();
      } catch (e) { cadangan(); }
    },
    /* berkas teks lewat Blob (tanpa jaringan); jalan di file:// dan http:// */
    simpan: function () {
      try {
        var blob = new Blob(['﻿' + Laporan.teks()], { type: 'text/plain;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = url; a.download = C().berkas; a.style.display = 'none';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        UI.toast(C().tersimpan);
      } catch (e) { UI.toast(C().gagalSimpan); }
    }
  };
  root.Laporan = Laporan;
})(window);
