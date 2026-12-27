{
  const SOAL = [
    ['Kenapa prompt “buatkan caption” menghasilkan tulisan yang biasa saja?', ['AI kurang pintar', 'Terlalu banyak lanjutan yang sama-sama masuk akal', 'Promptnya kurang sopan'], 1, 'Tanpa konteks, AI jatuh ke lanjutan yang paling lazim.'],
    ['Apa itu token?', ['Selalu satu kata utuh', 'Satu huruf', 'Potongan teks, bisa kata atau penggalannya'], 2, 'Karena berupa potongan, menghitung huruf jadi sulit bagi AI.'],
    ['Kamu memakai obrolan yang sama untuk 60 pesan. Apa akibatnya?', ['Setiap pesan baru membawa riwayat yang makin panjang', 'AI menjadi makin pintar permanen', 'Tidak ada pengaruh'], 0, 'Riwayat ikut dibaca lagi. Saat ganti topik, mulai obrolan baru.'],
    ['Kontrak 30 halaman akan kamu tanyakan. Susunan terbaik?', ['Pertanyaan dulu, kontrak di bawah', 'Kontrak dulu, pertanyaan di akhir', 'Tidak ada bedanya'], 1, 'Bahan panjang di atas, pertanyaan di bawah.'],
    ['Cara paling andal menunjukkan nada tulisan yang kamu mau?', ['Menulis “buat yang keren”', 'Memberi beberapa contoh nyata', 'Memakai huruf kapital'], 1, 'Contoh membawa irama dan pilihan kata yang sulit dijelaskan.'],
    ['AI memberi kutipan buku lengkap dengan halamannya. Langkahmu?', ['Langsung pakai, karena detail', 'Tanya “yakin?”', 'Buka sumber aslinya'], 2, 'Detail yang meyakinkan pun bisa hasil tebakan. “Yakin?” bukan pemeriksaan.'],
    ['Mana tolok ukur yang paling berguna?', ['“Harus berkualitas”', '“Setiap angka sama dengan yang ada di tabel”', '“Kerjakan sebaik mungkin”'], 1, 'Syarat harus bisa dicek, oleh kamu maupun AI.'],
    ['Lima koreksi sudah kamu kirim dan hasilnya makin kacau. Apa yang sebaiknya dilakukan?', ['Kirim koreksi keenam', 'Mulai obrolan baru dengan hasil terbaik dan syarat yang lengkap', 'Ulangi prompt pertama'], 1, 'Riwayat penuh percobaan gagal ikut memengaruhi jawaban berikutnya.'],
    ['Cara apa yang terbukti membantu saat menanyakan dokumen panjang?', ['Mengancam AI', 'Menaruh pertanyaan setelah dokumen', 'Menulis “kamu pakar dunia”'], 1, 'Ancaman tidak menaikkan akurasi secara berarti, dan peran pakar tidak konsisten.'],
    ['Tugas mana yang paling layak diserahkan ke AI?', ['Sering, membosankan, dan mudah dicek', 'Jarang, penting, dan sulit dicek', 'Keputusan medis'], 0, 'Hitung juga waktu untuk memeriksa. Kalau pemeriksaannya lama, untungnya hilang.'],
    ['Kamu selalu menempel aturan toko yang sama di tiap obrolan. Solusinya?', ['Obrolan yang tidak pernah diganti', 'Menyimpannya di Project', 'Menghafalnya'], 1, 'Project menyimpan pengetahuan latar. Skill menyimpan cara kerja.'],
    ['Promptmu berhasil sekali. Langkah berikutnya?', ['Langsung pakai untuk 500 data', 'Uji pada beberapa kasus, termasuk yang aneh', 'Buat lebih panjang'], 1, 'Satu keberhasilan bisa kebetulan. Lima kasus berbeda lebih jujur.'],
  ];
  bab({
    id: 'kuis', nama: 'Kuis dan latihan',
    html: () => pintu('Dua belas pertanyaan untuk menguji pemahamanmu', 'Penjelasannya muncul begitu kamu menjawab. Jawabanmu tersimpan di peramban ini.',
      `<div class="kertas"><span class="angka" id="k-skor" style="font-size:clamp(48px,8vw,84px)"></span><p id="k-ket" style="font-size:18px;margin-top:10px"></p><button type="button" class="t" id="k-ulang" style="margin-top:14px">Ulangi kuis</button></div>`) + `
    <section class="pita"><div class="dua" id="k-soal"></div></section>
    <section class="pita gelap">
      <h2>Latihan tujuh hari, sepuluh menit per hari</h2>
      <ol class="alir">
        ${[['Hari 1', 'Ambil satu prompt lamamu. Tambahkan konteks dan format, lalu bandingkan hasilnya.'],
           ['Hari 2', 'Beri 3 contoh tulisanmu sendiri dan minta AI meniru gayanya.'],
           ['Hari 3', 'Tempel satu dokumen. Minta ringkasan yang setiap poinnya disertai kutipan.'],
           ['Hari 4', 'Minta AI mengajukan 5 pertanyaan sebelum mengerjakan tugasmu.'],
           ['Hari 5', 'Pecah satu pekerjaan besar menjadi tiga tahap dan periksa tiap tahapnya.'],
           ['Hari 6', 'Minta AI membantah rencanamu. Ubah satu hal berdasarkan kritiknya.'],
           ['Hari 7', 'Simpan prompt terbaikmu minggu ini sebagai templat, lengkap dengan bagian (ISI: …).']]
          .map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('')}
      </ol>
    </section>`,

    mulai(akar) {
      let jwb = ambil('kuis', {});
      const $ = s => akar.querySelector(s);
      const gambar = () => {
        const isi = Object.entries(jwb), benar = isi.filter(([i, j]) => SOAL[i]?.[2] === j).length;
        $('#k-skor').textContent = `${benar} dari ${SOAL.length}`;
        $('#k-ket').textContent = !isi.length ? 'Belum ada jawaban. Mulai dari pertanyaan pertama.'
          : isi.length < SOAL.length ? `Benar sejauh ini. Sisa ${SOAL.length - isi.length} pertanyaan.`
          : benar >= 10 ? 'Kamu sudah siap. Lanjutkan dengan latihan tujuh hari.' : 'Baca penjelasan pada soal yang meleset, lalu coba lagi.';
        $('#k-soal').innerHTML = SOAL.map(([q, o, b, p], i) => {
          const j = jwb[i], sudah = j !== undefined;
          return `<div><h3>${q}</h3><div style="display:grid;gap:8px;margin:12px 0">${o.map((x, n) =>
            `<button type="button" class="t" data-q="${i}" data-o="${n}" ${sudah ? 'disabled' : ''} style="text-align:left;${sudah && n === b ? 'opacity:1;background:var(--kuning);color:#2a0d24;border-color:#2a0d24' : sudah && n === j ? 'opacity:1;text-decoration:line-through' : ''}">${x}</button>`).join('')}</div>${
            sudah ? `<p><strong>${j === b ? 'Benar.' : 'Belum tepat.'}</strong> ${p}</p>` : ''}</div>`;
        }).join('');
        simpan('kuis', jwb);
      };
      akar.onclick = e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.id === 'k-ulang') { jwb = {}; gambar(); }
        else if (t.dataset.q) { jwb[t.dataset.q] = +t.dataset.o; gambar(); $(`[data-q="${+t.dataset.q + 1}"]:not(:disabled)`)?.focus({preventScroll: true}); }
      };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
