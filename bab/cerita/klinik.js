{
  /* [pertanyaan, namanya kalau belum, perbaikan lima menit, id bab] */
  const PERIKSA_CERITA = [
    ['Aku bisa menyebut keinginan tokohku dalam satu kalimat', 'Keinginannya belum jelas', 'Tulis: “Hari ini ia ingin …”. Harus sesuatu yang bisa didapat atau gagal didapat hari itu juga.', 'cerita-kerangka'],
    ['Halangannya muncul sebelum setengah cerita', 'Masalahnya datang terlambat', 'Hapus semua kalimat sebelum halangan pertama. Kembalikan hanya yang membuat orang bingung kalau hilang.', 'cerita-tegang'],
    ['Tokohku memilih sesuatu, bukan hanya mengalaminya', 'Tokohmu hanya terbawa', 'Cari saat ia bisa berbuat lain. Tulis dua kemungkinannya, lalu buat ia memilih.', 'cerita-konflik'],
    ['Ada yang bisa hilang kalau ia salah memilih', 'Pilihannya tidak ada harganya', 'Tanyakan: siapa yang kecewa, dan apa yang tidak bisa dikembalikan?', 'cerita-konflik'],
    ['Kejadiannya tersambung dengan “tetapi” atau “karena itu”', 'Kejadiannya hanya berjajar', 'Sisipkan salah satu kata itu di antara setiap kejadian. Yang hanya cocok dengan “lalu”, buang atau ubah.', 'cerita-khayal'],
    ['Kalimat pertamanya membuat orang bertanya', 'Pembukanya belum mengundang', 'Coba pakai kalimat ketigamu sebagai kalimat pertama.', 'cerita-konten'],
    ['Ada satu detail yang hanya mungkin ada di cerita ini', 'Detailnya masih umum', 'Ganti satu kata kesimpulan dengan benda, angka, atau bunyi.', 'cerita-detail'],
    ['Ada paling sedikit satu ucapan langsung', 'Tidak ada yang berbicara', 'Ubah satu “ia mengatakan bahwa” menjadi ucapan aslinya.', 'cerita-dialog'],
    ['Berhenti tepat setelah ada yang berubah, tanpa nasihat', 'Akhirnya kepanjangan', 'Potong kalimat terakhir. Baca lagi. Kalau lebih kuat, potong satu lagi.', 'cerita-akhir'],
    ['Kalau dibaca keras-keras, terdengar seperti aku', 'Suaranya belum suaramu', 'Tutup naskahnya, ceritakan sambil merekam, lalu tulis ulang dari rekaman.', 'cerita-ai'],
  ];
  const MACET = [['Tidak bisa mulai', 'Mulai dari adegan yang paling kamu bayangkan, walaupun letaknya di tengah. <a href="#cerita-kerangka">Susun belakangan</a>.'], ['Berhenti di tengah', 'Tokohmu mungkin sudah tidak menginginkan apa-apa. Beri ia <a href="#cerita-konflik">pilihan yang lebih mahal</a>.'], ['Tidak tahu akhirnya', 'Tulis tiga akhir yang buruk dengan sengaja. Yang keempat <a href="#cerita-akhir">sering lebih jujur</a>.'], ['Semuanya terasa jelek', 'Itu pekerjaan besok. Hari ini hanya menulis, besok <a href="#cerita-revisi">memperbaiki satu hal</a>.'], ['Terlalu panjang', 'Ceritakan ke orang dalam satu menit. Yang tidak sempat kamu sebut <a href="#cerita-lisan">mungkin tidak perlu</a>.'], ['Tidak punya waktu', 'Tiga menit dan <a href="#cerita-dadu">enam dadu</a>. Cerita pendek tetap cerita.']];
  bab({
    id: 'cerita-klinik', nama: 'Klinik cerita',
    html: () => pintu('Ceritanya datar? Cari sebabnya dulu', 'Pikirkan satu ceritamu, lalu jawab sepuluh pernyataan. Kamu akan diberi satu hal untuk diperbaiki, bukan sepuluh.',
      `<div class="kertas"><p class="kecil" id="c-ke"></p><h2 id="c-judul" style="margin:4px 0 8px"></h2><p id="c-teks" aria-live="polite"></p><div class="baris" id="c-aksi" style="margin-top:16px"></div></div>`) + `
    <section class="pita"><h2>Periksa ceritamu</h2><div style="margin-top:10px">${PERIKSA_CERITA.map(([t], i) => `<div style="border-top:1px solid var(--garis);padding:14px 0;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between"><p id="c-p${i}" style="flex:1 1 320px;margin:0">${i + 1}. ${t}</p><div class="baris" role="group" aria-labelledby="c-p${i}" style="margin:0">${['Sudah', 'Belum'].map((n, j) => `<button type="button" class="t" data-i="${i}" data-n="${j}" style="padding:8px 14px">${n}</button>`).join('')}</div></div>`).join('')}</div><div class="baris" style="margin-top:16px"><button type="button" class="t" id="c-ulang">Periksa cerita lain</button></div></section>
    <section class="pita lembut"><h2>Yang bisa diperbaiki sesudahnya</h2><div id="c-daftar" aria-live="polite"></div></section>
    <section class="pita"><h2>Kalau tulisannya yang macet</h2>${petakIsi(MACET)}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Kenapa hanya satu?</h2><p>Memperbaiki sepuluh hal sekaligus biasanya berakhir dengan menulis ulang dari nol, lalu berhenti. Satu perbaikan bisa selesai malam ini.</p><p style="margin-top:12px">Urutannya sengaja. Keinginan dan pilihan didahulukan karena kalimat yang indah tidak menolong cerita yang tidak punya keduanya. Ini penilaian penyusun.</p></div><div><h2>Tanyakan kepada satu pembaca</h2><ol><li>Bagian mana yang masih kamu ingat?</li><li>Di mana kamu mulai memikirkan hal lain?</li><li>Menurutmu, orang itu ingin apa?</li></ol><p style="margin-top:12px">Jangan bertanya “bagus tidak?”. Orang yang menyayangimu akan menjawab bagus.</p></div></div></section>
    <section class="pita"><h2>Prompt: diagnosis, bukan perbaikan</h2>${kotakSalin(`<cerita>
(tempel ceritamu)
</cerita>

Kamu dokter cerita. Tugasmu mendiagnosis, bukan mengobati.

1. Tulis dalam satu kalimat: siapa ingin apa, dan apa yang menghalangi. Kalau tidak bisa, katakan bagian mana yang tidak kamu temukan
2. Kutip kalimat tempat kamu paling tertarik, dan kalimat tempat perhatianmu turun
3. Sebutkan SATU masalah terbesar, bukan daftar. Tunjukkan buktinya dengan kutipan
4. Ajukan satu pertanyaan yang bisa menolongku memperbaikinya sendiri
5. Jangan menulis ulang satu kalimat pun, dan jangan membuka dengan pujian`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Ambil ceritamu yang paling lama terbengkalai. Jawab sepuluh pernyataan di atas, kerjakan satu perbaikan, lalu berhenti. Besok periksa lagi.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let d = ambil('klinik', {}); if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
      const gambar = () => {
        const n = PERIKSA_CERITA.filter((_, i) => i in d).length, belum = PERIKSA_CERITA.map((x, i) => [...x, i]).filter(x => d[x[4]] === 1), satu = belum[0], tuntas = n === PERIKSA_CERITA.length;
        $('#c-ke').textContent = `${n} dari ${PERIKSA_CERITA.length} terjawab`;
        $('#c-judul').textContent = satu ? satu[1] : tuntas ? 'Tidak ada yang mendesak' : 'Mulai dari pernyataan pertama'; $('#c-teks').textContent = satu ? satu[2] : tuntas ? 'Sekarang bacakan ke satu orang. Wajahnya lebih jujur daripada daftar ini.' : 'Kalau ragu, pilih “Belum”.';
        $('#c-aksi').innerHTML = satu ? `<a class="t u" href="#${satu[3]}" style="text-decoration:none">Buka ${cariBab(satu[3]).nama}</a>` : '';
        $('#c-daftar').innerHTML = belum.length > 1 ? belum.slice(1).map(x => `<div class="temuan"><h3>${x[1]}</h3><p>${x[2]}</p><p><a href="#${x[3]}">${cariBab(x[3]).nama}</a></p></div>`).join('') : `<p>${satu ? 'Hanya satu. Kerjakan yang di atas.' : 'Kosong. Jawaban “Belum” yang lain akan muncul di sini.'}</p>`;
        akar.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', d[b.dataset.i] === +b.dataset.n));
      };
      akar.onclick = e => { const b = e.target; if (b.dataset.i) { const n = +b.dataset.n; if (d[b.dataset.i] === n) delete d[b.dataset.i]; else d[b.dataset.i] = n; simpan('klinik', d); gambar(); } if (b.id === 'c-ulang') { d = {}; simpan('klinik', d); gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
