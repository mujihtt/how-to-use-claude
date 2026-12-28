{
  const BAGIAN = [[10, 'Tempat dan keinginan', 'Di mana kamu, dan apa yang kamu inginkan saat itu?'], [20, 'Halangan', 'Apa yang menghalangi? Sebutkan satu detail yang bisa dilihat.'], [20, 'Pilihan', 'Apa saja pilihanmu, dan mana yang kamu ambil?'], [10, 'Perubahan', 'Apa yang berbeda sesudahnya? Lalu berhenti.']];
  const TOTAL = BAGIAN.reduce((a, b) => a + b[0], 0);
  const CONTOH = [
    ['Wawancara kerja: “Ceritakan saat kamu menghadapi masalah”', 'Saya orangnya teliti dan bertanggung jawab. Di tempat lama saya sering menyelesaikan masalah stok.', 'Hari Sabtu, dua jam sebelum toko buka, stok di komputer tertulis 40 dus, tetapi di rak hanya ada 12. Saya bisa membuka toko dan berharap tidak ada yang bertanya. Saya memilih menghitung ulang bersama satu teman. Ternyata satu kiriman tercatat dua kali. Sejak itu setiap kiriman diparaf dua orang.', 'Sifat diganti dengan pilihan. Pewawancara bisa menyimpulkan “teliti” sendiri.'],
    ['Obrolan dengan teman: kejadian lucu', 'Jadi kemarin, eh bukan, dua hari lalu, aku sama Budi, Budi yang kerja di bank itu, pergi makan, terus...', 'Aku salah masuk hajatan. Sudah salaman, sudah makan sate, baru sadar pengantinnya tidak kukenal. Masalahnya, amplopku sudah masuk kotak. Dan di amplop itu ada namaku.', 'Langsung ke masalah. Nama, tanggal, dan pekerjaan Budi tidak dibutuhkan.'],
    ['Rapat: meminta perubahan', 'Berdasarkan data, 30% keluhan pelanggan disebabkan oleh keterlambatan balasan.', 'Senin lalu Bu Ratna memesan 50 kotak untuk pengajian. Kami baru membalas empat jam kemudian. Ia sudah memesan di tempat lain. Dari 20 keluhan bulan lalu, 6 ceritanya seperti itu. Saya minta satu orang memegang chat pada jam makan siang.', 'Satu orang dulu, baru angkanya, lalu satu permintaan yang jelas. Kejadian dan angkanya harus nyata.'],
  ];
  const SALAH = [['Mulai terlalu jauh', 'Mulailah sedekat mungkin dengan masalahnya. Latar belakang menyusul kalau dibutuhkan.'], ['Terlalu banyak nama', 'Sebut “teman saya” kalau namanya tidak penting.'], ['Mengaku lucu lebih dulu', '“Ini lucu banget” menaikkan harapan. Langsung ceritakan.'], ['Menjelaskan pesan di akhir', 'Berhenti pada kejadian terakhir. Beri jeda dua detik.'], ['Selalu menjadi pahlawan', 'Ceritakan juga saat kamu salah. Orang lebih mudah percaya.'], ['Membuka rahasia orang', 'Samarkan atau minta izin. Cerita bagus tidak sepadan dengan teman yang malu.']];
  const GALI = ['Kapan terakhir kali kamu berubah pikiran?', 'Kapan kamu hampir menyerah, dan apa yang membuatmu lanjut?', 'Benda apa di rumahmu yang punya cerita?', 'Kebaikan kecil apa yang belum sempat kamu balas?', 'Kapan kamu salah menilai orang?', 'Hari pertama mana yang paling kamu ingat?', 'Apa yang dulu kamu takuti dan sekarang tidak?', 'Kalimat siapa yang masih kamu ingat sampai sekarang?'];
  bab({
    id: 'cerita-lisan', nama: 'Bercerita langsung',
    html: () => pintu('Enam puluh detik cukup untuk satu cerita', 'Tekan mulai, lalu bercerita dengan suara keras. Ikuti bagian yang menyala. Kalau waktunya habis, berhenti.',
      `<div class="kertas"><div id="l-bagian">${BAGIAN.map(([d, n, t]) => `<div data-bagian style="padding:10px 12px;border-radius:4px"><strong>${n}</strong> <span class="kecil">${d} detik</span><p>${t}</p></div>`).join('')}</div>
        <div class="baris" style="margin-top:16px"><button type="button" class="t u" id="l-main">Mulai</button><span class="angka" id="l-sisa" style="font-size:34px"></span></div><p class="kecil" id="l-ket" aria-live="polite" style="margin-top:10px"></p></div>`) + `
    <section class="pita"><h2>Tiga keadaan, sebelum dan sesudah</h2><p class="kecil">Semua contohnya rekaan. Kalau dipakai sungguhan, ganti dengan kejadianmu sendiri.</p>${CONTOH.map(([n, a, b, k]) => `<div class="teknik"><div><h3>${n}</h3><p>${k}</p></div><div class="ps">${kotak(a, 'Sebelum')}<div class="kotak" style="background:var(--kuning);color:#2a0d24"><strong>Sesudah</strong><pre>${b}</pre></div></div></div>`).join('')}</section>
    <section class="pita lembut"><h2>Enam kebiasaan yang membunuh cerita</h2><div class="petak tiga">${SALAH.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div></section>
    <section class="pita"><div class="dua"><div><h2>Bank ceritamu</h2><p>Orang yang pandai bercerita tidak selalu punya hidup yang lebih seru. Mereka mencatatnya. Tulis satu baris untuk tiap cerita, cukup supaya kamu ingat.</p><div class="kertas" style="margin-top:18px;box-shadow:none;background:var(--lembut)"><p class="kecil">Pertanyaan pemancing</p><p id="l-gali" aria-live="polite" style="font:600 22px/1.35 var(--judul);min-height:62px"></p><button type="button" class="t" id="l-lain">Pertanyaan lain</button></div><p style="margin-top:14px">Butuh lebih banyak? Buka <a href="#cerita-ide">Mendapatkan ide cerita</a>.</p></div>
      <div><label for="l-bank">Catatan, satu cerita per baris</label><textarea id="l-bank" rows="10" maxlength="8000" placeholder="Salah masuk hajatan, amplop sudah masuk kotak"></textarea><p class="kecil" id="l-jumlah" style="margin-top:8px"></p><p class="kecil">Hanya tersimpan di browser ini. Orang lain yang memakai perangkat dan browser yang sama bisa membacanya.</p></div></div></section>
    <section class="pita gelap"><h2>Latihan tiga kali</h2><ol class="alir"><li><h3>Pertama, rekam</h3><p>Ceritakan 60 detik ke ponsel tanpa persiapan.</p></li><li><h3>Kedua, potong</h3><p>Dengarkan. Buang semua yang terjadi sebelum masalahnya muncul.</p></li><li><h3>Ketiga, ke orang</h3><p>Ceritakan ke satu orang. Perhatikan kapan matanya pergi. Di situ kamu memotong lagi.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let jam = 0, awal = 0, g = 0;
      const tampil = d => { let a = 0; $('#l-sisa').textContent = Math.max(0, TOTAL - d) + ' detik';
        akar.querySelectorAll('[data-bagian]').forEach((e, i) => { const kini = jam && d >= a && d < a + BAGIAN[i][0]; a += BAGIAN[i][0]; e.style.background = kini ? 'var(--kuning)' : ''; e.style.color = kini ? '#2a0d24' : ''; e.querySelector('.kecil').style.color = kini ? '#2a0d24' : ''; }); };
      const henti = ket => { clearInterval(jam); jam = 0; tampil(0); $('#l-main').textContent = 'Mulai'; $('#l-ket').textContent = ket; };
      const detak = () => { const d = Math.floor((Date.now() - awal) / 1000); d >= TOTAL ? henti('Waktu habis. Kalau ceritamu belum selesai, potong bagian awalnya, lalu ulangi.') : tampil(d); };
      const hitung = () => { const n = $('#l-bank').value.split('\n').filter(x => x.trim()).length; $('#l-jumlah').textContent = n ? `${n} cerita tersimpan.` : 'Belum ada cerita.'; };
      const gali = () => { $('#l-gali').textContent = GALI[g]; };
      $('#l-bank').value = ambil('bank-cerita', '');
      akar.onclick = e => {
        if (e.target.id === 'l-main') { if (jam) return henti('Dihentikan. Mulai lagi kapan saja.'); awal = Date.now(); jam = setInterval(detak, 200); $('#l-main').textContent = 'Berhenti'; $('#l-ket').textContent = ''; detak(); }
        if (e.target.id === 'l-lain') { g = (g + 1) % GALI.length; gali(); }
      };
      akar.oninput = e => { if (e.target.id === 'l-bank') { simpan('bank-cerita', e.target.value); hitung(); } };
      tampil(0); hitung(); gali();
      return () => { clearInterval(jam); akar.onclick = akar.oninput = null; };
    },
  });
}
