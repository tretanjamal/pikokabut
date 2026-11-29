# Kredit: Piko dan Kabut Ungu: Describe It, Find It!

Lab Maya Bahasa Inggris, unit Writing, subunit Writing Short Descriptive Texts. Dibuat untuk Ruang Murid, 2026.

## Pengembang
Jamaluddin (UPTD SMPN 2 Robatal) dan Abdul Karim, S.Pd.SD (Guru UPTD SDN Jelgung 1).

## Gambar
- Latar, key art, tokoh (Piko, Tuki, Lala, Mama Mona, Momo, Pak Dara, Nek Penyu), prop (Buku Ajaib, kristal, peti, meja, papan desa, poster, kartu pos, perahu), kabut, tangan penunjuk, dan ikon kamus: dibuat kreator dengan ChatGPT (kecerdasan artifisial), November 2026. Prompt lengkap di `docs/ASET-PROMPT.md` (folder pengembangan).
- Beberapa berkas berlatar papan catur atau hitam dibersihkan otomatis oleh `tools/proses-aset.py` lalu diperiksa dengan mata.
- Benda di dalam kabut, ikon kata, bintang, dan elemen antarmuka digambar dengan kode SVG.
- Foto pengembang: milik masing-masing pengembang, dipakai dengan izin.

## Musik dan video
- Musik latar (`bgm-island-adventure`, `bgm-writing-studio`, `bgm-badai-kata`, `bgm-galeri`) dan jingle: dibuat kreator dengan alat KA musik, dipotong menjadi loop mono 80 kbps.
- Video pembuka, kabut datang, dan pulau pulih: dibuat kreator dengan alat KA video, dikompres ke 720p.
- Efek suara: disintesis WebAudio di dalam gim.

## Suara
Kalimat dan arahan dibacakan suara perangkat (speechSynthesis). Tidak ada rekaman suara murid.

## Huruf
DynaPuff dan Andika, SIL Open Font License 1.1 (berkas lisensi di `assets/fonts/`).

## Kode
Disusun dengan bantuan Claude (Anthropic). Mesin gim (scene, tween, audio, simpan, UI) dipakai ulang dari gim studio Ruang Murid sebelumnya.

## Kecerdasan artifisial
Pengembang memakai kecerdasan artifisial sebagai alat bantu. Semua isi ditinjau guru. Saat dimainkan, gim tidak memakai internet dan tidak mengirim data murid.
Rujukan: Purwarianti, A., dkk. (2025). *Panduan Pemanfaatan Kecerdasan Artifisial untuk Guru PAUD, Pendidikan Dasar, dan Pendidikan Menengah.*
