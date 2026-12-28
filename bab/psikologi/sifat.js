{
  const RATA = SIFAT.flatMap(([g, x]) => x.map(y => [g, ...y]));
  /* [kunci, nama, ujung rendah, ujung tinggi, catatan rendah, catatan tinggi] */
  const LIMA = [
    ['o', 'Keterbukaan', 'Suka cara yang terbukti', 'Suka hal baru', 'Praktis dan konsisten, tetapi bisa terlambat mencoba', 'Banyak ide, tetapi mudah berpindah sebelum selesai'],
    ['c', 'Keteraturan', 'Spontan', 'Terencana', 'Luwes saat rencana berubah, tetapi janji kecil bisa tercecer', 'Bisa diandalkan, tetapi mudah kesal saat rencana berubah'],
    ['e', 'Keluwesan bergaul', 'Tenang', 'Ramai', 'Pendengar yang baik, tetapi idenya kadang tidak terdengar', 'Cepat akrab, tetapi bisa menutupi suara orang lain'],
    ['a', 'Keramahan', 'Blak-blakan', 'Mudah mengalah', 'Berani membantah, tetapi bisa terasa tajam', 'Hangat, tetapi sulit berkata tidak'],
    ['n', 'Kepekaan emosi', 'Sulit goyah', 'Mudah cemas', 'Tenang saat genting, tetapi bisa melewatkan tanda bahaya', 'Cepat menangkap masalah, tetapi cepat lelah olehnya'],
  ];
  bab({
    id: 'sifat-manusia', nama: 'Sifat dan karakter manusia',
    html: () => pintu('Setiap sifat punya guna, dan ada harganya', 'Pilih satu dari dua puluh sifat. Lihat apa gunanya, kapan ia merusak, dan bagaimana menghadapinya.',
      `<div class="kertas"><label for="f-pilih">Sifat</label><select id="f-pilih">${SIFAT.map(([g, x]) => `<optgroup label="${g}">${x.map(([n]) => `<option>${n}</option>`).join('')}</optgroup>`).join('')}</select><div id="f-isi" aria-live="polite" style="margin-top:18px;min-height:330px"></div><button type="button" class="t" id="f-lagi" style="margin-top:16px">Sifat berikutnya</button></div>`) + `
    <section class="pita"><h2>Dua puluh sifat manusia</h2><div class="petak">${SIFAT.map(([g, x]) => `<div><h3>${g}</h3><div class="baris" style="gap:8px;margin-top:10px">${x.map(([n]) => `<button type="button" class="t" data-f="${n}" style="padding:8px 12px">${n}</button>`).join('')}</div></div>`).join('')}</div><p class="kecil" style="margin-top:18px">Daftar ini pengamatan penyusun, bukan hasil penelitian. Satu orang bisa memiliki beberapa sifat yang bertabrakan.</p></section>
    <section class="pita lembut"><h2>Suasana hati, sifat, dan karakter</h2>${tabelIsi(['Istilah', 'Artinya di bab ini', 'Contoh'], [['Suasana hati', 'Yang terasa sekarang, dan bisa berganti sore nanti', 'Hari ini Pak Danu kesal'], ['Sifat', 'Kecenderungan yang berulang di banyak keadaan', 'Pak Danu mudah kesal kalau orang terlambat'], ['Karakter', 'Yang ia pilih saat sifatnya diuji, terutama saat ada ruginya', 'Pak Danu kesal, tetapi tetap membayar upah penuh']])}<p class="kecil" style="margin-top:14px">Dalam percakapan sehari-hari, sifat dan karakter sering dipakai bergantian. Pembedaan ini pegangan penyusun.</p></section>
    <section class="pita"><h2>Lima ukuran besar kepribadian</h2><p>Banyak peneliti memakai lima ukuran yang dikenal sebagai Big Five. Semuanya garis dari rendah ke tinggi, bukan kotak. Tandai kira-kira letakmu, atau letak seseorang yang ingin kamu pahami.</p>
      <div class="dua" style="margin-top:22px"><div style="display:grid;gap:20px">${LIMA.map(([k, n, a, b]) => `<div><h3 id="f-l-${k}">${n}</h3><div class="baris" role="group" aria-labelledby="f-l-${k}" style="gap:8px;margin-top:8px">${[a, 'Di tengah', b].map((t, i) => `<button type="button" class="t" data-u="${k}" data-n="${i}" style="padding:10px 12px">${t}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="kotak" style="align-self:start" aria-live="polite"><h3>Gambaran sementaranya</h3><div id="f-lima"></div><p class="kecil" style="margin-top:14px">Ini alat merenung, bukan tes. Alat ukur Big Five berbahasa Indonesia yang diuji peneliti UGM berisi 50 pernyataan.</p>${rujuk('psilima')}</div></div></section>
    <section class="pita lembut"><h2>Empat hal sebelum menilai orang</h2><div class="petak">
      <div><h3>Orang yang sama berubah-ubah</h3><p>Perilaku seseorang bervariasi dari jam ke jam. Sifat lebih tepat dibaca sebagai rata-rata dari banyak kejadian, bukan satu kejadian.</p>${rujuk('psijam')}</div>
      <div><h3>Empat huruf menyembunyikan banyak hal</h3><p>Tes yang membagi orang menjadi tipe menyamakan yang sedikit pendiam dengan yang sangat pendiam. Pakai untuk memulai obrolan, bukan untuk memilih karyawan atau pasangan.</p>${rujuk('psites')}</div>
      <div><h3>Sifat bisa bergeser</h3><p>Tinjauan 207 studi, terutama terapi, menemukan perubahan yang tidak besar selama rata-rata 24 minggu. Yang paling berubah adalah kestabilan emosi.</p>${rujuk('psiubah')}</div>
      <div><h3>Ingin berubah saja belum cukup</h3><p>Punya tujuan mengubah diri hanya berkaitan lemah dengan perubahan nyata. Pilih perilakunya, lalu <a href="#kebiasaan">jadikan kebiasaan</a>.</p>${rujuk('psiniat')}</div></div></section>
    <section class="pita"><div class="dua"><div><h2>Membaca karakter dari kejadian</h2><p>Satu kejadian hanya bahan dugaan. Tunggu sampai berulang, lalu bandingkan dengan keadaan yang berbeda.</p><p style="margin-top:12px">“Ia pelit” adalah vonis. “Tiga kali patungan, tiga kali ia bilang dompetnya tertinggal” adalah pengamatan yang bisa dibicarakan.</p></div><div><ul><li>Bagaimana ia memperlakukan orang yang tidak bisa memberinya apa-apa?</li><li>Apa yang ia lakukan setelah ketahuan salah?</li><li>Apakah janjinya sama saat tidak ada saksi?</li><li>Bagaimana ia menerima kata “tidak”?</li><li>Keadaan apa yang mungkin belum kuketahui?</li></ul></div></div></section>
    <section class="pita lembut"><h2>Prompt: memahami, bukan memvonis</h2>${kotakSalin(`Aku ingin memahami seseorang tanpa memberinya label. Jangan menulis nama aslinya.

Hubungannya denganku: [rekan kerja, saudara, pelanggan].
Yang kulihat dan kudengar: [tiga kejadian, tanpa tafsir].
Dugaanku tentang sifatnya: [dugaan].

1. Pisahkan mana yang kejadian dan mana yang tafsirku
2. Beri tiga penjelasan lain yang masuk akal, termasuk keadaan yang mungkin tidak kuketahui
3. Tulis satu pertanyaan yang bisa kuajukan kepadanya tanpa menuduh
4. Sebutkan batas yang wajar kupasang kalau kejadiannya berulang
5. Jangan mendiagnosis dan jangan memberi nama gangguan`)}</section>
    <section class="pita gelap"><h2>Ingin memakainya untuk cerita?</h2><p>Sifat baru menjadi tokoh setelah ia harus memilih. Lanjutkan ke <a href="#cerita-tokoh">Memilih tokoh cerita</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {i: 0, u: {}, ...ambil('sifat-manusia', {})};
      const sifat = () => {
        const [g, n, guna, lebih, tampak, hadapi] = RATA[d.i] || RATA[0];
        $('#f-pilih').value = n; akar.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === n));
        $('#f-isi').innerHTML = `<p class="kecil">${g}</p><h2 style="margin:2px 0 14px">${n}</h2>${[['Gunanya', guna], ['Kalau berlebihan', lebih], ['Yang terlihat', tampak], ['Kalau kamu menghadapinya', hadapi]].map(([a, b]) => `<p style="margin-top:12px"><strong>${a}.</strong> ${b}</p>`).join('')}`;
      };
      const lima = () => {
        akar.querySelectorAll('[data-u]').forEach(b => b.setAttribute('aria-pressed', d.u[b.dataset.u] === +b.dataset.n));
        const x = LIMA.filter(([k]) => d.u[k] != null);
        $('#f-lima').innerHTML = x.length ? x.map(([k, n, , , a, b]) => `<p style="margin-top:12px"><strong>${n}.</strong> ${[a, 'Menyesuaikan dengan keadaan. Perhatikan kapan condongnya berubah', b][d.u[k]]}.</p>`).join('') : '<p style="margin-top:10px">Pilih di garis mana pun untuk mulai.</p>';
      };
      const catat = () => simpan('sifat-manusia', d);
      akar.onchange = e => { if (e.target.id === 'f-pilih') { d.i = RATA.findIndex(r => r[1] === e.target.value); catat(); sifat(); } };
      akar.onclick = e => { const x = e.target; if (x.id === 'f-lagi') { d.i = (d.i + 1) % RATA.length; catat(); sifat(); } if (x.dataset.f) { d.i = RATA.findIndex(r => r[1] === x.dataset.f); catat(); sifat(); $('#f-pilih').scrollIntoView({block: 'center'}); $('#f-pilih').focus({preventScroll: true}); } if (x.dataset.u) { d.u[x.dataset.u] = +x.dataset.n; catat(); lima(); } };
      sifat(); lima();
      return () => { akar.onchange = akar.onclick = null; };
    },
  });
}
