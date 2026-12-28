{
  const ISI = [['a', 'Jumlah artikel', 10], ['k', 'Pengunjung per artikel sebulan', 150], ['t', 'Yang mengeklik ke toko (%)', 20], ['b', 'Yang membeli (%)', 3], ['r', 'Batal dan retur (%)', 10], ['u', 'Komisi per pesanan (Rp)', 10000], ['s', 'Bulan sepi di awal', 4], ['j', 'Jam per artikel', 5], ['w', 'Jam merawat per bulan', 2], ['c', 'Biaya per bulan (Rp)', 25000]];
  const DES = ['t', 'b', 'r', 'j', 'w'], BATAS = {t: 100, b: 100, r: 100, s: 12};
  const MODE = [['Tautan biasa, Rp10 ribu', 10000, 3], ['Komisi tambahan, Rp40 ribu', 40000, 1.5], ['Kursus atau langganan, Rp150 ribu', 150000, .5]];
  const rp = x => (Math.round(x) < 0 ? '−Rp' : 'Rp') + angka(Math.abs(Math.round(x)));
  const hitung = v => {
    const per = v.t / 100 * v.b / 100 * (1 - v.r / 100) * v.u, kunjung = v.a * v.k, bulan = kunjung * per, aktif = Math.max(0, 12 - v.s), jam = v.a * v.j + 12 * v.w, laba = bulan * aktif - 12 * v.c;
    return {per, kunjung, bulan, aktif, jam, laba, perJam: jam ? laba / jam : 0, butuh: per && aktif ? (UPAH_JAM * 1.5 * jam + 12 * v.c) / aktif / per : 0};
  };
  const JENIS = [
    ['A atau B', 'Rak bambu atau besi untuk dapur lembap', 'ya', 'Orangnya sudah mau membeli, tinggal memilih.'],
    ['Ukuran dan kecocokan', 'Rice cooker 0,6 liter cukup untuk berapa orang?', 'ya', 'Kamu bisa mengukurnya sendiri. Jawabannya angka, bukan pendapat.'],
    ['Setelah dipakai lama', 'Rak bambu setelah 6 bulan: bagian yang berjamur', 'ya', 'Butuh waktu, jadi sulit ditiru.'],
    ['Masalah lalu barangnya', 'Listrik 900 watt sering turun saat memasak', 'ya', 'Selesaikan masalahnya dulu. Barang hanya salah satu jawabannya.'],
    ['Daftar terbaik', '10 rak dapur terbaik 2027', 'tidak', 'Kecuali kamu mencoba kesepuluhnya.'],
    ['Pengertian', 'Apa itu rak dapur?', 'tidak', 'AI bisa menjawabnya, dan orangnya belum mau membeli.'],
    ['Kode kupon', 'Kode promo toko X hari ini', 'tidak', 'Cepat basi. Kupon palsu membuat orang tidak percaya lagi.'],
  ];
  bab({
    id: 'seo-afiliasi', nama: 'Afiliasi lewat SEO',
    html: () => pintu('Bisa digabung. Tetapi 10 artikel dengan komisi Rp10 ribu tidak akan menggajimu', 'Ini hitungan setahun, termasuk bulan-bulan sepi di awal. Pilih jenis komisi, lalu ganti angkanya.',
      `<div class="kertas"><div class="baris">${MODE.map(([n], i) => `<button type="button" class="t" data-mode="${i}">${n}</button>`).join('')}</div><div class="dua" style="gap:10px 22px;margin-top:14px;align-items:end">${ISI.map(([k, n]) => `<div><label for="e-${k}">${n}</label><input type="text" inputmode="decimal" id="e-${k}" data-e="${k}" maxlength="10" autocomplete="off"></div>`).join('')}</div></div>`) + `
    <section class="pita"><div class="dua"><div aria-live="polite"><span class="vonis" id="e-vonis"></span><span class="angka" id="e-jam" style="font-size:clamp(38px,5vw,60px)"></span><p>per jam kerja, selama tahun pertama</p><p id="e-ket" style="margin-top:10px"></p><p id="e-butuh"></p></div>
      <div><h2>Pengunjung yang dibutuhkan</h2><p>Supaya mencapai sekitar Rp30 ribu per jam, dengan jam kerja dan biayamu:</p><div id="e-batang" style="margin-top:14px"></div><p class="kecil" style="margin-top:12px">Semua persentase awal adalah anggapan penyusun, bukan rata-rata pasar. Yang membeli dibuat lebih sedikit untuk komisi besar, karena barangnya lebih mahal. Ganti dengan angka dari dasbormu.</p></div></div></section>
    <section class="pita lembut"><h2>Jadi, kapan worth it?</h2><div class="petak tiga">
      <div><h3>Sebagai tambahan: ya</h3><p>Kamu sudah punya situs jasa atau channel. Tautan afiliasi hanya menumpang di halaman yang memang berguna.</p></div>
      <div><h3>Sebagai usaha utama: berat</h3><p>Butuh topik yang benar-benar kamu alami, komisi besar per penjualan, dan sanggup menunggu setahun.</p></div>
      <div><h3>Untuk uang bulan ini: tidak</h3><p>Pakai <a href="#sampingan">sampingan yang dibayar per pekerjaan</a>. Tulis artikelnya di sela waktu.</p></div></div></section>
    <section class="pita"><h2>Pencarian yang mendekati pembelian</h2><table class="stack"><thead><tr><th>Jenis</th><th>Contoh</th><th>Penilaian</th><th>Alasan</th></tr></thead><tbody>${JENIS.map(([n, c, v, a]) => `<tr><td><strong>${n}</strong></td><td data-l="Contoh">${c}</td><td data-l="Penilaian"><span class="vonis ${v}">${v === 'ya' ? 'Kerjakan' : 'Lewati'}</span></td><td data-l="Alasan">${a}</td></tr>`).join('')}</tbody></table></section>
    <section class="pita lembut"><h2>Empat jebakan khusus gabungan ini</h2>${[
      ['Tautannya mati sebelum artikelnya ramai', 'Tautan TikTok Shop yang dibagikan mati setelah paling lama 100 hari. Artikelmu mungkin baru mendapat pengunjung setelah itu.', 'Catat setiap tautan dan tanggalnya. Ganti setiap tiga bulan. Untuk program lain, baca masa berlakunya.', ['tautan']],
      ['Komisinya terbentur batas', 'Tautan biasa Shopee disebut dibatasi Rp10.000 per pesanan. Artikel yang butuh 5 jam menjadi sulit balik modal.', 'Dahulukan barang dengan komisi tambahan dari penjual, atau program yang membayar lebih besar per penjualan.', ['batasshopee']],
      ['Dianggap halaman afiliasi tipis', 'Google tidak melarang afiliasi. Yang melanggar adalah menyalin deskripsi dan ulasan penjual tanpa tambahan apa pun.', 'Tambahkan pengukuran, foto pemakaian, perbandingan, dan kekurangan.', ['seospam', 'seoulasan']],
      ['Tautannya tidak diberi tanda', 'Google meminta tautan iklan atau berbayar diberi rel="sponsored". Pembaca juga perlu tahu bahwa kamu mendapat komisi.', 'Tulis satu kalimat di atas artikel, sebelum tautan pertama. Bukan di bagian paling bawah.', ['seorel']],
    ].map(([n, t, l, s]) => `<article class="temuan"><h3>${n}</h3><div><p>${t}</p>${rujuk(...s)}</div><p><strong>Lakukan:</strong> ${l}</p></article>`).join('')}</section>
    <section class="pita gelap"><h2>Lanjutkan ke contohnya</h2><p>Satu artikel utuh yang bisa dibedah, lembar tautan, dan rencana 90 hari ada di <a href="#afiliasi-artikel">contoh artikel afiliasi</a>. Untuk memilih kata dan judulnya, pakai <a href="#seo-kata">pencari kata kunci</a> dan <a href="#seo-halaman">pemeriksa judul</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {...Object.fromEntries(ISI.map(x => [x[0], x[2]])), ...ambil('seo-afiliasi', {})};
      const isi = () => akar.querySelectorAll('[data-e]').forEach(e => { e.value = String(v[e.dataset.e]).replace('.', ','); });
      const gambar = () => {
        simpan('seo-afiliasi', v); const h = hitung(v);
        akar.querySelectorAll('[data-mode]').forEach(b => { const m = MODE[b.dataset.mode]; b.setAttribute('aria-pressed', m[1] === v.u && m[2] === v.b); });
        const c = !h.jam ? ['Isi jam kerjanya', ''] : h.perJam < UPAH_JAM ? ['Tidak worth it', 'tidak'] : h.perJam < UPAH_JAM * 1.5 ? ['Perbaiki dulu', ''] : ['Worth it', 'ya'];
        $('#e-vonis').textContent = c[0]; $('#e-vonis').className = 'vonis ' + c[1]; $('#e-jam').textContent = rp(h.perJam);
        $('#e-ket').textContent = `${angka(h.kunjung)} pengunjung sebulan memberi komisi sekitar ${rp(h.bulan)}. Setelah ${h.aktif} bulan berjalan dan dikurangi biaya setahun, hasilnya ${rp(h.laba)} untuk ${angka(h.jam)} jam kerja.`;
        $('#e-butuh').textContent = !h.butuh ? 'Isi komisi, klik, pembeli, dan bulan sepi supaya kebutuhannya bisa dihitung.' : h.butuh > h.kunjung ? `Kamu perlu sekitar ${angka(Math.ceil(h.butuh / 100) * 100)} pengunjung sebulan supaya layak.` : 'Pengunjungnya sudah cukup menurut angka ini. Pastikan persentasenya nyata.';
        const B = MODE.map(([n, u, b]) => [n, hitung({...v, u, b}).butuh]), atas = Math.max(...B.map(x => x[1]), 1);
        $('#e-batang').innerHTML = B.map(([n, x]) => `<div class="b lebar"><span>${n}</span><i style="width:${Math.max(1, x / atas * 100)}%"></i><b>${x ? angka(Math.ceil(x / 100) * 100) : '–'}</b></div>`).join('');
      };
      akar.onclick = e => { const m = e.target.dataset.mode; if (m) { [, v.u, v.b] = MODE[m]; isi(); gambar(); } };
      akar.oninput = e => { const k = e.target.dataset.e; if (!k) return; v[k] = Math.min(BATAS[k] ?? 1e8, DES.includes(k) ? parseFloat(e.target.value.replace(',', '.').replace(/[^\d.]/g, '')) || 0 : +e.target.value.replace(/\D/g, '')); gambar(); };
      isi(); gambar(); return () => { akar.onclick = akar.oninput = null; };
    },
  });
}
