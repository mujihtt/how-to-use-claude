{
  const CARA_BUKA = ['Di tengah masalah', 'Dari akhirnya', 'Ucapan orang', 'Benda yang aneh'];
  const TOPIK = [
    ['Jualan sambal', 'Halo semuanya, hari ini aku mau cerita tentang usahaku.', ['Empat puluh botol sambal, dan semua tutupnya menggembung.', 'Botol yang ini tidak pernah kujual. Ini yang membuatku hampir berhenti.', '“Ini sambal atau obat?” Itu komentar pembeli pertamaku.', 'Kenapa ada termometer kue di dapur sambal?']],
    ['Tips hemat', 'Berikut lima tips menghemat uang belanja.', ['Tanggal dua belas, saldoku tinggal Rp31 ribu.', 'Bulan ini sisa uangku cukup untuk membayar servis motor. Tiga bulan lalu aku meminjam untuk itu.', '“Kamu belanja atau pindahan?” kata kasirnya.', 'Kulkasku sengaja kukosongkan setiap hari Kamis.']],
    ['Tutorial Excel', 'Di video ini kita akan belajar rumus XLOOKUP.', ['Jam sembilan malam, dan aku masih mencocokkan 600 nama satu per satu.', 'Pekerjaan tiga jam ini selesai sebelum kopiku dingin.', '“Yang kemarin salah semua, ya,” tulis atasanku.', 'Satu spasi membuat seluruh laporanku keliru.']],
    ['Cerita perjalanan', 'Akhirnya sampai juga di pantai yang indah ini.', ['Bus terakhir pergi, dan tasku masih di dalamnya.', 'Foto ini diambil oleh orang yang satu jam sebelumnya kukira mau menipuku.', '“Pantainya tutup,” kata bapak itu. Aku tidak tahu pantai bisa tutup.', 'Kenapa warung ini menjual sandal hanya sebelah kiri?']],
  ];
  const PECAH = [['Kejadian utuh', 'Video 45 detik: masalah, pilihan, akhir.'], ['Satu saat saja', 'Video 10 detik tentang bunyi atau benda yang paling aneh.'], ['Sebelum dan sesudah', 'Dua gambar. Biarkan orang menebak yang terjadi di antaranya.'], ['Yang tidak kuceritakan', 'Caption tentang bagian yang memalukan.'], ['Cara mengatasinya', 'Carousel berisi langkah, dibuka dengan ceritanya.'], ['Cerita kalian', 'Pertanyaan yang bisa dijawab dengan satu kejadian.']];
  bab({
    id: 'cerita-konten', nama: 'Cerita untuk konten',
    html: () => pintu('Mulai dari kejadiannya, bukan dari sapaannya', 'Pilih topik dan cara membuka. Bandingkan dengan pembuka yang biasa.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Topik">${TOPIK.map(([n], i) => `<button type="button" class="t" data-o="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div><p class="kecil" style="margin-top:16px">Yang biasa</p><p id="o-biasa"></p><div class="baris" role="group" aria-label="Cara membuka" style="margin-top:14px">${CARA_BUKA.map((n, i) => `<button type="button" class="t" data-c="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div><p id="o-hasil" aria-live="polite" style="font:600 23px/1.4 var(--judul);margin-top:16px;min-height:98px"></p><p class="kecil">Semua contohnya rekaan.</p></div>`) + `
    <section class="pita"><h2>Setelah kalimat pertama</h2><p>Pembuka hanya membuka pintu. Orang bertahan kalau setiap bagian menyisakan satu pertanyaan.</p><ol class="alir" style="margin-top:20px"><li><h3>Tepati pembukanya</h3><p>Kalau kamu menunjukkan tutup botol menggembung, bagian berikutnya harus tentang itu.</p></li><li><h3>Satu pilihan</h3><p>Perlihatkan saat kamu harus memilih. Di situ penonton ikut berpikir.</p></li><li><h3>Isi yang berguna</h3><p>Tips atau produknya masuk sebagai jalan keluar, bukan sebagai iklan yang menyela.</p></li><li><h3>Berhenti</h3><p>Tutup setelah pertanyaan terakhir terjawab. Ucapan terima kasih boleh di caption.</p></li></ol></section>
    <section class="pita lembut"><h2>Satu cerita untuk seminggu</h2><p>Kamu tidak perlu ide baru setiap hari. Pecah satu kejadian.</p><div class="petak tiga" style="margin-top:20px">${PECAH.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div><p style="margin-top:20px">Susun setiap potongannya di <a href="#cerita-bengkel">Bengkel cerita</a>. Kalau ceritanya memang panjang, jadikan <a href="#cerita-seri">Cerita bersambung</a>.</p></section>
    <section class="pita"><h2>Nyata, rekaan, atau iklan?</h2><p>Ketiganya boleh menjadi konten. Yang merusak kepercayaan adalah menukar labelnya.</p><table class="stack" style="margin-top:18px"><thead><tr><th>Isi konten</th><th>Yang boleh</th><th>Yang jangan</th></tr></thead><tbody>${[['Pengalamanmu', 'Memotong, mengurutkan ulang, menyamarkan orang', 'Menambah kejadian supaya lebih dramatis'], ['Cerita rekaan', 'Mengarang sebebasnya, dengan keterangan “cerita rekaan”', 'Menulis “kisah nyata” atau memakai foto orang sungguhan'], ['Cerita pelanggan', 'Menceritakan dengan izin dan kata-kata mereka', 'Mengarang testimoni'], ['Konten berbayar', 'Bercerita jujur dan menulis bahwa ini iklan', 'Menyembunyikan bahwa kamu dibayar atau mendapat komisi']].map(([a, b, c]) => `<tr><td data-l="Isi"><strong>${a}</strong></td><td data-l="Boleh">${b}</td><td data-l="Jangan">${c}</td></tr>`).join('')}</tbody></table></section>
    <section class="pita lembut"><div class="dua"><div><h2>Cek dengan angkamu sendiri</h2><p>YouTube memperlihatkan berapa persen penonton yang masih menonton setelah 30 detik pertama. Kalau rendah, YouTube menyarankan mengubah 30 detik pertama atau menyesuaikan judul dan gambar dengan isinya. Kalau bagian terkuat ada di belakang, coba pindahkan ke depan.</p>${rujuk('ceritapembuka')}</div><div><h2>Uji yang murah</h2><ol><li>Rekam satu cerita dengan dua pembuka berbeda.</li><li>Kirim masing-masing ke tiga teman yang berbeda.</li><li>Jangan bertanya “bagus tidak?”. Tanyakan “apa yang kamu tunggu setelah kalimat pertama?”</li><li>Pakai yang jawabannya paling jelas.</li></ol></div></div></section>
    <section class="pita"><h2>Prompt: dari cerita ke naskah konten</h2>${kotakSalin(`Aku punya cerita yang ingin kujadikan [video 45 detik / carousel / caption].

<cerita>
(tulis kejadiannya seadanya)
</cerita>

<cara_bicaraku>
(tempel transkrip satu menit saat aku bicara santai)
</cara_bicaraku>

Ceritanya: [benar terjadi / rekaan]. Penontonku: [siapa]. Yang ingin kutinggalkan: [satu kalimat].

Langkah 1. Kutip tiga kalimat dari ceritaku yang bisa menjadi pembuka. Pakai kata-kataku. Untuk masing-masing, tulis pertanyaan yang muncul di kepala penonton. Lalu berhenti dan tunggu aku memilih.

Langkah 2. Setelah kupilih, susun urutannya dalam tabel: waktu atau nomor gambar | yang terlihat | yang diucapkan. Pakai gaya bicaraku.

Aturan:
- Jangan menambah kejadian, angka, atau ucapan yang tidak kutulis. Kalau kurang, tanyakan
- Jangan menyapa di awal dan jangan menutup dengan nasihat
- Kalau ceritanya rekaan, sertakan keterangan "cerita rekaan"
- Tandai [GANTI] pada kalimat yang menurutmu masih terdengar seperti tulisan, bukan ucapan`)}</section>
    <section class="pita gelap"><h2>Konten pertama tidak harus diunggah</h2><p>Selesaikan satu, tonton besok, lalu buat yang kedua. Kalau gugup di depan kamera, pakai suara dan gambar tangan dulu. Kalau kontenmu menjelaskan sesuatu, buka <a href="#cerita-explainer">Explainer yang seru</a>. Untuk membuat gambar, video, atau musiknya dengan AI, buka <a href="#prompt-video">Prompt video</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let o = 0, c = 0;
      const gambar = () => { $('#o-biasa').textContent = TOPIK[o][1]; $('#o-hasil').textContent = TOPIK[o][2][c]; for (const [k, v] of [['o', o], ['c', c]]) akar.querySelectorAll(`[data-${k}]`).forEach(b => b.setAttribute('aria-pressed', +b.dataset[k] === v)); };
      akar.onclick = e => { const x = e.target.dataset; if (x.o) { o = +x.o; gambar(); } if (x.c) { c = +x.c; gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
