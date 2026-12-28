bab({
  id: 'prompt-video', nama: 'Prompt video',
  html: () => pintu('Video bukan gambar yang lebih panjang. Tulis apa yang berubah', 'Tekan satu gerak kamera dan lihat bedanya. Kalimat di bawahnya bisa langsung dipakai di prompt.',
    `<div class="kertas"><div id="v-adegan">${adeganKamera()}</div><p id="v-kata" aria-live="polite" style="margin:12px 0;min-height:4.8em"></p><div class="baris" role="group" aria-label="Gerak kamera">${KAMERA.map(([n], i) => `<button type="button" class="t" data-k="${i}">${n}</button>`).join('')}</div></div>`) + `
  <section class="pita"><h2>Rakit prompt videomu</h2><p>Satu video pendek cukup berisi satu kejadian. Kalau ceritamu panjang, buat beberapa potongan lalu sambungkan di aplikasi edit.</p>${rakitMedia(RAKIT_VIDEO)}${rujuk('mveo', 'momni')}</section>
  <section class="pita lembut"><h2>Tiga cara memulai</h2><div class="petak tiga"><div><h3>Dari tulisan</h3><p>Paling bebas, tetapi barang dan wajahnya bisa berubah di setiap hasil. Pakai untuk suasana atau latar.</p></div><div><h3>Dari satu foto</h3><p>Paling cocok untuk produk. Foto sudah menjelaskan bentuk, warna, dan cahayanya, jadi promptnya cukup berisi gerakan.</p></div><div><h3>Dari foto awal dan akhir</h3><p>Kamu menentukan gambar pertama dan terakhir, lalu AI mengisi gerakan di tengahnya. Misalnya kotak tertutup menjadi terbuka. Jangan dipakai untuk memalsukan hasil pemakaian produk.</p></div></div>${rujuk('mveocara', 'mveo')}</section>
  <section class="pita"><h2>Memperbaiki hasilnya</h2><p>Untuk mengubah video yang sudah jadi, tulis pendek saja. Perintah yang terlalu rinci bisa mengubah bagian lain.</p><div class="dua">${kotak('Di video orang yang duduk di sofa itu, tolong tambahkan kucing hitam kecil yang berlari dari sisi kanan layar, melompat ke pangkuannya, lalu ia mulai mengelus kepala kucing itu sambil menunduk.', 'Terlalu rinci')}${kotakSalin('Tambahkan kucing yang melompat ke pangkuannya, lalu ia mengelusnya. Yang lain tetap sama.', 'Cukup')}</div>
    <table class="stack" style="margin-top:22px"><thead><tr><th>Yang terjadi</th><th>Tulis ini</th></tr></thead><tbody>${[
      ['Tiba-tiba berganti adegan', '“Satu adegan utuh tanpa potongan.”'], ['Muncul musik yang tidak diminta', '“Hanya suara dapur. Tanpa musik.”'], ['Ucapannya terburu-buru', 'Kurangi katanya, atau pecah menjadi dua video.'], ['Tulisan di papan berantakan', 'Sebutkan bunyinya: papan bertuliskan “Buka”. Atau minta papan polos.'], ['Bentuk barang berubah', 'Mulai dari foto barang aslinya, lalu minta gerakan kecil saja.'],
    ].map(([a, b]) => `<tr><td><strong>${a}</strong></td><td data-l="Tulis ini">${b}</td></tr>`).join('')}</tbody></table>${rujuk('momni')}</section>
  <section class="pita gelap"><h2>Alatnya, per 28 Desember 2026</h2><p>Di aplikasi Gemini, videonya dibuat oleh Gemini Omni 1.2 Flash: 3 sampai 10 detik, atau 15 detik untuk pelanggan AI Ultra. Fitur ini perlu paket berbayar dan usia 18 tahun ke atas. Google baru menyatakan bahasa Inggris didukung penuh, jadi coba juga versi Inggris dari promptmu.</p><p>Kalau ada tutorial yang menyuruhmu memakai Sora, tutorial itu sudah usang. Aplikasi dan situsnya ditutup pada 26 April 2026, lalu API-nya pada 24 September 2026.</p>${rujuk('mvideoapp', 'momni', 'msora')}</section>`,
  mulai(akar) {
    const el = akar.querySelector('#v-adegan'), kata = akar.querySelector('#v-kata');
    const pilih = i => {
      kata.innerHTML = `<strong>“${KAMERA[i][1]}”</strong><br>${KAMERA[i][2]}`;
      akar.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === i)); putarKamera(el, i);
    };
    akar.onclick = e => { const k = e.target.dataset.k; if (k) pilih(+k); };
    pilih(1); const lepas = pasangRakit(akar, RAKIT_VIDEO);
    return () => { akar.onclick = null; lepas(); };
  },
});
