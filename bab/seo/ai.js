{
  const MITOS = [
    ['Harus membuat berkas llms.txt', false, 'Google Search mengabaikannya. Boleh dibuat untuk layanan lain yang memakainya.'],
    ['Halaman harus bisa muncul di Google biasa supaya bisa dikutip AI Google', true, 'Halamannya harus terindeks dan boleh ditampilkan dengan cuplikan.'],
    ['Artikel harus dipecah menjadi potongan kecil untuk AI', false, 'Tidak ada syarat itu. Tulis sepanjang yang dibutuhkan pembaca.'],
    ['Perlu kode khusus supaya masuk jawaban AI', false, 'Tidak ada schema khusus. Data terstruktur tetap berguna untuk tampilan lain.'],
    ['Pengalaman langsung lebih berharga daripada rangkuman', true, 'Panduan Google menyebut ulasan dari pengalaman sendiri sebagai sudut pandang yang khas.'],
    ['Semakin banyak disebut di forum, semakin bagus, jadi beli saja', false, 'Google menyebut mengejar penyebutan yang tidak asli tidak seberguna yang dikira. Menyuruh akun palsu juga menipu orang.'],
    ['Profil Google Maps bisa muncul di jawaban AI', true, 'Google menyarankan Profil Bisnis dan data produk supaya usahamu bisa terlihat di sana.'],
    ['Tanya jawab FAQ masih menghasilkan tampilan khusus', false, 'Tampilan FAQ di hasil pencarian sudah dihentikan pada 2026. Tanya jawabnya tetap boleh ditulis untuk pembaca.'],
  ];
  bab({
    id: 'seo-ai', nama: 'SEO di zaman jawaban AI',
    html: () => pintu('AI mengambil klik untuk pertanyaan umum. Sisakan untuknya, ambil yang lain', 'Tebak delapan pernyataan ini. Jawabannya diambil dari panduan resmi Google.',
      `<div class="kertas"><p class="kecil" id="i-no"></p><h2 id="i-tanya" style="margin:6px 0 16px;min-height:96px"></h2><div class="baris"><button type="button" class="t" data-i="1">Benar</button><button type="button" class="t" data-i="0">Salah</button></div><p id="i-jawab" aria-live="polite" style="margin-top:14px;min-height:78px"></p><button type="button" class="t u" id="i-lanjut" hidden>Berikutnya</button></div>`) + `
    <section class="pita"><h2>Apa yang berubah</h2><div class="petak tiga">
      <div><span class="angka">8% : 15%</span><p>kunjungan pencarian yang berakhir dengan klik ke situs, dengan dan tanpa ringkasan AI.</p></div><div><span class="angka">1%</span><p>kunjungan yang mengeklik tautan di dalam ringkasan AI itu sendiri.</p></div><div><span class="angka">26%</span><p>halaman dengan ringkasan AI yang mengakhiri sesi penelusuran.</p></div></div><p class="kecil" style="margin-top:14px">Data orang dewasa di Amerika, Maret 2025. Bukan Indonesia, dan bukan bukti sebab akibat.</p>${rujuk('seopew')}</section>
    <section class="pita lembut"><h2>Mana yang aman, mana yang habis</h2><table class="stack"><thead><tr><th>Jenis pencarian</th><th>Contoh</th><th>Yang harus kamu lakukan</th></tr></thead><tbody>${[
      ['Mudah dijawab AI', 'Berapa PK AC untuk kamar 3 x 4?', 'Jawab singkat di halaman layanan. Jangan berharap banyak klik.'],
      ['Butuh pengalaman', 'AC bocor setelah dicuci, bahaya tidak?', 'Tulis kasus nyata, foto, dan cara memeriksa sendiri.'],
      ['Butuh alat', 'Hitung biaya listrik AC sebulan', 'Buat kalkulator kecil yang langsung bisa dipakai.'],
      ['Butuh orang', 'Cuci AC terdekat hari ini', 'Google Maps, ulasan, harga, dan jadwal.'],
      ['Mencari namamu', 'Dingin Jaya Depok', 'Pastikan halaman utama, Maps, dan media sosial saling cocok.'],
    ].map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Contoh">${r[1]}</td><td data-l="Lakukan">${r[2]}</td></tr>`).join('')}</tbody></table><p class="kecil" style="margin-top:12px">Pembagian ini penilaian penyusun.</p></section>
    <section class="pita"><div class="dua"><div><h2>“Jasa GEO” dan “AEO”</h2><p>GEO berarti optimasi untuk mesin AI generatif. AEO untuk mesin penjawab. Menurut Google, untuk Google Search keduanya tetap SEO biasa.</p><p>Kalau ada yang menjual “jaminan masuk jawaban AI”, minta contoh halaman, pencarian, tanggal, dan cara mengukurnya. Tidak ada orang luar yang bisa menjamin.</p>${rujuk('seoai', 'seojasa', 'seoubah')}</div>
      <div><h2>Pengaturan di Search Console</h2><p>Kamu bisa mengeluarkan situsmu dari fitur AI di Google Search tanpa keluar dari hasil biasa. Pengaturan itu bukan sinyal peringkat. Memblokir Google-Extended adalah hal lain: itu mengatur pelatihan dan pemakaian isi di layanan AI Google yang lain.</p><p><strong>Saran penyusun:</strong> usaha lokal dan jasa sebaiknya tetap ikut. Penjual informasi berbayar perlu menimbang lagi.</p>${rujuk('seokendali')}</div></div></section>
    <section class="pita gelap"><h2>Cek 15 menit: apa kata AI tentang usahamu?</h2><p>Buka beberapa layanan AI yang bisa mencari di web. Pakai obrolan baru, lalu catat jawabannya setiap bulan. Jawaban AI bisa berubah setiap kali, jadi jangan menilai dari satu percobaan.</p>${kotakSalin(`Saya tinggal di (kecamatan, kota) dan butuh (layanan).

1. Usaha mana saja yang kamu temukan? Sertakan tautan sumber untuk masing-masing
2. Untuk (nama usahaku): sebutkan alamat, jam buka, harga, dan reputasinya. Tandai mana yang ada sumbernya dan mana yang dugaan
3. Pertanyaan apa yang biasanya perlu saya ajukan sebelum memilih?

Jangan mengarang. Kalau tidak ketemu, katakan tidak ketemu.`)}<p style="margin-top:14px">Kalau datanya salah, perbaiki sumbernya: profil Maps, situsmu, atau direktori lama.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let i = 0, benar = 0, sudah = false;
      const gambar = () => { sudah = false; $('#i-no').textContent = `Pernyataan ${i + 1} dari ${MITOS.length}`; $('#i-tanya').textContent = MITOS[i][0]; $('#i-jawab').textContent = ''; $('#i-lanjut').hidden = true; akar.querySelectorAll('[data-i]').forEach(b => { b.disabled = false; b.setAttribute('aria-pressed', false); }); };
      akar.onclick = e => {
        const p = e.target.dataset.i;
        if (p !== undefined && !sudah) { sudah = true; const ok = !!+p === MITOS[i][1]; benar += ok; e.target.setAttribute('aria-pressed', true); akar.querySelectorAll('[data-i]').forEach(b => { b.disabled = true; });
          $('#i-jawab').textContent = `${ok ? 'Tepat.' : `Keliru, ini ${MITOS[i][1] ? 'benar' : 'salah'}.`} ${MITOS[i][2]}${i === MITOS.length - 1 ? ` Nilaimu ${benar} dari ${MITOS.length}.` : ''}`; $('#i-lanjut').textContent = i === MITOS.length - 1 ? 'Ulangi' : 'Berikutnya'; $('#i-lanjut').hidden = false; }
        if (e.target.id === 'i-lanjut') { i = (i + 1) % MITOS.length; if (!i) benar = 0; gambar(); }
      };
      gambar(); return () => { akar.onclick = null; };
    },
  });
}
