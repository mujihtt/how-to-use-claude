{
  const rp = x => (x < 0 ? '−Rp' : 'Rp') + angka(Math.abs(x)), LIHAT = [500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4, 1e5];
  bab({
    id: 'bocor', nama: 'Cari bocornya',
    html: () => pintu('Jangan menambah iklan ke ember yang bocor', 'Isi dengan angka usahamu atau usaha klienmu, lalu lihat perbaikan mana yang paling menguntungkan. Angka awalnya hanya contoh.',
      `<div class="kertas dua" style="gap:22px 32px"><div style="display:grid;gap:6px">
        ${[['lihat', 'Yang melihat sebulan', 0, 7, 1, 4], ['tanya', 'Yang bertanya', .2, 10, .2, 2], ['beli', 'Penanya yang membeli', 2, 80, 2, 20], ['ulang', 'Pembelian per pelanggan setahun', 1, 12, 1, 1], ['laba', 'Laba kotor per pesanan', 5, 500, 5, 40], ['iklan', 'Iklan sebulan', 0, 5000, 100, 1000]]
          .map(([k, j, a, b, c, v]) => `<div><label for="m-${k}">${j} <output id="mo-${k}"></output></label><input type="range" id="m-${k}" min="${a}" max="${b}" step="${c}" value="${v}"></div>`).join('')}</div>
        <div aria-live="polite"><h3>Biaya mendapat satu pembeli baru</h3><span class="angka" id="m-biaya" style="font-size:clamp(34px,4.4vw,52px)"></span><p id="m-vonis" style="margin:10px 0 20px"></p>
          <h3>Sisa laba kalau kamu…</h3><div id="m-pilih"></div><p class="kecil" style="margin-top:12px">Sisa laba setahun dari pembeli yang didapat bulan ini, setelah dikurangi iklan bulan ini. Dianggap semua pengunjung datang dari iklan.</p></div></div>`) + `
    <section class="pita"><h2>Satu rumus yang menahanmu dari rugi</h2><div class="dua"><div><p><strong>Biaya mendapat pembeli harus lebih kecil daripada laba dari pembeli itu.</strong> Banyak orang membandingkannya dengan harga jual, padahal harga jual masih berisi modal, ongkir, dan potongan platform.</p><p>Kalau pembelimu datang tiga kali setahun, kamu sanggup membayar iklan lebih mahal daripada pesaing yang pelanggannya hanya datang sekali. Itulah celah terbesar dalam marketing: yang menang sering bukan iklannya, tetapi pembelian keduanya.</p></div>
      <div><h3>Batas perhitungan ini</h3><ul><li>Pembelian ulang baru terasa berbulan-bulan kemudian. Pastikan uang kasmu cukup menunggu.</li><li>Laba kotor belum dikurangi gaji dan sewa.</li><li>Iklan yang ditambah biasanya makin mahal per pembeli, jadi hasil nyatanya bisa lebih buruk dari hitungan.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Empat kebocoran dan tandanya</h2><div class="petak">
      <div><h3>Tidak ada yang tahu</h3><p>Yang melihat sedikit, tetapi yang datang cepat membeli. Tambah jangkauan.</p></div>
      <div><h3>Dilihat, tidak ditanya</h3><p>Banyak tayangan, chat sepi. Tawaran atau gambarnya tidak jelas, atau orangnya salah.</p></div>
      <div><h3>Ditanya, tidak dibeli</h3><p>Chat ramai, uang tidak masuk. Periksa kecepatan balas, ongkir, dan bukti.</p></div>
      <div><h3>Dibeli sekali, lalu hilang</h3><p>Setiap bulan mulai dari nol. Tidak ada alasan atau pengingat untuk kembali.</p></div></div>
      <p style="margin-top:26px">Setelah menemukan bocornya, buka <a href="#celah-marketing">12 celah marketing</a> dan pilih masalah yang sama. Untuk langsung mengerjakannya, mulai dari <a href="#saluran">Pilih saluran</a>.</p></section>
    <section class="pita gelap"><h2>Jual pemeriksaan ini sebagai jasa</h2><p>Tawarkan audit satu halaman, bukan “jasa marketing”. Pembeli tahu persis apa yang didapat dan kapan selesainya. Harga uji: Rp250 ribu, dipotong dari biaya kalau mereka memintamu memperbaikinya.</p><div style="margin-top:18px">${kotakSalin(`Usaha: (katering rumahan). Periode: (30 hari)
Yang melihat: (…). Yang bertanya: (…). Yang membeli: (…). Yang membeli lagi: (…)
Laba kotor per pesanan: Rp(…). Biaya iklan: Rp(…)
Contoh 10 chat yang tidak jadi membeli, nama dihapus: (…)

Buat audit satu halaman untuk pemilik yang sibuk.
1. Hitung persentase tiap tahap dan biaya per pembeli. Tampilkan rumusnya
2. Tunjuk satu kebocoran terbesar beserta buktinya dari data
3. Kutip 3 alasan nyata orang tidak jadi membeli
4. Usulkan satu perbaikan untuk 14 hari, siapa mengerjakan apa, dan angka lulusnya
5. Sebutkan data yang belum ada dan cara mencatatnya

Jangan memakai “rata-rata industri” kecuali saya memberikan sumbernya.`)}</div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), K = ['lihat', 'tanya', 'beli', 'ulang', 'laba', 'iklan'], lama = ambil('bocor', {});
      for (const k of K) if (lama[k] != null) $('#m-' + k).value = lama[k];
      const des = x => x.toLocaleString('id-ID', {maximumFractionDigits: 1});
      const gambar = () => {
        const v = Object.fromEntries(K.map(k => [k, +$('#m-' + k).value])); simpan('bocor', v);
        const n = LIHAT[v.lihat], pembeli = n * v.tanya / 100 * v.beli / 100, laba = v.laba * 1e3, iklan = v.iklan * 1e3, kotor = pembeli * v.ulang * laba, biaya = pembeli ? iklan / pembeli : 0, batas = laba * v.ulang;
        const teks = {lihat: angka(n), tanya: des(v.tanya) + '%', beli: v.beli + '%', ulang: v.ulang + ' kali', laba: rp(laba), iklan: rp(iklan)};
        for (const k of K) $('#mo-' + k).textContent = teks[k];
        $('#m-biaya').textContent = rp(biaya);
        $('#m-vonis').innerHTML = `Dari ${des(pembeli)} pembeli baru. ` + (!iklan ? '<strong>Tanpa iklan.</strong> Tetap hitung waktumu sebagai biaya.'
          : biaya > batas ? `<strong>Rugi.</strong> Laba dari satu pembeli hanya ${rp(batas)} setahun.`
          : biaya > laba ? `<strong>Rugi di pembelian pertama.</strong> Uang iklannya baru kembali setelah mereka membeli ${Math.ceil(biaya / laba)} kali.`
          : `<strong>Untung sejak pembelian pertama.</strong> Batas amanmu ${rp(laba)}.`);
        const P = [['Tidak mengubah apa pun', kotor - iklan], ['Menambah iklan 50%', 1.5 * (kotor - iklan)], ['Menaikkan penanya yang membeli 50%', Math.min(1.5, 100 / v.beli) * kotor - iklan], ['Membuat pelanggan membeli sekali lagi', pembeli * (v.ulang + 1) * laba - iklan]].filter((_, i) => iklan || i !== 1);
        const maks = Math.max(...P.map(p => Math.abs(p[1])), 1), juara = P.reduce((a, b) => b[1] > a[1] ? b : a);
        $('#m-pilih').innerHTML = P.map(p => `<div class="b lebar"><span>${p === juara ? `<strong>${p[0]}</strong>` : p[0]}</span><i style="width:${Math.max(1, Math.abs(p[1]) / maks * 100)}%;${p[1] < 0 ? 'background:repeating-linear-gradient(45deg,var(--batang) 0 5px,transparent 5px 9px)' : p === juara ? 'background:var(--kuning)' : ''}"></i><b>${rp(p[1])}</b></div>`).join('');
      };
      akar.oninput = gambar; gambar();
      return () => { akar.oninput = null; };
    },
  });
}
