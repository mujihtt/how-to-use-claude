{
  /* [kunci, label, angka contoh] */
  const HITUNG = [['gaji', 'Penghasilan bersih sebulan (Rp)', 3000000], ['jam', 'Jam kerja sebulan', 200], ['harga', 'Harga barangnya (Rp)', 450000]];
  const TAHAN = [['punya', 'Uang yang bisa dipakai sekarang (Rp)', 2000000], ['wajib', 'Pengeluaran wajib sebulan (Rp)', 2500000], ['masuk', 'Pemasukan saat bulan sepi (Rp)', 1500000]];
  const SUARA = [
    ['Cuma lima puluh ribu', 'Jumlahnya dibandingkan dengan yang besar, bukan dengan uang yang tersisa.', 'Kalikan dengan berapa kali terjadi sebulan.'],
    ['Sayang kalau dilewatkan', 'Diskon terasa seperti uang yang akan hilang. Padahal kalau tidak membeli, uangmu masih utuh.', 'Tanya: kalau tidak ada diskon, apakah barang ini ada di daftarku?'],
    ['Sudah telanjur keluar banyak', 'Uang yang sudah pergi tidak kembali dengan menambahnya. Ini yang disebut biaya hangus.', 'Tanya: kalau mulai dari nol hari ini, apakah aku tetap memilih ini?'],
    ['Aku pantas dapat hadiah', 'Mungkin memang pantas. Yang perlu dicek adalah apakah besok kamu masih merasa begitu.', 'Tentukan jatah senang-senang di awal bulan, lalu pakai tanpa rasa bersalah.'],
    ['Nanti juga ada uang lagi', 'Kita sering membayangkan bulan depan lebih longgar daripada kenyataannya.', 'Pakai pemasukan bulan tersepimu sebagai patokan, bukan bulan terbaik.'],
    ['Orang lain sudah punya', 'Yang terlihat adalah barangnya. Cicilannya tidak ikut difoto.', 'Tutup aplikasinya, lalu tulis satu hal yang ingin kamu punya tahun depan.'],
  ];
  const bilang = s => Math.min(1e12, +String(s).replace(/\D/g, ''));
  const isian = (x, k) => x.map(([id, l, c]) => `<div><label for="u-${id}">${l}</label><input type="text" inputmode="numeric" id="u-${id}" data-${k}="${id}" autocomplete="off" value="${angka(c)}"></div>`).join('');
  bab({
    id: 'psikologi-uang', nama: 'Psikologi uang',
    html: () => pintu('Harga sebuah barang juga bisa dihitung dalam jam hidupmu', 'Isi angkamu. Ini bukan larangan membeli, hanya cara lain melihat harganya.',
      `<div class="kertas"><div style="display:grid;gap:12px">${isian(HITUNG, 'h')}</div><div aria-live="polite" style="margin-top:18px;min-height:110px"><h2 id="u-hasil" style="margin:0"></h2><p id="u-ket" style="margin-top:8px"></p></div></div>`) + `
    <section class="pita"><h2>Suara mana yang paling sering kamu dengar?</h2>${barisPilih('v', SUARA.map(r => r[0]), 'Suara di kepala')}<div class="kotak" aria-live="polite" style="margin-top:18px;min-height:150px"><p id="u-suara" style="font:600 20px/1.5 var(--judul)"></p><p style="margin-top:14px"><strong>Coba ini:</strong> <span id="u-coba"></span></p></div></section>
    <section class="pita lembut"><h2>Empat kebiasaan pikiran tentang uang</h2><div class="petak">
      <div><h3>Rugi terasa lebih besar</h3><p>Kehilangan Rp100 ribu biasanya lebih terasa daripada mendapat Rp100 ribu. Teori ini diuji ulang di 19 negara dan sebagian besar hasilnya muncul lagi.</p>${rujuk('uangrugi')}</div>
      <div><h3>Yang sudah keluar ikut memutuskan</h3><p>Biaya hangus membuat orang bertahan terlalu lama. Dalam gabungan penelitian, belajar ekonomi tidak membuat orang kebal.</p>${rujuk('uanghangus')}</div>
      <div><h3>Bayar tanpa uang fisik terasa ringan</h3><p>Gabungan 71 makalah menemukan orang belanja sedikit lebih banyak saat tidak memakai uang tunai. Pengaruhnya kecil, tetapi nyata.</p>${rujuk('uangtunai')}</div>
      <div><h3>Uang sempit menyita pikiran</h3><p>Kekurangan uang berkaitan dengan hasil tes berpikir yang lebih rendah. Kaitannya kecil setelah pendidikan diperhitungkan. Jadi ini bukan soal bodoh.</p>${rujuk('uangsempit')}</div></div></section>
    <section class="pita"><div class="dua"><div><h2>Berapa lama kamu bisa bertahan?</h2><p>Bayangkan bulan depan sepi. Angka ini lebih berguna daripada rasa cemas yang tidak berbentuk.</p><div style="display:grid;gap:12px;margin-top:18px">${isian(TAHAN, 'b')}</div></div><div class="kotak baik" style="align-self:start" aria-live="polite"><h3 id="u-tahan" style="font-size:24px"></h3><p id="u-saran" style="margin-top:10px"></p></div></div><p class="kecil" style="margin-top:14px">Kedua hitungan tersimpan di browser ini saja. Jangan mengisinya di komputer bersama.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Pisahkan uang supaya ada jedanya</h2><p>Di pedesaan India, tabungan 146 keluarga dimasukkan ke amplop tertutup. Yang tabungannya dibagi ke dua amplop terkumpul lebih banyak daripada yang memakai satu amplop.</p><p style="margin-top:12px">Setiap amplop yang harus dibuka memberi kesempatan untuk berpikir lagi. Kamu bisa menirunya dengan rekening terpisah.</p>${rujuk('uangamplop')}</div><div>${tabelIsi(['Tempat', 'Isinya', 'Aturannya'], [['Usaha', 'Modal dan hasil jualan', 'Tidak dipakai jajan'], ['Wajib', 'Makan, sewa, listrik, sekolah', 'Diisi pertama'], ['Darurat', 'Mulai dari sekecil apa pun', 'Hanya untuk sakit, rusak, atau sepi'], ['Senang', 'Jatah bebas', 'Kalau habis, tunggu bulan depan']])}</div></div></section>
    <section class="pita"><h2>Buat aturannya saat kepala dingin</h2>${alirIsi([['Beri jeda', 'Barang di atas batas yang kamu tentukan harus menunggu semalam.'], ['Persulit sedikit', 'Hapus kartu dan paylater yang tersimpan di aplikasi belanja.'], ['Hitung total', 'Tulis jumlah semua cicilan sampai lunas, bukan angka per bulannya.'], ['Tentukan batas rugi', 'Sebelum memulai usaha, tulis kapan kamu akan berhenti.'], ['Jangan putuskan saat panik', 'Utang baru yang dibuat malam-malam tunggu sampai pagi.']])}<p style="margin-top:20px">Tulis dalam bentuk kalau-maka, misalnya: “Kalau harganya di atas Rp300 ribu, maka aku menunggu sampai besok.” Alat penyusunnya ada di <a href="#menunda">Kenapa aku menunda?</a></p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Bicara soal uang tanpa bertengkar</h2><p>Mulai dari angka dan perasaanmu sendiri, bukan dari kesalahan orang lain.</p></div><div style="display:grid;gap:14px">${kotak('Kamu boros banget sih. Uang habis terus.', 'Menyerang')}<div class="kotak" style="background:var(--kuning);color:#2a0d24"><strong>Mengajak</strong><pre>Bulan ini kita kurang Rp400 ribu, dan aku cemas soal uang sekolah. Bisa kita lihat berdua mana yang bisa ditunda?</pre></div></div></div></section>
    <section class="pita"><h2>Prompt: teman menimbang belanja</h2>${kotakSalin(`Bantu aku menimbang satu keputusan uang. Jangan menghakimi, dan jangan langsung melarang.

Yang ingin kubeli atau kulanjutkan: [barang atau usaha], Rp[jumlah].
Alasanku: [alasan].
Yang sudah telanjur kukeluarkan: Rp[jumlah, atau tidak ada].
Sisa uangku setelah kebutuhan wajib: Rp[jumlah].

1. Tanyakan dua hal yang paling bisa mengubah keputusanku. Tunggu jawabanku
2. Pisahkan alasan yang berupa kebutuhan, perasaan, dan sayang karena sudah keluar uang
3. Hitung totalnya, termasuk biaya yang sering terlupa
4. Beri tiga pilihan: lakukan, kecilkan, atau tunda, dengan akibat masing-masing
5. Jangan menyarankan utang, investasi, atau produk keuangan apa pun`)}<p class="kecil" style="margin-top:14px">Jangan menempelkan nomor rekening, kartu, atau tangkapan layar saldo.</p></section>
    <section class="pita gelap"><h2>Kalau utangnya sudah terasa menekan</h2><p>Tulis semuanya di satu kertas: kepada siapa, sisanya berapa, dan kapan jatuh temponya. Hubungi pemberi pinjaman sebelum terlambat dan tanyakan keringanan. Untuk pinjaman online, periksa izinnya lewat Kontak OJK 157.</p><p style="margin-top:14px">Ceritakan kepada satu orang yang kamu percaya. Saat terdesak, orang juga lebih mudah menerima tawaran palsu, jadi lanjutkan ke <a href="#psikologi-tipu">Psikologi penipuan</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {v: 0, ...ambil('psikologi-uang', {})};
      const nilai = ([k, , c]) => d[k] ?? c, catat = () => simpan('psikologi-uang', d);
      const hitung = () => {
        const [g, j, h] = HITUNG.map(nilai);
        if (!g || !j) { $('#u-hasil').textContent = 'Isi penghasilan dan jam kerjamu'; $('#u-ket').textContent = ''; return; }
        const jam = h / (g / j);
        $('#u-hasil').textContent = jam < 1 ? `${Math.round(jam * 60)} menit kerja` : `${jam.toLocaleString('id-ID', {maximumFractionDigits: jam < 10 ? 1 : 0})} jam kerja`;
        $('#u-ket').textContent = `Satu jam kerjamu bernilai sekitar Rp${angka(g / j)}. Barang ini memakai ${persen(h / g)} penghasilan sebulan. Masih sepadan?`;
      };
      const tahan = () => {
        const [p, w, m] = TAHAN.map(nilai), kurang = w - m, b = p / kurang;
        const [a, c] = !w ? ['Isi pengeluaran wajibmu', 'Makan, tempat tinggal, listrik, sekolah, dan cicilan.']
          : kurang <= 0 ? ['Bulan sepi pun masih tertutup', 'Sisihkan selisihnya untuk darurat sebelum menambah pengeluaran tetap.']
          : [b < 1 ? 'Kurang dari satu bulan' : `Sekitar ${b.toLocaleString('id-ID', {maximumFractionDigits: 1})} bulan`, `Di bulan sepi kamu kekurangan Rp${angka(kurang)}. ${b < 1 ? 'Cari satu pengeluaran yang bisa ditunda minggu ini, dan bicarakan dengan keluarga sekarang.' : `Untuk menambah satu bulan napas, kumpulkan Rp${angka(kurang)} lagi, atau turunkan pengeluaran wajibnya.`}`];
        $('#u-tahan').textContent = a; $('#u-saran').textContent = c;
      };
      const suara = () => { const r = SUARA[d.v] || SUARA[0]; $('#u-suara').textContent = r[1]; $('#u-coba').textContent = r[2]; tandaiPilih(akar, 'v', d.v); };
      akar.oninput = e => { const k = e.target.dataset.h || e.target.dataset.b; if (!k) return; d[k] = bilang(e.target.value); e.target.value = d[k] ? angka(d[k]) : ''; catat(); hitung(); tahan(); };
      akar.onclick = e => { const v = e.target.dataset.v; if (v) { d.v = +v; catat(); suara(); } };
      [...HITUNG, ...TAHAN].forEach(r => { const n = nilai(r); $('#u-' + r[0]).value = n ? angka(n) : ''; });
      hitung(); tahan(); suara();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
