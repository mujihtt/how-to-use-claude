{
  const ISI = [['m', 'Uang masuk sebulan (Rp)', 1200000], ['b', 'Biaya sebulan (Rp)', 100000], ['j', 'Jam mengerjakan, sebulan', 16], ['t', 'Jam tak terlihat, sebulan', 10], ['a', 'Modal awal (Rp)', 0], ['g', 'Gaji utama sebulan (Rp)', UPAH_RATA]];
  const SYARAT = [['ulang', 'Pembelinya bisa membayar lagi bulan depan'], ['kontrak', 'Kontrak kerjaku tidak melarang, dan ini bukan pesaing kantorku'], ['kantor', 'Aku tidak memakai jam, alat, atau data kantor'], ['tidur', 'Tidurku tidak berkurang']];
  const rp = x => (Math.round(x) < 0 ? '−Rp' : 'Rp') + angka(Math.abs(Math.round(x)));
  bab({
    id: 'sampingan', nama: 'Side hustle worth it?',
    html: () => pintu('Side hustle yang worth it dibayar lebih mahal daripada jam kerjamu', 'Omzet tidak menjawab apa-apa. Hitung yang tersisa per jam, termasuk jam yang mudah terlupa: mencari pembeli, di jalan, revisi, dan menagih.',
      `<div class="kertas"><div class="dua" style="gap:10px 22px;align-items:end">${ISI.map(([k, j]) => `<div><label for="w-${k}">${j}</label><input type="text" inputmode="numeric" id="w-${k}" data-w="${k}" maxlength="11" autocomplete="off"></div>`).join('')}</div>
        <div style="display:grid;gap:2px;margin-top:12px">${SYARAT.map(([k, n]) => `<label style="display:flex;gap:12px;align-items:center;min-height:44px;cursor:pointer"><input type="checkbox" data-syarat="${k}" style="width:24px;height:24px;flex:none;margin:0;accent-color:#d94838"><span>${n}</span></label>`).join('')}</div></div>`) + `
    <section class="pita"><div class="dua"><div aria-live="polite"><span class="vonis" id="w-vonis"></span><div><span class="angka" id="w-jam" style="font-size:clamp(38px,5vw,60px)"></span></div><p>bersih per jam</p><p id="w-ket" style="margin-top:10px"></p><ul id="w-kurang"></ul></div>
      <div><h2>Dibandingkan dengan</h2><div id="w-batang" style="margin-top:14px"></div><p class="kecil">Upah rata-rata buruh Agustus 2026 adalah Rp3,42 juta. Dibagi 173 jam, pembagi yang biasa dipakai untuk upah lembur, hasilnya sekitar Rp20 ribu. Pembagian itu hitungan penyusun.</p>${rujuk('upahbps', 'ojolugm')}</div></div></section>
    <section class="pita lembut"><h2>Batas yang dipakai</h2><div class="petak tiga">
      <div><h3>Di bawah upah per jammu</h3><p><strong>Tidak worth it</strong> sebagai sumber uang. Lembur atau istirahat lebih menguntungkan, kecuali kamu sedang belajar dan ada tanggal berhentinya.</p></div>
      <div><h3>Sampai satu setengah kalinya</h3><p><strong>Perbaiki dulu.</strong> Naikkan harga, kurangi revisi, atau cari pembeli yang membayar setiap bulan.</p></div>
      <div><h3>Di atas satu setengah kali</h3><p><strong>Worth it.</strong> Selisihnya menutup lelah, bulan sepi, dan tidak adanya tunjangan.</p></div></div><p class="kecil" style="margin-top:18px">Angka satu setengah adalah pegangan penyusun, bukan aturan resmi.</p></section>
    <section class="pita"><h2>Kenyataan sebelum mulai</h2><div class="petak">
      <div><span class="angka">46%</span><p>dari 1.000 responden kelas menengah punya pekerjaan sampingan. Lebih dari separuhnya melakukannya untuk kebutuhan harian. Kamu tidak sendirian, dan sainganmu banyak.</p>${rujuk('kelassampingan')}</div>
      <div><span class="angka">US$200</span><p>adalah nilai tengah hasil side hustle sebulan di Amerika, padahal rata-ratanya US$891. Artinya rata-rata ditarik naik oleh sedikit orang. Data serupa untuk Indonesia tidak ditemukan.</p>${rujuk('mediansampingan')}</div>
      <div><span class="angka">2 arah</span><p>dampaknya ke pekerjaan utama. Penelitian menemukan pikiranmu bisa tertinggal di sampingan, tetapi rasa berdaya darinya juga memperbaiki kerja. Manfaatnya lebih kuat daripada gangguannya.</p>${rujuk('hustle')}</div>
      <div><span class="angka">Boleh</span><p>menurut Kementerian Ketenagakerjaan, selama tidak mengganggu pekerjaan utama dan tidak ada benturan kepentingan. Untuk PNS tidak ada larangan tegas, tetapi disiplin dan larangan menyalahgunakan wewenang tetap berlaku.</p>${rujuk('bolehsampingan', 'asnsampingan')}</div></div></section>
    <section class="pita lembut"><h2>Uji empat minggu tanpa mengorbankan pekerjaan utama</h2><ol class="alir">
      <li><h3>Minggu 1: jual dulu</h3><p>Tawarkan ke 10 orang sebelum membuat apa pun. Paling lama 6 jam.</p></li><li><h3>Minggu 2: satu pembeli</h3><p>Kerjakan satu pesanan berbayar. Catat setiap jam, termasuk membalas chat.</p></li><li><h3>Minggu 3: ulangi</h3><p>Naikkan harga sedikit untuk pembeli kedua. Buat templat dari pesanan pertama.</p></li><li><h3>Minggu 4: putuskan</h3><p>Isi kalkulator dengan angka asli. Lanjut, perbaiki satu hal, atau berhenti.</p></li></ol>
      <p style="margin-top:22px">Belum punya ide? Lihat <a href="#sampingan-daftar">12 sampingan yang dihitung</a> dengan ukuran yang sama.</p></section>
    <section class="pita gelap"><h2>Minta AI membantah rencanamu</h2>${kotakSalin(`Saya karyawan (bidang) dengan gaji Rp(…) sebulan. Waktu kosong saya: (hari dan jam).
Rencana sampingan: (…)
Harga: Rp(…). Pembeli yang sudah saya kenal: (…)
Isi kontrak kerja tentang pekerjaan lain: (tempel, atau “belum saya baca”)

1. Hitung uang bersih per jam. Masukkan jam mencari pembeli, perjalanan, revisi, dan menagih. Tulis semua asumsinya
2. Hitung lagi kalau hanya separuh pembeli yang datang
3. Bandingkan dengan upah saya per jam (gaji dibagi 173)
4. Sebutkan 3 alasan terkuat untuk tidak melakukannya
5. Kalau masih layak, tulis uji 4 minggu yang paling banyak memakai 6 jam seminggu, dengan angka untuk berhenti
6. Tandai bagian kontrak yang harus saya tanyakan ke HR

Jangan menyemangati saya. Jangan mengarang tarif pasar.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {...Object.fromEntries(ISI.map(x => [x[0], x[2]])), s: [], ...ambil('sampingan', {})};
      const gambar = () => {
        simpan('sampingan', v); const bersih = v.m - v.b, jam = v.j + v.t, hasil = jam ? perJam(v) : 0, acuan = v.g ? v.g / JAM_SEBULAN : UPAH_JAM, kali = hasil / acuan, balik = v.a && bersih > 0 ? Math.ceil(v.a / bersih) : 0;
        const kurang = SYARAT.filter(([k]) => !v.s.includes(k)), nilai = !jam || !v.m ? -1 : kali < 1 ? 0 : kali < 1.5 ? 1 : 2;
        $('#w-vonis').textContent = ['Isi angkanya', 'Tidak worth it', 'Perbaiki dulu', kurang.length ? 'Angkanya layak, syaratnya belum' : 'Worth it'][nilai + 1];
        $('#w-vonis').className = 'vonis ' + (nilai === 0 ? 'tidak' : nilai === 2 && !kurang.length ? 'ya' : '');
        $('#w-jam').textContent = rp(hasil);
        $('#w-ket').textContent = nilai < 0 ? 'Uang masuk dan jam kerja harus diisi.' : bersih <= 0 ? 'Biayamu sama dengan atau lebih besar daripada uang masuk.' : `${kali.toLocaleString('id-ID', {maximumFractionDigits: 2})} kali upahmu per jam. Tersisa ${rp(bersih)} sebulan untuk ${angka(jam)} jam, atau sekitar ${(jam / 4.33).toLocaleString('id-ID', {maximumFractionDigits: 1})} jam seminggu.${balik ? ` Modal kembali dalam ${angka(balik)} bulan.` : ''}${nilai < 2 ? ` Supaya layak, uang masuknya perlu sekitar ${rp(Math.ceil((acuan * 1.5 * jam + v.b) / 1e4) * 1e4)}.` : ''}`;
        $('#w-kurang').innerHTML = kurang.map(([, n]) => `<li>Belum terpenuhi: ${n.toLowerCase()}</li>`).join('');
        const B = [['Sampinganmu', hasil], ['Upahmu per jam', acuan], ['Upah rata-rata buruh', UPAH_JAM], ['Ojol, nilai tengah riset UGM', 16667]], atas = Math.max(...B.map(x => x[1]), 1);
        $('#w-batang').innerHTML = B.map(([n, x], i) => `<div class="b lebar"><span>${n}</span><i style="width:${Math.max(1, x / atas * 100)}%;${i ? '' : 'background:var(--kuning)'}"></i><b>${rp(x)}</b></div>`).join('');
      };
      akar.querySelectorAll('[data-w]').forEach(e => { e.value = v[e.dataset.w]; }); akar.querySelectorAll('[data-syarat]').forEach(e => { e.checked = v.s.includes(e.dataset.syarat); });
      akar.oninput = e => { const k = e.target.dataset.w; if (k) { v[k] = Math.min(1e10, +e.target.value.replace(/\D/g, '')); gambar(); } };
      akar.onchange = e => { const k = e.target.dataset.syarat; if (k) { v.s = e.target.checked ? [...v.s, k] : v.s.filter(x => x !== k); gambar(); } };
      gambar();
      return () => { akar.oninput = akar.onchange = null; };
    },
  });
}
