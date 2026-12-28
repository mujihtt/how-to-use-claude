{
  const PILIH = ['Boleh', 'Ada syaratnya', 'Dilarang'];
  /* [keadaan, jawaban, alasan, sumber] */
  const KASUS_ABU = [
    ['Video produk buatan AI. Warna, ukuran, dan bentuknya sama dengan barang asli, dan diberi label AI.', 1, 'Boleh selama gambarnya cocok dengan barang asli dan tidak memalsukan hasil pemakaian. Tidak memberi tahu bahwa itu AI bisa mengurangi sampai 20 poin.', ['kontenai', 'chr']],
    ['Dokter buatan AI menjelaskan suplemen. Di pojoknya tertulis “dibuat dengan AI”.', 2, 'Sosok berwibawa buatan AI dilarang. Label tidak mengubah yang dilarang menjadi boleh.', ['kontenai']],
    ['Video lamamu pernah ramai. Kamu mengunggahnya lagi tanpa perubahan.', 2, 'Milikmu sendiri pun tetap dihitung tidak asli kalau diunggah ulang. Rekam lagi dengan sudut dan naskah baru.', ['tidakasli']],
    ['Kamu berduet dengan video orang, wajahmu terlihat, dan kamu memberi pendapat baru tentang barangnya.', 1, 'Duet diterima kalau ada promosi atau pendapat baru darimu. Muncul di kamera disarankan. Hak cipta pemilik video tetap berlaku.', ['tidakasli']],
    ['Di video TikTok Shop kamu berkata, “Lebih murah lewat tautan di bio.”', 2, 'Ini pengalihan trafik, sampai 20 poin per konten.', ['trafik', 'chr']],
    ['Kamu capek saat live, jadi memutar rekaman 10 menit sambil makan.', 2, 'Rekaman di dalam live dilarang, begitu juga narasi dengan suara AI.', ['tidakasli']],
    ['Kamu membandingkan dua blender dengan uji yang sama dan memperlihatkan hasilnya.', 1, 'Perbandingan harus faktual, netral, dan punya bukti. Menjelekkan merek lain dilarang.', ['sesat']],
    ['Kamu menguji serum selama dua minggu dan memakai filter wajah supaya videonya lebih enak dilihat.', 2, 'Filter dan suntingan tidak boleh dipakai saat menunjukkan hasil pemakaian.', ['kontenai', 'sesat']],
    ['Penjual mengirim sampel gratis. Kamu menyebutnya di awal, lalu mengulas kekurangannya.', 0, 'Sampel tidak dilarang. Menyebutkannya membuat penonton bisa menilai sendiri.', ['iklan']],
    ['Kamu membeli barang lewat tautanmu sendiri.', 1, 'Tergantung program. Di program langsung Shopee, pembelian ini disebut tidak mendapat komisi, tetapi ada kampanye jaringan yang membolehkannya.', ['tidakvalid']],
  ];
  const LANGGAR = [['Video orang lain diunggah ulang', 40], ['Konten AI diakui buatan manusia', 40], ['Barang tiruan atau palsu', 40], ['Merek di video beda dengan keranjang', 40], ['Konten AI tidak diberi tahu', 20], ['Mengarahkan pembeli keluar', 20], ['Rekaman di dalam live', 20], ['Klaim hasil yang menyesatkan', 20], ['Harga yang menyesatkan', 20], ['Konten kurang bermutu', 10]];
  const akibat = s => s <= 0 ? 'Izin kreator dicabut permanen.' : s <= 50 ? 'Tidak bisa membuat video jualan, live, atau etalase selama 14 hari.' : s <= 100 ? 'Tidak bisa membuat video jualan, live, atau etalase selama 7 hari.' : s <= 150 ? 'Tidak bisa membuat video jualan, live, atau etalase selama 3 hari.' : s < 200 ? 'Belum ada pembatasan, tetapi statusmu “perlu dikembangkan”.' : 'Akun baru mulai dari sini. Belum ada masalah.';
  bab({
    id: 'afiliasi-abu', nama: 'Boleh atau dilarang?',
    html: () => pintu('Boleh, ada syaratnya, atau dilarang?', 'Kamu bisa kena sanksi tanpa berniat curang, hanya karena tidak tahu batasnya. Sepuluh keadaan ini dijawab dengan aturan tertulis.',
      `<div class="kertas"><h3>Tebakan benar</h3><span class="angka" id="z-nilai" aria-live="polite"></span><p id="z-ket" style="margin:8px 0 14px"></p><button type="button" class="t" id="z-ulang">Ulangi</button></div>`) + `
    <section class="pita">${KASUS_ABU.map(([n, j, k, s], i) => `<article data-z="${i}" style="border-top:2px solid var(--garis);padding:22px 0"><p style="font-size:19px;font-weight:600">${n}</p><div class="baris" style="margin-top:12px">${PILIH.map((x, a) => `<button type="button" class="t" data-pilih="${a}" aria-pressed="false">${x}</button>`).join('')}</div><div data-kunci tabindex="-1" hidden style="margin-top:14px"><span class="vonis ${j === 2 ? 'tidak' : 'ya'}">${PILIH[j]}</span><p style="margin-top:8px">${k}</p>${rujuk(...s)}</div></article>`).join('')}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Berapa kali salah sampai akun habis?</h2><p>Di TikTok Shop, akun baru mulai dengan 200 poin. Tekan pelanggaran untuk melihat akibatnya kalau dihitung dengan pengurangan terbesar.</p><div style="display:grid;gap:8px;margin-top:16px">${LANGGAR.map(([n, x], i) => `<button type="button" class="t" data-langgar="${i}" style="display:flex;justify-content:space-between;gap:14px;text-align:left"><span>${n}</span><span>−${x}</span></button>`).join('')}</div></div>
      <div aria-live="polite"><h3>Sisa poin</h3><span class="angka" id="z-poin" style="font-size:clamp(48px,7vw,84px)"></span><div class="b lebar" style="margin-top:10px"><i id="z-batang"></i></div><p id="z-akibat" style="margin-top:12px;font-weight:600"></p><p id="z-riwayat"></p><button type="button" class="t" id="z-bersih">Mulai lagi dari 200</button>
        <p class="kecil" style="margin-top:18px">Angkanya pengurangan paling banyak per konten, jadi kenyataannya bisa lebih kecil. Pengurangan kembali setelah 90 hari. Poin juga bertambah dari pesanan yang selesai. Interaksi palsu dan kecurangan berat bisa langsung dihukum tanpa menunggu poin habis.</p>${rujuk('chr', 'sanksi')}</div></div></section>
    <section class="pita"><h2>Kalau akunmu sudah kena</h2><ol class="alir"><li><h3>Berhenti mengunggah sehari</h3><p>Baca alasan di kotak masuk. Jangan mengunggah ulang video yang sama saat panik.</p></li><li><h3>Kumpulkan bukti asli</h3><p>Berkas video mentah, nota pembelian, dan izin dari pemilik materi.</p></li><li><h3>Ajukan banding sekali dengan rapi</h3><p>Batasnya 30 hari dan hanya satu kesempatan per pelanggaran. Akui kalau memang salah.</p>${rujuk('sanksi')}</li></ol>
      <div style="margin-top:26px">${kotakSalin(`Akun kreator saya mendapat sanksi.
Pemberitahuan: (tempel lengkap)
Yang sebenarnya saya lakukan: (…)
Bukti yang saya punya: (video mentah, nota, izin tertulis)
Aturan terkait: (tempel dari aplikasi)

1. Nilai dengan jujur: apakah saya memang melanggar? Kutip kalimat aturannya
2. Kalau melanggar, jangan susun bantahan. Tulis rencana perbaikan dan konten lain yang harus saya hapus
3. Kalau tidak, tulis banding paling panjang 120 kata: fakta, bukti, dan permintaan yang jelas
4. Sebutkan bukti yang masih kurang

Jangan mengarang bukti atau tanggal.`, 'Menilai dan menulis banding')}</div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let d = {}, L = [];
      const kuis = () => {
        const n = Object.keys(d).length, b = Object.entries(d).filter(([i, a]) => KASUS_ABU[i][1] === a).length;
        akar.querySelectorAll('[data-z]').forEach(e => { const i = e.dataset.z, buka = i in d; e.querySelector('[data-kunci]').hidden = !buka; e.querySelectorAll('[data-pilih]').forEach(t => { t.disabled = buka; t.setAttribute('aria-pressed', d[i] === +t.dataset.pilih); }); });
        $('#z-nilai').textContent = `${b} dari ${KASUS_ABU.length}`;
        $('#z-ket').textContent = n < KASUS_ABU.length ? `${n} sudah dijawab.` : b >= 8 ? 'Kamu tahu batasnya. Tetap baca aturan terbaru di aplikasi.' : 'Baca lagi yang salah sebelum mengunggah konten berikutnya.';
      };
      const poin = () => {
        const s = Math.max(0, 200 - L.reduce((a, i) => a + LANGGAR[i][1], 0)); $('#z-poin').textContent = s; $('#z-batang').style.width = Math.max(1, s / 2) + '%'; $('#z-akibat').textContent = akibat(s);
        $('#z-riwayat').textContent = L.length ? `${L.length} pelanggaran dalam 90 hari.` : ''; akar.querySelectorAll('[data-langgar]').forEach(b => { b.disabled = !s; });
      };
      akar.onclick = e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.id === 'z-ulang') { d = {}; kuis(); } else if (t.id === 'z-bersih') { L = []; poin(); } else if (t.dataset.langgar) { L.push(+t.dataset.langgar); poin(); }
        else if (t.dataset.pilih) { const a = t.closest('[data-z]'); d[a.dataset.z] = +t.dataset.pilih; kuis(); a.querySelector('[data-kunci]').focus({preventScroll: true}); }
      };
      kuis(); poin();
      return () => { akar.onclick = null; };
    },
  });
}
