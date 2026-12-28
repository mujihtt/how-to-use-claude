{
  /* Artikel contoh. [jenis, isi, bedahan] */
  const ARTIKEL = [
    ['h', 'Rak bambu atau besi untuk dapur lembap? Ini kondisi keduanya setelah 6 bulan', 'Judul menyebut pilihan, keadaan, dan bukti. Tidak ada kata “terbaik”.'],
    ['p', 'Tulisan ini memuat tautan afiliasi. Kalau kamu membeli lewat tautan itu, saya mendapat komisi dan harga untukmu tetap sama. Kedua rak saya beli sendiri.', 'Pengungkapan ada sebelum tautan pertama, dengan kalimat lengkap. Tulis “harga tetap sama” hanya kalau memang benar.'],
    ['p', '<strong>Jawaban singkat:</strong> pilih rak besi berlapis cat kalau dapurmu tidak punya jendela. Pilih bambu kalau dapurmu kering dan barangmu ringan. Kalau raknya akan menempel ke dinding yang rembes, jangan beli keduanya dulu. Perbaiki dindingnya.', 'Jawabannya langsung diberikan, termasuk saran untuk tidak membeli.'],
    ['s', 'Bagaimana saya mengujinya', ''],
    ['p', 'Dapur kontrakan saya 2 x 2 meter, tanpa jendela. Kedua rak berdiri 40 cm dari kompor, dari Mei sampai November. Isinya sama: 6 botol bumbu, 2 panci, dan 1 kg beras. Saya memotretnya setiap awal bulan.', 'Cara mengujinya disebut, jadi pembaca bisa menilai apakah keadaannya mirip.'],
    ['t', '', 'Angka hasil ukur sendiri. Ini yang tidak ada di halaman penjual.'],
    ['s', 'Yang tidak saya suka', ''],
    ['p', 'Kaki bambu mulai berjamur pada bulan ketiga. Saya mengelapnya dengan cuka dan memberi alas karet, lalu jamurnya tidak kembali sampai November. Rak besinya tidak berjamur, tetapi catnya terkelupas di dua sambungan, dan bunyinya berisik saat panci digeser.', 'Kedua barang punya kekurangan. Kalau hanya satu yang jelek, pembaca bisa curiga.'],
    ['s', 'Pilih yang mana?', ''],
    ['p', 'Dapur tanpa jendela: besi. <u>Cek harga rak besi 3 susun</u><br>Dapur kering, barang ringan: bambu. <u>Cek harga rak bambu 3 susun</u><br>Barang lebih dari 15 kg: jangan pakai keduanya. Cari rak siku.', 'Tautan ditaruh setelah orang tahu mana yang cocok. Ada satu pilihan yang tidak menghasilkan komisi.'],
    ['p', 'Diperbarui 3 Desember. Harga berubah-ubah, jadi cek lagi di tokonya. Punya rak yang sama? Kirim fotonya, saya tambahkan.', 'Tanggalnya jujur. Foto pembaca menjadi bahan pembaruan berikutnya.'],
  ];
  const UKUR = [['Harga saat dibeli', 'Rp119.000', 'Rp164.000'], ['Waktu merakit', '12 menit', '25 menit'], ['Goyang saat diisi 8 kg', 'Sedikit', 'Tidak'], ['Jamur setelah 6 bulan', 'Ada, di 2 kaki', 'Tidak ada'], ['Karat', 'Tidak ada', '2 sambungan']];
  const tabel = `<table style="margin-top:16px;font-size:16px"><thead><tr><th>Yang diukur</th><th>Bambu</th><th>Besi</th></tr></thead><tbody>${UKUR.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const RENCANA = [
    ['Hari 1 sampai 7', 'Pilih satu ruang hidup, bukan satu kategori. Contoh: dapur kontrakan. Daftar 10 barang yang sudah kamu pakai. Buang yang komisinya di bawah Rp10 ribu.', '10 barang, 5 lolos'],
    ['Hari 8 sampai 30', 'Tulis dua artikel perbandingan. Rekam video satu menit dari bahan yang sama. Pasang Search Console.', '2 artikel, 2 video'],
    ['Hari 31 sampai 60', 'Tulis tiga artikel lagi: ukuran, masalah, dan pemakaian lama. Tautkan semuanya satu sama lain.', '5 artikel, 5 video'],
    ['Hari 61 sampai 80', 'Jangan menulis yang baru. Perbaiki artikel yang sudah mendapat tayangan, dan ganti tautan yang akan mati.', '1 perbaikan per minggu'],
    ['Hari 90', 'Hitung klik ke toko dan komisi yang sudah sah. Putuskan dengan tabel di bawah.', '1 keputusan'],
  ];
  bab({
    id: 'afiliasi-artikel', nama: 'Contoh artikel afiliasi',
    html: () => pintu('Artikel afiliasi yang baik berani menyuruh orang tidak membeli', 'Baca artikelnya sampai habis, lalu tampilkan bedahannya.',
      `<div class="kertas"><p><strong>Pencarian utama:</strong> rak bambu atau besi untuk dapur</p><p><strong>Pembacanya:</strong> penghuni kontrakan yang sudah siap membeli</p><p><strong>Buktinya:</strong> dua rak, enam bulan, foto bulanan</p><button type="button" class="t u" id="f-bedah" style="margin-top:14px" aria-pressed="false">Tampilkan bedahan</button></div>`) + `
    <section class="pita"><div style="max-width:680px;margin-inline:auto"><article id="f-isi"></article><p class="kecil" style="max-width:none;margin:26px 0 0">Artikel, pengujian, dan angkanya rekaan untuk latihan. Jangan diterbitkan. Menerbitkan pengujian yang tidak pernah kamu lakukan berarti menipu pembaca.</p></div></section>
    <section class="pita lembut"><h2>Pasangan untuk artikel itu</h2><div class="dua">${kotakSalin(`<title>Rak Bambu atau Besi untuk Dapur Lembap? Hasil 6 Bulan</title>
<meta name="description" content="Dua rak dapur diuji 6 bulan di kontrakan tanpa jendela. Lihat foto jamur, karat, tabel ukur, dan mana yang cocok untukmu.">

<a href="(tautan afiliasi)" rel="sponsored">Cek harga rak besi 3 susun</a>`, 'Judul, ringkasan, dan tautan')}${kotakSalin(`0-3 detik: (foto kaki rak berjamur) “Ini rak bambu saya setelah enam bulan.”
3-15 detik: tunjukkan dua rak, sebut dapurnya tanpa jendela
15-30 detik: goyangkan keduanya dengan isi yang sama
30-45 detik: “Dapur lembap, ambil besi. Dapur kering, bambu cukup.”
45-55 detik: “Saya dapat komisi kalau kamu beli lewat tautan. Tabel lengkapnya ada di artikel.”`, 'Video 55 detik dari bahan yang sama')}</div></section>
    <section class="pita"><h2>Lembar tautan</h2><p>Tanpa lembar ini, artikelmu akan mengirim orang ke tautan mati. Tanggalnya contoh.</p><table class="stack" style="margin-top:14px"><thead><tr><th>Artikel</th><th>Barang</th><th>Program</th><th>Dibuat</th><th>Ganti sebelum</th></tr></thead><tbody>${[
      ['Rak bambu atau besi', 'Rak besi 3 susun', 'TikTok Shop', '3 Desember 2026', '13 Maret 2027'], ['Rak bambu atau besi', 'Rak bambu 3 susun', 'Shopee', '3 Desember 2026', 'Cek di aturan program'],
    ].map(r => `<tr><td><strong>${r[0]}</strong></td>${['Barang', 'Program', 'Dibuat', 'Ganti sebelum'].map((h, i) => `<td data-l="${h}">${r[i + 1]}</td>`).join('')}</tr>`).join('')}</tbody></table>${rujuk('tautan')}</section>
    <section class="pita lembut"><h2>Rencana 90 hari</h2><ol class="alir">${RENCANA.map(([n, t, h]) => `<li><h3>${n}</h3><p>${t}</p><p class="kecil"><strong>Hasil:</strong> ${h}</p></li>`).join('')}</ol>
      <table class="stack" style="margin-top:26px"><thead><tr><th>Keadaan di hari ke-90</th><th>Keputusan</th></tr></thead><tbody>${[
        ['Tayangan di Google hampir nol', 'Periksa apakah halamannya terindeks. Kalau sudah, topiknya terlalu ramai. Persempit.'], ['Ada tayangan, tetapi klik ke toko nol', 'Pencariannya belum mau membeli. Ganti ke perbandingan atau ukuran.'], ['Ada klik ke toko, tetapi tidak ada pesanan', 'Cek harga, ulasan, dan stok barangnya. Mungkin barangnya yang salah.'], ['Ada komisi yang sah, walau kecil', 'Lanjutkan 90 hari lagi. Buat artikel di sekitar yang menghasilkan.'], ['Video lebih banyak menjual daripada artikel', 'Pindahkan sebagian besar waktumu ke video.'],
      ].map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Keputusan">${r[1]}</td></tr>`).join('')}</tbody></table></section>
    <section class="pita gelap"><h2>Prompt untuk menyusun artikel dari pengalamanmu</h2>${kotakSalin(`Saya akan menulis artikel afiliasi dari barang yang saya pakai sendiri.

Pencarian utama: (…)
Barang A: (nama, harga, tanggal beli, lama dipakai)
Barang B: (…)
Keadaan pemakaian: (…)
Hasil ukur dan foto: (…)
Kekurangan yang saya alami: (…)
Komisi yang saya terima: (barang mana saja)

1. Tanyakan data yang kurang sebelum menulis. Jangan mengarang pengujian
2. Tulis pengungkapan komisi dalam satu kalimat lengkap, di atas artikel
3. Beri jawaban singkat: A untuk siapa, B untuk siapa, dan siapa yang sebaiknya tidak membeli
4. Buat tabel hanya dari angka saya
5. Tandai kalimat yang bisa ditulis orang yang tidak punya barangnya. Saya akan membuangnya
6. Terakhir, tunjukkan bagian yang terdengar memihak barang dengan komisi lebih besar`)}${rujuk('seoulasan')}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let buka = false;
      const gambar = () => {
        $('#f-isi').innerHTML = ARTIKEL.map(([j, t, k]) => (j === 'h' ? `<h2>${t}</h2>` : j === 's' ? `<h3 style="margin-top:26px;font-size:23px">${t}</h3>` : j === 't' ? tabel : `<p style="font-size:18px;line-height:1.7;margin-top:14px">${t}</p>`) + (buka && k ? `<p class="bedah" style="max-width:none;font-size:15px;line-height:1.55;margin:10px 0 22px;padding:12px 14px;border-radius:4px;background:var(--kuning);color:#2a0d24">${k}</p>` : '')).join('');
        $('#f-bedah').textContent = buka ? 'Sembunyikan bedahan' : 'Tampilkan bedahan'; $('#f-bedah').setAttribute('aria-pressed', buka);
      };
      akar.onclick = e => { if (e.target.id === 'f-bedah') { buka = !buka; gambar(); } };
      gambar(); return () => { akar.onclick = null; };
    },
  });
}
