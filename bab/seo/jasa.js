{
  const PAKET = [['Rapikan Maps', 350000, 5, 'Klaim, isi profil, 12 foto, balasan ulasan, pesan meminta ulasan', 'Usaha yang jam bukanya kosong'], ['Audit satu halaman', 500000, 6, 'Rekaman layar 10 menit, 5 perbaikan berurutan, judul dan ringkasan baru', 'Situs yang sudah ada, tetapi sepi'], ['Satu halaman layanan', 900000, 11, 'Wawancara 30 menit, teks, foto pilihan, data usaha, pemasangan', 'Jasa yang belum punya halaman'], ['Rawat bulanan', 1500000, 18, 'Satu artikel nyata, satu perbaikan, laporan satu halaman', 'Klien yang sudah mendapat hasil dari paket sebelumnya']];
  bab({
    id: 'seo-jasa', nama: 'Menjual jasa SEO',
    html: () => pintu('Jual pekerjaan yang bisa diperiksa, bukan peringkat satu', 'Pilih paket. Geser jam kerjanya, karena di situlah labanya bisa habis.',
      `<div class="kertas"><label for="j-p">Paket</label><select id="j-p">${PAKET.map((p, i) => `<option value="${i}">${p[0]}</option>`).join('')}</select><label for="j-h" style="margin-top:12px">Harga <output id="j-ho"></output></label><input type="range" id="j-h" min="100000" max="5000000" step="50000"><label for="j-j">Jam kerja, termasuk chat dan revisi <output id="j-jo"></output></label><input type="range" id="j-j" min="1" max="60"><div aria-live="polite"><span class="vonis" id="j-v"></span><span class="angka" id="j-u"></span><p>per jam</p></div></div>`) + `
    <section class="pita"><h2>Empat paket yang jelas batasnya</h2><p class="kecil">Harga adalah harga uji dari penyusun. Satu agensi menulis kisaran pasar mulai Rp1 juta sampai lebih dari Rp50 juta per bulan, dan paket sekali bayar Rp1 juta sampai Rp3 juta.</p>${rujuk('seotarif')}<div class="petak" style="margin-top:18px">${PAKET.map(([n, h, j, i, u]) => `<div><h3>${n}</h3><p><strong>Rp${angka(h)}</strong>, sekitar ${j} jam</p><p>${i}</p><p class="kecil">Untuk: ${u}</p></div>`).join('')}</div></section>
    <section class="pita lembut"><h2>Contoh audit yang bisa dikirim hari ini</h2><div class="dua">${kotakSalin(`Audit singkat: Katering Bu Wati, Bekasi

1. Judul halaman masih “Home”
   Bukti: tangkapan layar hasil Google, 4 Januari
   Perbaikan: “Nasi Kotak 30-100 Orang di Bekasi, Mulai Rp22 Ribu”
   Waktu: 10 menit

2. Harga tidak ada di halaman
   Bukti: 4 dari 10 chat yang Ibu tunjukkan dibuka dengan “berapa harganya”
   Perbaikan: tabel 3 paket dan yang tidak termasuk
   Waktu: 1 jam

3. Jam buka di Maps salah
   Bukti: tertulis tutup hari Sabtu
   Perbaikan: Ibu bisa mengubahnya sendiri, gratis
   Waktu: 2 menit

Yang tidak saya temukan: hukuman dari Google.
Yang tidak bisa saya ketahui dari luar: jumlah kunjungan dan chat.`, 'Laporan audit')}
      <div style="display:grid;gap:16px">${kotakSalin(`Selamat siang, Bu Wati. Saya mencari nasi kotak di Bekasi dan menemukan situs Ibu di halaman dua. Di Maps tertulis tutup hari Sabtu. Apa memang tutup?

Kalau tidak, Ibu bisa mengubahnya sendiri lewat aplikasi Google Maps. Saya bisa kirim caranya, tanpa biaya.`, 'Pesan pertama')}${kotakSalin(`Yang saya kerjakan: satu halaman layanan, dua kali revisi, selesai 7 hari kerja.
Yang Ibu siapkan: harga, 10 foto, dan jawaban wawancara 30 menit.
Yang tidak saya janjikan: peringkat tertentu, jumlah pengunjung, atau jumlah pesanan.
Yang kita ukur: chat yang masuk dari halaman ini selama 60 hari.
Akun Google dan domain tetap atas nama Ibu.`, 'Kesepakatan')}</div></div><p class="kecil" style="margin-top:12px">Semuanya contoh rekaan. Untuk versi lengkap, pakai <a href="#dokumen">paket dokumen klien</a>.</p></section>
    <section class="pita"><h2>Janji yang harus kamu tolak</h2><div class="petak tiga"><div><h3>“Dijamin halaman satu”</h3><p>Google menyuruh orang mencari jasa lain kalau ada jaminan nomor satu.</p></div><div><h3>“Punya jalur khusus ke Google”</h3><p>Google memperingatkan soal klaim hubungan khusus dan pendaftaran prioritas.</p></div><div><h3>“500 backlink per bulan”</h3><p>Klienmu yang menanggung risikonya. Namamu ikut rusak.</p></div></div>${rujuk('seojasa', 'seospam')}</section>
    <section class="pita gelap"><h2>Sebelum menerima klien</h2><ol class="alir"><li><h3>Apakah usahanya siap?</h3><p>Kalau chat dibalas dua hari kemudian, SEO hanya menambah orang yang kecewa.</p></li><li><h3>Apakah ada yang mencari?</h3><p>Produk yang belum dikenal lebih cocok memakai iklan atau video.</p></li><li><h3>Siapa yang punya akun?</h3><p>Minta akses sebagai pengelola. Jangan memakai kata sandi klien.</p></li><li><h3>Bisa menunggu berapa lama?</h3><p>Kalau harus ramai minggu ini, SEO bukan jawabannya.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), pilih = () => { const p = PAKET[$('#j-p').value]; $('#j-h').value = p[1]; $('#j-j').value = p[2]; };
      const gambar = () => { const h = +$('#j-h').value, j = +$('#j-j').value, u = h / j; $('#j-ho').textContent = 'Rp' + angka(h); $('#j-jo').textContent = j + ' jam'; $('#j-u').textContent = 'Rp' + angka(Math.round(u));
        const c = u < UPAH_JAM ? ['Tidak worth it', 'tidak'] : u < UPAH_JAM * 1.5 ? ['Perbaiki dulu', ''] : ['Worth it', 'ya']; $('#j-v').textContent = c[0]; $('#j-v').className = 'vonis ' + c[1]; };
      akar.onchange = e => { if (e.target.id === 'j-p') { pilih(); gambar(); } }; akar.oninput = e => { if (e.target.type === 'range') gambar(); };
      pilih(); gambar(); return () => { akar.onchange = akar.oninput = null; };
    },
  });
}
