bab({
  id: 'cerpen', nama: 'Tiga cerita pendek',
  html: () => pintu('Baca dulu sebagai pembaca, baru sebagai penulis', 'Tiga cerita, masing-masing sekitar satu menit. Setelah selesai, buka bedahannya dan lihat cara kerjanya.',
    `<div class="kertas"><p class="kecil">Pilih cerita</p><div class="baris" style="margin-top:10px">${CERPEN.map((c, i) => `<button type="button" class="t" data-c="${i}" aria-pressed="false">${c.n}</button>`).join('')}</div><p style="margin-top:16px"><strong>Yang dipelajari:</strong> <span id="p-ajar"></span></p></div>`) + `
    <section class="pita"><article style="max-width:640px;margin-inline:auto"><h2 id="p-judul" tabindex="-1"></h2><div id="p-isi" style="font-size:19px;line-height:1.75"></div>
      <div class="baris" style="margin-top:26px"><button type="button" class="t u" id="p-bedah" aria-pressed="false">Tampilkan bedahan</button><button type="button" class="t" id="p-lanjut">Cerita berikutnya</button></div>
      <p class="kecil" style="margin-top:16px">Ketiga cerita ini rekaan, ditulis AI untuk kitab ini sebagai bahan latihan. Jangan jadikan patokan tertinggi. Bacalah juga cerpen karya penulis yang kamu sukai, lalu bedah dengan cara yang sama.</p></article></section>
    <section class="pita lembut"><h2>Coba sekarang, 10 menit</h2><div class="petak tiga">
      <div><h3>Ganti bendanya</h3><p>Pilih satu benda milik orang yang kamu sayangi. Tulis lima kalimat tentang benda itu. Jangan menyebut perasaanmu.</p></div>
      <div><h3>Ganti sudut pandangnya</h3><p>Tulis ulang akhir “Nomor Empat Puluh Tujuh” dari mata petugas yang memanggil nomor.</p></div>
      <div><h3>Ganti pilihannya</h3><p>Yanto menerima pesanan baru itu. Tulis tiga kalimat berikutnya. Cerita macam apa yang muncul?</p></div></div></section>
    <section class="pita"><h2>Lima pertanyaan untuk membedah cerita apa pun</h2><ol class="alir">
      <li><h3>Siapa ingin apa?</h3><p>Tulis dalam satu kalimat.</p></li><li><h3>Apa yang tidak dikatakan?</h3><p>Tandai tempat penulis percaya kepadamu.</p></li><li><h3>Detail mana yang kamu ingat?</h3><p>Tutup ceritanya, lalu sebutkan tiga.</p></li><li><h3>Di mana kamu hampir berhenti?</h3><p>Cari sebabnya di kalimat sebelumnya.</p></li><li><h3>Apa yang berubah?</h3><p>Bandingkan paragraf pertama dan terakhir.</p></li></ol></section>`,
  mulai(akar) {
    const $ = s => akar.querySelector(s); let i = 0, buka = false;
    const gambar = () => {
      const c = CERPEN[i]; $('#p-judul').textContent = c.n; $('#p-ajar').textContent = c.a;
      akar.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === i));
      $('#p-isi').innerHTML = c.p.map(x => Array.isArray(x) ? x : [x]).map(([t, k]) => `<p style="font-size:inherit;margin-top:16px">${t}</p>${buka && k ? `<p style="font-size:15px;line-height:1.55;margin:10px 0 24px;padding:12px 14px;border-radius:4px;background:var(--kuning);color:#2a0d24">${k}</p>` : ''}`).join('');
      $('#p-bedah').textContent = buka ? 'Sembunyikan bedahan' : 'Tampilkan bedahan'; $('#p-bedah').setAttribute('aria-pressed', buka);
    };
    akar.onclick = e => {
      const c = e.target.dataset.c;
      if (c) { i = +c; buka = false; gambar(); }
      if (e.target.id === 'p-bedah') { buka = !buka; gambar(); }
      if (e.target.id === 'p-lanjut') { i = (i + 1) % CERPEN.length; buka = false; gambar(); $('#p-judul').focus({preventScroll: true}); $('#p-judul').scrollIntoView({block: 'center'}); }
    };
    gambar();
    return () => { akar.onclick = null; };
  },
});
