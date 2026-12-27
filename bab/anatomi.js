bab({
  id: 'anatomi', nama: 'Anatomi prompt',
  html: () => pintu('Satu prompt, enam magnet. Tempel satu per satu.',
    'Tekan tiap bagian dan lihat prompt serta hasilnya berubah. Usahanya kecil, tetapi setiap bagian menutup satu celah yang tadinya harus ditebak AI.',
    `<div class="papan" id="bagian" style="margin-bottom:20px"></div>
     <div class="dua" style="gap:16px">
       <div class="kertas"><h3>Promptmu</h3><div id="p-teks"></div></div>
       <div class="kertas"><h3>Hasilnya</h3><pre id="p-hasil"></pre><p class="kecil" id="p-ulas" style="margin-top:14px"></p></div>
     </div>
     <p style="font-size:14px;margin-top:14px">Kedai dan hasilnya contoh buatan, ditulis untuk memperlihatkan pengaruh tiap bagian.</p>`, 'penuh') + `
  <section class="pita">
    <h2>Pertanyaan yang dijawab tiap bagian</h2>
    <div class="petak">
      ${[['Tugas', 'Apa yang harus dikerjakan?', 'Pakai kata kerja jelas: ringkas, bandingkan, tulis ulang, cari kesalahan.'],
         ['Konteks', 'Situasinya apa, dan untuk apa?', 'Sertakan alasannya. AI bisa menyesuaikan hal yang lupa kamu sebut bila tahu tujuannya.'],
         ['Pembaca', 'Siapa yang akan membaca?', '“Untuk direktur yang hanya punya satu menit” mengubah isi, bukan cuma gaya.'],
         ['Contoh', 'Yang bagus seperti apa?', 'Satu contoh nyata lebih jelas daripada lima kata sifat. Untuk hasil konsisten, beri 3 sampai 5.'],
         ['Format', 'Bentuk dan panjangnya?', 'Tabel, email, daftar, jumlah paragraf, bahasa, dan yang harus ada.'],
         ['Tolok ukur', 'Kapan hasilnya dianggap benar?', 'Syarat yang bisa dicek. AI dapat memakainya untuk memeriksa hasilnya sendiri.']]
        .map(([a, b, c]) => `<div><h3>${a}</h3><p><strong>${b}</strong></p><p>${c}</p></div>`).join('')}
    </div>
  </section>
  <section class="pita gelap">
    <h2>Tidak semua prompt perlu enam bagian</h2>
    <p>“Apa ibu kota Mongolia?” sudah cukup. Tambahkan bagian hanya jika tebakan AI berisiko meleset. Cara mengujinya: bayangkan prompt itu kamu berikan ke rekan kerja baru yang pintar, tetapi belum tahu apa-apa soal urusanmu. Kalau ia akan bertanya balik, tulis jawabannya di prompt.</p>
  </section>`,

  mulai(akar) {
    const L = [
      ['Tugas', 'Buatkan caption Instagram untuk kedai kopi saya.',
        'Nikmati secangkir kebahagiaan di kedai kami! ☕✨ Kopi berkualitas, suasana nyaman, momen tak terlupakan. Yuk mampir! #kopi #ngopi #coffeelover',
        'Bisa dipakai kedai mana saja, jadi tidak menjual kedaimu.'],
      ['Konteks', 'Kedai Sore ada di dekat kampus. Mulai Senin, selama dua minggu pekan ujian, kami buka sampai pukul 01.00. Biasanya tutup pukul 22.00. Tujuannya supaya mahasiswa tahu ada tempat belajar malam.',
        'Pekan ujian telah tiba! Mulai Senin, Kedai Sore buka sampai pukul 01.00 selama dua minggu. Tempat yang nyaman untuk menemani belajarmu hingga larut malam. ☕📚',
        'Sekarang ada kabar nyata. Nadanya masih seperti brosur.'],
      ['Pembaca', 'Pembacanya mahasiswa yang lelah dan sedang menggulir ponsel. Nada: teman yang pengertian, santai, tidak menggurui.',
        'Perpus sudah tutup, tapi babmu belum selesai? Sini. Mulai Senin Kedai Sore buka sampai pukul 01.00, dua minggu penuh selama pekan ujian.',
        'Kalimat pertama langsung mengenai situasi pembaca.'],
      ['Contoh', 'Contoh caption kami yang paling disukai:\n“Hujan. Kamu belum mandi. Kami juga belum menilai.”',
        'Jam sebelas malam. Bab tiga belum jadi. Lampu kami masih nyala.\n\nMulai Senin, Kedai Sore buka sampai pukul 01.00 selama pekan ujian.',
        'Irama pendek dan jenaka dari contoh ikut terbawa. Ini sulit dijelaskan dengan kata sifat.'],
      ['Format', 'Beri 3 pilihan. Masing-masing paling banyak 25 kata, tanpa emoji, tanpa tagar.',
        '1. Jam sebelas malam. Bab tiga belum jadi. Lampu kami masih nyala. Buka sampai 01.00 mulai Senin, dua minggu.\n\n2. Dosenmu sudah tidur. Kami belum. Kedai Sore buka sampai 01.00 selama pekan ujian, mulai Senin.\n\n3. Skripsi tidak selesai sendiri. Tapi kopinya bisa kami bantu. Mulai Senin, sampai pukul 01.00.',
        'Tiga arah untuk dibandingkan, siap ditempel.'],
      ['Tolok ukur', 'Sebelum menjawab, pastikan tiap pilihan menyebut “mulai Senin”, “pukul 01.00”, dan “dua minggu”. Lalu sebutkan pilihan yang kamu sarankan beserta alasannya.',
        '1. Jam sebelas malam. Bab tiga belum jadi. Lampu kami masih nyala. Mulai Senin, dua minggu, sampai pukul 01.00.\n\n2. Dosenmu sudah tidur. Kami belum. Mulai Senin kami buka sampai pukul 01.00, dua minggu penuh.\n\n3. Skripsi tidak selesai sendiri. Kopinya kami bantu. Mulai Senin sampai pukul 01.00, selama dua minggu.\n\nSaran saya nomor 1: pembaca langsung melihat dirinya di kalimat pertama.',
        'Di langkah sebelumnya, pilihan 2 dan 3 lupa menyebut dua minggu. Tolok ukur menutup celah itu.'],
    ];
    let n = 1;
    const $ = s => akar.querySelector(s);
    const gambar = () => {
      $('#bagian').innerHTML = L.map(([nm], i) => `<button type="button" class="m" data-n="${i + 1}" aria-pressed="${i < n}">${i < n ? '' : '+ '}${nm}</button>`).join('');
      $('#p-teks').innerHTML = L.slice(0, n).map(([, t], i) => `<pre style="padding:8px 10px;margin:0 -10px;border-radius:4px;${i === n - 1 ? 'background:var(--kuning);color:#2a0d24' : ''}">${esc(t)}</pre>`).join('');
      $('#p-hasil').textContent = L[n - 1][2]; $('#p-ulas').textContent = L[n - 1][3];
    };
    akar.onclick = e => { const t = e.target.closest('[data-n]'); if (t) { n = +t.dataset.n; gambar(); $(`[data-n="${n}"]`).focus(); } };
    gambar();
    return () => { akar.onclick = null; };
  },
});
