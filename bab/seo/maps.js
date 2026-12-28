{
  const CEK = [
    ['Profil sudah diklaim dan diverifikasi', 3], ['Nama sama persis dengan papan nama, tanpa kata tambahan', 3], ['Kategori utama paling tepat', 3], ['Alamat benar, atau disembunyikan kalau pelanggan tidak datang', 2], ['Daerah layanan diisi per kota atau kecamatan', 1], ['Nomor WhatsApp aktif', 2], ['Jam buka benar, termasuk hari libur', 2], ['Minimal 10 foto asli: depan, dalam, hasil kerja, orangnya', 2], ['Layanan atau produk diisi dengan harga mulai', 2], ['Semua ulasan 3 bulan terakhir dibalas', 2], ['Ada cara tetap untuk meminta ulasan setelah pekerjaan selesai', 2], ['Tautan ke halaman layanan, bukan hanya beranda', 1],
  ];
  const TOTAL = CEK.reduce((a, b) => a + b[1], 0);
  bab({
    id: 'seo-maps', nama: 'SEO Google Maps',
    html: () => pintu('Untuk usaha lokal, mulai dari Maps, bukan dari blog', 'Centang yang sudah beres. Yang belum akan diurutkan dari yang paling penting.',
      `<div class="kertas"><span class="angka" id="m-skor"></span><p>dari ${TOTAL} poin</p><div style="margin-top:12px">${CEK.map(([t], i) => `<label style="display:flex;gap:10px;font-weight:500;padding:7px 0;align-items:start"><input type="checkbox" data-m="${i}" style="width:20px;height:20px;flex:none;margin-top:2px;accent-color:#d94838"><span>${t}</span></label>`).join('')}</div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Kerjakan ini dulu</h2><ol id="m-dulu" aria-live="polite" style="margin-top:12px"></ol><p class="kecil">Bobotnya pegangan penyusun, bukan rumus Google.</p></div>
      <div><h2>Tiga hal yang dinilai Google</h2><p><strong>Kecocokan:</strong> seberapa cocok profilmu dengan yang dicari.</p><p><strong>Jarak:</strong> seberapa jauh kamu dari pencari. Ini tidak bisa kamu ubah.</p><p><strong>Dikenal:</strong> termasuk jumlah ulasan, bintang, dan tautan ke usahamu.</p><p>Tidak ada cara membayar supaya peringkatnya naik.</p>${rujuk('seolokal')}</div></div></section>
    <section class="pita lembut"><h2>Nama usaha: jangan ditambah kata kunci</h2><table class="stack"><thead><tr><th>Ditulis di Maps</th><th>Penilaian</th></tr></thead><tbody>
      <tr><td>Dingin Jaya Servis AC Murah Depok 24 Jam</td><td data-l="Penilaian"><span class="vonis tidak">Berisiko ditangguhkan</span><p>Papan namanya hanya “Dingin Jaya”.</p></td></tr><tr><td>Dingin Jaya</td><td data-l="Penilaian"><span class="vonis ya">Benar</span><p>“Servis AC” ditaruh di kategori, “Depok” di alamat atau daerah layanan.</p></td></tr></tbody></table>${rujuk('seonama')}</section>
    <section class="pita"><h2>Contoh isi profil yang siap ditiru</h2><p>Usaha rekaan. Isi hanya hal yang benar tentang usahamu.</p><div class="dua" style="margin-top:18px">${kotakSalin(`Nama: Dingin Jaya
Kategori utama: Layanan perbaikan AC
Daerah layanan: Beji, Pancoran Mas, Sukmajaya
Jam: Senin sampai Sabtu 08.00-17.00, Minggu tutup
Layanan:
- Cuci AC 0,5 sampai 1 PK, mulai Rp75.000
- Cuci AC 1,5 sampai 2 PK, mulai Rp95.000
- Periksa AC bocor, Rp50.000, dipotong dari biaya perbaikan

Deskripsi:
Kami mencuci dan memperbaiki AC rumah di Depok sejak 2019. Teknisi datang membawa alas lantai dan menunjukkan foto sebelum dan sesudah. Harga disebut sebelum bekerja. Kami tidak menerima AC sentral atau AC mobil.`, 'Isi profil')}
      <div style="display:grid;gap:16px">${kotakSalin(`Terima kasih, Bu. AC kamar depan sudah selesai hari ini.

Kalau berkenan, boleh tulis pengalaman Ibu di Google: (tautan ulasan). Ceritakan apa adanya, termasuk kalau ada yang kurang. Ini membantu tetangga yang sedang mencari.`, 'Meminta ulasan')}${kotakSalin(`Mohon maaf, Pak. Teknisi kami memang terlambat dua jam dan tidak memberi kabar. Itu salah kami. Mulai minggu ini setiap keterlambatan lebih dari 15 menit wajib dikabari. Saya akan menghubungi Bapak untuk pemeriksaan ulang tanpa biaya.`, 'Membalas bintang dua')}</div></div>
      <p style="margin-top:16px"><strong>Jangan memberi diskon atau hadiah sebagai ganti ulasan.</strong> Google melarangnya, termasuk untuk menghapus ulasan buruk. Mintalah kepada semua pelanggan, bukan hanya yang puas.</p>${rujuk('seoulas')}</section>
    <section class="pita lembut"><h2>Usaha tanpa toko</h2><div class="petak tiga"><div><h3>Boleh ikut</h3><p>Kalau kamu mendatangi pelanggan, isi daerah layanan dan sembunyikan alamat rumahmu.</p></div><div><h3>Batasnya 20 daerah</h3><p>Ditulis per kota, kode pos, atau wilayah. Tidak bisa berbentuk radius.</p></div><div><h3>Jangan membuat alamat palsu</h3><p>Satu usaha satu profil untuk satu lokasi. Kotak pos dan alamat orang lain tidak diterima.</p></div></div>${rujuk('seoarea', 'seonama')}</section>
    <section class="pita gelap"><h2>Rutinitas 30 menit setiap Senin</h2><ol class="alir"><li><h3>5 menit</h3><p>Cek jam buka dan hari libur minggu ini.</p></li><li><h3>10 menit</h3><p>Unggah tiga foto pekerjaan minggu lalu.</p></li><li><h3>10 menit</h3><p>Balas semua ulasan dengan satu detail nyata.</p></li><li><h3>5 menit</h3><p>Catat telepon, chat, dan permintaan rute dari laporan profil.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let ok = ambil('seo-maps', []);
      const gambar = () => { simpan('seo-maps', ok); $('#m-skor').textContent = ok.reduce((a, i) => a + (CEK[i]?.[1] || 0), 0);
        const s = CEK.map((c, i) => [...c, i]).filter(c => !ok.includes(c[2])).sort((a, b) => b[1] - a[1]).slice(0, 4); $('#m-dulu').innerHTML = s.map(c => `<li>${c[0]}</li>`).join('') || '<li>Semua beres. Lanjutkan rutinitas mingguannya.</li>'; };
      akar.querySelectorAll('[data-m]').forEach(e => { e.checked = ok.includes(+e.dataset.m); });
      akar.onchange = e => { const i = e.target.dataset.m; if (i !== undefined) { ok = e.target.checked ? [...ok, +i] : ok.filter(x => x !== +i); gambar(); } };
      gambar(); return () => { akar.onchange = null; };
    },
  });
}
