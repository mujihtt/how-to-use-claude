{
  const CONTOH = [['cuci AC Depok', 900, 9, 11.2], ['AC bocor setelah dicuci', 640, 38, 4.1], ['harga cuci AC', 1500, 6, 6.3], ['Dingin Jaya', 60, 31, 1.2], ['cara cuci AC sendiri', 2200, 12, 27.5]];
  const nilai = (t, k, p) => {
    const c = t ? k / t * 100 : 0;
    if (!t) return ['Belum ada data', 'Isi jumlah tayangan dari laporan Performa.', ''];
    if (t < 100) return ['Datanya masih sedikit', 'Jangan mengambil keputusan dari kurang dari 100 tayangan. Tunggu, atau lihat rentang 3 bulan.', ''];
    if (p > 20) return ['Belum dianggap jawaban yang baik', 'Cek apakah jenis halamanmu cocok dengan 10 besar. Kalau tidak cocok, buat halaman lain. Kalau topiknya bukan keahlianmu, tinggalkan.', 'tidak'];
    if (p > 8) return ['Hampir sampai', 'Ini tempat terbaik untuk bekerja. Tambahkan bukti nyata, jawab satu pertanyaan yang belum terjawab, dan tautkan dari dua halamanmu yang lain.', 'ya'];
    if (c < 2) return ['Terlihat, tetapi dilewati', 'Perbaiki judul dan ringkasannya. Lalu buka hasil Google-nya: mungkin sudah dijawab ringkasan AI, peta, atau iklan. Kalau begitu, pindahkan tenagamu.', ''];
    return ['Sudah bekerja', 'Jangan dibongkar. Periksa apakah pengunjungnya menghubungimu, lalu buat halaman untuk pertanyaan berikutnya.', 'ya'];
  };
  const des = x => x.toLocaleString('id-ID', {maximumFractionDigits: 1});
  bab({
    id: 'seo-ukur', nama: 'Baca Search Console',
    html: () => pintu('Satu baris data, satu tindakan', 'Salin satu baris dari laporan Performa di Search Console. Atau pilih contoh di bawah.',
      `<div class="kertas"><div class="petak tiga" style="gap:10px 16px">${[['t', 'Tayangan'], ['k', 'Klik'], ['p', 'Posisi rata-rata']].map(([k, n]) => `<div style="border:0;padding:0"><label for="u-${k}">${n}</label><input type="text" inputmode="decimal" id="u-${k}" data-u="${k}" maxlength="9" autocomplete="off"></div>`).join('')}</div><div class="baris" style="margin-top:14px">${CONTOH.map(([n], i) => `<button type="button" class="t" data-c="${i}">${n}</button>`).join('')}</div>
        <div aria-live="polite" style="margin-top:18px"><span class="vonis" id="u-vonis"></span><p id="u-ctr"></p><p id="u-aksi" style="margin-top:8px"></p></div></div>`) + `
    <section class="pita"><h2>Arti tiga angka itu</h2><div class="petak tiga"><div><h3>Tayangan</h3><p>Berapa kali tautanmu muncul. Belum tentu dilihat orang.</p></div><div><h3>Klik</h3><p>Berapa kali orang masuk ke situsmu dari Google.</p></div><div><h3>Posisi rata-rata</h3><p>Rata-rata dari banyak orang, tempat, dan hari. Posisi 6 tidak berarti kamu selalu nomor 6.</p></div></div>${rujuk('seoposisi')}</section>
    <section class="pita lembut"><h2>Contoh laporan dan keputusannya</h2><table class="stack"><thead><tr><th>Pencarian</th><th>Tayangan</th><th>Klik</th><th>Posisi</th><th>Keputusan</th></tr></thead><tbody>${CONTOH.map(([n, t, k, p]) => `<tr><td><strong>${n}</strong></td><td data-l="Tayangan">${angka(t)}</td><td data-l="Klik">${k}</td><td data-l="Posisi">${des(p)}</td><td data-l="Keputusan">${nilai(t, k, p)[0]}</td></tr>`).join('')}</tbody></table><p class="kecil" style="margin-top:12px">Angkanya rekaan. Batas 100 tayangan, posisi 8 dan 20, serta 2% adalah pegangan penyusun, bukan aturan Google.</p></section>
    <section class="pita"><div class="dua"><div><h2>Yang benar-benar perlu dicatat</h2>${kotakSalin(`Minggu: 5-11 Januari 2027
Chat dari situs: 4 (2 cuci AC, 2 AC bocor)
Telepon dari Maps: 6
Jadi bekerja: 5
Laba: Rp430.000
Jam untuk SEO: 2,5
Yang diubah minggu ini: judul halaman harga
Tanggal diubah: 6 Januari
Dinilai lagi: 3 Februari`, 'Catatan mingguan')}</div><div><h2>Tanyakan satu hal</h2><p>“Tahu kami dari mana, Bu?”</p><p>Jawabannya sering lebih berguna daripada laporan. Beri tautan WhatsApp yang berbeda di Maps dan di situs, supaya asalnya terlihat dari kalimat pembukanya.</p>${kotakSalin(`https://wa.me/6281200000000?text=Halo%2C%20saya%20lihat%20di%20Google%20Maps`, 'Tautan untuk Maps')}</div></div></section>
    <section class="pita lembut"><h2>Kalau turun, periksa berurutan</h2><ol class="alir"><li><h3>Salah lihat</h3><p>Bandingkan rentang hari yang sama. Data dua hari terakhir belum lengkap.</p></li><li><h3>Musim</h3><p>Cuci AC dan les punya bulan sepi. Cek Google Trends.</p></li><li><h3>Teknis</h3><p>Situs mati, noindex terpasang, atau alamat berubah.</p></li><li><h3>Keamanan</h3><p>Lihat laporan Masalah Keamanan dan Tindakan Manual.</p></li><li><h3>Pembaruan Google</h3><p>Cocokkan tanggalnya. Tunggu sampai selesai sebelum mengubah besar-besaran.</p></li></ol>${rujuk('seoturun')}</section>
    <section class="pita gelap"><h2>Januari 2027: siapkan catatanmu</h2><p>Pada 16 Desember 2026 Google mengumumkan lebih dulu pembaruan inti untuk Januari 2027. Fokusnya cara menilai isi, termasuk kebaruannya, terutama untuk pertanyaan yang panjang dan rumit. Tanggalnya belum disebut.</p><p><strong>Lakukan sekarang:</strong> unduh data 16 bulan dari Search Console, perbaiki harga dan tahun yang sudah basi, lalu jangan panik saat angkanya bergerak. Perbaikan setelah pembaruan inti bisa butuh beberapa bulan untuk terlihat.</p>${rujuk('seostatus', 'seointi')}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let v = {t: 900, k: 9, p: 11.2, ...ambil('seo-ukur', {})};
      const gambar = () => { simpan('seo-ukur', v); const [n, a, c] = nilai(v.t, v.k, v.p); $('#u-vonis').textContent = n; $('#u-vonis').className = 'vonis ' + c; $('#u-aksi').textContent = a; $('#u-ctr').textContent = v.k > v.t ? 'Klik tidak mungkin lebih banyak daripada tayangan. Cek lagi angkanya.' : v.t ? `Dari 100 tayangan, ${des(v.k / v.t * 100)} diklik.` : ''; };
      const isi = () => akar.querySelectorAll('[data-u]').forEach(e => { e.value = String(v[e.dataset.u]).replace('.', ','); });
      akar.oninput = e => { const k = e.target.dataset.u; if (k) { v[k] = k === 'p' ? Math.min(1000, parseFloat(e.target.value.replace(',', '.').replace(/[^\d.]/g, '')) || 0) : +e.target.value.replace(/\D/g, ''); gambar(); } };
      akar.onclick = e => { const c = e.target.dataset.c; if (c) { const [, t, k, p] = CONTOH[c]; v = {t, k, p}; isi(); gambar(); } };
      isi(); gambar(); return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
