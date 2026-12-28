{
  const G = `Untuk: foto utama toko online, perbandingan 1:1.
Lampiran: foto 1 adalah botol asli.

Letakkan botol di foto 1 di atas talenan kayu tua, dinding dapur krem di belakangnya.
Bentuk botol, warna tutup, warna sambal, dan label harus sama persis dengan foto 1.
Susunan: jarak dekat, kamera sejajar, botol di tengah dan memenuhi dua pertiga tinggi.
Cahaya: jendela pagi dari kiri, bayangan lembut ke kanan.
Bentuk karya: foto nyata, tekstur kaca dan kayu terlihat jelas.
Tanpa: orang, benda lain, tulisan tambahan.`;
  const E = `Tambahkan piring putih kecil berisi nasi hangat di kanan botol, di atas talenan yang sama.
Pertahankan botol, label, talenan, cahaya, dan sudut kamera persis seperti sebelumnya.
Jangan mengubah yang lain.`;
  const F = `Ubah bentuk gambar menjadi tegak 9:16 dengan memperluas dinding di atas dan meja di bawah.
Botol, piring, dan cahayanya tetap persis sama.`;
  const V = `8 detik, tegak 9:16. Satu adegan utuh tanpa potongan.
Mulai dari gambar terlampir.

Kamera: maju sangat pelan ke arah botol.
[0-3 detik] Uap naik dari nasi. Botol diam.
[3-6 detik] Sebuah sendok masuk dari kanan dan menaruh sambal di atas nasi.
[6-8 detik] Sendok keluar. Minyak sambal merembes perlahan di nasi.
Suara: denting sendok di piring, dapur yang tenang. Tanpa musik, tanpa percakapan.
Tanpa: wajah orang, tulisan di layar, perubahan bentuk botol.`;
  const M = `Pop akustik ringan. Ceria, seperti mengajak teman makan. Ukulele dan cajon. 112 BPM. Perempuan, suara cerah, pengucapan jelas. Sekitar 30 detik, langsung bernyanyi tanpa pembuka panjang.
Nyanyikan dalam bahasa Indonesia. Pakai lirik ini tanpa mengubah kata.

Lyrics:
[Verse]
Nasi hangat baru matang
Perut lapar tak sabaran
[Chorus]
Tambah sambal, tambah nasi (tambah nasi)
Satu suap, minta lagi (minta lagi)
Tambah sambal, tambah nasi
Piring kosong isi lagi`;
  const langkah = (n, t, p, kiri, isi) => `<article class="teknik"><div><h2>${n}</h2><p>${t}</p>${kiri}</div><div style="display:grid;gap:16px">${isi}${p ? `<p>${p}</p>` : ''}</div></article>`;
  bab({
    id: 'media-contoh', nama: 'Dari foto sampai jingle',
    html: () => pintu('Satu botol sambal: foto, video 8 detik, dan lagunya', 'Usahanya rekaan. Urutannya bisa kamu tiru untuk barang apa pun, karena fotonya menjadi bahan video dan catatannya dipakai sampai akhir.',
      `<div class="kertas"><ol style="margin:0;padding-left:1.3em;display:grid;gap:10px"><li><strong>Catatan tetap</strong>, supaya semua hasilnya cocok</li><li><strong>Foto</strong>, dibuat dari foto barang asli</li><li><strong>Video</strong>, dimulai dari foto itu</li><li><strong>Jingle</strong>, dibuat terpisah</li><li><strong>Digabung</strong> dan diperiksa</li></ol></div>`) + `
    <section class="pita">
      ${langkah('1. Tulis catatan tetap', 'Tiga alat yang berbeda tidak saling mengenal. Catatan ini yang membuat hasilnya terasa satu usaha.', '', '', kotakSalin(`Barang: sambal cumi 150 g, botol kaca bening, tutup kuning, label putih
Warna: merah cabai, kuning, krem
Cahaya: jendela pagi dari kiri
Suasana: dapur rumah, santai
Selalu ada: nasi hangat
Tidak pernah ada: wajah orang, klaim kesehatan, kata “terenak”`, 'Catatan tetap (contoh)'))}
      ${langkah('2. Buat fotonya', 'Mulai dari foto ponsel yang terang dan tajam. Kalau dimulai dari tulisan saja, AI menggambar botol lain yang mirip.', 'Lanjut ke prompt berikutnya hanya kalau hasil sebelumnya sudah benar. Satu perintah untuk satu perubahan.', '<h3>Periksa</h3><ul><li>Tulisan di label</li><li>Ukuran isi terlihat wajar</li><li>Warna sambal sama dengan aslinya</li></ul>', kotakSalin(G, 'Prompt pertama') + kotakSalin(E, 'Prompt kedua, setelah hasil pertama cocok') + kotakSalin(F, 'Prompt ketiga, untuk bahan video'))}
      ${langkah('3. Gerakkan fotonya', 'Botol dan cahayanya sudah ada di gambar. Promptnya tinggal menjelaskan gerakan dan suara.', 'Musiknya sengaja tidak diminta di sini, supaya nanti bisa diganti tanpa mengulang videonya.', '<h3>Periksa</h3><ul><li>Bentuk botol tidak berubah di detik terakhir</li><li>Sendok tidak menembus piring</li><li>Jumlah sambal masuk akal</li></ul>', kotakSalin(V, 'Prompt video'))}
      ${langkah('4. Buat jingle-nya', 'Setiap baris lirik terdiri dari 8 suku kata, jadi mudah dinyanyikan. Chorus hanya memuat dua gagasan yang diulang.', 'Buat tiga versi. Pilih yang kata-katanya tertangkap saat didengar sekali dari pengeras suara ponsel.', '<h3>Periksa</h3><ul><li>Setiap kata terdengar jelas</li><li>Paketmu mengizinkan untuk jualan</li></ul>', kotakSalin(M, 'Prompt musik'))}
      ${langkah('5. Gabungkan', 'Pakai aplikasi edit di ponsel. Tulisan harga ditambahkan di sini supaya ejaannya pasti benar dan mudah diganti.', '', '', `<table class="stack"><thead><tr><th>Detik</th><th>Gambar</th><th>Suara</th><th>Tulisan</th></tr></thead><tbody>${[['0-3', 'Uap naik dari nasi', 'Jingle mulai di chorus, pelan', 'Sambal cumi, 150 g'], ['3-6', 'Sendok menaruh sambal', 'Denting sendok tetap terdengar', '(kosong)'], ['6-8', 'Minyak merembes di nasi', 'Jingle berhenti di akhir baris', 'Rp35.000, pesan di keranjang']].map(([a, b, c, d]) => `<tr><td><strong>${a}</strong></td><td data-l="Gambar">${b}</td><td data-l="Suara">${c}</td><td data-l="Tulisan">${d}</td></tr>`).join('')}</tbody></table>`)}
    </section>
    <section class="pita gelap"><h2>Sebelum diunggah</h2><ul><li>Bandingkan dengan barang asli di tanganmu. Kalau pembeli bisa merasa tertipu, ulangi.</li><li>Nyalakan label AI di tempat kamu mengunggah.</li><li>Simpan foto asli, prompt, dan tanggalnya. Gunanya dijelaskan di <a href="#media-izin">Boleh dipakai jualan?</a></li></ul></section>`,
  });
}
