bab({
  id: 'perbaiki', nama: 'Perbaiki hasil',
  html: () => pintu('Prompt pertama adalah draf. Perbaiki satu hal, lalu lihat lagi.',
    'Orang yang mahir bukan yang sekali tulis langsung jadi. Mereka tahu apa yang kurang dari hasilnya dan mengatakannya dengan tepat.',
    `<svg viewBox="0 0 440 300" role="img" aria-label="Siklus perbaikan: tulis, baca hasil, temukan yang kurang, ubah satu hal, lalu kembali" style="width:100%;height:auto;display:block">
      <defs><marker id="p" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
      <g fill="none" stroke="currentColor" stroke-width="5" marker-end="url(#p)"><path d="M182 56H258"/><path d="M350 106V184"/><path d="M262 240H188"/><path d="M90 190V112"/></g>
      ${[['Tulis prompt', 6, 14, '#ffd23f', -1.5], ['Baca hasilnya', 264, 14, '#fff', 1.5], ['Cari yang kurang', 264, 198, '#fff', -1], ['Ubah satu hal', 6, 198, '#fff', 1.2]]
        .map(([t, x, y, w, r]) => `<g transform="rotate(${r} ${x + 84} ${y + 42})"><rect x="${x}" y="${y + 5}" width="168" height="84" rx="4" fill="#2a0d24" opacity=".35"/><rect x="${x}" y="${y}" width="168" height="84" rx="4" fill="${w}"/><text x="${x + 84}" y="${y + 49}" text-anchor="middle" fill="#2a0d24" style="font:600 18px Gabarito,sans-serif">${t}</text></g>`).join('')}
      <text x="220" y="146" text-anchor="middle" fill="currentColor" style="font:600 18px Gabarito,sans-serif">2 atau 3 putaran</text>
      <text x="220" y="169" text-anchor="middle" fill="currentColor" style="font:400 16px Figtree,sans-serif">biasanya cukup</text>
    </svg>`) + `
  <section class="pita">
    <h2>Hasilnya kurang apa?</h2>
    <p>Cari gejalanya, lalu salin kalimat perbaikannya.</p>
    <div style="display:grid;gap:0">
    ${[['Terlalu umum', 'AI tidak punya detail khas darimu.', 'Ini terlalu umum. Pakai detail berikut dan buang kalimat yang bisa berlaku untuk siapa saja: (detail).'],
       ['Terlalu panjang', 'Panjang dan prioritas tidak disebut.', 'Pangkas jadi sepertiganya. Pertahankan keputusan dan angka, buang pengantar dan pengulangan.'],
       ['Nadanya tidak cocok', 'Kata sifat seperti “santai” ditafsirkan berbeda-beda.', 'Nadanya belum pas. Ini contoh tulisan saya: (tempel 2 paragraf). Tiru panjang kalimat dan pilihan katanya, bukan isinya.'],
       ['Ada fakta yang meragukan', 'AI mengisi celah dengan tebakan.', 'Tandai setiap klaim yang tidak berasal dari bahan saya. Untuk masing-masing, tulis apa yang harus saya cek dan di mana.'],
       ['Mengubah bagian yang sudah bagus', 'Batas perubahan tidak jelas.', 'Ubah hanya paragraf 2. Salin bagian lain persis seperti semula, lalu sebutkan apa yang kamu ubah.'],
       ['Mengabaikan satu instruksi', 'Instruksinya terkubur atau bertabrakan dengan yang lain.', 'Kamu melewatkan syarat (syarat). Itu wajib karena (alasan). Perbaiki, dan beri tahu saya bila syarat itu bertentangan dengan syarat lain.'],
       ['Selalu setuju dengan saya', 'Pertanyaanmu sudah mengarahkan jawaban.', 'Bantah pendapat saya sekuat mungkin seolah kamu di pihak lawan. Setelah itu, sebutkan bagian mana yang tetap benar.'],
       ['Terlalu rumit', 'Tingkat pembacanya tidak disebut.', 'Jelaskan ulang untuk anak SMP dengan satu perumpamaan sehari-hari. Lalu beri satu contoh dengan angka.'],
       ['Berputar-putar setelah banyak koreksi', 'Riwayat penuh percobaan gagal yang ikut dibaca ulang.', 'Mulai obrolan baru. Tempel hasil terbaik sejauh ini, satu paragraf tujuan, dan daftar syarat yang sudah kamu pelajari.']]
      .map(([g, s, k]) => `<div class="teknik" style="padding:18px 0"><div><h3>${g}</h3><p>${s}</p></div>${kotakSalin(k, 'Katakan')}</div>`).join('')}
    </div>
  </section>
  <section class="pita lembut">
    <h2>Satu percakapan, tiga putaran</h2>
    <div class="petak">
      <div><h3>Putaran pertama</h3><p><strong>Kamu:</strong> Buat jadwal belajar untuk ujian matematika dua minggu lagi. Saya bisa 1 jam per hari.</p><p><strong>Hasil:</strong> 14 hari penuh, semua bab dibagi rata.</p><p><strong>Yang kurang:</strong> bab yang sudah dikuasai dapat waktu yang sama.</p></div>
      <div><h3>Putaran kedua</h3><p><strong>Kamu:</strong> Saya sudah kuat di aljabar, lemah di trigonometri dan peluang. Beri dua pertiga waktu untuk yang lemah.</p><p><strong>Hasil:</strong> porsinya pas, tetapi hanya berisi “baca bab 4”.</p><p><strong>Yang kurang:</strong> tidak ada latihan.</p></div>
      <div><h3>Putaran ketiga</h3><p><strong>Kamu:</strong> Ubah tiap sesi jadi 10 menit konsep, 40 menit soal, 10 menit catat kesalahan. Sisakan hari 7 dan 14 untuk simulasi.</p><p><strong>Hasil:</strong> jadwal siap dijalankan.</p><p><strong>Langkah cerdas:</strong> simpan ketiga pesan sebagai satu prompt untuk ujian berikutnya.</p></div>
    </div>
  </section>
  <section class="pita gelap">
    <h2>Ubah obrolan yang berhasil jadi prompt tetap</h2>
    ${kotakSalin(`Hasil terakhir ini sudah tepat. Tulis satu prompt yang, bila saya kirim di obrolan baru, langsung menghasilkan mutu yang sama tanpa koreksi.

Masukkan semua syarat yang baru muncul di tengah percakapan. Beri tanda (ISI: …) pada bagian yang akan berubah setiap kali saya memakainya.`)}
  </section>`,
});
