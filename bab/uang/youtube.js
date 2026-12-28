/* RPM awal: US$0,34 dikali kurs sekitar Rp18.440 (28 Desember 2026), dibulatkan. Dipakai juga youtube-jalan.js. */
const RPM_ID = 6300;
{
  const ISI = [['v', 'Tayangan sebulan, semua video', 8000], ['w', 'Menit ditonton per tayangan', 2.6], ['n', 'Video baru sebulan', 8], ['h', 'Jam kerja per video', 6], ['r', 'Uang iklan per 1.000 tayangan (Rp)', RPM_ID], ['l', 'Uang lain dari channel, sebulan (Rp)', 0]];
  const rp = x => (Math.round(x) < 0 ? '−Rp' : 'Rp') + angka(Math.abs(Math.round(x))), des = x => x.toLocaleString('id-ID', {maximumFractionDigits: 1});
  const UBAH = [
    ['Uang iklan video dan Premium, kreator baru', '1.000 subscriber dan 4.000 jam tonton setahun, atau 10 juta tayangan Shorts dalam 90 hari', '1.000 subscriber dan 8.000 jam tonton setahun, atau 20 juta tayangan Shorts dalam 90 hari'],
    ['Uang iklan Shorts', 'Cukup sudah masuk program', 'Harus menjaga 10 juta tayangan Shorts dalam 90 hari terakhir'],
    ['Super Chat, langganan, dan Shopping', '500 subscriber dan 3.000 jam tonton setahun, atau 3 juta tayangan Shorts dalam 90 hari', 'Tidak berubah'],
    ['Dianggap aktif', 'Mengunggah atau memposting dalam 6 bulan', 'Salah satu: 1.000 jam tonton setahun, 1 juta tayangan Shorts dalam 90 hari, 2 video panjang setiap 90 hari, atau 5 Shorts setiap 90 hari'],
    ['Yang sudah menjadi mitra', 'Berjalan seperti biasa', 'Tetap mitra, tetapi harus menyetujui aturan baru di YouTube Studio paling lambat 31 Januari 2027'],
  ];
  bab({
    id: 'youtube', nama: 'YouTube worth it?',
    html: () => pintu('Channel kecil yang hanya mengandalkan iklan bisa dibayar sekitar seribu rupiah per jam', 'Isi angka channel yang kamu bayangkan. Lihat uang iklannya, jam tontonnya, dan apakah lolos syarat baru yang mulai berlaku 1 Februari 2027.',
      `<div class="kertas"><div class="dua" style="gap:10px 22px;align-items:end">${ISI.map(([k, j]) => `<div><label for="y-${k}">${j}</label><input type="text" inputmode="${k === 'w' ? 'decimal' : 'numeric'}" id="y-${k}" data-y="${k}" maxlength="11" autocomplete="off"></div>`).join('')}</div></div>`) + `
    <section class="pita"><div class="dua"><div aria-live="polite"><span class="vonis" id="y-vonis"></span><div><span class="angka" id="y-jam" style="font-size:clamp(38px,5vw,60px)"></span></div><p>per jam kerja</p><p id="y-ket" style="margin-top:10px"></p><p id="y-perlu"></p></div>
      <div><h2>Jam tonton setahun</h2><div id="y-batang" style="margin-top:14px"></div><p id="y-lolos" aria-live="polite"></p><p class="kecil">Dihitung dengan anggapan tayanganmu sama setiap bulan. Tayangan Shorts di feed tidak masuk hitungan jam. Angka awal RPM dan menit tonton memakai perkiraan model Dynamoi untuk penonton Indonesia: US$0,34 dan 2,6 menit, dengan kurs sekitar Rp18.440. Channelmu bisa berbeda jauh, jadi ganti dengan angka dari YouTube Studio.</p>${rujuk('rpmid')}</div></div></section>
    <section class="pita lembut"><h2>Yang berubah pada 1 Februari 2027</h2><table class="stack"><thead><tr><th>Hal</th><th>Sampai 31 Januari 2027</th><th>Mulai 1 Februari 2027</th></tr></thead><tbody>${UBAH.map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Sampai 31 Januari 2027">${r[1]}</td><td data-l="Mulai 1 Februari 2027">${r[2]}</td></tr>`).join('')}</tbody></table>
      <p style="margin-top:20px"><strong>Sudah memenuhi syarat lama?</strong> Daftar sekarang. Peninjauannya biasanya sekitar sebulan. Halaman YouTube tidak menjelaskan nasib pendaftaran yang masih ditinjau saat aturan berganti, jadi jangan menunggu minggu terakhir.</p>${rujuk('ypp27', 'ypp')}</section>
    <section class="pita"><h2>Angka yang perlu kamu tahu</h2><div class="petak">
      <div><span class="angka">Rp6,3 juta</span><p>kira-kira uang iklan dari satu juta tayangan penonton Indonesia, menurut perkiraan model tadi. Rata-rata semua negara hampir enam kali lebih besar.</p>${rujuk('rpmid')}</div>
      <div><span class="angka">+1,4</span><p>subscriber sebulan adalah nilai tengah channel aktif yang punya 100 sampai 499 subscriber. Untuk 500 sampai 999, nilai tengahnya +3,7.</p>${rujuk('vidiq')}</div>
      <div><span class="angka">Rp1,3 juta</span><p>saldo terkecil supaya AdSense mengirim uangnya. Dengan perkiraan tadi, itu sekitar 206 ribu tayangan.</p>${rujuk('adsense')}</div>
      <div><span class="angka">55% : 45%</span><p>bagian kreator dari iklan video panjang dan dari jatah kolam Shorts. RPM di atas adalah perkiraan bagian kreator, jadi jangan dipotong lagi.</p>${rujuk('ytbagi')}</div></div></section>
    <section class="pita lembut"><h2>Jadi, worth it atau tidak?</h2><div class="petak tiga">
      <div><h3>Untuk uang bulan ini</h3><p><strong>Tidak.</strong> Bayaran iklan baru datang setelah lolos syarat, ditinjau, lalu mencapai saldo minimal.</p></div>
      <div><h3>Untuk membawa pembeli</h3><p><strong>Ya, kalau jasanya sudah ada.</strong> Satu klien bisa bernilai lebih besar daripada puluhan ribu tayangan, dan tidak perlu 1.000 subscriber.</p></div>
      <div><h3>Untuk jangka panjang</h3><p><strong>Boleh, dengan batas.</strong> Tetapkan jam seminggu dan tanggal menilai. Jangan berhenti kerja karena satu video ramai.</p></div></div>
      <p style="margin-top:22px">Lihat <a href="#youtube-jalan">enam jalan YouTube, kisah nyata, dan contoh rencananya</a>.</p></section>
    <section class="pita gelap"><h2>Prompt untuk menguji rencana channel</h2>${kotakSalin(`Rencana channel: (topik). Jasa atau produk yang sudah saya jual: (…, atau “belum ada”)
Waktu: (…) jam seminggu. Saya bisa membuat video tentang: (pengalaman nyata)
Angka dari YouTube Studio, kalau ada: (tayangan, menit tonton, RPM)

1. Siapa penontonnya, dan apa yang mungkin mereka beli dari saya?
2. Hitung uang per jam kalau hanya dari iklan. Pakai angka saya. Kalau tidak ada, minta, jangan mengarang
3. Hitung lagi kalau channel ini membawa 1 klien sebulan
4. Sebutkan 3 alasan terkuat untuk tidak membuat channel ini
5. Tulis uji 90 hari: jumlah video, batas jam, dan angka untuk berhenti

Jangan menjanjikan viral. Tandai semua dugaan.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), v = {...Object.fromEntries(ISI.map(x => [x[0], x[2]])), ...ambil('youtube', {})};
      const gambar = () => {
        simpan('youtube', v); const iklan = v.v / 1000 * v.r, jam = v.n * v.h, u = jam ? (iklan + v.l) / jam : 0, batas = UPAH_JAM * 1.5, ton = v.v * v.w / 60 * 12;
        const c = !jam ? ['Isi jam kerjanya', ''] : u < UPAH_JAM ? ['Tidak worth it', 'tidak'] : u < batas ? ['Perbaiki dulu', ''] : ['Worth it', 'ya'];
        $('#y-vonis').textContent = c[0]; $('#y-vonis').className = 'vonis ' + c[1]; $('#y-jam').textContent = rp(u);
        $('#y-ket').textContent = `Iklan ${rp(iklan)}${v.l ? ` dan uang lain ${rp(v.l)}` : ''} sebulan, untuk ${des(jam)} jam kerja. ${ton < 4000 ? 'Dengan jam tonton ini, uang iklannya belum akan dibayar.' : 'Uang iklannya baru dibayar setelah channelmu diterima.'}`;
        const kurang = batas * jam - v.l - iklan;
        $('#y-perlu').textContent = !jam ? '' : kurang > 0 ? `Supaya mencapai sekitar Rp30 ribu per jam, kamu perlu ${v.r ? `sekitar ${angka(Math.ceil((batas * jam - v.l) / v.r) * 1000)} tayangan sebulan, atau ` : ''}tambahan ${rp(Math.ceil(kurang / 1e4) * 1e4)} dari klien atau komisi.` : '';
        const B = [['Channelmu', ton], ['Syarat lama', 4000], ['Syarat baru', 8000]], atas = Math.max(...B.map(x => x[1]));
        $('#y-batang').innerHTML = B.map(([n, x], i) => `<div class="b lebar"><span>${n}</span><i style="width:${Math.max(1, x / atas * 100)}%;${i ? '' : 'background:var(--kuning)'}"></i><b>${angka(x)} jam</b></div>`).join('');
        $('#y-lolos').innerHTML = ton >= 8000 ? '<strong>Jam tontonnya cukup untuk syarat baru.</strong> Kamu tetap butuh 1.000 subscriber.' : ton >= 4000 ? '<strong>Cukup untuk syarat lama, gagal di syarat baru.</strong> Ini yang berubah pada 1 Februari 2027.' : ton >= 3000 ? '<strong>Belum cukup untuk iklan.</strong> Cukup untuk Shopping dan Super Chat, kalau subscribernya sudah 500.' : '<strong>Belum cukup untuk syarat mana pun.</strong>';
      };
      akar.querySelectorAll('[data-y]').forEach(e => { e.value = String(v[e.dataset.y]).replace('.', ','); });
      akar.oninput = e => { const k = e.target.dataset.y; if (!k) return; v[k] = k === 'w' ? Math.min(600, parseFloat(e.target.value.replace(',', '.').replace(/[^\d.]/g, '')) || 0) : Math.min(1e10, +e.target.value.replace(/\D/g, '')); gambar(); };
      gambar();
      return () => { akar.oninput = null; };
    },
  });
}
