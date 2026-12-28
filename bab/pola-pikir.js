{
  /* [yang terasa, lihat begini, langkah kecil] */
  const RASA = [
    ['Aku tertinggal', 'Alatnya berganti terus, jadi hampir semua orang sedang belajar lagi. Kamu tidak perlu mengikuti semuanya. Kamu perlu satu pekerjaan yang ingin kamu bereskan.', 'Pilih satu tugas yang berulang minggu ini. Pakai satu alat untuk tugas itu saja.'],
    ['Aku tidak bisa mengingat semuanya', 'Memang tidak perlu. Catatan dan AI bisa menyimpan rinciannya. Yang perlu ada di kepalamu adalah apa yang kamu mau, dan cara tahu hasilnya bagus.', 'Setelah belajar, tutup halamannya. Ceritakan satu hal yang kamu ingat dengan kata-katamu.'],
    ['Aku akan digantikan', 'Sebagian tugas memang akan diambil alih, dan tidak ada yang bisa memastikan yang mana atau kapan. Yang bisa kamu kerjakan sekarang: tahu bagian mana dari pekerjaanmu yang bergantung pada penilaianmu.', 'Tulis tugasmu seminggu. Tandai yang hasilnya berubah kalau orangnya bukan kamu.'],
    ['AI lebih pintar dariku', 'Ia tahu banyak hal, tetapi tidak tahu keadaanmu, dan bisa salah dengan nada yakin. Tahu banyak dan memutuskan dengan baik adalah dua hal berbeda.', 'Tanyakan sesuatu yang benar-benar kamu kuasai. Lihat di mana jawabannya meleset.'],
    ['Pakai AI itu curang', 'Tergantung janjinya. Curang kalau aturannya melarang, atau kalau kamu mengaku mengerjakan sendiri padahal tidak. Selain itu, ia alat.', 'Tanya dirimu: tenangkah aku kalau orang tahu cara membuatnya?'],
    ['Biar AI saja semuanya', 'Cepat hari ini. Tetapi kalau kamu tidak bisa menilai hasilnya, kamu tidak akan tahu kapan ia salah.', 'Pilih satu kemampuan yang tetap kamu latih tanpa AI.'],
  ];
  const TANYA = [['mau', 'Kamu ingin bisa melakukannya sendiri?'], ['cek', 'Kamu bisa menilai hasilnya benar atau salah?'], ['berat', 'Kalau salah, akibatnya berat?']];
  const putusan = v => TANYA.some(([k]) => v[k] == null) ? ['Jawab tiga pertanyaannya', 'Sarannya muncul di sini.']
    : v.berat && !v.cek ? ['Jangan serahkan keputusannya', `Tanyakan kepada orang yang paham. AI boleh membantumu menyusun pertanyaan untuknya.${v.mau ? ' Sambil itu, berlatihlah dengan contoh yang tidak dipakai sungguhan.' : ''}`]
    : v.mau ? ['Kerjakan sendiri dulu, lalu minta dikritik', `Hasil pertamamu boleh jelek. Minta AI menunjukkan satu kelemahan, bukan menulis ulang.${v.berat ? ' Periksa semuanya sebelum dipakai.' : ''}`]
    : v.berat ? ['Serahkan, lalu periksa semuanya', 'Sisihkan waktu memeriksa sebelum mulai. Kalau waktunya tidak ada, tugas ini belum siap diserahkan.']
    : v.cek ? ['Serahkan saja', 'Tidak semua hal harus menjadi latihan. Pakai waktunya untuk yang ingin kamu kuasai.']
    : ['Pakai sebagai titik awal', 'Cukup untuk mencari gambaran. Kalau nanti menjadi penting, periksa ke sumber lain.'];
  const batangIngat = (nama, x) => `<p class="kecil" style="margin-top:16px">${nama}</p>${x.map(([n, v, g]) => `<div class="b"><span>${n}</span><i style="width:${v}%;${g || ''}"></i><b>${v}%</b></div>`).join('')}`;
  bab({
    id: 'pola-pikir', nama: 'Pola pikir di zaman AI',
    html: () => pintu('Titipkan pekerjaannya, jangan titipkan penilaianmu', 'Pilih yang paling dekat dengan perasaanmu hari ini.',
      `<div class="kertas">${barisPilih('w', RASA.map(r => r[0]), 'Yang terasa')}<div aria-live="polite" style="min-height:270px;margin-top:18px"><p id="w-lihat" style="font:600 20px/1.5 var(--judul)"></p><p style="margin-top:16px"><strong>Coba hari ini:</strong> <span id="w-coba"></span></p></div></div>`) + `
    <section class="pita"><h2>Serahkan, atau latih sendiri?</h2><p>Pikirkan satu tugas nyata, lalu jawab.</p><div class="dua" style="margin-top:20px"><div><label for="w-tugas">Tugasnya</label><input type="text" id="w-tugas" maxlength="120" autocomplete="off" placeholder="Menulis cerita untuk konten">${TANYA.map(([k, t]) => `<div style="margin-top:16px"><p id="w-l-${k}" style="font-weight:600">${t}</p><div class="baris" role="group" aria-labelledby="w-l-${k}" style="margin-top:8px"><button type="button" class="t" data-q="${k}" data-n="1">Ya</button><button type="button" class="t" data-q="${k}" data-n="0">Tidak</button></div></div>`).join('')}</div>
      <div class="kotak baik" style="align-self:start;min-height:190px" aria-live="polite"><p class="kecil" id="w-nama" style="color:inherit"></p><h3 id="w-putus" style="font-size:24px;margin:4px 0 10px"></h3><p id="w-alasan"></p></div></div><p class="kecil" style="margin-top:14px">Tersimpan di browser ini saja. Sarannya pegangan penyusun, bukan aturan.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Lupa itu wajar. Cara belajarnya bisa diubah</h2><p>Dalam sebuah penelitian, mahasiswa membaca satu bacaan. Sebagian terus membaca ulang. Sebagian lagi menutup bacaannya dan menulis yang mereka ingat.</p><p style="margin-top:12px">Lima menit kemudian, yang membaca ulang sedikit lebih unggul. Seminggu kemudian terbalik. Padahal yang membaca ulang terlalu yakin dengan ingatannya.</p>${rujuk('polaingat')}</div><div aria-label="Isi bacaan yang diingat">${batangIngat('Diingat setelah 5 menit', [['Membaca ulang', 81], ['Menulis yang diingat', 75, 'background:var(--kuning)']])}${batangIngat('Diingat setelah 1 minggu', [['Membaca ulang', 40], ['Menulis yang diingat', 61, 'background:var(--kuning)']])}<p style="margin-top:18px">Jadi kalau materi sulit menempel, kurangi membaca. Tutup, ceritakan, lalu pakai sekali.</p></div></div></section>
    <section class="pita"><h2>Yang dipegang, yang dititipkan</h2>${tabelIsi(['Hal', 'Pegang sendiri', 'Boleh dititipkan'], [['Menulis', 'Apa yang ingin kamu sampaikan', 'Merapikan ejaan dan susunan'], ['Belajar', 'Mencoba, salah, mencoba lagi', 'Petunjuk, contoh, dan soal latihan'], ['Memutuskan', 'Apa yang penting, dan siapa yang terkena', 'Daftar pilihan dan risikonya'], ['Bercerita', 'Kejadian dan rasanya', 'Pertanyaan yang memancing detail'], ['Mengingat', 'Prinsip yang sering dipakai', 'Rincian, daftar, dan tanggal']])}</section>
    <section class="pita lembut"><h2>Dua peringatan dari penelitian</h2><div class="dua"><div><h3>Bantuan bisa menutupi yang belum dikuasai</h3><p>Hampir seribu siswa SMA di Turki berlatih matematika. Yang memakai AI tanpa batas 48% lebih baik saat latihan. Saat ujian tanpa AI, nilainya 17% lebih rendah daripada yang tidak pernah memakainya.</p><p style="margin-top:12px">Kelompok yang hanya diberi petunjuk nilainya kurang lebih sama dengan yang tanpa AI. Cara memakainya ikut menentukan.</p>${rujuk('ceritatongkat')}</div><div><h3>Makin percaya AI, makin jarang memeriksa</h3><p>Dalam survei terhadap 319 pekerja, kepercayaan yang tinggi pada AI berkaitan dengan lebih sedikit berpikir kritis. Percaya pada kemampuan sendiri berkaitan dengan lebih banyak.</p><p style="margin-top:12px">Ini laporan para pekerja sendiri dan hanya hubungan, bukan bukti sebab-akibat.</p>${rujuk('polakritis')}</div></div></section>
    <section class="pita"><h2>Satu putaran, setiap kali memakai AI</h2>${alirIsi([['Tebak dulu', 'Tulis jawabanmu dalam satu kalimat, walaupun ragu.'], ['Tanya', 'Beri keadaanmu, bukan hanya pertanyaannya.'], ['Bantah', 'Minta alasan kenapa jawabannya bisa salah.'], ['Putuskan', 'Sebut alasannya dengan kata-katamu. Kalau tidak bisa, kamu belum paham.'], ['Simpan satu', 'Catat satu hal yang mengubah tebakanmu.']])}</section>
    <section class="pita lembut"><h2>Prompt: teman berpikir, bukan pengganti</h2>${kotakSalin(`Aku sedang memikirkan ini: [masalah atau keputusan].
Tebakanku: [satu atau dua kalimat].
Yang kutahu: [fakta]. Yang belum kutahu: [hal yang membuat ragu].

Jangan langsung memberi jawaban akhir.
1. Tanyakan dua hal yang paling bisa mengubah tebakanku. Tunggu jawabanku
2. Sebutkan alasan terkuat kenapa aku bisa salah
3. Bedakan mana yang fakta, mana yang dugaanmu, dan mana yang harus kuperiksa sendiri
4. Beri petunjuk secukupnya supaya aku bisa memutuskan
5. Terakhir, minta aku menjelaskan keputusanku. Tunjukkan bagian yang belum masuk akal, tanpa memuji`)}</section>
    <section class="pita gelap"><h2>Kalau hanya satu yang kamu bawa pulang</h2><p>Sebelum bertanya ke AI, tulis dulu tebakanmu. Satu kalimat, setiap kali, selama seminggu.</p><p style="margin-top:14px">Untuk memilih tugas yang layak diserahkan, buka <a href="#pilah">Pilih tugas untuk AI</a>. Untuk bercerita tanpa kehilangan suaramu, buka <a href="#cerita-ai">Bercerita dengan bantuan AI</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {r: 0, t: '', v: {}, ...ambil('pola-pikir', {})};
      const catat = () => simpan('pola-pikir', d);
      const rasa = () => { const r = RASA[d.r] || RASA[0]; $('#w-lihat').textContent = r[1]; $('#w-coba').textContent = r[2]; tandaiPilih(akar, 'w', d.r); };
      const nilai = () => { const [a, b] = putusan(d.v); $('#w-nama').textContent = d.t.trim() || 'Tugasmu'; $('#w-putus').textContent = a; $('#w-alasan').textContent = b; akar.querySelectorAll('[data-q]').forEach(x => x.setAttribute('aria-pressed', d.v[x.dataset.q] === +x.dataset.n)); };
      akar.oninput = e => { if (e.target.id === 'w-tugas') { d.t = e.target.value; catat(); nilai(); } };
      akar.onclick = e => { const x = e.target.dataset; if (x.w) { d.r = +x.w; catat(); rasa(); } if (x.q) { d.v[x.q] = +x.n; catat(); nilai(); } };
      $('#w-tugas').value = d.t; rasa(); nilai();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
