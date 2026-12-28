{
  const UBAH = [
    ['7 Tips Merawat AC', 'Saya membongkar 40 AC di Depok: ini penyebab bocor yang saya temukan', 'Catatan pekerjaan sendiri'],
    ['Manfaat Les Privat', 'Empat pertemuan dengan anak kelas 5: soal yang masih salah dan kenapa', 'Hasil latihan, tanpa nama anak'],
    ['Cara Memilih Katering', 'Rincian biaya katering 50 orang dari tiga acara, termasuk yang meleset', 'Nota dan foto porsi'],
    ['Rekomendasi Rak Dapur', 'Rak bambu saya setelah setahun di dapur lembap: foto jamurnya', 'Foto dengan tanggal'],
    ['Apa Itu Desain Logo', 'Tiga logo yang ditolak klien, dan yang akhirnya dipilih', 'Berkas kerja, dengan izin klien'],
  ];
  const GALI = ['Kesalahan apa yang paling mahal bulan ini?', 'Pertanyaan apa yang kamu jawab tiga kali minggu ini?', 'Kapan kamu menyuruh orang untuk tidak membeli?', 'Angka apa yang cuma kamu yang punya?', 'Apa yang kelihatan benar di internet, tetapi salah di lapangan?', 'Foto apa yang ada di ponselmu dan tidak dimiliki orang lain?'];
  bab({
    id: 'seo-konten', nama: 'Isi yang tidak bisa disalin AI',
    html: () => pintu('Kalau AI bisa menulisnya tanpa bertanya kepadamu, halaman itu tidak punya alasan untuk ada', 'Pilih judul biasa, lalu lihat versi yang berisi pengalaman.',
      `<div class="kertas"><label for="n-pilih">Judul biasa</label><select id="n-pilih">${UBAH.map((u, i) => `<option value="${i}">${u[0]}</option>`).join('')}</select><div aria-live="polite" style="margin-top:18px"><p class="kecil">Menjadi</p><h2 id="n-jadi" style="margin:4px 0 12px"></h2><p><strong>Bukti yang dibutuhkan:</strong> <span id="n-bukti"></span></p></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Kata Google sendiri</h2><p>Panduan resminya membedakan isi umum dari isi yang khas. Contoh isi umum: “7 tips untuk pembeli rumah pertama”. Contoh isi khas: cerita kenapa seseorang melewatkan inspeksi rumah, lengkap dengan kondisi pipanya.</p><p>Isi khas lebih mungkin membantu kehadiranmu dalam jangka panjang, termasuk di jawaban AI.</p>${rujuk('seoai')}</div>
      <div class="kotak"><strong>Gali bahanmu</strong><p id="n-gali" aria-live="polite" style="font:600 22px/1.35 var(--judul);min-height:62px;margin:8px 0 14px"></p><button type="button" class="t" id="n-lain">Pertanyaan lain</button></div></div></section>
    <section class="pita lembut"><h2>Contoh: paragraf yang sama, dua cara</h2><div class="ps">${kotak(`AC bocor adalah masalah yang umum terjadi. Ada banyak penyebab AC bocor, di antaranya filter kotor, saluran tersumbat, dan pemasangan yang kurang tepat. Oleh karena itu, penting untuk merawat AC secara rutin.`, 'Isi umum')}<div class="kotak" style="background:var(--kuning);color:#2a0d24"><strong>Isi khas</strong><pre>AC yang menetes sehari setelah dicuci sering dikira salah cuci. Di rumah Bu S. di Beji, talangnya sudah bersih. Masalahnya, selang buangan tertekuk di belakang lemari. Kami meluruskannya dalam lima menit, tanpa biaya.

Cara memeriksanya sendiri: tuang segelas air ke talang. Kalau tidak keluar di ujung selang dalam satu menit, selangnya tersumbat atau tertekuk.</pre></div></div><p class="kecil" style="margin-top:14px">Kejadiannya rekaan. Punyamu harus benar terjadi.</p></section>
    <section class="pita"><h2>Boleh memakai AI?</h2><div class="petak tiga">
      <div><h3>Boleh</h3><p>Menyusun kerangka, merapikan bahasa, mencari pertanyaan yang terlewat, dan membuat variasi judul dari bahanmu.</p></div>
      <div><h3>Berbahaya</h3><p>Menerbitkan tanpa memeriksa fakta. Google meminta isi buatan AI diperiksa manusia, termasuk judul dan ringkasannya.</p></div>
      <div><h3>Melanggar</h3><p>Membuat banyak halaman untuk mengejar peringkat tanpa nilai tambah, dengan cara apa pun, termasuk AI dan terjemahan otomatis.</p></div></div>${rujuk('seogenai', 'seospam')}</section>
    <section class="pita lembut"><h2>Lembar kerja satu artikel</h2><div class="dua">${kotakSalin(`Pencarian utama: AC bocor setelah dicuci
Pembaca: pemilik rumah yang AC-nya menetes hari ini
Yang ia inginkan: tahu bahaya atau tidak, dan bisa dicek sendiri atau tidak
Jawaban dalam 2 kalimat: Matikan AC dan tampung airnya. Paling sering dalam catatan kami: selang buangan tersumbat atau tertekuk.
Bukti milik sendiri: 3 foto selang, catatan 12 kunjungan
Bagian: cek sendiri 5 menit / kapan memanggil teknisi / biaya
Tautan ke: halaman cuci AC Depok
Ajakan: kirim video tetesannya lewat WhatsApp
Batas: tidak membahas kebocoran freon secara rinci`, 'Contoh terisi')}<div><h3>Sebelum terbit</h3><ul><li>Pertanyaan utama terjawab sebelum layar kedua.</li><li>Ada minimal satu foto, angka, atau kejadian milikmu.</li><li>Semua angka punya asal.</li><li>Ada nama penulis dan alasan ia layak dipercaya.</li><li>Ada satu langkah berikutnya, bukan lima.</li></ul><h3 style="margin-top:18px">Setelah terbit</h3><ul><li>Buka lagi setelah 60 hari.</li><li>Perbarui isinya kalau ada yang berubah. Mengganti tanggal saja tidak membantu pembaca.</li><li>Gabungkan dua artikel yang menjawab hal sama.</li></ul></div></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let g = 0;
      const gambar = () => { const u = UBAH[$('#n-pilih').value]; $('#n-jadi').textContent = u[1]; $('#n-bukti').textContent = u[2]; }, gali = () => { $('#n-gali').textContent = GALI[g]; };
      akar.onchange = gambar; akar.onclick = e => { if (e.target.id === 'n-lain') { g = (g + 1) % GALI.length; gali(); } };
      gambar(); gali(); return () => { akar.onchange = akar.onclick = null; };
    },
  });
}
