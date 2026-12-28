{
  const TAKARAN = [
    ['Kembalian dari warung kelebihan seratus ribu. Bayu mengembalikannya.', 'Tidak ada', 'Tidak ada', 'Ini kejadian baik, tetapi belum menjadi cerita. Tidak ada yang sulit.'],
    ['Kembalian dari warung kelebihan seratus ribu. Uang Bayu tinggal dua belas ribu, dan gajian masih sebelas hari lagi.', 'Makan sebelas hari', 'Rasa tenang', 'Sekarang ada alasan untuk diam. Kita ikut menghitung.'],
    ['Kembaliannya kelebihan seratus ribu. Uang Bayu tinggal dua belas ribu. Kasirnya anak baru, dan kekurangan kas dipotong dari upahnya.', 'Makan sebelas hari', 'Upah orang yang sama susahnya', 'Diam pun ada harganya. Tidak ada pilihan yang bersih.'],
    ['Kembaliannya kelebihan seratus ribu. Uang Bayu tinggal dua belas ribu, dan upah kasir itu akan dipotong. Anak Bayu melihat uangnya. “Jadi beli sepatu, Yah?”', 'Senyum anaknya', 'Yang ia ajarkan kepada anaknya', 'Pilihannya sama, tetapi sekarang memperlihatkan siapa dia. Berhentilah menaikkan di sini.'],
  ];
  const LAWAN = [['Orang lain', 'Kakaknya juga menginginkan rumah itu.'], ['Diri sendiri', 'Ia ingin menelepon, tetapi gengsinya lebih cepat.'], ['Waktu', 'Loket tutup sepuluh menit lagi, dan nomornya masih jauh.'], ['Aturan', 'Yang boleh menjenguk hanya keluarga. Ia mantan istrinya.'], ['Keadaan', 'Jembatannya putus. Obatnya di seberang.'], ['Orang yang menyayanginya', 'Ibunya menyembunyikan surat panggilan kerja itu supaya ia tidak pergi jauh.']];
  bab({
    id: 'cerita-konflik', nama: 'Konflik dan pilihan',
    html: () => pintu('Tanpa pilihan yang sulit, ceritanya hanya kejadian', 'Konflik tidak harus pertengkaran. Geser untuk menaikkan harga dari satu pilihan kecil.',
      `<div class="kertas"><label for="f-t">Seberapa sulit pilihannya? <output id="f-n"></output></label><input type="range" id="f-t" min="0" max="${TAKARAN.length - 1}" value="0"><div aria-live="polite" style="min-height:290px;margin-top:14px"><p id="f-0" style="font-size:19px"></p><div class="dua" style="gap:12px 22px;margin-top:16px"><div><p class="kecil">Kalau jujur, yang hilang</p><p id="f-1" style="font-weight:600"></p></div><div><p class="kecil">Kalau diam, yang hilang</p><p id="f-2" style="font-weight:600"></p></div></div><p id="f-3" style="margin-top:16px"></p></div></div>`) + `
    <section class="pita"><h2>Timbang pilihan tokohmu</h2><div class="dua"><div style="display:grid;gap:12px">${[['siapa', 'Siapa tokohnya?', 'Seorang bidan desa'], ['a', 'Pilihan pertama', 'berangkat menyeberang malam ini'], ['ha', 'Kalau memilih itu, apa yang hilang?', 'satu-satunya perahu, dan mungkin nyawanya'], ['b', 'Pilihan kedua', 'menunggu sampai pagi'], ['hb', 'Kalau memilih itu, apa yang hilang?', 'ibu yang sedang menunggunya di seberang']].map(([k, n, c]) => `<div><label for="f-${k}">${n}</label><input type="text" id="f-${k}" data-f="${k}" maxlength="200" autocomplete="off" placeholder="${c}"></div>`).join('')}</div><div class="kotak" style="align-self:start"><strong id="f-judul"></strong><p id="f-hasil" aria-live="polite" style="font:600 20px/1.5 var(--judul);margin-top:8px;overflow-wrap:anywhere"></p><p id="f-saran" style="margin-top:14px"></p><button type="button" class="t" id="f-salin" style="margin-top:14px">Salin</button></div></div></section>
    <section class="pita lembut"><h2>Enam macam lawan</h2>${petakIsi(LAWAN)}<p style="margin-top:20px">Yang terakhir sering paling kuat. Tidak ada orang jahat, dan tetap ada yang terluka.</p></section>
    <section class="pita"><div class="dua"><div><h2>Konflik yang pelan</h2><ul><li>Dua orang sama-sama menunggu yang lain meminta maaf.</li><li>Seseorang menyimpan kabar baik karena temannya baru dapat kabar buruk.</li><li>Tamu tidak mau pulang, tuan rumah tidak enak menyuruh.</li><li>Ia diminta menilai pekerjaan gurunya sendiri.</li></ul><p style="margin-top:12px">Tidak ada yang berteriak. Tetap ada yang harus dipilih.</p></div><div><h2>Yang membuat konflik kempis</h2><ul><li><strong>Penolong mendadak.</strong> Paman kaya datang di halaman terakhir.</li><li><strong>Orang jahat tanpa alasan.</strong> Tanyakan: menurut dirinya sendiri, ia sedang melakukan apa?</li><li><strong>Masalah hilang sendiri.</strong> Tokohmu harus ikut menyebabkan akhirnya.</li><li><strong>Taruhan terlalu besar.</strong> “Dunia akan kiamat” sering kurang terasa dibanding “ia akan malu di depan anaknya”.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Prompt: uji pilihan tokohku</h2>${kotakSalin(`Tokohku: [siapa]
Pilihan pertama: [apa], dan yang hilang: [apa]
Pilihan kedua: [apa], dan yang hilang: [apa]

Jadilah pembaca yang tidak sabar. Lakukan ini:
1. Cari jalan ketiga yang mudah, yang membuat tokohku tidak perlu memilih. Sebutkan sampai tiga
2. Untuk tiap jalan mudah, tanyakan kepadaku kenapa itu tidak bisa dilakukan
3. Katakan pilihan mana yang terasa jelas benar. Kalau ada, konfliknya masih lemah
4. Jangan menambah tokoh, kejadian, atau solusi ke dalam ceritaku`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Ingat satu keputusan kecilmu bulan ini yang sempat kamu tunda. Tulis dua kerugiannya di timbangan atas. Kalau sudah terasa berat, bawa ke <a href="#cerita-kerangka">Kerangka cerita</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = ambil('konflik', {}); let i = 0;
      const geser = () => { $('#f-n').textContent = `${i + 1} dari ${TAKARAN.length}`; TAKARAN[i].forEach((t, k) => { $('#f-' + k).textContent = t; }); };
      const teks = () => { const v = k => (d[k] || '').trim().replace(/[.]+$/, ''); const kosong = !['siapa', 'a', 'ha', 'b', 'hb'].some(v), c = k => kosong ? $('#f-' + k).placeholder : v(k) || '...'; return {kosong, ha: v('ha'), hb: v('hb'), t: `${c('siapa')} bisa ${c('a')} dan kehilangan ${c('ha')}. Atau ${c('b')} dan kehilangan ${c('hb')}.`}; };
      const timbang = () => { const x = teks(); $('#f-judul').textContent = x.kosong ? 'Contoh rekaan' : 'Timbanganmu'; $('#f-hasil').textContent = x.t; $('#f-saran').textContent = x.kosong ? 'Dua-duanya mahal. Karena itu kita ingin tahu ia memilih yang mana.' : x.ha && x.hb ? 'Dua-duanya ada harganya. Mana yang akan ia sesali?' : 'Kalau salah satunya tidak ada harganya, itu belum menjadi pilihan.'; };
      akar.oninput = e => { if (e.target.id === 'f-t') { i = +e.target.value; geser(); } const k = e.target.dataset.f; if (k) { d[k] = e.target.value; simpan('konflik', d); timbang(); } };
      akar.onclick = e => { if (e.target.id === 'f-salin') salinTeks(teks().t, e.target); };
      akar.querySelectorAll('[data-f]').forEach(x => { x.value = d[x.dataset.f] || ''; }); $('#f-t').value = 0; geser(); timbang();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
