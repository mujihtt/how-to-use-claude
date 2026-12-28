{
  const TAHAP = [
    ['Laporan', 'Kemarin motor saya mogok, jadi saya terlambat wawancara.', 'Semua faktanya ada, tetapi tidak ada yang dipertaruhkan. Orang akan menjawab “oh”.'],
    ['Tambah keinginan', 'Saya menunggu empat bulan untuk wawancara ini. Kemarin harinya tiba, dan motor saya mogok.', 'Pendengar tahu apa yang bisa hilang. Sekarang mogoknya berarti.'],
    ['Buat halangannya terasa', 'Saya menunggu empat bulan untuk wawancara ini. Jadwalnya pukul sembilan. Pukul 8.40, motor saya mati di tanjakan, tiga kilometer dari kantornya.', 'Jam, tempat, dan jarak menggantikan kata “panik”. Pendengar ikut menghitung sendiri.'],
    ['Tunjukkan pilihan', 'Pukul 8.40, motor saya mati di tanjakan, tiga kilometer dari kantornya. Saya bisa menelepon dan minta jadwal baru, atau lari. Motor saya titipkan di tukang tambal ban. Saya lari, memakai sepatu pantofel pinjaman kakak.', 'Watak seseorang terlihat dari pilihannya saat terdesak, bukan dari kata “gigih”.'],
    ['Tutup dengan perubahan', 'Saya tiba pukul 9.12 dengan kemeja basah. Pewawancaranya melihat sepatu saya, lalu bertanya, “Lari dari mana?” Itu pertanyaan pertama hari itu, dan satu-satunya yang saya jawab tanpa gugup.', 'Ada yang berbeda di akhir. Tidak perlu ditambah “pelajarannya adalah”. Pendengar sudah sampai di sana.'],
  ];
  const ALAT = [
    ['Mengamati', 'Menangkap satu detail yang tidak dilihat orang lain.', 'Bukan “warungnya sepi”, melainkan “kipasnya menyala untuk tiga kursi kosong”.'],
    ['Memilih', 'Membuang yang benar tetapi tidak perlu.', 'Hapus satu kalimat. Kalau ceritanya tetap utuh, kalimat itu memang tidak perlu.'],
    ['Menahan', 'Memberi tahu sedikit demi sedikit.', 'Biarkan satu pertanyaan terbuka sampai akhir.'],
    ['Mendengar', 'Menulis dialog yang terdengar seperti orang sungguhan.', 'Orang jarang mengatakan langsung hal yang paling ingin mereka katakan.'],
    ['Berhenti', 'Menutup sebelum cerita menjadi ceramah.', 'Coba buang kalimat terakhirmu. Lihat apakah akhirnya menjadi lebih kuat.'],
    ['Mengulang', 'Memperbaiki satu hal setiap kali membaca ulang.', 'Naskah pertama hanya bahan. Ceritanya terbentuk saat diperbaiki.'],
  ];
  bab({
    id: 'bercerita', nama: 'Dari laporan ke cerita',
    html: () => pintu('Kejadiannya sama. Yang satu laporan, yang satu cerita', 'Geser perlahan. Setiap langkah menambah satu hal saja pada kejadian yang sama.',
      `<div class="kertas"><label for="b-t">Langkah <output id="b-n"></output></label><input type="range" id="b-t" min="0" max="${TAHAP.length - 1}" step="1"><div aria-live="polite" style="min-height:300px"><h3 id="b-j" style="margin-top:12px"></h3><p id="b-c" style="font-size:19px;margin-top:10px"></p><p class="kecil" id="b-k" style="margin-top:14px"></p></div></div>`) + `
    <section class="pita"><h2>Satu kalimat yang perlu kamu hafal</h2><p style="font:700 clamp(24px,3.4vw,40px)/1.25 var(--judul);max-width:24em;margin-inline:0">Seseorang ingin sesuatu, terhalang, lalu memilih, dan sesudahnya ada yang berubah.</p>
      <p style="margin-top:18px">Ini berlaku untuk obrolan dua menit maupun cerita dua halaman. Kalau ceritamu terasa datar, cari bagian mana yang belum ada. Ini kerangka untuk berlatih, bukan hukum. Setelah lancar, kamu boleh melanggarnya.</p></section>
    <section class="pita lembut"><h2>Enam kemampuan yang dilatih</h2><div class="petak tiga">${ALAT.map(([n, t, c]) => `<div><h3>${n}</h3><p>${t}</p><p class="kecil">${c}</p></div>`).join('')}</div></section>
    <section class="pita"><h2>Apa kata penelitian</h2>${[
      ['32% dan 73%', 'Dalam percobaan, pengaruh sebuah cerita berkurang 32% setelah sehari. Pengaruh angka statistik berkurang 73%.', 'Kalau ingin diingat, letakkan angkamu di dalam cerita.', 'ceritaingat'],
      ['Jelas dulu', 'Pembicara mengira pendengar lebih suka cerita yang benar-benar baru. Ternyata cerita tentang hal yang sudah dikenal lebih dinikmati, karena cerita baru sering bolong informasinya.', 'Beri tahu siapa, di mana, dan apa yang dipertaruhkan. Penelitiannya kecil: 90 mahasiswa Harvard.', 'ceritabaru'],
      ['0,82 dan 0,25', 'Pada pelajar, belajar cara merencanakan dan merevisi berpengaruh lebih besar (0,82) daripada mempelajari contoh tulisan bagus (0,25).', 'Membaca saja tidak cukup. Tulis, lalu perbaiki. Penelitiannya tentang mutu tulisan pelajar, bukan khusus cerpen.', 'ceritalatih'],
      ['Mirip semua', 'Penulis yang diberi ide AI menghasilkan cerita yang dinilai lebih bagus, terutama penulis yang kurang kreatif. Namun cerita mereka menjadi lebih mirip satu sama lain.', 'Kalau yang kamu mau adalah kemampuanmu sendiri, tulis dulu, baru <a href="#cerita-ai">minta masukan AI</a>.', 'ceritaai'],
    ].map(([a, t, p, s]) => `<div class="temuan"><div><span class="angka" style="font-size:clamp(26px,3vw,38px)">${a}</span></div><div><p>${t}</p>${rujuk(s)}</div><p><strong>Untukmu:</strong> ${p}</p></div>`).join('')}</section>
    <section class="pita lembut"><h2>Mulai dari mana?</h2><ol class="alir">
      <li><h3><a href="#cerita-jalur">Ikuti jalurnya</a></h3><p>Enam minggu, empat karya. Kalau masih gugup, buka <a href="#cerita-berani">Berani bercerita</a> dulu.</p></li>
      <li><h3><a href="#cerita-khayal">Mengarang</a></h3><p>Ubah kejadian nyata menjadi cerita yang tidak pernah ada, lalu bentuk di <a href="#cerita-bengkel">Bengkel cerita</a>.</p></li>
      <li><h3><a href="#cerita-konten">Untuk konten</a></h3><p>Pembuka, susunan, dan label yang jujur. Ingin menjelaskan sesuatu? Buka <a href="#cerita-explainer">Explainer yang seru</a>.</p></li>
      <li><h3><a href="#cerita-lisan">Bercerita langsung</a></h3><p>Untuk obrolan, wawancara, dan rapat. Lanjutkan ke <a href="#cerita-suara">suara dan jeda</a>, lalu <a href="#cerita-bentuk">lucu, haru, seram, dan dongeng</a>.</p></li>
      <li><h3><a href="#cerpen">Baca 3 cerita pendek</a></h3><p>Baca utuh dulu, lalu buka bedahannya.</p></li>
      <li><h3><a href="#cerpen-tulis">Tulis ceritamu</a></h3><p>Dari enam pertanyaan sampai naskah pertama. Lihat juga <a href="#cerita-revisi">satu naskah yang diperbaiki lima kali</a>.</p></li>
      <li><h3><a href="#cerita-tegang">Perdalam satu alat</a></h3><p>Rasa penasaran, <a href="#cerita-dialog">dialog</a>, atau <a href="#cerita-sudut">sudut pandang dan tokoh</a>.</p></li>
      <li><h3><a href="#cerita-ai">Minta bantuan AI</a></h3><p>AI yang bertanya, kamu yang bercerita. Ada <a href="#resep-cerita">dua belas prompt</a>.</p></li>
      <li><h3><a href="#latihan-cerita">Latihan cerita 30 hari</a></h3><p>Sepuluh menit sehari. Tulisanmu tersimpan di browser ini saja.</p></li></ol></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let i = 0;
      const gambar = () => { $('#b-n').textContent = `${i + 1} dari ${TAHAP.length}`; ['j', 'c', 'k'].forEach((x, k) => { $('#b-' + x).textContent = TAHAP[i][k]; }); };
      $('#b-t').value = 0; akar.oninput = e => { if (e.target.id === 'b-t') { i = +e.target.value; gambar(); } };
      gambar();
      return () => { akar.oninput = null; };
    },
  });
}
