bab({
  id: 'latih', nama: 'Cara AI belajar',
  html: () => pintu('AI sudah selesai belajar sebelum kamu mengetik',
    'Pengetahuannya terbentuk saat pelatihan. Saat kamu mengobrol, ia memakai pengetahuan itu ditambah apa pun yang kamu berikan di percakapan.',
    `<div style="display:grid;gap:12px">
      ${[['Membaca', 'Menebak kata berikutnya pada teks dalam jumlah sangat besar. Dari sini ia menyerap bahasa, fakta, dan pola.', 100],
         ['Dibimbing', 'Berlatih dengan contoh dan penilaian agar mengikuti instruksi, jujur, dan aman.', 80],
         ['Dipakai', 'Isi model tidak berubah saat kamu mengobrol. Yang baru hanya isi percakapanmu.', 60]]
        .map(([j, t, l], i) => `<div class="kertas" style="width:${l}%;min-width:min(100%,290px);${i === 2 ? 'background:var(--kuning);color:#2a0d24' : ''}"><h3>${j}</h3><p>${t}</p></div>`).join('')}
     </div>`) + `
  <section class="pita">
    <h2>Empat akibat yang perlu kamu ingat</h2>
    <div class="petak">
      <div><h3>Ada tanggal batas</h3><p>Peristiwa setelah pelatihan tidak ia ketahui, kecuali ia bisa mencari di web atau kamu menempelkan informasinya.</p></div>
      <div><h3>Bisa mengarang dengan yakin</h3><p>Bila faktanya samar, tebakan paling lazim tetap keluar dengan nada yang sama yakinnya. Nama, angka, kutipan, dan tautan paling rawan.</p></div>
      <div><h3>Tidak kenal kamu</h3><p>Ia tidak tahu pekerjaanmu, pelangganmu, atau kebiasaan kantormu. Fitur memori membantu, tetapi caranya tetap dengan menyisipkan catatan ke percakapan.</p></div>
      <div><h3>Cenderung ke jawaban umum</h3><p>Permintaan umum menghasilkan jawaban rata-rata. Detail khas darimu yang membuat hasilnya terasa milikmu.</p></div>
    </div>
  </section>
  <section class="pita lembut">
    <h2>Seberapa jauh boleh dipercaya?</h2>
    <p>Aturan praktis: makin banyak bahan yang kamu berikan dan makin mudah hasilnya dicek, makin aman diserahkan ke AI.</p>
    <table class="stack">
      <thead><tr><th>Tugas</th><th>Biasanya</th><th>Yang tetap kamu lakukan</th></tr></thead>
      <tbody>
      ${[['Merapikan, meringkas, menerjemahkan teks yang kamu tempel', 'Kuat', 'Baca sekali, cocokkan bagian penting'],
         ['Ide, kerangka, draf pertama', 'Kuat', 'Pilih dan tambahkan pengalamanmu'],
         ['Menjelaskan konsep yang umum', 'Kuat', 'Minta contoh, uji dengan pertanyaan balik'],
         ['Menulis dan memperbaiki kode', 'Kuat bila bisa diuji', 'Jalankan dan baca perubahannya'],
         ['Hitungan panjang', 'Baik dengan bantuan kode', 'Minta ia menghitung memakai kode, lalu cek totalnya'],
         ['Fakta spesifik, kutipan, nomor pasal, harga terkini', 'Rawan tanpa sumber', 'Buka sumber aslinya'],
         ['Keputusan medis, hukum, keuangan', 'Bahan diskusi', 'Putuskan bersama tenaga ahli']]
        .map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Biasanya">${r[1]}</td><td data-l="Yang tetap kamu lakukan">${r[2]}</td></tr>`).join('')}
      </tbody>
    </table>
  </section>
  <section class="pita gelap">
    <h2>Tiga kalimat penangkal karangan</h2>
    <div class="petak">
      ${['Jika kamu tidak yakin atau datanya tidak ada, katakan “tidak tahu”. Jangan menebak.',
         'Jawab hanya dari dokumen di atas. Kutip kalimat pendukungnya untuk setiap klaim.',
         'Pisahkan jawabanmu menjadi: yang pasti, yang masih dugaan, dan yang perlu saya cek sendiri.']
        .map((t, i) => kotakSalin(t, ['Izinkan tidak tahu', 'Ikat ke sumber', 'Tandai keyakinan'][i])).join('')}
    </div>
  </section>`,
});
