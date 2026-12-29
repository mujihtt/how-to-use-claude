{
  const garis = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="7 6"/>`;
  /* [nama, x, y, besar, panduan, kesan, cocok untuk]. x dan y adalah titik kaki orangnya, dalam persen. */
  const TATA = [
    ['Di tengah', 50, 86, 1.5, garis('M200 0V260M0 130H400'), 'Tegas dan langsung. Orangnya menjadi satu-satunya urusan.', 'Foto produk, potret resmi, logo.'],
    ['Sepertiga', 67, 84, 1.1, garis('M133 0V260M267 0V260M0 87H400M0 173H400'), 'Ada tempat untuk memandang. Kita ikut melihat ke arah yang ia lihat.', 'Pemandangan, foto orang yang sedang beraktivitas.'],
    ['Ruang kosong', 84, 90, .55, garis('M290 105H390V255H290Z'), 'Sunyi. Orangnya terasa kecil di hadapan laut.', 'Sampul buku, poster yang butuh tempat tulisan.'],
    ['Dekat sekali', 46, 148, 3.6, garis('M110 0V260M255 0V260'), 'Akrab, sedikit menekan. Latarnya hampir tidak penting.', 'Makanan, wajah, dan barang bertekstur.'],
    ['Di tepi', 6, 88, 1.4, garis('M200 0V260'), 'Seperti hampir pergi, atau baru datang. Mata gelisah.', 'Cerita, sampul lagu, saat ingin terasa ganjil.'],
  ];
  const SALAH = [['Tiang tumbuh dari kepala', 'Geser satu langkah ke samping.'], ['Barangnya kecil, mejanya luas', 'Maju. Jangan memperbesar dengan jari, karena gambarnya menjadi pecah.'], ['Semua sama besar', 'Pilih satu yang menjadi tokoh. Kecilkan atau buang sisanya.'], ['Kaki terpotong di pergelangan', 'Potong di tengah paha atau dada, jangan tepat di sendi.'], ['Miring sedikit', 'Luruskan garis laut dan meja. Kalau mau miring, miringkan dengan sengaja.'], ['Orang memandang keluar gambar', 'Beri ruang lebih luas di depan wajahnya.']];
  bab({
    id: 'seni-komposisi', nama: 'Menata gambar',
    html: () => pintu('Orang yang sama, laut yang sama, cerita yang lain', 'Pilih tatanan, atau ketuk gambarnya untuk memindahkan orangnya.',
      `<div class="kertas"><svg id="k-bingkai" viewBox="0 0 400 260" role="img" aria-label="Orang membawa payung di tepi laut" style="width:100%;height:auto;display:block;border-radius:5px;cursor:pointer"><rect width="400" height="260" fill="#ffc78a"/><circle cx="110" cy="92" r="26" fill="#fff0c2"/><path d="M0 128H400V200H0Z" fill="#2f7f86"/><path d="M20 146H90M150 158H250M290 142H372M60 176H150" stroke="#8fc5c3" stroke-width="3"/><path d="M0 194Q200 180 400 198V260H0Z" fill="#e8b67c"/>
        <g id="k-orang"><path d="M-6 0V-26M6 0V-26" stroke="#2a0d24" stroke-width="7"/><path d="M-13 -24 -8 -62H8L13 -24Z" fill="#d94838"/><path d="M7 -56 18 -44 18 -88" stroke="#2a0d24" stroke-width="4" fill="none"/><circle cy="-71" r="9" fill="#7a4a32"/><path d="M-20 -86Q18 -124 56 -86Z" fill="#2a0d24"/></g><g id="k-garis"></g></svg>
        <div style="margin-top:14px">${barisPilih('k', TATA.map(r => r[0]), 'Tatanan')}</div><div style="margin-top:12px"><label for="k-besar">Jarak kamera</label><input type="range" id="k-besar" min="40" max="380"></div><label style="display:flex;gap:10px;align-items:center;font-weight:400;min-height:44px"><input type="checkbox" id="k-bantu" style="width:22px;height:22px;accent-color:#d94838"> Tampilkan garis bantu</label><div aria-live="polite" style="min-height:96px"><p id="k-kesan" style="font:600 19px/1.45 var(--judul)"></p><p id="k-cocok"></p></div></div>`) + `
    <section class="pita"><h2>Empat keputusan sebelum menekan tombol</h2>${alirIsi([['Siapa tokohnya?', 'Satu saja. Kalau kamu ragu, pembaca juga ragu.'], ['Apa yang dibuang?', 'Lihat keempat sudut. Keluarkan ember, kabel, dan jari sendiri.'], ['Dari mana melihatnya?', 'Dari atas terasa teratur. Sejajar mata terasa akrab. Dari bawah terasa besar.'], ['Di mana ruang kosongnya?', 'Kosong bukan sisa. Itu tempat mata beristirahat, atau tempat tulisan.']])}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Aturan sepertiga itu alat, bukan hukum</h2><p>Banyak kamera menampilkan garisnya. Namun saat peneliti memeriksa kumpulan besar foto dan lukisan yang dinilai bagus, aturan ini hanya berperan kecil, kalau memang ada.</p>${rujuk('senisepertiga')}<p style="margin-top:14px">Pakai saat bingung, misalnya ketika semua fotomu selalu menaruh orang tepat di tengah. Tinggalkan saat ada alasan yang lebih baik.</p></div><div><h2>Cara mengarahkan mata</h2><ul><li><strong>Beda sendiri:</strong> satu merah di antara hijau.</li><li><strong>Paling terang</strong> di tempat gelap.</li><li><strong>Garis yang menuju:</strong> jalan, pagar, lengan.</li><li><strong>Arah pandang:</strong> kita ikut melihat ke mana orang di gambar melihat.</li><li><strong>Bingkai di dalam bingkai:</strong> pintu, jendela, daun.</li></ul></div></div></section>
    <section class="pita"><h2>Enam kesalahan foto yang mudah dibetulkan</h2><div class="petak">${SALAH.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
    <section class="pita lembut"><h2>Latihan: satu gelas, sembilan foto</h2><p>Taruh satu gelas di dekat jendela. Jangan mengganti gelasnya. Ganti hanya letakmu.</p>${tabelIsi(['Foto', 'Yang diubah', 'Yang dicari'], [['1 sampai 3', 'Dari atas, sejajar, dari bawah', 'Kapan gelasnya terasa besar?'], ['4 sampai 6', 'Jauh, sedang, sangat dekat', 'Kapan mejanya berhenti penting?'], ['7 sampai 9', 'Jendela di depan, samping, belakang gelas', 'Kapan bentuk gelasnya paling jelas?']])}<p style="margin-top:18px">Pilih satu, lalu hapus delapan. Memilih adalah setengah pekerjaan memotret.</p></section>
    <section class="pita"><h2>Prompt: periksa tatanan fotoku</h2>${kotakSalin(`Periksa tatanan gambar ini. [Lampirkan foto.] Tujuannya: [menjual, mengenang, atau bercerita]. Yang harus dilihat pertama: [benda atau orang].

1. Sebut tiga tempat yang dilihat mata secara berurutan. Apakah yang pertama sudah benar?
2. Tunjukkan satu benda yang mengganggu dan letaknya
3. Beri satu potongan ulang, dengan batas kiri, kanan, atas, dan bawah dalam persen
4. Beri satu cara memotret ulang: letak kamera, letak benda, dan arah cahaya
5. Jangan mengubah wajah, ukuran, atau isi barangnya`)}</section>
    <section class="pita gelap"><h2>Tatanan sudah jelas. Sekarang beri tulisan</h2><p>Lanjutkan ke <a href="#seni-poster">Poster dan foto jualan</a>. Untuk menyuruh AI membuat gambarnya, pakai istilah dari bab ini di <a href="#prompt-gambar">Prompt gambar</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let x, y, b, n;
      const gambar = () => { $('#k-orang').setAttribute('transform', `translate(${(x * 4).toFixed(1)} ${(y * 2.6).toFixed(1)}) scale(${b})`); $('#k-besar').value = b * 100; $('#k-garis').innerHTML = $('#k-bantu').checked ? TATA[Math.max(n, 0)][4] : ''; tandaiPilih(akar, 'k', n); };
      const pilih = i => { n = i; [, x, y, b] = TATA[i]; $('#k-kesan').textContent = TATA[i][5]; $('#k-cocok').textContent = `Cocok untuk: ${TATA[i][6]}`; gambar(); };
      const sendiri = () => { n = -1; $('#k-kesan').textContent = b > 2.4 ? 'Dekat. Kita berhadapan dengan orangnya.' : b < .8 ? 'Jauh. Tempatnya bercerita lebih banyak daripada orangnya.' : x < 18 || x > 82 ? 'Di tepi. Ruang di sisi lain menjadi sama pentingnya.' : x > 42 && x < 58 ? 'Hampir di tengah. Tegas, tetapi diam.' : 'Sedikit ke samping. Ada arah untuk dilihat.'; $('#k-cocok').textContent = 'Tatananmu sendiri. Apa yang ingin kamu ceritakan dengan letak itu?'; gambar(); };
      $('#k-bingkai').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); x = Math.round((e.clientX - r.left) / r.width * 100); y = Math.round((e.clientY - r.top) / r.height * 100 + 14 * b); sendiri(); };
      akar.onclick = e => { if (e.target.dataset.k) pilih(+e.target.dataset.k); };
      akar.oninput = e => { if (e.target.id === 'k-besar') { b = e.target.value / 100; sendiri(); } if (e.target.id === 'k-bantu') gambar(); };
      pilih(1);
      return () => { akar.onclick = akar.oninput = null; };
    },
  });
}
