{
  /* Tiga putaran: [ucapan nenek, [[pilihanmu, jawabannya, catatan]], nomor yang membuka cerita]. */
  const OBROLAN = [
    ['Dulu Nenek jualan kue keliling.', [['Wah, hebat ya, Nek.', 'Ah, biasa saja.', 'Pujian terdengar ramah, tetapi menutup pintu. Tidak ada yang bisa dilanjutkan.'], ['Berapa tahun, Nek?', 'Sebelas tahun.', 'Dapat angka, belum dapat cerita. Simpan pertanyaan seperti ini untuk nanti.'], ['Hari pertama jualan, apa yang terjadi?', 'Nenek tidak berani teriak. Dua jam keliling, kuenya masih utuh.', 'Kamu meminta satu hari, bukan sebelas tahun. Jawabannya langsung berupa kejadian.']], 2],
    ['Nenek tidak berani teriak. Dua jam keliling, kuenya masih utuh.', [['Harusnya teriak saja, Nek.', 'Iya, ya.', 'Nasihat datang lima puluh tahun terlambat. Ceritanya berhenti.'], ['Terus?', 'Terus Nenek duduk di depan bengkel, capek. Nenek makan kuenya satu.', 'Satu kata, lalu diam. Sering kali itu pertanyaan terbaik.'], ['Aku juga pernah malu waktu presentasi.', 'Oh, kapan itu?', 'Sekarang ceritanya tentang kamu. Simpan dulu, ceritakan setelah Nenek selesai.']], 1],
    ['Terus Nenek duduk di depan bengkel, capek. Nenek makan kuenya satu.', [['Bagaimana perasaan Nenek waktu itu?', 'Ya sedih.', 'Pertanyaan tentang perasaan sering dijawab satu kata. Tanyakan apa yang terjadi, perasaannya ikut keluar.'], ['Kuenya rasa apa?', 'Kelapa. Kemanisan.', 'Detail yang bagus untuk nanti. Tetapi masih ada orang yang belum kamu tanyakan.'], ['Ada yang melihat?', 'Ada. Tukang bengkelnya. Katanya, “Kok yang jual yang makan?” Ia beli semuanya. Itu kakekmu.', 'Kamu baru saja menemukan cerita yang mungkin belum pernah ditanyakan siapa pun.']], 2],
  ];
  bab({
    id: 'cerita-orang', nama: 'Cerita dari orang lain',
    html: () => pintu('Cerita terbaik sering keluar di pertanyaan kedua', 'Nenek baru mengucapkan satu kalimat. Apa yang kamu katakan?',
      `<div class="kertas"><p class="kecil" id="d-ke"></p><p style="margin-top:6px">Nenek:</p><p id="d-ucap" style="font:600 21px/1.45 var(--judul)"></p><div id="d-pilih" style="display:grid;gap:10px;margin-top:16px"></div><div id="d-balas" aria-live="polite" style="min-height:150px;margin-top:16px"></div><button type="button" class="t u" id="d-lanjut" hidden></button></div>`) + `
    <section class="pita"><h2>Pertanyaan yang membuka</h2>${tabelIsi(['Kamu ingin', 'Jangan', 'Coba'], [['Kejadian', 'Bagaimana masa kecil Bapak?', 'Hari apa di sekolah yang masih Bapak ingat?'], ['Alasan', 'Kenapa Ibu melakukan itu?', 'Apa yang Ibu pikirkan tepat sebelum itu?'], ['Detail', 'Rumahnya seperti apa?', 'Kalau pintunya dibuka, apa yang pertama terlihat?'], ['Orang lain', 'Siapa saja di sana?', 'Siapa yang pertama kali Bapak beri tahu?'], ['Yang belum diceritakan', 'Ada lagi?', 'Apa yang orang sering salah kira tentang kejadian itu?']])}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Mendengar lebih penting</h2><ul><li>Hitung sampai tiga setelah ia berhenti bicara. Sering ada lanjutannya.</li><li>Ulangi dua kata terakhirnya. “Di depan bengkel?”</li><li>Tanyakan satu hal pada satu waktu.</li><li>Jangan melengkapi kalimatnya.</li></ul><p style="margin-top:12px">Sebuah rangkaian penelitian menemukan orang yang lebih banyak bertanya, terutama pertanyaan lanjutan, lebih disukai lawan bicaranya.</p>${rujuk('orangtanya')}</div><div><h2>Siapa yang bisa kamu tanyai?</h2><ul><li>Orang tua dan kakek nenek, sebelum terlambat.</li><li>Orang yang paling lama bekerja di tempatmu.</li><li>Pelanggan yang kembali untuk ketiga kalinya.</li><li>Penjual yang kamu temui setiap hari dan tidak kamu tahu namanya.</li><li>Orang yang dulu berbeda pendapat denganmu.</li></ul></div></div></section>
    <section class="pita"><h2>Sebelum dan sesudah</h2>${alirIsi([['Minta izin merekam', '“Boleh kurekam supaya aku tidak salah ingat?” Kalau tidak boleh, catat.'], ['Sebut tujuannya', 'Untuk keluarga, untuk tulisan, atau untuk konten. Jangan berubah tanpa bertanya lagi.'], ['Bacakan hasilnya', 'Biarkan ia mengoreksi. Tanyakan apa yang tidak boleh masuk.'], ['Bagikan kembali', 'Beri ia salinannya. Ceritanya tetap miliknya.']])}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Kalau ceritanya berat</h2><p>Kalau ia menangis, berhentilah bertanya. Kamu bukan wartawan yang harus mendapat jawaban.</p><p style="margin-top:12px">“Mau berhenti dulu?” sudah cukup. Jangan memancing kejadian yang menyakitkan demi cerita yang bagus.</p></div><div><h2>Kalau ingatannya berbeda</h2><p>Dua orang bisa mengingat hari yang sama dengan cara berlainan. Jangan memilihkan yang benar.</p><p style="margin-top:12px">Tulis dua-duanya. “Kata Ibu hujan. Kata Paman panas terik.” Perbedaan itu sendiri sudah cerita.</p></div></div></section>
    <section class="pita"><h2>Prompt: siapkan pertanyaan, rapikan catatan</h2>${kotakSalin(`Aku akan mengobrol dengan [siapa] tentang [topik]. Yang sudah kutahu: [dua atau tiga hal].

Bagian 1, sebelum mengobrol:
Buat delapan pertanyaan yang jawabannya berupa kejadian, bukan pendapat. Bahasa sehari-hari, satu kalimat, satu hal. Urutkan dari yang ringan.

Bagian 2, setelah kutempel catatanku:
- Kelompokkan catatanku menjadi beberapa kejadian
- Kutip ucapannya persis seperti yang kutulis. Jangan memperhalus dan jangan melengkapi
- Tandai [TANYA LAGI] di bagian yang belum jelas
- Tunjukkan satu kejadian yang paling layak menjadi cerita, dan alasannya
- Jangan menebak perasaan atau alasannya`)}<p class="kecil" style="margin-top:12px">Samarkan nama dan alamat sebelum menempelkannya ke layanan AI.</p></section>
    <section class="pita gelap"><h2>Coba hari ini</h2><p>Telepon satu orang yang lebih tua. Tanyakan, “Hari pertama kerja dulu bagaimana?” Lalu katakan “terus?” paling sedikit dua kali. Tulis satu kalimat yang paling kamu ingat di <a href="#cerita-ide">catatan idemu</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let k = 0, p = -1;
      const gambar = () => {
        const [ucap, pilih, buka] = OBROLAN[k], habis = k === OBROLAN.length - 1;
        $('#d-ke').textContent = `Giliran ${k + 1} dari ${OBROLAN.length}`; $('#d-ucap').textContent = `“${ucap}”`;
        $('#d-pilih').innerHTML = pilih.map((x, i) => `<button type="button" class="t" data-p="${i}" aria-pressed="${p === i}" style="text-align:left;line-height:1.45">“${x[0]}”</button>`).join('');
        $('#d-balas').innerHTML = p < 0 ? '' : `<p style="font-weight:600">“${pilih[p][1]}”</p><p style="margin-top:10px">${pilih[p][2]}</p>`;
        $('#d-lanjut').hidden = p !== buka; $('#d-lanjut').textContent = habis ? 'Ulangi dari awal' : 'Lanjutkan obrolan';
      };
      akar.onclick = e => { const b = e.target; if (b.dataset.p) { p = +b.dataset.p; gambar(); $(`[data-p="${p}"]`).focus({preventScroll: true}); } if (b.id === 'd-lanjut') { k = (k + 1) % OBROLAN.length; p = -1; gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
