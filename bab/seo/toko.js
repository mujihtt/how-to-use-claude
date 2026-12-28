{
  const ISI = {b: 'Rak Bumbu Dapur', m: 'Kayu Jati', u: '30 cm', f: 'Muat 12 Botol', w: 'Tempel Dinding', k: ''};
  const NAMA = {b: 'Nama barang seperti yang diketik pembeli', m: 'Bahan atau merek', u: 'Ukuran atau jumlah', f: 'Fungsi utama', w: 'Cara pakai atau tempat', k: 'Warna atau varian (boleh kosong)'};
  bab({
    id: 'seo-toko', nama: 'SEO marketplace dan YouTube',
    html: () => pintu('Di marketplace, pembeli mengetik nama barang, bukan nama tokomu', 'Susun judul dari potongan yang jelas. Urutannya mulai dari yang paling mungkin diketik.',
      `<div class="kertas">${Object.keys(ISI).map(k => `<label for="q-${k}" style="margin-top:6px">${NAMA[k]}</label><input type="text" id="q-${k}" data-q="${k}" maxlength="60" autocomplete="off">`).join('')}<p id="q-judul" aria-live="polite" style="font:700 22px/1.35 var(--judul);margin-top:16px;overflow-wrap:anywhere"></p><div class="baris" style="margin-top:10px"><button type="button" class="t" id="q-salin">Salin judul</button><span class="kecil" id="q-ket"></span></div></div>`) + `
    <section class="pita"><h2>Judul produk sebelum dan sesudah</h2><table class="stack"><thead><tr><th>Sebelum</th><th>Sesudah</th></tr></thead><tbody>${[
      ['RAK CANTIK MURAH TERLARIS VIRAL PROMO', 'Rak Bumbu Dapur Kayu Jati 30 cm Muat 12 Botol Tempel Dinding'], ['Sambal Mama Enak Banget', 'Sambal Cumi Botol 150 g Pedas Sedang Tahan 14 Hari di Kulkas'], ['Kaos Polos Premium Quality', 'Kaos Polos Katun 24s Pria Lengan Pendek Hitam Ukuran S sampai XXL'],
    ].map(r => `<tr><td>${r[0]}</td><td data-l="Sesudah"><strong>${r[1]}</strong></td></tr>`).join('')}</tbody></table><p style="margin-top:14px">Tulis hanya yang benar. Menyebut “jati” untuk kayu lain mungkin menambah klik, tetapi juga menambah pengembalian barang dan bintang satu.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Yang dikerjakan di halaman produk</h2><ol><li>Ketik nama barang di kotak pencarian aplikasi. Catat saran yang muncul.</li><li>Pilih kategori yang paling dalam, lalu isi semua atribut.</li><li>Foto pertama: barang utuh, terang, tanpa tulisan yang penuh.</li><li>Foto kedua: ukuran dibandingkan dengan benda yang dikenal.</li><li>Tiga baris pertama deskripsi menjawab ukuran, isi paket, dan waktu kirim.</li><li>Ubah satu hal saja setiap dua minggu, lalu bandingkan.</li></ol></div>
      <div><h2>Hati-hati dengan “bocoran algoritma”</h2><p>Banyak blog menulis persentase seperti “kata kunci 40%, penjualan 30%”. Saya tidak menemukan sumber resmi Shopee atau Tokopedia untuk angka semacam itu. Anggap sebagai tebakan.</p><p>Cara yang lebih aman: lihat laporan pencarian di dasbor tokomu, lalu uji sendiri.</p><p>Jangan membeli ulasan atau membuat pesanan palsu. <a href="#trik-rival">Lihat tanda-tandanya</a>.</p></div></div></section>
    <section class="pita"><h2>YouTube: tiga hal yang dinilai pencariannya</h2><div class="petak tiga"><div><h3>Kecocokan</h3><p>Judul, deskripsi, dan isi video cocok dengan yang dicari.</p></div><div><h3>Keterlibatan</h3><p>Misalnya lama ditonton untuk pencarian itu.</p></div><div><h3>Mutu</h3><p>Tanda bahwa channelnya ahli dan dipercaya di topik itu.</p></div></div>${rujuk('seoytcari')}<p style="margin-top:14px"><strong>Tag tidak penting.</strong> YouTube menyebut gunanya terutama untuk salah ketik. Pakai waktumu untuk judul dan 30 detik pertama.</p>${rujuk('seoyttag')}
      <div class="dua" style="margin-top:22px">${kotakSalin(`Judul: AC Netes Setelah Dicuci? Cek Selang Ini Dulu

AC menetes sehari setelah dicuci belum tentu salah cuci. Di video ini saya menuang segelas air ke talang untuk memeriksa selang buangannya.

00:00 Tanda selang tersumbat
00:20 Cara mengetes dengan segelas air
01:10 Kapan harus memanggil teknisi

Cuci AC di Depok dan Beji, mulai Rp75 ribu: https://dinginjaya.example/cuci-ac-depok`, 'Contoh judul dan deskripsi')}<div><h3>Satu bahan, empat tempat</h3><ul><li><strong>Situs:</strong> artikel dengan foto dan langkah</li><li><strong>YouTube:</strong> video dua menit</li><li><strong>TikTok atau Reels:</strong> 25 detik, masalahnya di detik pertama</li><li><strong>Google Maps:</strong> satu foto dan satu kalimat</li></ul><p style="margin-top:12px">Pakai bahasa pembeli yang sama di semuanya. Untuk hitungan uangnya, lihat <a href="#youtube">YouTube worth it?</a></p></div></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {...ISI, ...ambil('seo-toko', {})}, judul = () => Object.keys(ISI).map(k => (v[k] || '').trim()).filter(Boolean).join(' ');
      const gambar = () => { simpan('seo-toko', v); const j = judul(), pro = j.match(/\b(termurah|terlaris|viral|promo|murah|best seller)\b/gi), w = j.toLowerCase().split(/\s+/), g = w.filter((x, i) => x.length > 2 && w.indexOf(x) !== i);
        $('#q-judul').textContent = j || '(kosong)'; $('#q-ket').textContent = `${j.length} huruf. ` + (pro ? `Buang kata “${pro[0]}”, karena tidak menjelaskan barangnya.` : g.length ? `Kata “${g[0]}” terulang.` : 'Cek batas huruf di marketplace-mu.'); };
      akar.querySelectorAll('[data-q]').forEach(e => { e.value = v[e.dataset.q]; });
      akar.oninput = e => { const k = e.target.dataset.q; if (k) { v[k] = e.target.value; gambar(); } };
      akar.onclick = e => { if (e.target.id === 'q-salin') salinTeks(judul(), e.target); };
      gambar(); return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
