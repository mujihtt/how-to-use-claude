{
  /* [yang terasa, lihat begini, langkah lima menit] */
  const SEBAB = [
    ['Tugasnya membosankan', 'Yang kamu hindari adalah rasa bosannya. Kabar baiknya, bosan lebih ringan setelah mulai.', 'Pasang alarm lima menit. Kerjakan bagian mana saja. Setelah berbunyi, kamu boleh berhenti.'],
    ['Takut hasilnya jelek', 'Selama belum dikerjakan, hasilnya belum bisa dinilai. Itu sebabnya menunda terasa aman.', 'Buat versi yang sengaja jelek. Beri judul “coretan”, dan jangan perlihatkan ke siapa pun.'],
    ['Bingung mulai dari mana', '“Cari klien” bukan langkah, melainkan proyek. Otakmu tidak tahu tangan harus berbuat apa.', 'Tulis satu gerakan yang bisa difoto. Contoh: membuka daftar kontak dan menulis tiga nama.'],
    ['Tenggatnya masih jauh', 'Hadiah yang jauh terasa kecil, dan ponsel ada di tangan sekarang.', 'Kirim pesan ke satu orang: “Besok jam 7 malam aku kirim bagian pertamanya.”'],
    ['Terlalu lelah', 'Mungkin ini bukan menunda. Orang yang kurang tidur perlu istirahat, bukan dimarahi.', 'Tentukan jam mulai besok, siapkan alatnya, lalu tidur.'],
  ];
  const KOLOM = [['tugas', 'Yang terus kutunda', 'menawarkan jasa ke warung dekat rumah'], ['kapan', 'Kalau (waktu, tempat, atau kejadian)', 'selesai sarapan dan masih duduk di meja makan'], ['langkah', 'Maka aku akan (gerakan pertama)', 'mengirim satu pesan ke Bu Rina'], ['ganggu', 'Yang biasanya mengganggu', 'aku membuka TikTok'], ['balas', 'Kalau itu terjadi, aku akan', 'menaruh ponsel di kamar dan menulis pesannya di kertas']];
  const susun = v => { const x = k => (v[k] || '').trim() || KOLOM.find(r => r[0] === k)[2]; return `Yang kukerjakan: ${x('tugas')}\n\nKalau ${x('kapan')},\nmaka aku akan ${x('langkah')}.\n\nKalau ${x('ganggu')},\nmaka aku akan ${x('balas')}.`; };
  const batang = (n, v, g = '') => `<div class="b"><span>${n}</span><i style="width:${v}%;${g}"></i><b>${v}%</b></div>`;
  bab({
    id: 'menunda', nama: 'Kenapa aku menunda?',
    html: () => pintu('Menunda sering kali bukan soal malas', 'Biasanya kita menghindari rasa tidak enak yang menempel pada tugasnya. Pilih yang paling mirip.',
      `<div class="kertas">${barisPilih('s', SEBAB.map(r => r[0]), 'Alasan menunda')}<div aria-live="polite" style="min-height:220px;margin-top:18px"><p id="t-lihat" style="font:600 20px/1.5 var(--judul)"></p><p style="margin-top:16px"><strong>Lima menit pertama:</strong> <span id="t-coba"></span></p></div></div>`) + `
    <section class="pita"><h2>Susun rencana kalau-maka</h2><p>Niat berkata “aku mau”. Rencana ini menentukan kapan tanganmu bergerak. Isi dengan kata-katamu, dan contohnya akan terganti.</p><div class="dua" style="margin-top:20px"><div style="display:grid;gap:14px">${KOLOM.map(([k, l, c]) => `<div><label for="t-${k}">${l}</label><input type="text" id="t-${k}" data-t="${k}" maxlength="140" autocomplete="off" placeholder="${c}"></div>`).join('')}</div>
      <div class="kotak baik" style="align-self:start"><strong>Rencanamu</strong><pre id="t-hasil" aria-live="polite"></pre><button type="button" class="salin">Salin</button></div></div><p class="kecil" style="margin-top:14px">Tersimpan di browser ini saja.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Kenapa menyebut waktu dan tempat</h2><p>Dalam sebuah percobaan, peserta diminta menulis laporan tentang malam Natal, paling lambat dua hari setelahnya. Separuh diminta menentukan dulu kapan dan di mana mereka akan menulis.</p>${rujuk('psinatal')}</div><div aria-label="Peserta yang menyelesaikan laporan">${batang('Menentukan waktu dan tempat', 71, 'background:var(--kuning)')}${batang('Tidak diminta menentukan', 32)}<p style="margin-top:18px">Jangan berharap sebesar itu setiap kali. Gabungan 94 studi menemukan pengaruh sedang sampai besar, tetapi gabungan 21 studi yang lebih baru, dengan tambahan latihan membayangkan hambatan, menemukan pengaruh kecil sampai sedang. Penulisnya mengingatkan bahwa pengaruh aslinya bisa lebih kecil lagi, karena studi yang gagal jarang terbit.</p>${rujuk('psirencana', 'psirencana2')}</div></div></section>
    <section class="pita"><h2>Tiga hal yang kata penelitian ikut berperan</h2><div class="petak tiga">
      <div><h3>Suasana hati</h3><p>Dua peneliti menjelaskan menunda sebagai cara cepat memperbaiki perasaan. Leganya sekarang, tagihannya untuk dirimu yang besok.</p>${rujuk('psisuasana')}</div>
      <div><h3>Tugas dan jaraknya</h3><p>Tugas yang tidak menyenangkan, hasil yang masih jauh, kurang yakin mampu, dan mudah tergoda berkaitan kuat dengan menunda.</p>${rujuk('psisebab')}</div>
      <div><h3>Cara menghukum diri</h3><p>Di antara 134 mahasiswa, mereka yang banyak menunda ujian pertama lalu memaafkan diri lebih sedikit menunda ujian berikutnya. Saran kitab ini: maafkan dirimu, lalu ubah satu hal pada caranya.</p>${rujuk('psimaaf')}</div></div></section>
    <section class="pita lembut"><h2>Rencana yang lemah, lalu diperbaiki</h2>${tabelIsi(['Tugas', 'Masih lemah', 'Bisa dikerjakan'], [['Mencari klien', 'Minggu ini aku harus lebih rajin', 'Kalau kopi pagiku sudah jadi, maka aku mengirim satu pesan penawaran sebelum meminumnya'], ['Membuat konten', 'Kalau sempat, aku merekam', 'Kalau anak sudah tidur, maka aku merekam satu video 30 detik di dapur'], ['Mencatat keuangan', 'Mulai sekarang semua dicatat', 'Kalau aku menutup warung, maka aku memotret isi buku kas'], ['Belajar', 'Aku mau belajar desain', 'Kalau sudah duduk di kereta, maka aku membuka satu pelajaran']])}</section>
    <section class="pita"><h2>Prompt: bantu aku mulai</h2>${kotakSalin(`Aku menunda tugas ini: [tugas]. Tenggatnya: [tanggal].
Yang terasa saat memikirkannya: [bosan, takut, bingung, atau lelah].
Waktu yang benar-benar kupunya hari ini: [menit].

1. Tanyakan satu hal yang paling membuatku macet. Tunggu jawabanku
2. Pecah menjadi langkah pertama yang selesai dalam lima menit dan bisa dilihat hasilnya
3. Tulis satu rencana “Kalau [waktu atau kejadian], maka aku [gerakan]”
4. Tulis satu rencana cadangan untuk gangguan yang paling mungkin
5. Berhenti di situ. Jangan membuat jadwal seminggu, dan jangan memberi kata-kata motivasi`)}</section>
    <section class="pita gelap"><h2>Pilih satu tugas, untuk hari ini</h2><p>Satu rencana yang dikerjakan lebih berguna daripada sepuluh yang rapi. Kalau tugasnya harus diulang setiap hari, lanjutkan ke <a href="#kebiasaan">Kebiasaan yang bertahan</a>.</p><p style="margin-top:14px">Kalau hampir semua hal terasa berat selama berminggu-minggu, termasuk yang dulu kamu sukai, itu bukan urusan rencana. Bicarakan dengan dokter puskesmas atau psikolog.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {s: 0, v: {}, ...ambil('menunda', {})};
      const sebab = () => { const r = SEBAB[d.s] || SEBAB[0]; $('#t-lihat').textContent = r[1]; $('#t-coba').textContent = r[2]; tandaiPilih(akar, 's', d.s); };
      const hasil = () => { $('#t-hasil').textContent = susun(d.v); };
      akar.oninput = e => { const k = e.target.dataset.t; if (k) { d.v[k] = e.target.value; simpan('menunda', d); hasil(); } };
      akar.onclick = e => { const s = e.target.dataset.s; if (s) { d.s = +s; simpan('menunda', d); sebab(); } };
      KOLOM.forEach(([k]) => { $('#t-' + k).value = d.v[k] || ''; });
      sebab(); hasil();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
