/* Kolom, contoh, dan pemeriksa untuk perakit prompt video. */
const kataUcapan = t => t.trim() ? t.trim().split(/\s+/).length : 0;
const RAKIT_VIDEO = {
  id: 'video', hasil: 'Prompt video',
  kolom: [['durasi', 'Panjang dan bentuk', '8 detik, tegak 9:16', 1], ['kamera', 'Jarak dan gerak kamera', 'Jarak dekat, kamera diam', 1], ['subjek', 'Siapa atau apa', 'Ciri yang terlihat', 2], ['tempat', 'Tempat dan cahaya', 'Dapur kecil, cahaya jendela pagi', 1], ['urut', 'Kejadian per detik, satu baris satu kejadian', '0-3: …', 4], ['ucap', 'Ucapan (boleh kosong)', 'Kalimat persisnya', 1], ['suara', 'Suara dan musik', 'Desis wajan, tanpa musik', 1], ['gaya', 'Bentuk karya', 'Video nyata, animasi kertas', 1], ['tanpa', 'Yang tidak boleh ada', 'Paling banyak tiga hal', 1]],
  contoh: [
    ['Video produk', {durasi: '8 detik, tegak 9:16, satu adegan tanpa potongan', kamera: 'Jarak dekat sejajar meja, kamera maju perlahan', subjek: 'Botol kaca sambal cumi, tutup kuning, label putih polos', tempat: 'Meja kayu di dapur, cahaya jendela pagi dari kiri', urut: '0-3: tangan membuka tutup botol\n3-6: sendok kecil mengambil sambal, minyaknya menetes\n6-8: sambal jatuh di atas nasi hangat, uap naik', ucap: '', suara: 'Bunyi tutup terbuka, denting sendok, dapur yang tenang. Tanpa musik', gaya: 'Video makanan yang nyata, warna hangat', tanpa: 'Wajah orang, tulisan di layar, logo'}],
    ['Orang berbicara', {durasi: '8 detik, tegak 9:16, satu adegan tanpa potongan', kamera: 'Setengah badan, kamera diam setinggi mata', subjek: 'Perempuan sekitar 35 tahun, celemek biru, rambut diikat', tempat: 'Di balik meja warung, sore, rak toples di belakangnya', urut: '0-1: ia meletakkan toples di meja\n1-7: ia menatap kamera dan berbicara santai\n7-8: ia tersenyum kecil', ucap: 'Rengginang ini dijemur dua hari, jadi renyahnya tahan lama.', suara: 'Suara jernih dan dekat, jalanan pelan di kejauhan. Tanpa musik', gaya: 'Video nyata, seperti direkam ponsel yang diletakkan di meja', tanpa: 'Tulisan di layar'}],
    ['Menghidupkan foto', {durasi: '5 detik, bentuk mengikuti foto', kamera: 'Kamera maju sangat pelan', subjek: '', tempat: '', urut: '0-5: uap naik dari mangkuk, tirai di belakang bergerak pelan. Benda lain diam', ucap: '', suara: 'Hujan pelan di luar jendela', gaya: '', tanpa: 'Benda baru, perubahan warna'}],
    ['Animasi cerita', {durasi: '10 detik, lebar 16:9, dua adegan', kamera: 'Adegan 1 lebar dari atas. Adegan 2 jarak dekat setinggi mata anak', subjek: 'Anak perempuan berjaket hujan kuning, rambut dikepang dua', tempat: 'Tepi sawah setelah hujan, langit kelabu terang', urut: '0-5: ia berlari kecil melompati genangan\n5-10: ia berjongkok, seekor katak melompat ke sepatunya', ucap: '', suara: 'Gemericik air, katak, petikan ukulele yang ringan', gaya: 'Potongan kertas yang digerakkan tahap demi tahap', tanpa: 'Tulisan'}],
  ],
  susun: v => {
    const t = k => v[k].trim().replace(/[.\s]+$/, ''), h = [];
    if (t('durasi')) h.push(`${t('durasi')}.`);
    if (t('kamera')) h.push(berlabel('Kamera', t('kamera')));
    if (t('subjek') || t('tempat')) h.push([t('subjek'), t('tempat')].filter(Boolean).map(x => x + '.').join(' '));
    const u = v.urut.split('\n').map(x => x.trim()).filter(Boolean);
    if (u.length) h.push(u.map(x => x.replace(/^(\d+)\s*[-–]\s*(\d+)\s*:\s*/, '[$1-$2 detik] ')).join('\n'));
    if (t('ucap')) h.push(`Ia berkata dalam bahasa Indonesia: “${v.ucap.trim()}”`);
    if (t('suara')) h.push(berlabel('Suara', t('suara')));
    if (!t('ucap') && h.length) h.push('Tidak ada percakapan.');
    if (t('gaya')) h.push(berlabel('Bentuk karya', t('gaya')));
    if (t('tanpa')) h.push(`Tanpa: ${t('tanpa').toLowerCase()}.`);
    return h.join('\n');
  },
  periksa: v => {
    const s = [], d = +(v.durasi.match(/(\d+)\s*detik/) || [])[1], foto = /foto/i.test(v.durasi);
    const jam = [...v.urut.matchAll(/^\s*(\d+)\s*[-–]\s*(\d+)\s*:/gm)].map(m => [+m[1], +m[2]]), n = kataUcapan(v.ucap);
    if (!v.urut.trim()) return ['Tulis apa yang berubah dari detik pertama sampai terakhir. Tanpa kejadian, hasilnya hanya gambar yang bergoyang.'];
    if (!d) s.push('Tulis panjangnya dalam detik.');
    if (d && jam.length && Math.max(...jam.map(j => j[1])) !== d) s.push(`Urutan kejadianmu berakhir di detik ${Math.max(...jam.map(j => j[1]))}, padahal videonya ${d} detik.`);
    if (d && jam.length > d / 2) s.push('Kejadiannya terlalu rapat. Beri setiap kejadian paling sedikit dua detik.');
    if (d && n > d * 2.5) s.push(`Ucapannya ${n} kata. Untuk ${d} detik, batasi sekitar ${Math.floor(d * 2.5)} kata supaya tidak terburu-buru.`);
    if (!v.kamera.trim()) s.push('Tulis jarak dan gerak kameranya, atau tulis “kamera diam”.');
    if (!v.suara.trim()) s.push('Tulis suaranya. Kalau kosong, alat yang membuat suara akan memilih sendiri.');
    if (!foto && !v.subjek.trim()) s.push('Tulis ciri subjeknya, atau mulai dari foto.');
    if (!foto && !/satu adegan|tanpa potongan|dua adegan|tiga adegan/i.test(v.durasi)) s.push('Sebutkan jumlah adegannya. Sebagian alat memotong sendiri kalau tidak diberi tahu.');
    return s;
  },
};
