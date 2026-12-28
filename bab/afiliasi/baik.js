{
  const TAHAP = [
    ['Belum 600 pengikut', ['Aktifkan akun khusus berbagi tautan. Tidak ada syarat pengikut, tetapi video dan live belum menghasilkan komisi.', 'Pilih satu jenis barang yang sudah kamu punya di rumah. Buat 10 video tanpa membeli apa pun.', 'Bagikan tautan produk ke orang yang memang bertanya, bukan ke semua grup.'], ['izin']],
    ['600 sampai 10 ribu', ['Pastikan identitasmu sudah diverifikasi dan kamu mengunggah dalam 28 hari terakhir.', 'Kerjakan 3 barang selama 30 hari, masing-masing 5 video dengan naskah berbeda.', 'Kirim data 10 pesanan pertama ke penjual dan minta komisi undangan.'], ['duakomisi']],
    ['Di atas 10 ribu', ['Lihat Skor Performa Promosi di aplikasi. Yang disarankan 4,5. Di bawah 3,0, jangkauanmu bisa terpengaruh.', 'Hentikan barang dengan retur tertinggi walau komisinya besar.', 'Tawarkan paket video berbayar ke tiga penjual yang barangnya sudah pernah laku lewat kamu.'], ['promo']],
  ];
  bab({
    id: 'afiliasi-baik', nama: `${BAIK.length} cara baik afiliasi`,
    html: () => pintu(`${BAIK.length} rahasia afiliasi yang tidak perlu disembunyikan`, 'Isinya tertulis di aturan resmi dan penelitian terbuka, tetapi panjang dan tersebar. Setiap cara di sini menyebutkan dasarnya.',
      `<div class="kertas"><h3>Akunmu sekarang</h3><div class="baris">${TAHAP.map((x, i) => `<button type="button" class="t" data-tahap="${i}" aria-pressed="false">${x[0]}</button>`).join('')}</div><div id="g-langkah" aria-live="polite" style="margin-top:16px"></div></div>`) + `
    <section class="pita">${BAIK.map(([n, j, k, l, s], i) => `<article class="temuan"><div><h2 style="font-size:24px">${i + 1}. ${n}</h2><span class="vonis ${j === 2 ? '' : 'ya'}" style="margin-top:10px">${DASAR_BAIK[j]}</span></div><div><p>${k}</p>${s.length ? rujuk(...s) : ''}</div><p><strong>Lakukan:</strong> ${l}</p></article>`).join('')}
      <p class="kecil" style="margin-top:18px">Penelitian nomor 4, 5, 6, dan 10 dilakukan di luar Indonesia. Aturan resmi di halaman ini milik TikTok Shop by Tokopedia per 28 Desember 2026.</p></section>
    <section class="pita gelap"><h2>Tiga prompt yang langsung bisa dipakai</h2>
      ${kotakSalin(`Saya afiliator (jenis barang) dengan (…) pengikut.
Data asli 30 hari: (… tayangan), (… klik), (… pesanan selesai), (… batal)
Tiga pertanyaan penonton yang paling sering: (…)
Penjual: (nama toko). Komisi terbuka sekarang: (…%)

Tulis pesan paling panjang 90 kata untuk meminta komisi undangan.
- Buka dengan pertanyaan penonton tentang barang mereka, bukan pujian
- Pakai hanya angka di atas. Jangan membulatkan ke atas
- Tawarkan satu hal yang jelas: 3 video baru dalam 14 hari
- Minta satu hal: komisi (…%) dan satu sampel
- Beri jalan mudah untuk menolak

Tulis juga jawaban kalau mereka menawar lebih rendah.`, 'Meminta komisi undangan')}
      <div style="height:18px"></div>${kotakSalin(`<barang>
(yang saya punya, sudah dipakai berapa lama, yang rusak atau mengecewakan)
</barang>
<ulasan>
(30 ulasan bintang 1 sampai 4)
</ulasan>

1. Kelompokkan keraguan pembeli. Hitung berapa kali muncul
2. Untuk 7 keraguan teratas, buat 7 video yang benar-benar berbeda: keadaan, pembuka, dan cara membuktikannya di depan kamera
3. Untuk tiap video: daftar gambar yang harus saya rekam sendiri, naskah 30 detik, dan kalimat pengungkapan komisi
4. Tandai video yang tidak bisa saya buat dengan jujur karena saya belum mengalaminya

Jangan mengarang hasil, angka, atau pengalaman.`, 'Tujuh video asli dari satu barang')}
      <div style="height:18px"></div>${kotakSalin(`<naskah>(…)</naskah>
<halaman_produk>(harga, bahan, ukuran, garansi, tanggal cek)</halaman_produk>
<aturan>(tempel aturan konten dari aplikasi)</aturan>

Periksa sebelum saya mengunggah. Tabel: kalimat | masalah | kutipan aturan | perbaikan
Periksa: beda dengan halaman produk, hasil yang dijanjikan, harga atau hadiah, ajakan keluar aplikasi, bagian buatan AI, dan komisi yang belum disebut.
Kalau aturannya tidak ada di tempelan saya, tulis “belum bisa diperiksa”.`, 'Pemeriksaan sebelum unggah')}</section>`,
    mulai(akar) {
      let d = ambil('tahap-afiliasi', 0);
      const gambar = () => {
        simpan('tahap-afiliasi', d); akar.querySelectorAll('[data-tahap]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.tahap === d));
        akar.querySelector('#g-langkah').innerHTML = `<ol>${TAHAP[d][1].map(x => `<li>${x}</li>`).join('')}</ol>${rujuk(...TAHAP[d][2])}`;
      };
      akar.onclick = e => { const t = e.target.dataset.tahap; if (t !== undefined) { d = +t; gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
