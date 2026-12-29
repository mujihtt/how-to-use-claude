{
  /* [tujuan, perlu bergerak?, bentuk, lama, jebakan] */
  const TUJUAN = [
    ['Menjelaskan proses', 'Ya, kalau urutan atau perubahannya yang harus dipahami.', 'Satu gambar yang berubah bertahap, dengan tombol jeda.', '20 sampai 60 detik, dipecah per langkah.', 'Semua bagian bergerak bersamaan. Pembaca tidak tahu harus melihat ke mana.'],
    ['Menunjukkan bentuk atau letak', 'Biasanya tidak.', 'Gambar diam dengan keterangan dan panah.', 'Tidak perlu.', 'Benda diputar terus, sehingga tulisannya tidak sempat dibaca.'],
    ['Menjual barang', 'Sedikit.', 'Satu gerak yang menunjukkan manfaat: dituang, dilipat, dibuka.', '6 sampai 15 detik.', 'Animasi menunjukkan hasil yang tidak bisa dilakukan barang aslinya.'],
    ['Menghibur dengan tokoh', 'Ya.', 'Satu tokoh, satu lelucon, satu jeda sebelum akhirnya.', '10 sampai 30 detik.', 'Tokohnya terlalu rumit, sehingga episode kedua tidak pernah jadi.'],
    ['Mempercantik halaman web', 'Jarang.', 'Gerak kecil saat tombol ditekan atau isi baru muncul.', 'Sepertiga detik atau kurang.', 'Semua bagian meluncur saat digulir. Lambat, dan bisa membuat pusing.'],
  ];
  const CSS = `.kartu { transition: transform .25s cubic-bezier(0, 0, .3, 1); }
.kartu:hover { transform: translateY(-4px); }

/* Hormati pembaca yang membatasi gerak. */
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}`;
  bab({
    id: 'animasi-konten', nama: 'Animasi untuk konten',
    html: () => pintu('Kalau gambar diam sudah cukup, simpan tenagamu', 'Pilih tujuanmu. Jawabannya kadang “tidak perlu dianimasikan”.',
      `<div class="kertas">${barisPilih('y', TUJUAN.map(r => r[0]), 'Tujuan')}<div aria-live="polite" style="margin-top:18px;min-height:270px"><p class="kecil">Perlu bergerak?</p><p id="x-perlu" style="font:600 21px/1.4 var(--judul)"></p><p style="margin-top:12px"><strong>Bentuk:</strong> <span id="x-bentuk"></span></p><p style="margin-top:10px"><strong>Lama:</strong> <span id="x-lama"></span></p><p style="margin-top:10px"><strong>Jebakannya:</strong> <span id="x-jebak"></span></p></div><p class="kecil">Lamanya pegangan penyusun. Uji pada penontonmu.</p></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Apakah animasi membuat orang lebih paham?</h2><p>Sedikit. Gabungan 140 perbandingan menemukan animasi lebih baik daripada gambar diam, tetapi selisihnya kecil: 0,23. Penelitian yang lebih lama pernah menemukan angka yang lebih besar.</p>${rujuk('animbelajar')}</div><div><h2>Kapan bedanya terasa</h2><p>Saat data yang sama diperiksa ulang, animasi jauh lebih membantu kalau <strong>perubahannya sendiri</strong> yang harus dipelajari. Contohnya cara mengikat simpul, bukan nama bagian tali.</p>${rujuk('animbelajarkapan')}</div></div></section>
    <section class="pita lembut"><h2>Enam aturan untuk animasi penjelas</h2><div class="petak"><div><h3>Satu gerak, satu gagasan</h3><p>Yang lain diam dan diredupkan.</p></div><div><h3>Suara dan gerak bersamaan</h3><p>Sebut “katupnya terbuka” tepat saat katup terbuka.</p></div><div><h3>Beri jeda</h3><p>Setelah gerak penting, tahan satu atau dua detik.</p></div><div><h3>Biarkan pembaca mengatur</h3><p>Tombol jeda dan ulang lebih berguna daripada musik latar.</p></div><div><h3>Tulisan sedikit</h3><p>Orang tidak bisa membaca paragraf sambil mengikuti benda bergerak.</p></div><div><h3>Tutup dengan gambar diam</h3><p>Ringkasan utuh yang bisa ditangkap layar.</p></div></div><p style="margin-top:20px">Menulis naskahnya ada di <a href="#explainer-susun">bab menyusun explainer</a>.</p></section>
    <section class="pita"><div class="dua"><div><h2>Kedipan bisa membahayakan</h2><p>Pada sebagian orang, cahaya yang berkedip dapat memicu kejang. Pedoman web melarang kedipan lebih dari <strong>tiga kali dalam satu detik</strong>, kecuali sangat redup atau kecil.</p>${rujuk('animkedip')}<p style="margin-top:14px">Hindari kilat putih-hitam yang cepat, garis bergetar, dan layar merah berkedip. Peringatan di awal video membantu, tetapi menghilangkannya jauh lebih aman.</p></div><div><h2>Gerak besar bisa membuat pusing</h2><p>Latar yang bergeser dengan kecepatan berbeda dan kamera yang melesat dapat memicu mual pada orang dengan gangguan keseimbangan.</p>${rujuk('animtenang')}<p style="margin-top:14px">Di web, sediakan tombol berhenti untuk gerak yang berlangsung lebih dari lima detik, dan ikuti pengaturan “kurangi gerakan” di perangkat pembaca. Peraga di bab-bab animasi ini mengikutinya: tidak berputar sebelum kamu menekan tombol.</p></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Gerak kecil dengan CSS</h2><p>Untuk halaman web sederhana, kamu tidak perlu perangkat lunak animasi. Gerakkan letak dan tembus pandangnya, bukan lebar atau jaraknya, supaya tetap ringan.</p><p style="margin-top:12px">Kurva lainnya bisa kamu salin dari <a href="#animasi-waktu">Waktu dan jarak</a>.</p></div><div>${kotakSalin(CSS, 'CSS')}</div></div></section>
    <section class="pita"><h2>AI dalam pekerjaan animasi</h2>${tabelIsi(['Pekerjaan', 'AI membantu', 'Tetap kamu yang memutuskan'], [['Ide dan naskah', 'Mengajukan pertanyaan, mencari lubang cerita', 'Siapa tokohnya dan apa yang penting'], ['Papan cerita', 'Membuat gambar kasar untuk dibicarakan', 'Urutan, jarak kamera, dan yang dibuang'], ['Gambar antara', 'Mengisi perpindahan yang sederhana', 'Waktu, lengkung, dan pose yang ditahan'], ['Video langsung dari kalimat', 'Suasana, latar, dan percobaan cepat', 'Wajah yang konsisten, gerak yang punya maksud, dan kebenaran isinya'], ['Kode', 'Menulis CSS atau skrip untuk mengganti nama berkas', 'Memeriksa hasilnya di ponsel']])}<p style="margin-top:20px">Pengisi otomatis cenderung meletakkan gambar tepat di tengah. Itulah yang membuat gerak terasa mengambang. Kalau hasilnya hambar, kembali ke <a href="#animasi-prinsip">dua belas prinsip</a> dan geser sendiri gambar antaranya.</p><p style="margin-top:12px">Jangan meminta gaya seniman tertentu yang masih berkarya, dan jangan menghidupkan wajah orang tanpa izinnya. Untuk aturan label dan hak jual, lihat <a href="#media-izin">Boleh dipakai jualan?</a></p></section>
    <section class="pita lembut"><h2>Prompt: perlu animasi atau tidak?</h2>${kotakSalin(`Aku ingin menjelaskan [topik] kepada [siapa], di [tempat tayang]. Bantu aku memutuskan bagian mana yang perlu dianimasikan.

1. Pecah topiknya menjadi paling banyak lima gagasan
2. Untuk tiap gagasan, pilih: tulisan, gambar diam, gambar bertahap, atau animasi. Pilih animasi hanya kalau perubahannya sendiri yang harus dipahami
3. Untuk yang dianimasikan, jelaskan: gambar awal, apa yang berubah, gambar akhir, dan di mana berhenti sebentar
4. Tulis narasinya, lalu tandai kata yang harus bertepatan dengan gerak
5. Periksa kedipan dan gerak besar yang bisa mengganggu sebagian orang
6. Sebutkan fakta yang harus kuperiksa sebelum digambar`)}</section>
    <section class="pita gelap"><h2>Pilih satu gerak yang benar-benar penting</h2><p>Buat bagian itu di <a href="#animasi-lembar">Flipbook di layar</a>, dan biarkan sisanya diam. Kalau ingin video dari AI, buka <a href="#prompt-video">Prompt video</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s);
      const pilih = i => { const [, p, b, l, j] = TUJUAN[i]; $('#x-perlu').textContent = p; $('#x-bentuk').textContent = b; $('#x-lama').textContent = l; $('#x-jebak').textContent = j; tandaiPilih(akar, 'y', i); };
      akar.onclick = e => { if (e.target.dataset.y) pilih(+e.target.dataset.y); };
      pilih(0);
      return () => { akar.onclick = null; };
    },
  });
}
