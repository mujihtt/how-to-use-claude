{
  const PENUTUP = [
    ['Tertutup', 'Ia menyerahkan seragamnya, menyalami semua orang, lalu pulang naik kereta pukul lima. Untuk pertama kalinya ia tidak memeriksa jam.', 'Lega. Pertanyaannya terjawab.', 'Obrolan, dongeng, dan konten yang mengajak orang melakukan sesuatu.'],
    ['Terbuka', 'Besok paginya, pukul enam kurang lima, pagar stasiun berderit.', 'Menggantung, tetapi tidak curang. Kita bisa menebak siapa yang datang.', 'Cerita pendek dan cerita bersambung. Beri cukup petunjuk untuk menebak.'],
    ['Berbalik', 'Masinis kereta pukul lima menghampirinya. “Jadi siapa yang sekarang memajukan jamnya lima menit, Pak? Kami semua sudah terbiasa.”', 'Kaget, lalu ingin membaca ulang.', 'Cerita lucu dan misteri. Di sini petunjuknya sudah ada: hampir tidak ada yang ketinggalan kereta.'],
    ['Kembali ke awal', 'Paginya ia bangun pukul lima. Ia memasukkan kunci itu ke jam dapur yang sudah bertahun-tahun mati, lalu memutarnya.', 'Utuh. Perbuatannya sama, artinya sudah berbeda.', 'Pidato, presentasi, dan video. Penonton merasa ceritanya dijahit rapi.'],
    ['Satu gambar', 'Di tempat jam yang lama ada lingkaran putih di dinding. Catnya belum pernah kena matahari.', 'Sunyi. Tidak ada yang dijelaskan.', 'Cerita haru dan esai. Pilih gambar yang bisa difoto.'],
  ];
  const LEMAH = [['Ternyata hanya mimpi', 'Semua yang sudah dirasakan pembaca dibatalkan.'], ['“Jadi, pesannya adalah”', 'Ceritanya sudah bicara. Sekarang ia menguliahi.'], ['Kebetulan yang menyelamatkan', 'Kebetulan boleh memulai masalah, tidak boleh menyelesaikannya.'], ['Semuanya dijelaskan', 'Sisakan satu hal untuk dipikirkan di jalan pulang.'], ['“Sejak saat itu aku berubah”', 'Perlihatkan satu tindakan yang dulu tidak akan ia lakukan.'], ['Berhenti karena capek', 'Ceritanya tidak selesai, hanya terputus. Pertanyaan utamanya belum disentuh.']];
  const pecahAkhir = t => (t.trim().match(/[^.!?…]+[.!?…]+[”"’')]*\s*|[^.!?…]+$/g) || []).map(x => x.trim()).filter(Boolean);
  bab({
    id: 'cerita-akhir', nama: 'Akhir yang terasa',
    html: () => pintu('Cerita yang sama, lima kalimat terakhir', 'Pilih akhirnya, lalu perhatikan apa yang tersisa di kepalamu.',
      `<div class="kertas"><p>Selama tiga puluh tahun Pak Hadi memutar jam dinding stasiun setiap pagi. Di kota itu hampir tidak ada orang yang ketinggalan kereta. Hari ini jamnya diganti dengan yang digital. Kepala stasiun memberinya kunci putar yang lama sebagai kenang-kenangan.</p><div style="margin-top:16px">${barisPilih('p', PENUTUP.map(p => p[0]), 'Akhir')}</div><div aria-live="polite" style="min-height:230px;margin-top:16px"><p id="z-1" style="font:600 20px/1.5 var(--judul)"></p><p style="margin-top:14px"><strong>Rasanya:</strong> <span id="z-2"></span></p><p style="margin-top:8px"><strong>Cocok untuk:</strong> <span id="z-3"></span></p></div></div>`) + `
    <section class="pita"><h2>Cari tempat berhentimu</h2><div class="dua"><div><label for="z-t">Tempel ceritamu</label><textarea id="z-t" rows="11" maxlength="20000" placeholder="Paling sedikit tiga kalimat"></textarea><p class="kecil" style="margin-top:8px">Tidak disimpan dan tidak dikirim ke mana pun.</p></div><div><p id="z-info" aria-live="polite"></p><p id="z-hasil" style="font-size:18px;margin-top:12px;overflow-wrap:anywhere"></p><div class="baris" style="margin-top:14px"><button type="button" class="t u" id="z-potong">Potong kalimat terakhir</button><button type="button" class="t" id="z-balik">Kembalikan</button></div><p class="kecil" style="margin-top:12px">Setelah setiap potongan, baca keras-keras. Berhentilah saat ceritanya mulai kehilangan arti, lalu kembalikan satu.</p></div></div></section>
    <section class="pita lembut"><h2>Enam akhir yang melemahkan</h2>${petakIsi(LEMAH)}</section>
    <section class="pita"><div class="dua"><div><h2>Akhir harus terasa pantas</h2><p>Akhir yang kuat mengejutkan sekaligus masuk akal. Cara membuatnya: setelah akhirnya ketemu, kembali ke awal dan tanam satu petunjuk kecil.</p><p style="margin-top:12px">Di cerita Pak Hadi, petunjuknya cuma satu kalimat tentang orang yang jarang ketinggalan kereta. Terbaca sebagai pujian, padahal bukti.</p></div><div><h2>Belum tahu akhirnya?</h2><ol><li>Apa yang tidak mungkin dilakukan tokohmu di paragraf pertama?</li><li>Buat ia melakukannya.</li><li>Berhenti tepat sesudahnya.</li></ol></div></div></section>
    <section class="pita lembut"><h2>Akhir untuk setiap tempat</h2>${tabelIsi(['Tempat', 'Akhiri dengan', 'Lalu'], [['Obrolan', 'Kalimat yang sudah kamu hafal', 'Diam. Biarkan orang lain menyambung.'], ['Video pendek', 'Gambar atau kalimat yang menjawab pembukanya', 'Potong. Ajakan cukup di layar atau caption.'], ['Presentasi', 'Kembali ke orang di awal cerita', 'Sebut satu permintaan yang jelas.'], ['Cerita pendek', 'Tindakan terakhir tokohnya', 'Jangan menambah paragraf suasana.']])}</section>
    <section class="pita"><h2>Prompt: cari akhir yang jujur</h2>${kotakSalin(`<cerita>
(tempel ceritamu, tanpa akhirnya)
</cerita>

Jangan menulis akhirnya. Bantu aku menemukannya:
1. Pertanyaan utama apa yang dibuka oleh ceritaku? Tulis satu
2. Kutip tiga detail yang sudah kutanam dan belum dipakai lagi
3. Sebutkan akhir yang paling mudah ditebak, supaya aku bisa menghindarinya
4. Ajukan tiga pertanyaan yang jawabannya bisa menjadi akhir. Setiap pertanyaan harus memakai salah satu detail dari nomor 2
5. Setelah aku menulis akhirnya, katakan apakah ia menjawab pertanyaan nomor 1, dan kalimat mana yang bisa dipotong`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Ambil satu cerita yang sudah selesai. Tulis tiga akhir lain: terbuka, kembali ke awal, dan satu gambar. Bacakan keempatnya ke satu orang. Tanyakan mana yang masih ia ingat besok.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let p = 0, potong = 0;
      const gambar = () => { [1, 2, 3].forEach(k => { $('#z-' + k).textContent = PENUTUP[p][k]; }); tandaiPilih(akar, 'p', p); };
      const uji = () => {
        const k = pecahAkhir($('#z-t').value), sisa = k.slice(0, k.length - potong);
        $('#z-potong').disabled = sisa.length < 3; $('#z-balik').disabled = !potong;
        $('#z-info').textContent = k.length < 3 ? 'Tiga kalimat terakhirmu akan muncul di sini.' : potong ? `${potong} kalimat dipotong. Sekarang ceritamu berakhir di sini:` : 'Tiga kalimat terakhirmu:';
        $('#z-hasil').textContent = k.length < 3 ? '' : (sisa.length > 3 ? '… ' : '') + sisa.slice(-3).join(' ');
      };
      akar.oninput = e => { if (e.target.id === 'z-t') { potong = 0; uji(); } };
      akar.onclick = e => { const b = e.target; if (b.dataset.p) { p = +b.dataset.p; gambar(); } if (b.id === 'z-potong') { potong++; uji(); } if (b.id === 'z-balik') { potong--; uji(); } };
      gambar(); uji();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
