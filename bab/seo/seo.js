{
  const ISI = [['s', 'Pencarian sebulan', 600], ['c', 'Yang mengeklik kamu (%)', 8], ['w', 'Yang menghubungi (%)', 15], ['d', 'Yang jadi membayar (%)', 40], ['l', 'Laba per pembeli (Rp)', 100000], ['j', 'Jam kerja SEO sebulan', 8]];
  const rp = x => 'Rp' + angka(Math.round(x));
  const JALUR = [
    ['Jasa yang mendatangi rumah', ['Google Maps', 'Halaman per layanan', 'YouTube atau TikTok'], 'Orang mencari saat butuh. Profil Maps bisa dibuat tanpa website.', '#seo-maps'],
    ['Toko atau warung', ['Google Maps', 'Foto dan ulasan', 'Website, belakangan'], 'Jarak ikut menentukan. Kamu tidak perlu menang di seluruh kota.', '#seo-maps'],
    ['Jualan di marketplace', ['Judul dan atribut produk', 'Video cara pakai', 'Website, kalau produkmu khas'], 'Pembelinya mencari di dalam aplikasi. Mulai dari sana.', '#seo-toko'],
    ['Jasa online dan freelance', ['Halaman jasa dan contoh kerja', 'Artikel dari pekerjaan nyata', 'Tautan dari klien'], 'Yang dicari adalah bukti bahwa kamu pernah mengerjakannya.', '#seo-halaman'],
    ['Blog, iklan, dan afiliasi', ['Topik sempit yang kamu alami', 'Data atau foto sendiri', 'Daftar pembaca di luar Google'], 'Ini jalur yang paling berat. AI bisa menjawab pertanyaan umum tanpa klik ke situsmu.', '#seo-afiliasi'],
  ];
  bab({
    id: 'seo', nama: 'SEO worth it?',
    html: () => pintu('SEO adalah muncul saat orang sedang mencari yang kamu jual', 'Isi angkanya. Kalau hasilnya kecil, masalahnya mungkin bukan peringkatmu, melainkan jumlah pencari atau labanya.',
      `<div class="kertas"><div class="dua" style="gap:10px 22px;align-items:end">${ISI.map(([k, j]) => `<div><label for="s-${k}">${j}</label><input type="text" inputmode="numeric" id="s-${k}" data-s="${k}" maxlength="10" autocomplete="off"></div>`).join('')}</div></div>`) + `
    <section class="pita"><div class="dua"><div aria-live="polite"><span class="vonis" id="s-vonis"></span><span class="angka" id="s-jam" style="font-size:clamp(38px,5vw,60px)"></span><p>laba per jam kerja SEO</p><p id="s-ket" style="margin-top:10px"></p></div>
      <div><h2>Dari pencarian ke uang</h2><div id="s-corong" style="margin-top:14px"></div><p class="kecil" style="margin-top:12px">Angka awalnya rekaan. Persentasenya baru berguna setelah kamu ganti dengan catatanmu sendiri.</p></div></div></section>
    <section class="pita lembut"><h2>Mulai dari jalur yang cocok</h2><div class="baris" style="margin-top:14px">${JALUR.map(([n], i) => `<button type="button" class="t" data-jalur="${i}" aria-pressed="false">${n}</button>`).join('')}</div><div id="s-jalur" aria-live="polite" style="margin-top:20px"></div></section>
    <section class="pita"><h2>Yang perlu kamu tahu sebelum mulai</h2><div class="petak">
      <div><span class="angka">91%</span><p>pangsa Google di antara mesin pencari di Indonesia. Pencarian di dalam Shopee, TikTok, dan AI tidak ikut dihitung.</p>${rujuk('seopangsa')}</div>
      <div><span class="angka">1,74%</span><p>halaman baru masuk 10 besar dalam setahun. Kalau yang kosong dan bukan bahasa Inggris dibuang, angkanya 6,11%.</p>${rujuk('seolama')}</div>
      <div><span class="angka">8% : 15%</span><p>kunjungan yang berakhir dengan klik ke situs: 8% saat ada ringkasan AI, 15% saat tidak ada.</p>${rujuk('seopew')}</div>
      <div><span class="angka">Rp0</span><p>biaya untuk muncul di hasil biasa. Tidak ada yang bisa membayar Google supaya peringkat Maps-nya naik.</p>${rujuk('seolokal')}</div></div></section>
    <section class="pita lembut"><h2>Google bekerja dalam empat tahap</h2><ol class="alir">
      <li><h3>1. Menemukan</h3><p>Google mengikuti tautan dari halaman lain, atau membaca peta situsmu.</p></li><li><h3>2. Membaca dan menyimpan</h3><p>Isinya dipahami, lalu disimpan. Tidak semua halaman disimpan.</p></li><li><h3>3. Memilih</h3><p>Saat orang mencari, Google memilih yang paling cocok dengan maksudnya.</p></li><li><h3>4. Diklik</h3><p>Orang memilih dari judul, ringkasan, foto, dan bintangnya.</p></li></ol>
      <p style="margin-top:18px">Perubahan bisa terlihat dalam beberapa jam atau baru terasa setelah beberapa bulan. Tunggu beberapa minggu sebelum menilai.</p>${rujuk('seomulai')}</section>
    <section class="pita gelap"><h2>Urutan belajar</h2><div class="petak tiga"><div><h3>Hari ini</h3><p><a href="#seo-maps">Rapikan Google Maps</a>, lalu <a href="#seo-kata">cari kata kuncinya</a>.</p></div><div><h3>Minggu ini</h3><p><a href="#seo-halaman">Tulis satu halaman</a>, <a href="#seo-konten">isi dengan pengalaman nyata</a>, dan <a href="#seo-teknis">periksa teknisnya</a>.</p></div><div><h3>Bulan ini</h3><p><a href="#seo-tautan">Cari tautan yang jujur</a>, <a href="#seo-ukur">baca datanya</a>, dan tiru <a href="#seo-contoh">contoh 8 minggu</a>.</p></div></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {...Object.fromEntries(ISI.map(x => [x[0], x[2]])), jalur: 0, ...ambil('seo', {})}; if (!JALUR[v.jalur]) v.jalur = 0;
      const des = x => x.toLocaleString('id-ID', {maximumFractionDigits: x < 10 ? 1 : 0});
      const gambar = () => {
        simpan('seo', v); const k = v.s * v.c / 100, w = k * v.w / 100, b = w * v.d / 100, u = v.j ? b * v.l / v.j : 0;
        const c = !v.j ? ['Isi jam kerjanya', ''] : u < UPAH_JAM ? ['Belum worth it', 'tidak'] : u < UPAH_JAM * 1.5 ? ['Hampir', ''] : ['Worth it', 'ya'];
        $('#s-vonis').textContent = c[0]; $('#s-vonis').className = 'vonis ' + c[1]; $('#s-jam').textContent = rp(u);
        $('#s-ket').textContent = `Laba sekitar ${rp(b * v.l)} sebulan dari ${des(b)} pembeli. Hitungan ini baru berlaku setelah halamanmu muncul. Bulan-bulan pertama bisa nol.`;
        $('#s-corong').innerHTML = [['Pencarian', v.s], ['Klik', k], ['Menghubungi', w], ['Membayar', b]].map(([n, x]) => `<div class="b lebar"><span>${n}</span><i style="width:${v.s ? Math.max(1, Math.min(100, x / v.s * 100)) : 1}%"></i><b>${des(x)}</b></div>`).join('');
        const [, p, t, l] = JALUR[v.jalur]; akar.querySelectorAll('[data-jalur]').forEach(e => e.setAttribute('aria-pressed', +e.dataset.jalur === v.jalur));
        $('#s-jalur').innerHTML = `<ol class="alir">${p.map((x, i) => `<li><h3>${i + 1}. ${x}</h3></li>`).join('')}</ol><p style="margin-top:14px">${t} <a href="${l}">Buka babnya</a>.</p>`;
      };
      akar.querySelectorAll('[data-s]').forEach(e => { e.value = v[e.dataset.s]; });
      akar.oninput = e => { const k = e.target.dataset.s; if (k) { v[k] = Math.min('cwd'.includes(k) ? 100 : 1e10, +e.target.value.replace(/\D/g, '')); gambar(); } };
      akar.onclick = e => { const j = e.target.dataset.jalur; if (j) { v.jalur = +j; gambar(); } };
      gambar(); return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
