/* Kolom, contoh, dan pemeriksa untuk perakit prompt gambar. */
const RAKIT_GAMBAR = {
  id: 'gambar', hasil: 'Prompt gambar',
  kolom: [['guna', 'Dipakai untuk apa', 'Foto produk untuk marketplace, kotak', 1], ['subjek', 'Benda atau orangnya', 'Bahan, warna, ukuran, tulisan', 2], ['aksi', 'Sedang apa', 'Berdiri, dituang, dipegang', 1], ['tempat', 'Di mana', 'Permukaan, latar, waktu', 1], ['susun', 'Susunan', 'Jarak, sudut, letak ruang kosong', 2], ['cahaya', 'Cahaya', 'Dari mana, lembut atau tajam', 1], ['gaya', 'Bentuk karya', 'Foto, cat air, gambar garis', 1], ['tulisan', 'Tulisan di gambar (boleh kosong)', 'Kata persisnya', 1], ['tanpa', 'Yang tidak boleh ada', 'Paling banyak tiga hal', 1]],
  contoh: [
    ['Foto produk', {guna: 'Foto utama toko online, perbandingan 1:1', subjek: 'Botol kaca sambal cumi 150 g, tutup kuning, label putih polos', aksi: 'Berdiri tegak, setetes minyak cabai di mulut botol', tempat: 'Di atas talenan kayu tua, dinding dapur krem di belakangnya', susun: 'Jarak dekat, kamera sejajar, botol di tengah dan memenuhi dua pertiga tinggi', cahaya: 'Cahaya jendela pagi dari kiri, bayangan lembut ke kanan', gaya: 'Foto nyata, tekstur kaca dan kayu terlihat jelas', tulisan: '', tanpa: 'Orang, logo, peralatan lain'}],
    ['Poster promo', {guna: 'Poster Instagram Story, perbandingan 9:16', subjek: 'Nasi kotak berisi ayam bakar, sambal, dan lalap', aksi: 'Terbuka, uapnya tipis', tempat: 'Latar polos merah bata', susun: 'Difoto tepat dari atas, kotak di sepertiga bawah, dua pertiga atas kosong untuk tulisan', cahaya: 'Terang merata, bayangan pendek', gaya: 'Foto makanan dengan warna datar di sekelilingnya', tulisan: 'Nasi Kotak 25 Ribu', tanpa: 'Tulisan lain, logo'}],
    ['Gambar cerita anak', {guna: 'Halaman buku cerita, perbandingan 4:3', subjek: 'Anak perempuan sekitar 7 tahun berjaket hujan kuning, rambut dikepang dua', aksi: 'Berjongkok memperhatikan katak kecil', tempat: 'Tepi sawah setelah hujan, ada genangan', susun: 'Jarak sedang, anak di kiri, katak di kanan, langit luas di atas', cahaya: 'Sore mendung, terang lembut', gaya: 'Cat air dengan garis pensil tipis, kertas bertekstur', tulisan: '', tanpa: 'Tulisan, bingkai'}],
    ['Gambar penjelasan', {guna: 'Slide pelajaran kelas 5, perbandingan 16:9', subjek: 'Empat tahap daur air: penguapan, pengembunan, hujan, aliran ke laut', aksi: 'Dihubungkan empat panah searah jarum jam', tempat: 'Gunung di kiri, laut di kanan', susun: 'Satu pemandangan lebar, setiap tahap punya ruang untuk label', cahaya: 'Siang cerah', gaya: 'Ilustrasi datar, empat warna, garis tebal', tulisan: 'Penguapan, Pengembunan, Hujan, Aliran', tanpa: 'Hiasan, tulisan tambahan'}],
  ],
  susun: v => {
    const t = k => v[k].trim().replace(/[.\s]+$/, ''), h = [];
    if (t('guna')) h.push(berlabel('Untuk', t('guna')));
    if (t('subjek')) h.push(`${t('subjek')}.${t('aksi') ? ` ${t('aksi')}.` : ''}${t('tempat') ? ` ${t('tempat')}.` : ''}`);
    for (const [k, n] of [['susun', 'Susunan'], ['cahaya', 'Cahaya'], ['gaya', 'Bentuk karya']]) if (t(k)) h.push(berlabel(n, t(k)));
    if (t('tulisan')) h.push(`Tulisan di gambar, persis seperti ini: ${t('tulisan').split(/\s*,\s*/).map(x => `“${x}”`).join(', ')}. Huruf tebal dan mudah dibaca. Tidak ada tulisan lain.`);
    if (t('tanpa')) h.push(`Tanpa: ${t('tanpa').toLowerCase()}.`);
    return h.join('\n');
  },
  periksa: v => {
    const s = [], ada = k => v[k].trim();
    if (!ada('subjek')) return ['Mulai dari bendanya: bahan, warna, dan ukurannya.'];
    if (!/\d+\s*:\s*\d+/.test(v.guna)) s.push('Tulis perbandingan ukuran, misalnya 1:1 untuk toko, 9:16 untuk Story, atau 16:9 untuk slide.');
    if (!ada('susun')) s.push('Tulis jarak dan sudutnya. Tanpa itu, AI yang memilih.');
    if (!ada('cahaya')) s.push('Tulis arah cahayanya. Ini cara termudah mengubah suasana.');
    if (!ada('gaya')) s.push('Tulis bentuk karyanya: foto nyata, cat air, atau ilustrasi datar.');
    if (v.tulisan.trim().split(/\s+/).length > 8) s.push('Tulisannya panjang. Lebih aman ditambahkan sendiri di Canva atau aplikasi desain.');
    if (v.tanpa.split(',').length > 3) s.push('Larangannya terlalu banyak. Lebih baik jelaskan yang ingin terlihat, misalnya “meja kosong”.');
    if (/gaya (seperti|ala)|mirip karya/i.test(v.gaya)) s.push('Jangan meniru gaya seniman tertentu. Sebutkan tekniknya: garis tebal, cat air, atau warna terbatas.');
    return s;
  },
};
