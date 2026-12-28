{
  /* Harga API resmi per 1 juta token (US$), Desember 2026. c = pengali harga token yang dibaca dari cache. */
  const MODEL = [['Haiku 5.5', .1, .5, .1], ['Sonnet 5.6', 2, 10, .05], ['Opus 5.6', 4, 20, .05], ['Fable 5.2', 8, 40, .025]];
  const DIET = [
    ['Minta yang berubah saja', 'Perbaiki esai ini. (AI menulis ulang seluruh 1.500 kata)', 'Perbaiki esai ini. Tampilkan hanya kalimat yang berubah: asli → usulan → alasan singkat. Jangan menulis ulang bagian yang sudah baik.', 'Jawabannya jauh lebih pendek dan perubahannya mudah diperiksa.'],
    ['Batasi keluaran', 'Jelaskan pajak UMKM.', 'Jelaskan pajak UMKM dalam 5 kalimat untuk pemilik warung. Setelah itu tawarkan 3 hal yang bisa saya tanyakan lebih lanjut.', 'Kamu memilih bagian yang perlu didalami, jadi tidak membayar untuk semuanya.'],
    ['Satu pesan lengkap', 'Buat undangan. / Eh, untuk 50 orang. / Tambahkan peta. / Ubah jamnya.', 'Buat undangan rapat RT untuk 50 warga, Sabtu 19.00 di balai, sertakan petunjuk arah dari masjid dan daftar barang yang dibawa.', 'Empat putaran menjadi satu. Riwayatnya tidak ikut dibaca berulang.'],
    ['Saring sebelum menempel', '(laporan 80 halaman) Apa kesimpulan soal penjualan?', '(ringkasan eksekutif dan bab 4) Apa kesimpulan soal penjualan?', 'Bacaan lebih sedikit, dan jawabannya sering lebih tepat karena tidak ada pengalih.'],
  ];
  bab({
    id: 'hemat', nama: 'Hitung biaya AI',
    html: () => pintu('Bandingkan biaya sebelum memilih model', 'Kalkulator untuk pemakai API. Bila kamu memakai aplikasi Claude, angkanya tidak muncul di tagihan, tetapi polanya sama: keluaran panjang dan model besar lebih cepat menghabiskan kuota.',
      `<div class="kertas dua" style="gap:22px 32px"><div style="display:grid;gap:10px">
        ${[['masuk', 'Token masuk per tugas', 200, 50000, 200, 3000], ['keluar', 'Token keluar per tugas', 100, 10000, 100, 800], ['kali', 'Tugas per bulan', 100, 50000, 100, 5000], ['tetap', 'Masukan yang tetap sama (%)', 0, 95, 5, 60]]
          .map(([k, j, a, b, c, v]) => `<div><label for="b-${k}">${j} <output id="bo-${k}"></output></label><input type="range" id="b-${k}" min="${a}" max="${b}" step="${c}" value="${v}"></div>`).join('')}
        <div class="baris"><button type="button" class="t" id="b-cache" aria-pressed="false">Pakai cache</button><button type="button" class="t" id="b-batch" aria-pressed="false">Tidak perlu segera (batch)</button></div></div>
        <div aria-live="polite"><h3>Perkiraan biaya per bulan</h3><div id="b-hasil"></div></div></div>`) + `
    <section class="pita"><h2>Yang paling besar pengaruhnya</h2><div class="petak">
      <div><span class="angka">5×</span><p>Token keluar lebih mahal lima kali daripada token masuk pada model di atas. Jawaban ringkas adalah penghematan pertama.</p></div>
      <div><span class="angka">−95%</span><p>Potongan harga token yang dibaca dari cache pada Opus dan Sonnet terbaru. Taruh bagian yang tetap di depan dan yang berubah di belakang. Penulisan pertama ke cache 25% lebih mahal, dan simpanan bertahan 5 menit sejak pemakaian terakhir.</p></div>
      <div><span class="angka">−50%</span><p>Potongan untuk batch. Sebagian besar selesai dalam satu jam, paling lama 24 jam. Cocok untuk pekerjaan semalam.</p></div>
      <div><span class="angka">40×</span><p>Selisih harga Haiku 5.5 dan Opus 5.6. Untuk memilah ribuan pesan, uji model kecil lebih dulu.</p></div></div>
      <p style="margin-top:24px">${rujuk('cache', 'batch')} <small>Harga dapat berubah. Kalkulator mengabaikan biaya penulisan cache dan memakai tarif Haiku untuk prompt sampai 100.000 token.</small></p></section>
    <section class="pita lembut"><h2>Diet token yang tidak menurunkan mutu</h2>${DIET.map(([n, a, b, k]) => `<div class="teknik"><div><h3>${n}</h3><p>${k}</p></div><div class="ps">${kotak(a, 'Boros')}${kotakSalin(b, 'Hemat')}</div></div>`).join('')}</section>
    <section class="pita"><h2>Hemat yang keliru</h2><div class="petak">
      <div><h3>Memotong konteks penting</h3><p>Prompt 20 kata yang butuh lima koreksi lebih mahal daripada prompt 150 kata yang langsung kena.</p></div>
      <div><h3>Model termurah untuk segalanya</h3><p>Hitung biaya per tugas yang selesai, termasuk pengulangan dan waktumu, bukan biaya per pesan.</p></div>
      <div><h3>Satu obrolan supaya “hemat menjelaskan”</h3><p>Riwayat panjang ikut dibaca di setiap pesan. Lebih murah menyimpan penjelasan di Project.</p></div></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), K = ['masuk', 'keluar', 'kali', 'tetap'], st = ambil('hemat', {});
      let {cache = false, batch = false} = st;
      for (const k of K) if (st[k] != null) $('#b-' + k).value = st[k];
      const usd = x => 'US$' + x.toLocaleString('id-ID', {maximumFractionDigits: x < 10 ? 2 : 0});
      const gambar = () => {
        const v = Object.fromEntries(K.map(k => [k, +$('#b-' + k).value]));
        for (const k of K) $('#bo-' + k).textContent = angka(v[k]);
        $('#b-cache').setAttribute('aria-pressed', cache); $('#b-batch').setAttribute('aria-pressed', batch);
        const h = MODEL.map(([n, i, o, c]) => {
          const t = v.tetap / 100, masuk = v.masuk * (cache ? t * c + 1 - t : 1) * i;
          return [n, (masuk + v.keluar * o) / 1e6 * v.kali * (batch ? .5 : 1)];
        }), m = h.at(-1)[1];
        $('#b-hasil').innerHTML = h.map(([n, x], i) => `<div class="b lebar"><span>${n}</span><i style="height:28px;width:${Math.max(.8, x / m * 100)}%;${i === 0 ? 'background:var(--kuning)' : ''}"></i><b>${usd(x)}</b></div>`).join('');
        simpan('hemat', {...v, cache, batch});
      };
      akar.oninput = gambar;
      akar.onclick = e => { const id = e.target.id; if (id === 'b-cache') cache = !cache; else if (id === 'b-batch') batch = !batch; else return; gambar(); };
      gambar();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
