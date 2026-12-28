{
  const WAKTU = [['', 'Semua'], ['malam', 'Malam hari'], ['pekan', 'Akhir pekan'], ['pagi', 'Pagi sebelum kerja'], ['rumah', 'Dari rumah']], CAPAI = [[1, 'Sesuai rencana'], [.5, 'Separuhnya'], [.25, 'Seperempatnya']];
  const rp = x => 'Rp' + angka(Math.round(x / 100) * 100);
  const vonis = x => x >= UPAH_JAM * 1.5 ? ['Worth it', 'ya'] : x >= UPAH_JAM ? ['Perbaiki dulu', ''] : ['Tidak worth it', 'tidak'];
  bab({
    id: 'sampingan-daftar', nama: '12 sampingan dihitung',
    html: () => pintu('Dua belas sampingan, satu ukuran: rupiah bersih per jam', 'Pilih waktu yang kamu punya. Lalu lihat apa yang terjadi kalau pembeli yang datang hanya separuh dari rencana.',
      `<div class="kertas"><h3>Waktuku</h3><div class="baris">${WAKTU.map(([k, n]) => `<button type="button" class="t" data-waktu="${k}" aria-pressed="false">${n}</button>`).join('')}</div><h3 style="margin-top:18px">Pembeli yang datang</h3><div class="baris">${CAPAI.map(([f, n]) => `<button type="button" class="t" data-capai="${f}" aria-pressed="false">${n}</button>`).join('')}</div><p id="n-ket" aria-live="polite" style="margin-top:16px"></p></div>`) + `
    <section class="pita"><div class="kotak"><strong>Baca ini dulu.</strong> Harga dan jamnya contoh hitungan penyusun, bukan rata-rata pasar. Pekerjaan di urutan atas belum tentu mudah didapat. Kamu tetap harus menemukan pembeli pertamanya. Ganti angkanya dengan milikmu lewat tombol di tiap kartu.</div><div id="n-daftar" style="margin-top:26px"></div></section>
    <section class="pita lembut"><p>Ingin yang lebih nyata? Baca <a href="#kisah">kisah orang yang menjalaninya</a>, atau lihat <a href="#contoh-sampingan">5 contoh yang dikerjakan sampai ditagih</a>. Untuk YouTube, ada <a href="#youtube">hitungannya sendiri</a>.</p><h2 style="margin-top:26px">Pola yang terlihat</h2><div class="petak tiga">
      <div><h3>Pembeli tetap mengalahkan harga mahal</h3><p>Pekerjaan bulanan tidak perlu mencari pembeli dari awal setiap kali. Jam tak terlihatnya menyusut.</p></div>
      <div><h3>Yang gampang dimulai cepat mentok</h3><p>Ojol dan pesanan murah memberi uang minggu ini, tetapi jam berikutnya dibayar sama.</p></div>
      <div><h3>AI membantu setelah ada pembeli</h3><p>AI memotong jam mengerjakan. AI tidak mengurangi jam di jalan, menagih, dan meyakinkan orang.</p></div></div></section>
    <section class="pita"><h2>Mana yang kamu ambil?</h2><div class="petak tiga">
      <div><h3>Butuh uang minggu ini</h3><p>Ambil yang pembelinya sudah ada, seperti ojol atau les. Tetapkan tanggal berhenti, lalu pakai dua jam seminggu untuk mencari pembeli tetap.</p></div>
      <div><h3>Bisa menunggu sebulan</h3><p>Tawarkan satu jasa bulanan ke 10 usaha di sekitarmu. Pakai <a href="#klien">Klien pertama</a>.</p></div>
      <div><h3>Bisa menunggu enam bulan</h3><p>Bangun konten atau afiliasi, tetapi jangan bergantung pada uangnya dulu.</p></div></div></section>
    <section class="pita gelap"><h2>Cari sampingan dari pekerjaan utamamu</h2>${kotakSalin(`Pekerjaan utama saya: (…). Yang orang sering minta tolong ke saya: (…)
Waktu kosong: (hari dan jam). Saya tidak mau: (…)
Larangan di kontrak saya: (…)

Buat 5 sampingan dari keahlian yang sudah saya punya, bukan yang harus dipelajari dari nol.
Untuk tiap pilihan:
- Siapa yang membayar, dan apakah ia bisa membayar setiap bulan
- Jam mengerjakan dan jam tak terlihat, dengan asumsinya
- Harga terendah supaya hasil bersihnya di atas Rp(upah saya per jam × 1,5)
- Kemungkinan benturan dengan kantor saya
- Pesan pertama yang bisa saya kirim malam ini

Buang pilihan yang memakai data, pelanggan, atau alat kantor. Urutkan dari yang paling cepat terbukti gagal.`)}</section>`,
    mulai(akar) {
      const d = {w: '', f: 1, ...ambil('sampingan-daftar', {})};
      const gambar = () => {
        simpan('sampingan-daftar', d); akar.querySelectorAll('[data-waktu]').forEach(b => b.setAttribute('aria-pressed', b.dataset.waktu === d.w)); akar.querySelectorAll('[data-capai]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.capai === d.f));
        const L = SAMPINGAN.map((x, i) => ({...x, i, u: perJam(x, d.f)})).filter(x => !d.w || x.w.includes(d.w)).sort((a, b) => b.u - a.u), layak = L.filter(x => vonis(x.u)[1] === 'ya').length;
        akar.querySelector('#n-ket').textContent = `${layak} dari ${L.length} pilihan di atas ${rp(UPAH_JAM * 1.5)} per jam, yaitu satu setengah kali upah rata-rata buruh.`;
        akar.querySelector('#n-daftar').innerHTML = L.map(x => { const [n, c] = vonis(x.u); return `<article class="temuan"><div><h2 style="font-size:24px">${x.n}</h2><span class="vonis ${c}" style="margin-top:8px">${n}</span><p><strong style="font-size:22px">${rp(x.u)}</strong> per jam</p></div><div><p><strong>Contoh:</strong> ${x.h}</p><p>${x.k}</p><p class="kecil">Sebulan: masuk ${rp(x.m * d.f)}, biaya ${rp(x.b * d.f)}, ${angka(x.j * d.f)} jam kerja dan ${x.t} jam tak terlihat.</p>${x.s ? rujuk(...x.s) : ''}</div><div><p><strong>Awas:</strong> ${x.r}</p><div class="baris"><button type="button" class="t" data-pakai="${x.i}">Hitung dengan angkaku</button></div>${x.l ? `<p style="margin-top:10px"><a href="#${x.l}">Baca caranya</a></p>` : ''}</div></article>`; }).join('');
      };
      akar.onclick = e => {
        const t = e.target.dataset;
        if (t.waktu !== undefined) d.w = t.waktu; else if (t.capai) d.f = +t.capai;
        else if (t.pakai) { const {m, b, j, t: k, a} = SAMPINGAN[t.pakai]; simpan('sampingan', {...ambil('sampingan', {}), m, b, j, t: k, a}); location.hash = 'sampingan'; return; } else return;
        gambar();
      };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
