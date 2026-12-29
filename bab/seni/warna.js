{
  /* [nama, selisih sudut warna kedua, kapan dipakai] */
  const PADUAN = [['Satu warna', 0, 'Tenang dan aman. Bedakan dengan gelap terangnya.'], ['Bertetangga', 35, 'Lembut, seperti daun muda dan daun tua.'], ['Berseberangan', 180, 'Paling mencolok. Pakai warna kedua sedikit saja.'], ['Segitiga', 120, 'Ceria. Cocok untuk anak dan perayaan.']];
  const kode = (h, s, l) => { s /= 100; l /= 100; const a = s * Math.min(l, 1 - l); return '#' + [0, 8, 4].map(n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join(''); };
  /* Rumus W3C untuk terang sebuah warna dan perbandingannya. */
  const terang = x => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(x.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const banding = (a, b) => { const [x, y] = [terang(a), terang(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const NAMA = ['Latar', 'Lembut', 'Utama', 'Aksen', 'Tulisan'];
  bab({
    id: 'seni-warna', nama: 'Memilih warna',
    html: () => pintu('Pilih satu warna. Sisanya mengikuti', 'Geser sampai suka, lalu lihat apakah tulisannya masih terbaca.',
      `<div class="kertas"><label for="w-h">Warna</label><input type="range" id="w-h" min="0" max="359" aria-valuetext=""><label for="w-s">Kuat atau pudar</label><input type="range" id="w-s" min="15" max="95"><label for="w-l">Gelap atau terang</label><input type="range" id="w-l" min="25" max="70">
        <div style="margin-top:6px">${barisPilih('p', PADUAN.map(r => r[0]), 'Paduan')}</div><p id="w-guna" style="margin-top:12px"></p><div id="w-papan" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:12px"></div><div class="baris" style="margin-top:12px"><button type="button" class="t u" id="w-salin">Salin kodenya</button><button type="button" class="t" id="w-acak">Acak</button></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Coba di kartu</h2><div id="w-kartu" style="border-radius:8px;padding:26px;border:1px solid var(--garis)"><p style="font:800 30px/1.1 var(--judul);margin:0 0 8px">Es Kuwut Bu Tini</p><p style="margin:0 0 16px">Segar, dibuat pagi ini. Buka sampai habis.</p><span id="w-tombol" style="display:inline-block;font:600 17px/1 var(--judul);padding:14px 18px;border-radius:5px">Pesan sekarang</span> <span id="w-harga" style="display:inline-block;font:600 17px/1 var(--judul);padding:14px 18px;border-radius:5px">Rp8.000</span></div></div>
      <div><h2>Terbaca atau tidak?</h2><div id="w-uji" aria-live="polite"></div><p style="margin-top:14px">Pedoman web meminta perbandingan terang minimal 4,5 banding 1 untuk tulisan biasa, dan 3 banding 1 untuk tulisan besar. Orang tua dan pembaca di bawah terik matahari paling merasakan bedanya.</p>${rujuk('senikontras')}</div></div></section>
    <section class="pita lembut"><h2>Tiga sifat setiap warna</h2>${petakIsi([['Nama warnanya', 'Merah, hijau, biru. Ini yang pertama disebut orang, tetapi sering bukan yang paling menentukan.'], ['Gelap terangnya', 'Ubah fotomu menjadi hitam putih. Kalau semuanya abu-abu yang sama, gambarnya akan terasa datar walaupun warnanya banyak.'], ['Kuat lemahnya', 'Kalau semua warna berteriak, tidak ada yang terdengar. Biarkan satu yang kuat, dan pudarkan sisanya.']])}</section>
    <section class="pita"><div class="dua"><div><h2>Pembagian 60, 30, 10</h2><p>Kebiasaan perancang, bukan hukum: sebagian besar untuk latar, sebagian kecil untuk warna utama, dan sedikit sekali untuk yang harus dilihat.</p><div id="w-bagi" aria-hidden="true" style="display:grid;grid-template-columns:60fr 30fr 10fr;height:120px;margin-top:16px;border-radius:5px;overflow:hidden;border:1px solid var(--garis)"><i></i><i></i><i></i></div></div><div><h2>Mencuri warna dari sekitar</h2><ul><li>Foto dagangan pasar, langit sore, atau kain nenekmu.</li><li>Pilih tiga warna saja: yang paling luas, yang paling gelap, dan yang paling mencolok.</li><li>Tulis kodenya, lalu pakai terus. Pembeli mengenalimu dari pengulangan.</li></ul></div></div></section>
    <section class="pita lembut"><h2>“Merah membuat lapar, biru membuat percaya”</h2><p>Hati-hati dengan daftar seperti itu. Sebuah tinjauan ilmiah menyebut penelitian tentang warna dan perilaku masih tahap awal, dan artinya bergantung pada keadaan. Penulisnya meminta orang berhati-hati menerapkannya.</p>${rujuk('seniwarna')}${tabelIsi(['Warna', 'Bisa berarti', 'Bisa juga berarti'], [['Merah', 'Berani, meriah, promo', 'Bahaya, salah, berhenti'], ['Putih', 'Bersih, pernikahan', 'Kain kafan, berkabung'], ['Hijau', 'Alam, Islam, halal', 'Belum matang, atau warna partai'], ['Hitam', 'Mewah, resmi', 'Duka, berat']])}<p style="margin-top:18px">Tanyakan kepada lima calon pembelimu. Jawaban mereka lebih berguna daripada daftar di internet.</p></section>
    <section class="pita"><h2>Jangan mengandalkan warna saja</h2><p>Sebagian orang sulit membedakan merah dan hijau. Tambahkan tulisan, bentuk, atau tanda: “Habis” dan bukan hanya titik merah.</p></section>
    <section class="pita lembut"><h2>Prompt: penasihat warna</h2>${kotakSalin(`Bantu aku memilih warna untuk [poster, kemasan, atau ruangan]. Pembacanya [siapa], dan suasananya [tiga kata].

Warna yang sudah ada dan tidak bisa diubah: [misalnya warna logo atau dinding].

1. Usulkan tiga paduan. Tiap paduan berisi latar, warna utama, aksen, dan warna tulisan, dengan kode heksadesimal
2. Hitung perbandingan terang tulisan terhadap latarnya. Buang yang di bawah 4,5 banding 1
3. Untuk tiap paduan, sebutkan satu salah paham yang mungkin muncul di Indonesia
4. Jangan menulis “warna ini membuat orang membeli”. Beri cara mengujinya ke lima orang`)}</section>
    <section class="pita gelap"><h2>Warna sudah ada. Letaknya di mana?</h2><p>Lanjutkan ke <a href="#seni-komposisi">Menata gambar</a>, atau langsung pakai di <a href="#seni-poster">Poster dan foto jualan</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {h: 12, s: 75, l: 43, p: 2, ...ambil('seni-warna', {})}; let w = [];
      const hitung = () => { const h2 = (d.h + PADUAN[d.p][1]) % 360; return [kode(d.h, Math.min(d.s, 60), 96), kode(d.h, Math.min(d.s, 55), 86), kode(d.h, d.s, d.l), PADUAN[d.p][1] ? kode(h2, d.s, Math.max(d.l, 45)) : kode(d.h, d.s, d.l > 47 ? d.l - 25 : d.l + 30), kode(d.h, Math.min(d.s, 45), 14)]; };
      const atas = x => banding(x, '#ffffff') >= banding(x, w[4]) ? '#ffffff' : w[4];
      const gambar = () => {
        w = hitung(); simpan('seni-warna', d); ['h', 's', 'l'].forEach(k => { $('#w-' + k).value = d[k]; }); $('#w-h').setAttribute('aria-valuetext', w[2]);
        tandaiPilih(akar, 'p', d.p); $('#w-guna').textContent = PADUAN[d.p][2];
        $('#w-papan').innerHTML = w.map((x, i) => `<div style="font-size:12px;text-align:center"><div style="height:64px;border-radius:4px;background:${x};border:1px solid var(--garis)"></div>${NAMA[i]}<br>${x}</div>`).join('');
        const k = $('#w-kartu'), t = $('#w-tombol'), h = $('#w-harga'); k.style.background = w[0]; k.style.color = w[4]; t.style.background = w[2]; t.style.color = atas(w[2]); h.style.background = w[3]; h.style.color = atas(w[3]);
        [...$('#w-bagi').children].forEach((x, i) => { x.style.background = [w[0], w[2], w[3]][i]; });
        $('#w-uji').innerHTML = [['Tulisan di latar', w[4], w[0]], ['Tombol di atas', atas(w[2]), w[2]], ['Warna utama sebagai tulisan di latar', w[2], w[0]], ['Aksen sebagai tulisan di latar', w[3], w[0]]].map(([n, a, b]) => { const r = banding(a, b); return `<p style="border-top:1px solid var(--garis);padding:9px 0;margin:0"><strong>${(Math.floor(r * 10) / 10).toLocaleString('id-ID')} : 1</strong> ${n}. ${r >= 4.5 ? 'Terbaca.' : r >= 3 ? 'Hanya untuk tulisan besar.' : 'Jangan dipakai untuk tulisan.'}</p>`; }).join('');
      };
      akar.oninput = e => { const k = {'w-h': 'h', 'w-s': 's', 'w-l': 'l'}[e.target.id]; if (k) { d[k] = +e.target.value; gambar(); } };
      akar.onclick = e => { const x = e.target; if (x.dataset.p) { d.p = +x.dataset.p; gambar(); } if (x.id === 'w-acak') { d.h = Math.floor(Math.random() * 360); d.s = 45 + Math.floor(Math.random() * 45); d.l = 35 + Math.floor(Math.random() * 25); gambar(); } if (x.id === 'w-salin') salinTeks(w.map((y, i) => `${NAMA[i]}: ${y}`).join('\n'), x); };
      gambar();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
