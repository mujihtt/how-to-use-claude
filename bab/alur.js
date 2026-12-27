bab({
  id: 'alur', nama: 'Alur jawaban',
  html: () => pintu('Setiap kata menengok kata lain untuk menemukan maknanya',
    'Mekanisme ini bernama attention. Ganti kata terakhir, lalu lihat ke mana perhatiannya pindah. Siapa yang lelah? Apa yang ramai?',
    `<div id="perhatian" style="position:relative">
       <svg aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"></svg>
       <div class="papan" style="position:relative"></div>
     </div>
     <div class="baris" style="margin-top:28px"><button type="button" class="t" data-w="lelah">terlalu lelah</button><button type="button" class="t" data-w="ramai">terlalu ramai</button></div>
     <p class="kecil" style="font-size:14px;margin-top:12px">Tebal garis dibuat tangan sebagai ilustrasi, bukan hasil ukur dari model.</p>`) + `
  <section class="pita">
    <h2>Dari tombol Kirim sampai jawaban muncul</h2>
    <p>Lima langkah ini berulang untuk setiap potongan jawaban. Karena itulah jawaban AI muncul sedikit demi sedikit.</p>
    <ol class="alir">
      <li><h3>Teks digabung</h3><p>Instruksi aplikasi, riwayat obrolan, lampiran, dan pesanmu disatukan menjadi satu naskah panjang.</p><div class="papan"><span class="m s">instruksi</span><span class="m s">riwayat</span><span class="m s k">pesanmu</span></div></li>
      <li><h3>Dipotong jadi token</h3><p>Naskah dipecah menjadi potongan kecil: kata, penggalan kata, atau tanda baca.</p><div class="papan"><span class="m s">me</span><span class="m s">masak</span><span class="m s">nasi</span></div></li>
      <li><h3>Diubah jadi angka</h3><p>Setiap token menjadi deretan angka panjang. Token yang maknanya berdekatan punya angka yang berdekatan pula.</p><div class="papan"><span class="m s">0,21</span><span class="m s">−1,07</span><span class="m s">0,88</span></div></li>
      <li><h3>Saling menengok</h3><p>Lewat banyak lapisan, setiap token mengumpulkan petunjuk dari token lain yang relevan.</p><div class="papan"><span class="m s k">lelah</span><span aria-hidden="true">→</span><span class="m s">kucing</span></div></li>
      <li><h3>Satu token dipilih</h3><p>Model memberi peluang untuk semua kandidat, satu terpilih, lalu ditempel di ujung naskah.</p><div class="papan"><span class="m s p">siang</span><span class="m s">pagi</span><span class="m s">sore</span></div></li>
    </ol>
    <div style="border:3px solid var(--pintu);border-top:0;height:34px;border-radius:0 0 10px 10px;margin-top:10px" aria-hidden="true"></div>
    <p style="text-align:center;margin:10px auto 0;padding:0"><strong>Ulangi dari langkah kedua</strong> sampai jawabannya selesai.</p>
  </section>
  <section class="pita lembut">
    <h2>Akibatnya untuk caramu menulis</h2>
    <div class="petak">
      <div><h3>Dekatkan yang berhubungan</h3><p>“Ia”, “itu”, dan “yang tadi” bisa menunjuk ke banyak hal. Sebut namanya: “tabel penjualan Maret”, bukan “yang tadi”.</p></div>
      <div><h3>Pisahkan bahan dari perintah</h3><p>Semua masuk sebagai satu naskah. Beri judul atau tag supaya model tahu mana dokumen dan mana permintaanmu.</p></div>
      <div><h3>Beri ruang untuk berpikir</h3><p>Jawaban disusun dari depan ke belakang. Untuk soal rumit, model yang bernalar dulu sebelum menjawab punya bahan lebih baik untuk kesimpulannya. Banyak AI sekarang melakukannya otomatis lewat mode berpikir.</p></div>
    </div>
  </section>`,

  mulai(akar) {
    const kotakP = akar.querySelector('#perhatian'), papan = kotakP.querySelector('.papan'), svg = kotakP.querySelector('svg');
    const KATA = ['Kucing', 'itu', 'tidak', 'menyeberangi', 'jalan', 'karena', 'terlalu'];
    const BOBOT = {lelah: [.62, .04, .05, .12, .06, .02, .09], ramai: [.07, .02, .05, .13, .62, .02, .09]};
    let akhir = 'lelah';
    const garis = () => {
      const o = kotakP.getBoundingClientRect(), m = [...papan.children];
      const titik = el => { const r = el.getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top - 2, r.bottom - o.top + 2]; };
      const [x2, y2] = titik(m.at(-1));
      svg.innerHTML = BOBOT[akhir].map((b, i) => {
        const [x, atas, bawah] = titik(m[i]), sebaris = Math.abs(atas - y2) < 20;
        /* Sebaris: melengkung di atas. Beda baris (ponsel): turun langsung ke kata. */
        const puncak = sebaris ? Math.max(8, y2 - 24 - Math.abs(x2 - x) * .28) : (bawah + y2) / 2, y = sebaris ? atas : bawah;
        return `<path d="M${x2} ${y2}C${x2} ${puncak} ${x} ${puncak} ${x} ${y}" fill="none" stroke="${b > .5 ? '#ffd23f' : 'currentColor'}" stroke-opacity="${b > .5 ? 1 : .55}" stroke-width="${(1 + b * 16).toFixed(1)}" stroke-linecap="round"/>`;
      }).join('');
    };
    const gambar = () => {
      const kuat = BOBOT[akhir].indexOf(Math.max(...BOBOT[akhir]));
      papan.innerHTML = [...KATA, akhir].map((k, i) => `<span class="m ${i === kuat ? 'k' : ''} ${i === 7 ? 'p' : ''}">${k}</span>`).join('');
      akar.querySelectorAll('[data-w]').forEach(t => t.setAttribute('aria-pressed', t.dataset.w === akhir));
      garis();
    };
    akar.onclick = e => { const w = e.target.closest('[data-w]')?.dataset.w; if (w) { akhir = w; gambar(); } };
    gambar();
    const pengamat = new ResizeObserver(garis); pengamat.observe(kotakP);
    return () => { pengamat.disconnect(); akar.onclick = null; };
  },
});
