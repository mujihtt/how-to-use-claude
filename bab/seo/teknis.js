{
  const GEJALA = [
    ['Halamanku tidak ada di Google', ['Cari <code>site:alamatmu.com</code>. Kalau muncul, halamannya sudah tersimpan. Masalahnya ada di peringkat.', 'Kalau tidak muncul, buka Search Console lalu pakai Pemeriksaan URL.', 'Cari tulisan <code>noindex</code> di halaman. Di WordPress, cek Pengaturan, Membaca, “Halangi mesin pencari”.', 'Buka <code>alamatmu.com/robots.txt</code>. Baris <code>Disallow: /</code> menutup seluruh situs.', 'Minta pengindeksan. Google butuh beberapa hari sampai beberapa minggu, dan tidak menjamin.']],
    ['Muncul, tetapi versinya salah', ['Satu isi bisa punya beberapa alamat: dengan www, tanpa www, atau dengan <code>?ref=</code>.', 'Pilih satu alamat utama. Arahkan yang lain dengan pengalihan 301.', 'Pasang <code>rel="canonical"</code> ke alamat utama.', 'Isi yang sama di beberapa alamat tidak otomatis dihukum. Itu hanya tidak rapi.']],
    ['Situsnya lambat', ['Uji di PageSpeed Insights, bagian ponsel.', 'Kecilkan foto dulu. Foto 4 MB langsung dari ponsel tidak perlu sebesar itu di layar.', 'Tulis lebar dan tinggi gambar supaya halaman tidak melompat.', 'Hapus plugin, video otomatis, dan pop-up yang tidak menghasilkan apa pun.', 'Targetnya: isi utama muncul dalam 2,5 detik, tanggapan di bawah 200 milidetik, dan pergeseran di bawah 0,1.']],
    ['Kunjungan tiba-tiba turun', ['Bandingkan dengan periode yang sama tahun lalu. Mungkin musimnya.', 'Lihat laporan Tindakan Manual dan Masalah Keamanan.', 'Cek apakah turunnya di semua halaman atau hanya satu.', 'Cocokkan tanggalnya dengan pembaruan Google.', 'Jangan mengubah semuanya sekaligus. Kamu tidak akan tahu mana yang menolong.']],
    ['Mau pindah alamat', ['Buat daftar alamat lama dan baru, satu per satu.', 'Pasang pengalihan 301 ke halaman yang isinya sama, bukan semuanya ke beranda.', 'Pakai alat Perubahan Alamat di Search Console.', 'Biarkan pengalihannya aktif selama mungkin.']],
  ];
  const ISI = {n: 'Dingin Jaya', j: 'HVACBusiness', p: '+62 812-0000-0000', a: 'Jl. Contoh No. 1', k: 'Depok', v: 'Jawa Barat', z: '16421', u: 'https://dinginjaya.example/', b: '08:00', t: '17:00'};
  const NAMA = {n: 'Nama usaha', p: 'Telepon', a: 'Jalan', k: 'Kota', v: 'Provinsi', z: 'Kode pos', u: 'Alamat situs', b: 'Buka', t: 'Tutup'};
  const TIPE = [['HVACBusiness', 'Servis AC'], ['Restaurant', 'Rumah makan'], ['AutoRepair', 'Bengkel'], ['HairSalon', 'Salon'], ['Store', 'Toko'], ['ProfessionalService', 'Jasa profesional'], ['LocalBusiness', 'Usaha lain']];
  const data = v => `<script type="application/ld+json">\n${JSON.stringify({'@context': 'https://schema.org', '@type': v.j, name: v.n, url: v.u, telephone: v.p, address: {'@type': 'PostalAddress', streetAddress: v.a, addressLocality: v.k, addressRegion: v.v, postalCode: v.z, addressCountry: 'ID'}, openingHoursSpecification: [{'@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: v.b, closes: v.t}]}, null, 2).replace(/</g, '\\u003c')}\n<\/script>`;
  bab({
    id: 'seo-teknis', nama: 'Teknis tanpa pusing',
    html: () => pintu('Teknis hanya perlu benar, tidak perlu sempurna', 'Pilih gejalanya, lalu periksa dari atas ke bawah. Berhenti saat masalahnya ketemu.',
      `<div class="kertas"><label for="t-g">Gejala</label><select id="t-g">${GEJALA.map(([n], i) => `<option value="${i}">${n}</option>`).join('')}</select><ol id="t-l" aria-live="polite" style="margin-top:14px"></ol></div>`) + `
    <section class="pita"><h2>Pasang sekali, lalu lupakan</h2><div class="petak tiga">
      <div><h3>Search Console</h3><p>Gratis dari Google. Tanpa ini kamu menebak dalam gelap. Pasang di hari pertama.</p></div><div><h3>HTTPS</h3><p>Alamat harus diawali https. Penyedia hosting umumnya memberi sertifikat gratis.</p></div><div><h3>Peta situs</h3><p>WordPress membuatnya sendiri di <code>/wp-sitemap.xml</code>. Untuk situs kecil, ini membantu tetapi tidak wajib.</p></div>
      <div><h3>Tampilan ponsel</h3><p>Buka situsmu dari ponsel murah dengan kuota biasa. Isi versi ponsel harus sama lengkapnya.</p></div><div><h3>Tautan ke dalam</h3><p>Setiap halaman penting harus bisa dicapai dari halaman lain. Pakai kata yang jelas, bukan “klik di sini”.</p></div><div><h3>Cadangan</h3><p>Simpan salinan sebelum mengganti tema, plugin, atau alamat.</p></div></div>${rujuk('seomulai', 'seorayap', 'seocepat', 'seoturun')}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Pembuat data usaha</h2><p>Kode ini membantu Google membaca nama, alamat, dan jam bukamu. Isinya harus sama dengan yang terlihat di halaman.</p><label for="t-j" style="margin-top:12px">Jenis</label><select id="t-j" data-t="j">${TIPE.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select><div class="dua" style="gap:8px 16px;margin-top:8px">${Object.keys(NAMA).map(k => `<div><label for="t-${k === 't' ? 'tutup' : k}">${NAMA[k]}</label><input type="text" id="t-${k === 't' ? 'tutup' : k}" data-t="${k}" maxlength="120" autocomplete="off"></div>`).join('')}</div></div>
      <div><div id="t-hasil"></div><p class="kecil" style="margin-top:12px">Berlaku untuk Senin sampai Sabtu. Ubah harinya kalau berbeda. Tempel di dalam <code>head</code>, lalu uji di Rich Results Test milik Google. Kode ini tidak menjamin tampilan khusus, dan tidak menaikkan peringkat dengan sendirinya.</p>${rujuk('seoinci')}</div></div></section>
    <section class="pita"><h2>Kode yang sering dibutuhkan</h2><div class="dua">${kotakSalin(`<!-- Jangan tampilkan halaman ini di Google -->
<meta name="robots" content="noindex">

<!-- Alamat utama untuk isi yang sama -->
<link rel="canonical" href="https://dinginjaya.example/cuci-ac-depok">

<!-- Gambar yang tidak membuat halaman melompat -->
<img src="ac-beji.jpg" width="800" height="600" loading="lazy"
     alt="Teknisi membersihkan filter AC di Beji">`, 'HTML')}${kotakSalin(`User-agent: *
Disallow: /admin/

Sitemap: https://dinginjaya.example/sitemap.xml`, 'robots.txt')}</div><p style="margin-top:14px"><strong>Jangan memakai robots.txt untuk menyembunyikan halaman.</strong> Alamatnya masih bisa muncul kalau ada situs lain yang menautkannya. Pakai <code>noindex</code>, atau kata sandi untuk hal rahasia.</p>${rujuk('seojudul')}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {...ISI, ...ambil('seo-teknis', {})};
      const gejala = () => { $('#t-l').innerHTML = GEJALA[$('#t-g').value][1].map(x => `<li>${x}</li>`).join(''); }, kode = () => { simpan('seo-teknis', v); $('#t-hasil').innerHTML = kotakSalin(data(v), 'Tempel di halamanmu'); };
      akar.querySelectorAll('[data-t]').forEach(e => { e.value = v[e.dataset.t]; });
      akar.oninput = e => { if (e.target.id === 't-g') gejala(); const k = e.target.dataset.t; if (k) { v[k] = e.target.value; kode(); } };
      gejala(); kode(); return () => { akar.oninput = null; };
    },
  });
}
