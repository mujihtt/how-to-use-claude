{
  const RANGKA = [
    ['Lurus', [['Ingin', 'Wati ingin sampai di rumah sebelum magrib. Hari ini ia sudah berjanji memasak.'], ['Halangan', 'Di kursi angkot sebelahnya ada ponsel. Layarnya menyala: Rumah memanggil.'], ['Pilihan', 'Ia bisa menitipkannya ke sopir. Ia malah mengangkatnya. “Pak, ponselnya ada di saya.”'], ['Akibat', 'Pemiliknya tinggal di ujung trayek. Wati sampai di rumah pukul delapan. Nasinya sudah dimasak anaknya, dan gosong.']], 'Paling mudah diikuti. Pakai untuk obrolan, video pendek, dan cerita pertamamu.'],
    ['Mulai di tengah', [['Saat genting', 'Pukul tujuh malam, Wati berdiri di depan rumah orang yang tidak ia kenal, memegang ponsel yang bukan miliknya.'], ['Mundur sebentar', 'Dua jam sebelumnya, ponsel itu berbunyi di kursi angkot.'], ['Kembali', 'Pintunya terbuka. Seorang anak kecil memandangi ponsel itu, lalu Wati. “Bapak mana?”'], ['Akhir', 'Sejak tadi yang menelepon ternyata anak itu.']], 'Orang langsung bertanya. Jangan mundur terlalu lama, cukup sampai mereka paham.'],
    ['Empat bagian', [['Perkenalan', 'Wati naik angkot yang sama setiap sore. Ia selalu duduk di dekat pintu.'], ['Lanjutan', 'Hari ini di kursinya ada ponsel. Ia memangkunya sampai ada yang menelepon.'], ['Belokan', 'Di sebuah rumah, seorang kakek menekan nomor yang sama setiap sore. Ia tidak pernah tahu harus bicara apa kalau diangkat.'], ['Pertemuan', '“Halo?” kata Wati. Kakek itu diam sebentar. “Sudah makan?”']], 'Tidak ada yang bertengkar. Bagian ketiga membawa hal yang kelihatannya tidak berhubungan, lalu bagian keempat mempertemukannya.'],
    ['Berbingkai', [['Bingkai', '“Ibu pernah mencuri?” tanya anaknya. Wati meletakkan pisau.'], ['Cerita di dalam', '“Hampir. Ada ponsel di angkot, masih baru. Uang sekolahmu belum dibayar.”'], ['Bingkai lagi', '“Terus?” Anaknya berhenti mengupas bawang.'], ['Tutup', '“Terus ponselnya bunyi. Namanya Rumah.” Wati mengambil pisaunya lagi.']], 'Ada orang yang bercerita dan ada alasan ia bercerita. Alasannya sering lebih penting daripada ceritanya.'],
    ['Dua waktu', [['Sekarang', 'Wati menekan bel rumah itu, membawa ponsel yang ia temukan.'], ['Dulu', 'Sebelas tahun lalu, seseorang menemukan dompet suaminya. Orang itu tidak pernah menekan bel.'], ['Sekarang', 'Pintunya terbuka. “Silakan diperiksa, Pak. Semuanya masih ada.”'], ['Bertemu', 'Dulu ia menunggu tiga malam di dekat pintu. Malam ini ia yang berdiri di luar.']], 'Yang dulu menjelaskan yang sekarang. Kalau keduanya tidak saling menjelaskan, pakai satu waktu saja.'],
  ];
  const ARAH = [['Naik terus', '0,42 100,6', 'Dari susah ke senang.'], ['Turun terus', '0,6 100,42', 'Dari baik ke buruk.'], ['Jatuh, lalu bangkit', '0,12 50,44 100,6', 'Masalah datang, lalu dilewati.'], ['Naik, lalu jatuh', '0,40 50,5 100,44', 'Berhasil, lalu kehilangan.'], ['Naik, jatuh, naik', '0,42 33,14 66,36 100,5', 'Senang sebentar, hilang, lalu kembali.'], ['Jatuh, naik, jatuh', '0,8 33,36 66,14 100,45', 'Sempat selamat, ternyata belum.']];
  bab({
    id: 'cerita-kerangka', nama: 'Kerangka cerita',
    html: () => pintu('Satu ponsel tertinggal, lima cerita yang berbeda', 'Kejadiannya mirip. Yang berubah adalah urutan orang mengetahuinya.',
      `<div class="kertas">${barisPilih('r', RANGKA.map(r => r[0]), 'Kerangka')}<div id="k-isi" aria-live="polite" style="min-height:430px;margin-top:14px"></div></div>`) + `
    <section class="pita"><h2>Mana yang kamu pakai?</h2>${tabelIsi(['Keadaanmu', 'Kerangka', 'Alasannya'], [['Baru pertama kali', 'Lurus', 'Kalau ini belum berjalan, kerangka lain tidak akan menolong.'], ['Bagian awalnya lambat', 'Mulai di tengah', 'Pindahkan saat paling genting ke depan.'], ['Tidak ada pertengkaran', 'Empat bagian', 'Yang dicari adalah hubungan yang tidak terduga.'], ['Ada orang yang harus mendengar', 'Berbingkai', 'Pendengarnya ikut berubah.'], ['Masa lalu masih mengganggu', 'Dua waktu', 'Pembaca melihat sebab dan akibatnya sekaligus.']])}</section>
    <section class="pita lembut"><h2>Enam arah nasib</h2><p>Peneliti memeriksa naik turunnya suasana di 1.327 buku, sebagian besar cerita rekaan, dan menemukan enam bentuk yang paling umum.</p><div class="petak tiga" style="margin-top:20px">${ARAH.map(([n, g, t]) => `<div><svg viewBox="-3 0 106 50" width="150" height="70" aria-hidden="true"><polyline points="${g}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg><h3>${n}</h3><p>${t}</p></div>`).join('')}</div>${rujuk('rangkaenam')}<p style="margin-top:14px">Pakai untuk memeriksa, bukan untuk membatasi. Gambar garis ceritamu. Kalau datar dari awal sampai akhir, belum ada yang berubah.</p></section>
    <section class="pita"><div class="dua"><div><h2>Kerangka datang setelah bahan</h2><p>Jangan memilih kerangka lalu mencari cerita untuk mengisinya. Tulis dulu semua kejadian, masing-masing di satu potong kertas. Susun di lantai. Pindah-pindahkan.</p><p style="margin-top:12px">Potongan yang selalu tersisa biasanya memang tidak diperlukan.</p></div><div><h2>Tentang empat bagian</h2><p>Bentuk ini dikenal dalam cerita Tiongkok, Korea, dan Jepang. Sering disebut “tanpa konflik”, padahal konfliknya boleh ada. Hanya saja, bukan itu mesinnya.</p>${rujuk('rangkaempat')}</div></div></section>
    <section class="pita lembut"><h2>Prompt: coba tiga kerangka</h2>${kotakSalin(`Ini kejadian-kejadian dalam ceritaku, belum berurutan:

<kejadian>
1. ...
2. ...
3. ...
</kejadian>

Susun ulang dengan tiga kerangka: mulai di tengah, empat bagian (perkenalan, lanjutan, belokan, pertemuan), dan dua waktu.

Aturan:
- Pakai nomor kejadianku saja. Jangan menambah kejadian dan jangan menulis ceritanya
- Kalau sebuah kerangka butuh kejadian yang belum ada, tulis pertanyaannya untukku
- Untuk tiap susunan, sebutkan apa yang diketahui pembaca lebih dulu, dan pertanyaan apa yang menahan mereka
- Terakhir, sebutkan kejadian yang tidak terpakai di ketiganya`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 15 menit</h2><p>Ambil cerita empat kalimatmu dari <a href="#cerita-mulai">Cerita pertamamu</a>. Tulis ulang dengan “Mulai di tengah”, lalu dengan “Empat bagian”. Bacakan keduanya. Mana yang membuat orang bertanya?</p></section>`,
    mulai(akar) {
      let r = 0;
      const gambar = () => { akar.querySelector('#k-isi').innerHTML = RANGKA[r][1].map(([n, t]) => `<p class="kecil" style="margin-top:14px">${n}</p><p style="font-size:18px">${t}</p>`).join('') + `<p style="margin-top:18px;padding-top:12px;border-top:1px solid var(--garis)">${RANGKA[r][2]}</p>`; tandaiPilih(akar, 'r', r); };
      akar.onclick = e => { if (e.target.dataset.r) { r = +e.target.dataset.r; gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
