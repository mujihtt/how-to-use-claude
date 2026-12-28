{
  const TITIK = [['dulu', 'Dulu aku…', 'menjaga toko kelontong bapak'], ['titik', 'Lalu suatu hari…', 'buku utang pelanggan jatuh ke ember, dan tidak ada salinannya'], ['kini', 'Sekarang aku…', 'merapikan catatan untuk tiga toko'], ['tetap', 'Yang tidak pernah berubah dariku…', 'tidak tahan melihat catatan berantakan'], ['cari', 'Yang sedang kucari…', 'usaha kecil yang masih mencatat di buku']];
  const rapiDiri = t => t.trim().replace(/\s+/g, ' ').replace(/[.,]+$/, '').replace(/^(dulu|lalu|sekarang)?,?\s*(aku|saya)\s+/i, '').replace(/^(lalu )?suatu hari,?\s+/i, '');
  const VERSI = [
    ['Kenalan', 'Sekitar 10 detik', v => `Aku ${v.kini}. Awalnya gara-gara ${v.titik}.`, 'Berhenti di sini. Kalau ia bertanya “kok bisa?”, baru lanjutkan.'],
    ['Wawancara kerja', 'Sekitar 30 detik', v => `Dulu saya ${v.dulu}. Suatu hari ${v.titik}. Sejak itu saya ${v.kini}. Dari dulu saya memang ${v.tetap}. Itu sebabnya saya tertarik dengan pekerjaan ini.`, 'Tambahkan satu hasil yang bisa diperiksa. Bersiaplah ditanya detailnya.'],
    ['Profil', 'Untuk bio atau halaman “tentang”', v => `${v.kini[0].toUpperCase() + v.kini.slice(1)}. Dulu ${v.dulu}. Sedang mencari ${v.cari}.`, 'Buang kata seperti “passionate” dan “berpengalaman”. Kejadiannya sudah menunjukkannya.'],
    ['Pembuka presentasi', 'Sekitar 20 detik', v => `Suatu hari ${v.titik}. Waktu itu saya masih ${v.dulu}. Hari itu saya sadar ada yang harus diubah.`, 'Langsung sambungkan ke topikmu. Jangan melanjutkan riwayat hidup.'],
  ];
  const SIAP = ['Aku bisa menceritakannya tanpa suaraku berubah', 'Aku tahu untuk apa cerita ini kubagikan', 'Orang lain di dalamnya sudah kusamarkan atau sudah memberi izin', 'Aku tetap baik-baik saja kalau tidak ada yang menanggapi', 'Aku tidak keberatan kalau atasan atau keluargaku membacanya'];
  bab({
    id: 'cerita-diri', nama: 'Cerita tentang dirimu',
    html: () => pintu('Kamu bukan daftar riwayat hidup', 'Lima kalimat bisa menjadi perkenalan, jawaban wawancara, dan bio. Isi dengan bahasamu sendiri.',
      `<div class="kertas"><div style="display:grid;gap:12px">${TITIK.map(([k, n, c]) => `<div><label for="s-${k}">${n}</label><input type="text" id="s-${k}" data-s="${k}" maxlength="240" autocomplete="off" placeholder="${c}"></div>`).join('')}</div><p class="kecil" style="margin-top:12px">Isianmu tersimpan di browser ini saja.</p></div>`) + `
    <section class="pita"><h2>Empat versi dari bahan yang sama</h2>${barisPilih('v', VERSI.map(v => v[0]), 'Versi')}<div class="dua" style="margin-top:20px"><div><p class="kecil" id="s-lama"></p><p id="s-hasil" aria-live="polite" style="font:600 21px/1.6 var(--judul);margin-top:8px;overflow-wrap:anywhere"></p><button type="button" class="t u" id="s-salin" style="margin-top:16px">Salin</button></div><div><h3>Sebelum dipakai</h3><p id="s-catat"></p><p class="kecil" style="margin-top:12px">Hasilnya kerangka. Ucapkan sekali, lalu ganti kata yang tidak biasa kamu pakai.</p></div></div></section>
    <section class="pita lembut"><h2>Lima cerita yang perlu kamu siapkan</h2>${tabelIsi(['Ditanya soal', 'Cari kejadian saat', 'Jangan'], [['Kegagalan', 'Keputusanmu sendiri yang keliru, dan apa yang kamu ubah sesudahnya', 'Menyamar: “kelemahan saya terlalu rajin”'], ['Berselisih', 'Kamu dan orang lain sama-sama punya alasan', 'Menjelekkan orangnya'], ['Berinisiatif', 'Tidak ada yang menyuruh, dan ada risikonya', 'Mengambil pujian milik tim'], ['Belajar cepat', 'Hari pertama yang membingungkan', 'Hanya menyebut nama pelatihan'], ['Yang dibanggakan', 'Hal kecil yang hanya kamu yang tahu sulitnya', 'Membacakan daftar penghargaan']])}</section>
    <section class="pita"><div class="dua"><div><h2>Sudah siap dibagikan?</h2><p>Untuk cerita yang menyakitkan atau sangat pribadi. Centang yang benar.</p><div style="display:grid;gap:12px;margin-top:16px">${SIAP.map((t, i) => `<div style="display:flex;gap:12px;align-items:flex-start"><input type="checkbox" id="s-c${i}" data-c="${i}" style="margin-top:5px;flex:none"><label for="s-c${i}" style="font-weight:400">${t}</label></div>`).join('')}</div><p id="s-siap" aria-live="polite" style="margin-top:16px;font-weight:600"></p></div>
      <div><h2>Apa kata penelitian</h2><p>Kita cenderung menilai kerapuhan sendiri lebih buruk daripada orang lain menilainya. Mengaku salah atau meminta tolong sering tidak seburuk yang kita bayangkan.</p>${rujuk('dirirapuh')}<p style="margin-top:14px">Orang yang menceritakan masa sulit sebagai jalan menuju sesuatu yang lebih baik cenderung lebih matang secara emosi. Ini hubungan, bukan resep. Tidak semua luka harus punya hikmah.</p>${rujuk('diriarti')}</div></div></section>
    <section class="pita lembut"><h2>Supaya tidak terdengar menyombong</h2>${petakIsi([['Mulai dari yang keliru', 'Orang lebih mudah berdiri di pihakmu kalau kamu tidak langsung menang.'], ['Sebut yang membantu', 'Satu nama atau satu orang. Hampir tidak ada yang berhasil sendirian.'], ['Biarkan angkanya bicara', '“Dari empat jam menjadi dua puluh menit” cukup tanpa kata “luar biasa”.']])}</section>
    <section class="pita"><h2>Prompt: temukan benang merahku</h2>${kotakSalin(`Aku ingin bisa menceritakan diriku untuk [wawancara kerja / kenalan / bio].

Ini delapan kejadian dalam hidupku, masing-masing satu kalimat:
1. ...
2. ...

Tugasmu:
1. Tunjukkan dua atau tiga pola yang berulang. Untuk setiap pola, sebutkan nomor kejadian buktinya
2. Jangan memuji dan jangan menyimpulkan kepribadianku
3. Tanyakan mana yang paling terasa benar bagiku
4. Setelah kupilih, ajukan tiga pertanyaan untuk menemukan satu kejadian yang mewakilinya
5. Aku yang menulis ceritanya. Kamu hanya menunjukkan bagian yang terlalu umum`)}<p class="kecil" style="margin-top:12px">Jangan menempelkan nama lengkap, alamat, nama kantor, atau hal yang bersifat rahasia.</p></section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Ucapkan versi kenalan tiga kali di depan cermin. Lalu pakai besok saat ada yang bertanya, “Kerja di mana?” Kalau gugup, buka <a href="#cerita-berani">Berani bercerita</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {v: 0, s: {}, ...ambil('cerita-diri', {})};
      const hasil = () => { const ada = TITIK.some(([k]) => (d.s[k] || '').trim()); return VERSI[d.v][2](Object.fromEntries(TITIK.map(([k, , c]) => [k, ada ? rapiDiri(d.s[k] || '') || '...' : c]))); };
      const gambar = () => { $('#s-lama').textContent = (TITIK.some(([k]) => (d.s[k] || '').trim()) ? '' : 'Contoh rekaan. ') + VERSI[d.v][1]; $('#s-hasil').textContent = hasil(); $('#s-catat').textContent = VERSI[d.v][3]; tandaiPilih(akar, 'v', d.v); };
      const siap = () => { const n = akar.querySelectorAll('[data-c]:checked').length; $('#s-siap').textContent = n === SIAP.length ? 'Kelihatannya siap. Mulai dari satu orang yang kamu percaya.' : n ? 'Belum semuanya. Simpan dulu. Cerita yang ditunda tidak hilang.' : 'Kalau ragu, simpan dulu.'; };
      akar.oninput = e => { const k = e.target.dataset.s; if (k) { d.s[k] = e.target.value; simpan('cerita-diri', d); gambar(); } };
      akar.onchange = e => { if (e.target.dataset.c) siap(); };
      akar.onclick = e => { const b = e.target; if (b.dataset.v) { d.v = +b.dataset.v; simpan('cerita-diri', d); gambar(); } if (b.id === 's-salin') salinTeks(hasil(), b); };
      TITIK.forEach(([k]) => { $('#s-' + k).value = d.s[k] || ''; }); gambar(); siap();
      return () => { akar.oninput = akar.onchange = akar.onclick = null; };
    },
  });
}
