{
  const HARI = 864e5, LEBARAN = Date.UTC(2027, 2, 10);
  /* Selisih hari mengikuti perkiraan BigSeller untuk 2026, diambil yang paling aman. */
  const KIRIM = [['dalam kota', 5], ['Pulau Jawa', 8], ['Sumatra dan NTB', 11], ['Kalimantan dan Sulawesi', 12], ['Papua, Maluku, dan NTT', 15]];
  const JUAL = [
    ['Kue, makanan, hampers', 'Hitung bahan, toples, dan tenaga. Tentukan jumlah terbanyak yang sanggup dibuat sehari.', 'Jual 10 paket contoh kepada orang yang akan membayar. Catat yang rusak di jalan.', 'Buka pesanan dengan uang muka dan batas jumlah per tanggal kirim.', 'Tawarkan ke kantor dan pengajian, bukan hanya perorangan.', 'Ganti ke ambil sendiri atau antar dalam kota.'],
    ['Pakaian dan perlengkapan ibadah', 'Pesan stok dan minta foto ukuran asli. Jangan menumpuk ukuran yang jarang laku.', 'Uji 3 model dengan sedikit stok. Tambah hanya yang terjual.', 'Buka pesanan keluarga: satu warna, banyak ukuran, satu alamat.', 'Pasang tabel ukuran dan video dipakai. Jawab soal ukuran paling cepat.', 'Jual yang tersisa untuk pembeli yang bisa datang langsung.'],
    ['Kebutuhan harian', 'Kunci harga pemasok untuk barang yang selalu habis.', 'Buat dua paket: berbuka seminggu dan sahur seminggu.', 'Tawarkan langganan mingguan dengan hari antar yang tetap.', 'Kirim pengingat sebelum paket mereka habis, hanya kepada yang mengizinkan.', 'Siapkan paket mudik: camilan, minuman, tisu.'],
    ['Jasa dan produk digital', 'Pembelimu usaha lain. Mereka butuh foto menu, katalog, dan jadwal konten sebelum puasa.', 'Buat satu contoh untuk satu toko, lalu tunjukkan ke lima toko sejenis.', 'Jual paket konten Ramadan yang selesai sebelum puasa dimulai.', 'Tawarkan tenaga balas chat atau perbaikan katalog selama ramai.', 'Tutup pesanan baru. Selesaikan yang ada.'],
  ];
  const tgl = t => new Date(t).toLocaleDateString('id-ID', {weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC'});
  const jadwal = (j, k) => {
    const [, a, b, c, d, e] = JUAL[j], [daerah, sebelum] = KIRIM[k], digital = j === 3;
    return [[-70, 'Siapkan', a], [-56, 'Uji kecil', b], [-42, 'Buka pesanan', c], [-30, 'Perkiraan awal puasa', 'Ganti jam unggah dan jam balas chat. Umumkan jam barumu.'], [-23, 'Minggu kedua puasa', d],
      ...(digital ? [] : [[-sebelum, `Batas kirim aman untuk ${daerah}`, 'Tutup pesanan untuk daerah ini. Tulis tanggalnya di semua tempat sejak awal puasa.']]),
      [-7, 'Perkiraan batas THR karyawan swasta', e], [0, 'Idulfitri', 'Libur. Pasang pesan otomatis dan tanggal buka lagi.'], [8, 'Setelah libur', 'Tanyakan pengalaman pembeli, minta ulasan jujur, dan catat yang habis serta yang tersisa untuk tahun depan.']].sort((x, y) => x[0] - y[0]);
  };
  bab({
    id: 'lebaran', nama: 'Rencana Lebaran 2027',
    html: () => pintu('Hitung mundur Lebaran 2027, mulai dari batas kirimmu', 'Pilih yang kamu jual dan daerah terjauh yang kamu kirimi. Jadwal di bawah menyesuaikan, dihitung mundur dari 10 Maret 2027.',
      `<div class="kertas"><h3>Aku menjual</h3><div class="baris">${JUAL.map((x, i) => `<button type="button" class="t" data-jual="${i}" aria-pressed="false">${x[0]}</button>`).join('')}</div><label for="r-kirim" style="display:block;margin-top:16px">Kiriman terjauh</label><select id="r-kirim" style="width:100%">${KIRIM.map((x, i) => `<option value="${i}">${x[0][0].toUpperCase() + x[0].slice(1)}</option>`).join('')}</select><div aria-live="polite" style="margin-top:18px"><span class="angka" id="r-sisa"></span><p id="r-kini" style="margin-top:8px"></p></div></div>`) + `
    <section class="pita"><h2>Jadwalmu</h2><div id="r-jadwal" style="margin-top:14px"></div><div class="kotak baik" style="margin-top:26px"><strong>Salin ke catatan atau kalender</strong><pre id="r-teks"></pre><button type="button" class="salin">Salin</button></div>
      <p class="kecil" style="margin-top:14px">Persiapan, uji, dan buka pesanan adalah jarak yang disarankan penyusun. Batas kirim memakai pola perkiraan 2026 dari penjual alat toko, bukan jadwal resmi kurir. Periksa pengumuman kurir menjelang Lebaran.</p>${rujuk('bataskirim', 'thr')}</section>
    <section class="pita lembut"><h2>Tanggal yang sudah pasti dan yang belum</h2><div class="dua"><div><h3>Sudah ditetapkan pemerintah</h3><ul><li>Libur nasional Nyepi: 8 Maret 2027</li><li>Libur nasional Idulfitri: 10 dan 11 Maret 2027</li><li>Cuti bersama: 9, 12, dan 15 Maret 2027</li></ul>${rujuk('liburskb')}</div><div><h3>Masih menunggu sidang isbat</h3><p>Muhammadiyah menetapkan awal puasa 8 Februari dan Idulfitri 9 Maret. Kalender pemerintah dan NU memperkirakan Idulfitri 10 Maret. Beri kelonggaran satu hari di jadwalmu.</p>${rujuk('tglpuasa')}</div></div></section>
    <section class="pita"><h2>Kapan orang berbelanja</h2><div class="petak">
      <div><span class="angka">89%</span><p>responden sudah berbelanja kebutuhan sebelum Ramadan tiba. Penjual yang baru mulai di minggu pertama puasa sudah terlambat untuk mereka.</p>${rujuk('ramadangrab')}</div>
      <div><span class="angka">Minggu 2</span><p>adalah saat pembeli online mulai banyak bertransaksi. Belanja di toko fisik memuncak di minggu ketiga.</p>${rujuk('ramadanjakpat')}</div>
      <div><span class="angka">74%</span><p>responden memberi hampers. Isi yang paling banyak dipilih: kue kering, 54%. Pakaian dibeli oleh 90% responden menjelang Lebaran.</p>${rujuk('ramadanjakpat')}</div>
      <div><span class="angka">41%</span><p>memilih belanja online untuk kebutuhan Ramadan, dan 23% pasar setempat. Hanya 2% yang membeli langsung dari penjual lewat WhatsApp atau grup.</p>${rujuk('ramadanonline')}</div></div>
      <p style="margin-top:24px">Survei pertama dibuat bersama GrabAds, yang menjual iklan. Di survei yang sama, 81% berencana belanja lebih banyak, tetapi harga juga diperkirakan naik. Uang yang keluar bertambah belum tentu berarti barang yang dibeli bertambah.</p></section>
    <section class="pita lembut"><h2>Tiga cara rugi saat ramai</h2><ol class="alir"><li><h3>Stok dari uang pinjaman</h3><p>Barang musiman yang tersisa sulit dijual setelah Lebaran. Belanjakan hanya yang sanggup kamu relakan.</p></li><li><h3>Menerima semua pesanan</h3><p>Satu hari terlambat membuat hampers tidak berguna. Batasi jumlah per tanggal kirim.</p></li><li><h3>Harga tidak dihitung ulang</h3><p>Bahan naik menjelang Lebaran. Periksa lagi di <a href="#laba-bersih">Laba setelah potongan</a>.</p></li></ol></section>
    <section class="pita gelap"><h2>Susun rencana dengan AI</h2><div class="kotak baik"><strong>Prompt</strong><pre id="r-prompt"></pre><button type="button" class="salin">Salin</button></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {j: 0, k: 1, ...ambil('lebaran', {})};
      const gambar = () => {
        simpan('lebaran', d); const s = new Date(), kini = Date.UTC(s.getFullYear(), s.getMonth(), s.getDate()), sisa = Math.round((LEBARAN - kini) / HARI), J = jadwal(d.j, d.k), maju = J.findIndex(x => x[0] >= -sisa);
        akar.querySelectorAll('[data-jual]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.jual === d.j)); $('#r-kirim').value = d.k; $('#r-kirim').disabled = d.j === 3;
        $('#r-sisa').textContent = sisa > 0 ? `${sisa} hari lagi` : sisa ? 'Sudah lewat' : 'Hari ini';
        $('#r-kini').textContent = maju < 0 ? 'Lebaran 2027 sudah selesai. Pakai urutannya sebagai pola untuk tahun berikutnya, dan periksa tanggal barunya.' : `Langkah berikutnya: ${J[maju][1]}, ${tgl(LEBARAN + J[maju][0] * HARI)}.${maju && sisa > 0 ? ' Yang sudah lewat, kerjakan versi kecilnya minggu ini.' : ''}`;
        $('#r-jadwal').innerHTML = J.map(([h, n, t], i) => `<article class="temuan"><div><h3>${tgl(LEBARAN + h * HARI)}</h3><span class="vonis ${i === maju ? 'ya' : ''}">${i === maju ? 'Berikutnya' : h < -sisa ? 'Sudah lewat' : `${h + sisa} hari lagi`}</span></div><h3>${n}</h3><p>${t}</p></article>`).join('');
        const teks = J.map(([h, n, t]) => `${tgl(LEBARAN + h * HARI)}: ${n}. ${t}`).join('\n'); $('#r-teks').textContent = teks;
        $('#r-prompt').textContent = `Usaha saya: ${JUAL[d.j][0].toLowerCase()}. Hari ini: ${tgl(kini)} ${s.getFullYear()}\nKemampuan sehari: (… pesanan). Modal yang boleh habis: Rp(…). Tenaga: (… orang)\nPenjualan Ramadan lalu: (tempel, atau tulis “belum ada”)\n\nJadwal kasar:\n${teks}\n\n1. Ubah menjadi daftar kerja mingguan. Setiap tugas paling lama 2 jam dan punya hasil yang bisa dilihat\n2. Hitung jumlah pesanan terbanyak yang masuk akal dari kemampuan saya, bukan dari harapan\n3. Hitung stok untuk tiga keadaan: sepi, biasa, ramai. Tunjukkan berapa kerugian saya kalau sepi\n4. Tentukan tanda untuk berhenti menambah stok\n5. Tulis pengumuman batas pesan yang sopan dan jelas\n\nTanyakan dulu data yang kurang. Jangan mengarang permintaan pasar.`;
      };
      akar.onclick = e => { const j = e.target.dataset.jual; if (j !== undefined) { d.j = +j; gambar(); } };
      akar.onchange = e => { if (e.target.id === 'r-kirim') { d.k = +e.target.value; gambar(); } };
      gambar();
      return () => { akar.onclick = akar.onchange = null; };
    },
  });
}
