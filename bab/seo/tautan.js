{
  const BAIK = [
    ['Pemasok dan mitra', 'Minta dicantumkan di halaman “tempat membeli” atau “mitra kami”.', 'Mudah'], ['Komunitas dan asosiasi', 'Isi halaman anggota dengan lengkap.', 'Mudah'], ['Klien yang puas', 'Tawarkan testimoni untuk situs mereka, tanpa meminta kata kunci tertentu.', 'Sedang'],
    ['Data kecil milikmu', 'Terbitkan hal yang bisa dikutip: rata-rata biaya dari 50 pekerjaan, lengkap dengan caranya.', 'Sedang'], ['Media lokal', 'Kirim cerita yang berguna untuk pembaca mereka, bukan iklan.', 'Sulit'], ['Penyebutan tanpa tautan', 'Cari nama usahamu di Google. Kalau disebut tanpa tautan, minta ditambahkan.', 'Mudah'],
    ['Alat atau lembar gratis', 'Kalkulator, daftar cek, atau formulir yang memang dipakai orang.', 'Sulit'], ['Kegiatan setempat', 'Mengajar atau mensponsori acara. Kalau dibayar, tautannya diberi tanda sponsored.', 'Sedang'],
  ];
  const CURANG = [
    ['Membeli backlink', 'Kelihatan cepat dan murah.', 'Link spam: diabaikan sistem, atau tindakan manual.', 'Satu tautan dari mitra nyata.'],
    ['Jaringan blog milik sendiri', 'Semua tautan bisa dikendalikan.', 'Seluruh jaringannya bisa kehilangan nilai sekaligus.', 'Satu situs yang benar-benar diurus.'],
    ['Tukar tautan besar-besaran', '“Kamu tautkan aku, aku tautkan kamu.”', 'Pertukaran berlebihan termasuk link spam.', 'Tautkan karena berguna bagi pembaca.'],
    ['Ratusan halaman kota', 'Satu teks, nama kotanya diganti.', 'Bisa dianggap halaman pintu atau konten massal.', 'Halaman kota hanya kalau ada foto, harga, atau orang di sana.'],
    ['Ribuan artikel AI', 'Biayanya hampir nol.', 'Konten massal tanpa nilai tambah.', 'Sepuluh artikel dari pekerjaan nyata.'],
    ['Menyalin lalu mengganti kata', 'Terlihat unik bagi alat pengecek.', 'Termasuk scraping.', 'Kutip, sebut sumbernya, tambahkan pengalamanmu.'],
    ['Menjejalkan kata kunci', 'Cara lama yang masih diajarkan.', 'Keyword stuffing, dan pembeli pergi.', 'Tulis seperti menjawab chat.'],
    ['Teks putih di latar putih', 'Hanya mesin yang melihat.', 'Teks tersembunyi.', 'Kalau penting, tampilkan.'],
    ['Isi berbeda untuk Google', 'Google melihat artikel, orang melihat judi.', 'Cloaking.', 'Isi yang sama untuk semua.'],
    ['Domain bekas yang terkenal', 'Menumpang nama baik pemilik lama.', 'Penyalahgunaan domain kedaluwarsa.', 'Bangun nama sendiri.'],
    ['Menumpang di situs besar', 'Menyewa subfolder situs berita atau kampus.', 'Masuk kebijakan reputasi situs.', 'Tulisan tamu yang jujur, tautannya diberi tanda.'],
    ['Membajak tombol kembali', 'Pengunjung tidak bisa pergi.', 'Praktik jahat, dan orangnya kapok.', 'Halaman yang membuat orang mau tinggal.'],
  ];
  bab({
    id: 'seo-tautan', nama: 'Tautan dan cara curang',
    html: () => pintu('Tautan yang baik adalah rekomendasi. Yang dibeli hanya pura-pura', 'Pilih satu cara curang. Lihat kenapa orang tergoda, apa akhirnya, dan apa gantinya.',
      `<div class="kertas"><label for="c-p">Cara curang</label><select id="c-p">${CURANG.map((c, i) => `<option value="${i}">${c[0]}</option>`).join('')}</select><div aria-live="polite" style="margin-top:16px"><p><strong>Godaannya:</strong> <span id="c-1"></span></p><p><strong>Akhirnya:</strong> <span id="c-2"></span></p><p><strong>Gantinya:</strong> <span id="c-3"></span></p></div></div>`) + `
    <section class="pita"><h2>Delapan sumber tautan yang jujur</h2><div class="petak">${BAIK.map(([n, t, s]) => `<div><h3>${n}</h3><p>${t}</p><p class="kecil">Tingkat usaha: ${s.toLowerCase()}</p></div>`).join('')}</div></section>
    <section class="pita lembut"><h2>Contoh pesan yang tidak memalukan</h2><div class="dua">${kotakSalin(`Halo, Mbak Rani.

Saya Andi dari Dingin Jaya. Di artikel “Merawat rumah kontrakan”, Mbak menyebut cuci AC tiga bulan sekali. Kami baru menghitung 50 kunjungan di Depok, dan ternyata kamar yang menghadap jalan besar lebih cepat kotor. Datanya ada di sini: (tautan).

Kalau berguna untuk pembaca, silakan dikutip. Kalau tidak cocok, tidak apa-apa.

Andi, 0812-0000-0000`, 'Ke penulis blog')}${kotakSalin(`Halo, Pak Joko.

Terima kasih sudah memasok filter untuk kami sejak 2021. Di situs Bapak ada halaman “Teknisi rekanan”. Apakah Dingin Jaya boleh dicantumkan? Ini datanya: nama, daerah Depok dan Beji, https://dinginjaya.example.

Kalau ada syaratnya, saya siapkan.`, 'Ke pemasok')}</div><p class="kecil" style="margin-top:14px">Kirim ke lima orang, bukan lima ratus. Datanya harus benar ada.</p></section>
    <section class="pita"><h2>Dua belas cara curang sekaligus</h2><table class="stack"><thead><tr><th>Cara</th><th>Akhirnya</th><th>Gantinya</th></tr></thead><tbody>${CURANG.map(c => `<tr><td><strong>${c[0]}</strong></td><td data-l="Akhirnya">${c[2]}</td><td data-l="Gantinya">${c[3]}</td></tr>`).join('')}</tbody></table>${rujuk('seospam')}<p style="margin-top:18px"><strong>Kenapa pesaing yang curang masih di atas?</strong> Deteksinya tidak seketika, dan mungkin ada hal lain yang memang baik dari situsnya. Laporkan lewat formulir spam Google, lalu kembali mengurus halamanmu.</p></section>
    <section class="pita gelap"><h2>Tautan iklan dan afiliasi</h2><p>Jual beli tautan untuk iklan tidak dilarang, asalkan diberi tanda. Tautan afiliasi juga sebaiknya diberi tanda.</p>${kotakSalin(`<a href="https://toko.example/rak?ref=saya" rel="sponsored">Lihat harga rak</a>`, 'Contoh kode')}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), gambar = () => { const c = CURANG[$('#c-p').value]; [1, 2, 3].forEach(i => { $('#c-' + i).textContent = c[i]; }); };
      akar.onchange = gambar; gambar(); return () => { akar.onchange = null; };
    },
  });
}
