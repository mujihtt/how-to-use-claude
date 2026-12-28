{
  const LAMPU = [
    ['Gelap', 'Di depan kamar kosku selalu ada satu pasang sandal, punyaku. Pagi ini letaknya masih rapi. Hanya saja, ujungnya menghadap ke pintu.', 'Hampir tidak ada yang terjadi. Kamu sendiri yang bertanya siapa yang berdiri di sana semalam.'],
    ['Remang', 'Pagi ini di depan kamarku ada dua pasang sandal. Yang satu basah. Semalam tidak hujan.', 'Ada buktinya, tetapi belum ada orangnya. Cocok untuk cerita lisan.'],
    ['Terang', 'Pagi ini di depan pintuku berdiri perempuan bergaun putih dengan wajah hancur. Ia menjerit.', 'Kaget sebentar, lalu selesai. Semuanya sudah terlihat, jadi tidak ada yang tersisa untuk dibayangkan.'],
  ];
  const JENJANG = [['Tenang', 'Pak Warto, penjaga malam sekolah kami, selalu menghitung kursi di aula sebelum tidur. Dua ratus sepuluh.'], ['Janggal', 'Malam Rabu, dua ratus sebelas.'], ['Alasan yang masuk akal', 'Mungkin salah hitung. Ia mengangkat satu kursi ke gudang, lalu menguncinya.'], ['Alasannya patah', 'Malam Kamis ia menghitung lagi. Dua ratus sebelas. Gudangnya masih terkunci, dan kursi itu masih di dalam.'], ['Berhenti', 'Ia berhenti menghitung dan mematikan lampu. Dari barisan belakang, seseorang melanjutkan, pelan sekali. “Dua ratus dua belas.”']];
  const SUMBER_NGERI = [['Hitungan yang tidak cocok', 'Berangkat bertujuh. Di foto ada delapan.'], ['Suara orang rumah', 'Ibu memanggil dari dapur. Ibu juga berdiri di sebelahmu.'], ['Benda yang berpindah sedikit', 'Bukan hilang. Hanya menghadap ke arah lain.'], ['Kebiasaan yang ditiru', 'Ada yang mengetuk tiga kali, persis caramu mengetuk.'], ['Orang yang tidak kaget', 'Kamu bercerita soal kamar ujung. Ibu kos hanya bertanya, “Sudah sampai mana dia?”'], ['Aturan tanpa alasan', '“Kalau dipanggil sekali, jangan dijawab. Tunggu yang kedua.”']];
  bab({
    id: 'cerita-seram', nama: 'Cerita seram',
    html: () => pintu('Yang paling seram adalah yang hampir biasa', 'Nyalakan lampunya sedikit demi sedikit. Kapan rasa ngerinya hilang?',
      `<div class="kertas">${barisPilih('g', LAMPU.map(l => l[0]), 'Cahaya')}<div aria-live="polite" style="min-height:240px;margin-top:18px"><p id="t-1" style="font:600 21px/1.55 var(--judul)"></p><p id="t-2" style="margin-top:16px"></p></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Lima anak tangga</h2>${JENJANG.map(([a, b]) => `<p class="kecil" style="margin-top:14px">${a}</p><p style="font-size:18px">${b}</p>`).join('')}</div><div><h2>Yang bekerja di sana</h2><ul><li>Pak Warto orang yang teliti. Kalau hitungannya salah, kita percaya ada yang salah.</li><li>Ia mencoba penjelasan biasa lebih dulu. Kita pun begitu.</li><li>Tidak ada makhluk, darah, atau jeritan.</li><li>Ceritanya berhenti sebelum Pak Warto menoleh. Kamu yang menoleh.</li></ul><h2 style="margin-top:26px">Takarannya</h2><p>Penelitian pada 110 pengunjung rumah hantu di Denmark menemukan orang paling menikmati rasa takut yang sedang. Terlalu sedikit membosankan, terlalu banyak tidak lagi menyenangkan.</p>${rujuk('seramtakar')}</div></div></section>
    <section class="pita lembut"><h2>Enam sumber rasa ngeri</h2>${petakIsi(SUMBER_NGERI)}</section>
    <section class="pita"><h2>Cara membawakannya</h2>${petakIsi([['Suara makin pelan', 'Orang mendekat supaya terdengar. Badan mereka ikut masuk ke cerita.'], ['Jangan ikut takut', 'Ceritakan seperti melapor. Semakin datar, semakin mengganggu.'], ['Sebut tempat yang mereka kenal', 'Tangga darurat, kamar mandi ujung, grup keluarga.'], ['Jeda sebelum angka', '“Dua ratus.” Diam. “Sebelas.”'], ['Berhenti, lalu diam', 'Jangan ditutup dengan “seram, kan?”. Biarkan ada yang bertanya lebih dulu.'], ['Tanpa bunyi mendadak', 'Teriakan membuat kaget, bukan ngeri. Pakai paling banyak sekali.']])}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Untuk konten</h2><ul><li>Kalau rekaan, tulis “cerita rekaan”. Jangan memasang “kisah nyata” supaya ramai.</li><li>Jangan memakai kecelakaan, korban, atau rumah orang yang benar-benar ada.</li><li>Jangan menyebut penyakit atau gangguan jiwa sebagai sumber kengerian.</li><li>Kalau penontonmu bisa anak-anak, beri tahu di awal bahwa ini cerita seram.</li></ul></div><div><h2>Kalau ceritamu tidak seram</h2><ol><li>Hapus makhluknya. Sisakan jejaknya.</li><li>Tambah satu malam biasa di awal.</li><li>Pindahkan keanehannya ke benda yang setiap hari dipakai.</li><li>Potong kalimat terakhir.</li></ol></div></div></section>
    <section class="pita"><h2>Prompt: uji rasa ngerinya</h2>${kotakSalin(`<cerita>
(tempel cerita seramku)
</cerita>

Ceritanya rekaan. Jangan menulis ulang dan jangan menambah hantu, darah, atau adegan kekerasan.

1. Tunjukkan kalimat tempat keanehan pertama muncul. Apakah sebelumnya sudah ada keadaan yang terasa biasa?
2. Penjelasan masuk akal apa yang akan dicari pembaca? Apakah ceritaku sudah mematahkannya?
3. Tandai setiap kalimat yang memberi tahu bahwa ini seram, misalnya "suasana mencekam"
4. Apa yang terlalu jelas terlihat? Tanyakan kepadaku jejak apa yang bisa menggantikannya
5. Tunjukkan tempat berhenti yang lebih awal, kalau ada`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Lihat benda di sebelah kirimu. Tulis tiga hal yang selalu benar tentang benda itu. Lalu buat salah satunya tidak benar malam ini. Berhenti sebelum menjelaskan.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let g = 0;
      const gambar = () => { $('#t-1').textContent = LAMPU[g][1]; $('#t-2').textContent = LAMPU[g][2]; tandaiPilih(akar, 'g', g); };
      akar.onclick = e => { if (e.target.dataset.g) { g = +e.target.dataset.g; gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
