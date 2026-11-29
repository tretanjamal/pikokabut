/* Video pembuka (brief 3c): pembuka.mp4 (pulau sebelum kabut) lalu kabut.mp4 (Badai Kata dan Kabut Ungu datang), dengan takarir Piko.
   Diputar sekali dari tombol MULAI (gerakan murid mengizinkan suara). Tombol Lewati selalu ada. Video gagal: langsung ke hook L1. */
(function () {
  var st = null;
  function $(id) { return document.getElementById(id); }
  function hidup(s) { return st === s; }
  function tungguDetik(s, t) {
    return new Promise(function (ok) { (function cek() { if (!hidup(s)) return; if (s.v.ended || s.v.currentTime >= t) ok(); else setTimeout(cek, 80); })(); });
  }
  function ucap(s, teks) {
    $('vp-takarir-teks').textContent = teks;
    $('vp-takarir').classList.add('tampil');
    s.v.volume = 0.35;
    var p = UI.bisaSuara(teks, 'piko', 'id-ID') && !Aud.muted ? Voice.say(teks, { tokoh: 'piko', lang: 'id-ID' })
      : new Promise(function (ok) { setTimeout(ok, teks.split(/\s+/).length * (U.TEST ? 20 : 360) + 400); });
    return p.then(function () { if (hidup(s)) s.v.volume = 0.9; });
  }
  function putar(s, nama) {
    var src = window.ASET && ASET.video && ASET.video[nama];
    if (!src) return Promise.resolve(false);
    return new Promise(function (ok) {
      var v = s.v;
      v.onerror = function () { ok(false); };
      v.src = src;
      v.play().then(function () { ok(true); }).catch(function () {
        if (!hidup(s)) return;
        v.muted = true;
        v.play().then(function () { ok(true); }).catch(function () { ok(false); });
      });
    });
  }
  async function jalan(s) {
    var urut = ['pembuka', 'kabut'];
    for (var i = 0; i < urut.length; i++) {
      var ok = await putar(s, urut[i]);
      if (!hidup(s)) return;
      if (!ok) continue;
      s.main = true;
      var D = STR.pembuka.filter(function (x) { return x.video === urut[i]; });
      for (var j = 0; j < D.length; j++) {
        await tungguDetik(s, D[j].mulai);
        if (!hidup(s)) return;
        await ucap(s, D[j].teks);
      }
      await tungguDetik(s, 99);
      if (!hidup(s)) return;
    }
    selesai(s);
  }
  function selesai(s) {
    if (!hidup(s) || s.pergi) return;
    s.pergi = true;
    try { s.v.pause(); } catch (e) { }
    Scenes.go('ronde', { level: 'L1' });
  }
  Scenes.add('pembuka', {
    enter: function (root) {
      var s = st = { pergi: false, main: false };
      Save.data.pembuka = true; Save.save();
      Aud.musik(null);
      var v = s.v = U.h('video', 'vp-video');
      v.preload = 'auto'; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.muted = Aud.muted || (!Aud.bus.musik && !Aud.bus.sfx);
      root.appendChild(v);
      var piko = Seni.gambar('piko-senang');
      var tk = U.h('div', 'vp-takarir', (piko ? '<img src="' + piko.src + '" alt="">' : '') + '<span class="teks" id="vp-takarir-teks" data-cek="takarir pembuka"></span>');
      tk.id = 'vp-takarir'; tk.setAttribute('aria-live', 'polite'); root.appendChild(tk);
      var lewati = Input.button('<span class="label-tombol">' + UI.esc(STR.tombol.lewati) + '</span>' + UI.ikon('panahKanan', 30), 'kedua', function () { Voice.stop(); selesai(s); }, { id: 'lewati' });
      lewati.id = 'vp-lewati'; root.appendChild(lewati);
      s.lihat = function () { if (!hidup(s) || !s.main) return; if (document.hidden) v.pause(); else if (!v.ended) v.play().catch(function () { }); };
      document.addEventListener('visibilitychange', s.lihat);
      jalan(s);
      setTimeout(function () { if (hidup(s) && !s.main) selesai(s); }, 6000);
      setTimeout(function () { UI.fokus(lewati); }, 60);
    },
    exit: function () {
      if (st) { document.removeEventListener('visibilitychange', st.lihat); try { st.v.pause(); st.v.removeAttribute('src'); st.v.load(); } catch (e) { } }
      st = null;
    },
    uji: { keadaan: function () { return { siap: !!st, main: !!(st && st.main) }; } }
  });
})();
