{
  const TAYANG = [1e3, 2500, 5e3, 1e4, 25e3, 5e4, 1e5, 25e4, 5e5, 1e6, 25e5, 5e6];
  const JALAN = [
    ['Konten kreator', 'Iklan platform, sponsor, produk sendiri', 'Riset ide, naskah, potongan klip', 'Pengalaman, wajah, selera, kedekatan dengan penonton'],
    ['Afiliator', 'Komisi dari barang yang terjual', 'Menyaring produk, naskah, membaca data', 'Mencoba barangnya dan berkata jujur'],
    ['Freelancer', 'Hasil kerja untuk klien', 'Draf, riset, administrasi, proposal', 'Memahami masalah klien dan menjamin mutunya'],
    ['Produk digital', 'Templat, panduan, atau kelas', 'Kerangka, contoh, halaman penjualan', 'Keahlian yang sudah terbukti'],
    ['Reseller', 'Selisih harga dan layanan', 'Deskripsi, perbandingan pemasok, hitungan', 'Memilih barang dan menangani keluhan'],
  ];
  const rp = x => 'Rp' + angka(Math.round(x));
  bab({
    id: 'penghasilan', nama: 'Hitung target tayangan',
    html: () => pintu('Hitung dulu berapa tayangan yang dibutuhkan untuk targetmu', 'Kalkulator untuk afiliator. Angka awalnya hanya contoh, bukan rata-rata. Ganti dengan data dari dasbormu.',
      `<div class="kertas dua" style="gap:22px 32px"><div style="display:grid;gap:10px">
        ${[['tayang', 'Tayangan sebulan', 0, TAYANG.length - 1, 1, 5], ['klik', 'Yang mengeklik tautan', .1, 5, .1, 1], ['beli', 'Pengeklik yang membeli', .2, 10, .2, 2], ['harga', 'Harga rata-rata barang', 10, 1000, 10, 80], ['komisi', 'Komisi', 1, 30, 1, 8], ['jam', 'Jam kerja sebulan', 5, 200, 5, 40]]
          .map(([k, j, a, b, c, v]) => `<div><label for="c-${k}">${j} <output id="co-${k}"></output></label><input type="range" id="c-${k}" min="${a}" max="${b}" step="${c}" value="${v}"></div>`).join('')}</div>
        <div aria-live="polite"><h3>Komisi sebulan</h3><span class="angka" id="c-hasil" style="font-size:clamp(34px,4.4vw,54px)"></span><p id="c-perjam" style="margin:8px 0 18px"></p><div id="c-corong"></div><small>Batang memakai skala logaritma supaya jumlah pembeli terlihat.</small><p id="c-target" style="margin-top:16px"></p></div></div>`) + `
    <section class="pita"><h2>Kenyataan yang jarang diiklankan</h2><div class="petak">
      <div><span class="angka">67%</span><p>dari 5.095 kreator dalam survei tahun 2026 menghasilkan kurang dari US$10.000 setahun dari konten. Bagi 62% responden, konten bukan sumber penghasilan utama.</p>${rujuk('kreator')}</div>
      <div><span class="angka">5%</span><p>kreator dalam survei lain menghasilkan lebih dari US$200.000 setahun. Lebih dari separuhnya di bawah US$15.000.</p>${rujuk('neoreach')}</div>
      <div><span class="angka">−5,2%</span><p>pendapatan bulanan penulis lepas di Upwork setelah ChatGPT hadir. Yang bayarannya tinggi justru lebih terdampak dalam jangka pendek.</p>${rujuk('lepas', 'lepas2')}</div>
      <div><span class="angka">−30%</span><p>lowongan menulis di sebuah platform kerja lepas menurut studi lain. Laporan Upwork menyebut pekerjaan bernilai rendah berkurang dan pekerjaan bernilai tinggi justru terbantu.</p>${rujuk('lepas3', 'upwork')}</div></div>
      <p style="margin-top:26px">Angka kreator di atas berasal dari survei internasional. Survei penghasilan afiliator Indonesia yang bisa dirujuk belum ditemukan saat bab ini disusun, jadi waspadalah pada klaim “rata-rata” tanpa sumber.</p></section>
    <section class="pita lembut"><h2>Lima jalan, lima hal yang dibayar</h2><table class="stack"><thead><tr><th>Jalan</th><th>Dibayar untuk</th><th>Bisa dibantu AI</th><th>Harus tetap milikmu</th></tr></thead><tbody>
      ${JALAN.map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Dibayar untuk">${r[1]}</td><td data-l="Bisa dibantu AI">${r[2]}</td><td data-l="Harus tetap milikmu">${r[3]}</td></tr>`).join('')}</tbody></table>
      <p style="margin-top:20px">Kolom terakhir adalah alasan orang membayar kamu. Kalau semua pekerjaannya bisa dibuat AI dalam semenit, pesaingmu juga bisa.</p></section>
    <section class="pita"><h2>Uji coba 30 hari</h2><ol class="alir">
      <li><h3>Hari 1 sampai 3</h3><p>Pilih satu jalan dan satu kelompok orang. Tulis target yang bisa dihitung dan batas rugimu.</p></li><li><h3>Hari 4 sampai 10</h3><p>Buat 5 konten, atau hubungi 10 calon klien. Jangan membeli kursus atau alat dulu.</p></li><li><h3>Hari 11 sampai 24</h3><p>Ulangi yang paling banyak ditanggapi. Ubah satu hal setiap kali.</p></li><li><h3>Hari 25 sampai 30</h3><p>Hitung hasil per jam. Lanjutkan, ubah, atau berhenti.</p></li></ol></section>
    <section class="pita gelap"><h2>Prompt untuk memilih jalanmu</h2>${kotakSalin(`Bantu saya memilih satu cara menambah penghasilan untuk diuji selama 30 hari.

Keahlian dan pengalaman nyata saya: (…)
Waktu: (8 jam seminggu). Modal yang boleh hilang: Rp(…). Alat: (ponsel dan laptop)
Yang tidak mau saya lakukan: (tampil di kamera, berutang)

Wawancarai saya dulu, paling banyak 5 pertanyaan, satu per satu.
Lalu bandingkan 3 pilihan: siapa yang membayar, kenapa mereka memilih saya, langkah minggu pertama, dan penyebab gagal yang paling mungkin.

Rekomendasikan satu. Jangan menyebut perkiraan penghasilan kecuali kamu bisa menunjukkan hitungan dan asumsinya.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), K = ['tayang', 'klik', 'beli', 'harga', 'komisi', 'jam'], TARGET = 3e6, lama = ambil('penghasilan', {});
      for (const k of K) if (lama[k] != null) $('#c-' + k).value = lama[k];
      const des = x => x.toLocaleString('id-ID', {maximumFractionDigits: 1});
      const gambar = () => {
        const v = Object.fromEntries(K.map(k => [k, +$('#c-' + k).value]));
        simpan('penghasilan', v);
        const t = TAYANG[v.tayang], klik = t * v.klik / 100, beli = klik * v.beli / 100, perTayang = v.klik / 100 * v.beli / 100 * v.harga * 1e3 * v.komisi / 100, hasil = t * perTayang;
        const teks = {tayang: angka(t), klik: des(v.klik) + '%', beli: des(v.beli) + '%', harga: rp(v.harga * 1e3), komisi: v.komisi + '%', jam: v.jam + ' jam'};
        for (const k of K) $('#co-' + k).textContent = teks[k];
        $('#c-hasil').textContent = rp(hasil);
        $('#c-perjam').textContent = `Setara ${rp(hasil / v.jam)} per jam kerja, sebelum pajak, pembatalan, dan biaya.`;
        /* Panjang batang memakai skala logaritma supaya jumlah pembeli tetap terlihat. */
        const p = x => Math.max(2, Math.log10(x + 1) / Math.log10(t + 1) * 100);
        $('#c-corong').innerHTML = [['Melihat', t], ['Mengeklik', klik], ['Membeli', beli]].map(([n, x], i) => `<div class="b"><span>${n}</span><i style="width:${p(x)}%;${i === 2 ? 'background:var(--kuning)' : ''}"></i><b>${des(x)}</b></div>`).join('');
        $('#c-target').innerHTML = `<strong>Untuk ${rp(TARGET)} sebulan</strong> kamu butuh sekitar ${angka(Math.ceil(TARGET / perTayang / 1e3) * 1e3)} tayangan dengan angka ini.`;
      };
      akar.oninput = gambar; gambar();
      return () => { akar.oninput = null; };
    },
  });
}
