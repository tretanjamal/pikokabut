/* Video dengan takarir Piko (dipakai untuk video "pulih" sesudah Badai Kata pecah). Lewati selalu ada; video gagal: langsung lanjut. */
(function () {
  var st = null;
  function hidup(s) { return st === s; }
  function tunggu(s, t) { return new Promise(function (ok) { (function cek() { if (!hidup(s)) return; if (s.v.ended || s.v.currentTime >= t) ok(); else setTimeout(cek, 80); })(); }); }
  async function jalan(s, p) {
    var D = STR[p.takarir] || [];
    for (var i = 0; i < D.length; i++) {
      await tunggu(s, D[i].mulai); if (!hidup(s)) return;
      document.getElementById('vd-teks').textContent = D[i].teks;
      document.getElementById('vd-takarir').classList.add('tampil');
      if (UI.bisaSuara(D[i].teks, 'piko', 'id-ID') && !Aud.muted) await Voice.say(D[i].teks, { tokoh: 'piko', lang: 'id-ID' });
    }
    await tunggu(s, 99);
    selesai(s, p);
  }
  function selesai(s, p) { if (!hidup(s) || s.pergi) return; s.pergi = true; try { s.v.pause(); } catch (e) { } Scenes.go(p.lalu || 'peta', p.params || {}); }
  Scenes.add('video', {
    enter: function (root, p) {
      var s = st = { pergi: false, main: false }, src = window.ASET && ASET.video && ASET.video[p.video];
      Aud.musik(null);
      var v = s.v = U.h('video', 'vp-video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.muted = Aud.muted; root.appendChild(v);
      var piko = Seni.gambar('piko-sorak');
      var tk = U.h('div', 'vp-takarir', (piko ? '<img src="' + piko.src + '" alt="">' : '') + '<span class="teks" id="vd-teks" data-cek="takarir"></span>');
      tk.id = 'vd-takarir'; tk.setAttribute('aria-live', 'polite'); root.appendChild(tk);
      var lewati = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.lewati) + '</span>' + UI.ikon('panahKanan', 30), 'kedua', function () { Voice.stop(); selesai(s, p); }, { id: 'lewati' });
      lewati.id = 'vp-lewati'; root.appendChild(lewati);
      s.lihat = function () { if (!hidup(s) || !s.main) return; if (document.hidden) v.pause(); else if (!v.ended) v.play().catch(function () { }); };
      document.addEventListener('visibilitychange', s.lihat);
      if (!src) { setTimeout(function () { selesai(s, p); }, 50); return; }
      v.onerror = function () { selesai(s, p); };
      v.src = src;
      v.play().then(function () { s.main = true; jalan(s, p); }).catch(function () { v.muted = true; v.play().then(function () { s.main = true; jalan(s, p); }).catch(function () { selesai(s, p); }); });
      setTimeout(function () { if (hidup(s) && !s.main) selesai(s, p); }, 6000);
      setTimeout(function () { UI.fokus(lewati); }, 60);
    },
    exit: function () { if (st) { document.removeEventListener('visibilitychange', st.lihat); try { st.v.pause(); st.v.removeAttribute('src'); st.v.load(); } catch (e) { } } st = null; },
    uji: { keadaan: function () { return { siap: !!st }; } }
  });
})();
