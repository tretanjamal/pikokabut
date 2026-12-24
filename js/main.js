/* Boot: simpanan, layar muat (huruf, gambar, daftar suara perangkat), lalu layar judul. Pola Teater Kaus Kaki (478).
   Kait uji window.__test hanya aktif dengan ?test=1 dan tidak terlihat oleh murid (standar studio bagian 2). */
(function () {
  Save.load();
  Seni.pasangDefs();
  if (U.TEST && /[?&]foto=1/.test(location.search)) document.body.classList.add('foto');
  bootStage();
  UI.applySettings();
  document.title = STR.judul.lengkap;
  document.getElementById('rotate-text').textContent = U.HP ? STR.putar.hp : STR.putar.komputer;
  if (!U.HP) document.querySelector('#rotate svg').style.display = 'none';   // gambar HP hanya untuk HP
  if (U.HP || FS.supported()) document.getElementById('rotate').appendChild(
    Input.button('<span class="label-tombol">' + UI.esc(STR.putar.tombol) + '</span>', 'emas alir', Stage.layarLebar, { id: 'layar-lebar', aria: STR.putar.tombol }));
  Stage.onFit(function () { if (Scenes.cur && Scenes.cur.tata) Scenes.cur.tata(); });
  Muat.buka();
  /* panggung tidak boleh tergulir (fokus atau klik otomatis bisa menggulir wadah overflow:hidden) */
  ['stage', 'scene-root'].forEach(function (id) { var el = document.getElementById(id); el.addEventListener('scroll', function () { el.scrollTop = 0; el.scrollLeft = 0; }); });

  function suaraSiap() {
    return new Promise(function (ok) {
      var ss = window.speechSynthesis;
      if (!ss || (ss.getVoices() || []).length) { ok(); return; }
      ss.addEventListener('voiceschanged', function () { ok(); });
      setTimeout(ok, 1200);
    });
  }
  function pramuat() {
    var G = (window.ASET && ASET.gambar) || {}, tugas = [];
    Object.keys(G).forEach(function (k) {
      if (/^avatar-|^keyart-lama/.test(k)) return;
      var src = typeof G[k] === 'string' ? G[k] : G[k].src;
      tugas.push(new Promise(function (ok) { var i = new Image(); i.onload = i.onerror = function () { ok(); }; i.src = src; }));
    });
    return Promise.all(tugas);
  }
  var huruf = ['700 40px DynaPuff', '600 30px DynaPuff', '400 24px Andika', '700 24px Andika'].map(function (f) { return document.fonts.load(f).catch(function () { }); });
  Promise.all(huruf).then(function () { Muat.atur(0.3); return pramuat(); })
    .then(function () { Muat.atur(0.8); return suaraSiap(); })
    .then(function () { Muat.atur(1); return Muat.tunggu(); })
    .then(function () { Muat.tutup(); Scenes.go('judul'); })
    .catch(function (e) { console.error(e); try { Muat.tutup(); } catch (x) { } Scenes.go('judul'); });

  /* lama bermain (untuk Catatan untuk Guru), tidak dihitung saat tab tersembunyi atau di layar judul */
  setInterval(function () {
    if (Loop.paused || !Scenes.name || Scenes.name === 'judul') return;
    Save.data.detik++;
    if (Save.data.detik % 15 === 0) Save.save();
  }, 1000);

  if (U.TEST) {
    window.__test = {
      scene: function () { return Scenes.name; },
      keadaan: function () {
        var c = Scenes.cur, k = c && c.uji ? c.uji.keadaan() : {}, o = { scene: Scenes.name, busy: Scenes.busy, overlay: !!document.querySelector('.overlay') }, n;
        for (n in k) o[n] = k[n];
        o.siap = !!k.siap && !Scenes.busy;
        return o;
      },
      benar: function () { return Scenes.cur && Scenes.cur.uji && Scenes.cur.uji.benar ? Scenes.cur.uji.benar() : null; },
      salah: function () { return Scenes.cur && Scenes.cur.uji && Scenes.cur.uji.salah ? Scenes.cur.uji.salah() : null; },
      ke: function (nama, p) { Scenes.go(nama, p || {}); },
      lewatiPembuka: function () { Save.data.pembuka = true; Save.save(); },
      aturSantai: function (b) { Save.data.settings.santai = !!b; Save.save(); },
      hapus: function () { Save.newStudent(); },
      simpanan: function () { return JSON.parse(JSON.stringify(Save.data)); },
      ucapan: function () { return Voice.log.slice(); },
      luap: function () { return UI.cekLuap(); },
      huruf: function () { return UI.hurufKecil(); },
      sentuh: function () { return UI.targetKecil(); }
    };
  }
})();
