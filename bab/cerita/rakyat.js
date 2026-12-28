{
  const DONGENG = [
    ['Malin Kundang', 'Anak pulang kaya, lalu tidak mengakui ibunya.', ['Suamiku bilang ibunya sudah lama meninggal. Lalu perempuan di dermaga itu menyebut bekas luka di lengannya.', 'Malin memblokir nomor ibunya. Ibunya belajar membuat akun baru.', 'Itu kapal keempat puluh yang ia sambut di dermaga.', 'Kutukannya gagal. Malin berlayar lagi, dan seumur hidup menunggu menjadi batu.'], 'Mata istrinya'],
    ['Timun Mas', 'Seorang ibu menjanjikan anaknya kepada raksasa.', ['Aku datang tepat waktu. Perempuan itu yang ingkar janji.', 'Ibu menandatangani perjanjian tanpa membaca halaman terakhir. Tujuh belas tahun kemudian, penagihnya datang.', 'Sejak umur enam aku dilatih berlari. Kukira semua anak begitu.', 'Timun Mas berhenti berlari dan menoleh. “Sebenarnya kamu lapar atau kesepian?”'], 'Mata raksasa'],
    ['Roro Jonggrang', 'Seribu candi dalam satu malam, kurang satu.', ['Kami dibangunkan pukul tiga dan disuruh menumbuk padi. Tidak ada yang memberi tahu untuk apa.', 'Klien meminta seribu desain sebelum subuh. Pada desain ke-999, ia mematikan listriknya.', 'Akulah yang menghitung candinya. Sebenarnya sudah seribu.', 'Candinya genap. Roro Jonggrang harus mencari alasan lain.'], 'Mata perempuan desa'],
    ['Bawang Merah Bawang Putih', 'Dua saudara tiri, dua labu.', ['Semua orang bilang aku memilih yang besar karena serakah. Tidak ada yang bertanya apa yang kami makan minggu itu.', 'Dua saudara tiri berjualan di toko daring yang sama. Satu ulasan mengubah semuanya.', 'Setiap tahun ada saja anak yang kehilangan selendang di sungai itu. Nenek sudah menyiapkan labunya.', 'Bawang Putih membelah labunya, lalu mendorong setengahnya ke seberang meja.'], 'Mata Bawang Merah'],
  ];
  const LENSA = ['Mata lain', 'Zaman sekarang', 'Yang tak terjawab', 'Akhir diubah'];
  const KET_LENSA = [d => `${d[3]}. Orang yang biasanya disalahkan atau tidak pernah bicara.`, () => 'Pindahkan ke hari ini. Yang dicari padanannya, bukan sekadar ponselnya.', () => 'Cari lubang di cerita lama, lalu tinggallah di sana.', () => 'Ubah satu keputusan, lalu tanggung akibatnya.'];
  bab({
    id: 'cerita-rakyat', nama: 'Cerita rakyat, dibuat baru',
    html: () => pintu('Cerita lama, mata yang baru', 'Bahannya sudah dikenal semua orang. Tugasmu membuat mereka melihatnya sekali lagi.',
      `<div class="kertas">${barisPilih('o', DONGENG.map(d => d[0]), 'Cerita')}<p style="margin-top:14px" id="u-inti"></p><div style="margin-top:14px">${barisPilih('l', LENSA, 'Cara mengubah')}</div><div aria-live="polite" style="min-height:190px;margin-top:16px"><p id="u-1" style="font:600 21px/1.5 var(--judul)"></p><p class="kecil" id="u-2" style="margin-top:14px"></p></div></div>`) + `
    <section class="pita"><h2>Lima langkah menceritakan ulang</h2>${alirIsi([['Satu kalimat', 'Tulis inti ceritanya tanpa nama. “Anak pulang kaya, lalu tidak mengakui ibunya.”'], ['Tiga tanda', 'Pilih tiga hal yang membuat orang mengenalinya, misalnya kapal, dermaga, batu.'], ['Satu perubahan', 'Pakai satu lensa saja. Dua lensa sekaligus membuat orang tersesat.'], ['Alasannya', 'Kenapa cerita ini perlu diceritakan lagi sekarang? Jawab untuk dirimu, tidak perlu ditulis.'], ['Sebut asalnya', '“Berangkat dari cerita Malin Kundang dari Sumatra Barat.”']])}</section>
    <section class="pita lembut"><h2>Contoh: raksasa yang datang tepat waktu</h2><div><div style="max-width:640px;font-size:19px;line-height:1.7"><p>Aku datang tepat waktu. Tujuh belas tahun, sesuai janji. Aku bahkan menyisir rambut.</p><p style="margin-top:12px">Perempuan itu membuka pintu sedikit saja. “Dia sedang pergi,” katanya. Di belakang rumah, terdengar pagar bambu berderit.</p><p style="margin-top:12px">Dulu ia yang mencariku ke hutan. Ia yang menangis meminta anak. Aku memberinya biji timun dan satu syarat. Ia mengangguk begitu cepat sampai aku bertanya dua kali.</p><p style="margin-top:12px">“Kamu ingat syaratnya?” tanyaku sekarang.</p><p style="margin-top:12px">Ia memandangi kakiku yang besar, lalu tangannya sendiri. “Waktu itu aku belum mengenalnya,” katanya.</p><p style="margin-top:12px">Aku ingin menjawab bahwa itu bukan urusanku. Tetapi di rak dekat pintu ada tujuh belas goresan, mengukur tinggi badan. Aku tidak pernah punya rak seperti itu.</p></div></div><p class="kecil" style="margin-top:16px">Rekaan. Tiga tandanya tetap ada: janji, biji timun, dan tujuh belas tahun.</p></section>
    <section class="pita"><div class="dua"><div><h2>Cerita dari kampungmu sendiri</h2><p>Kisah yang belum pernah ditulis lebih berharga daripada yang sudah ada di semua buku. Tanyakan kepada orang yang lebih tua:</p><ol><li>Kenapa tempat ini dinamai begitu?</li><li>Apa yang dilarang di sini, dan apa kata orang alasannya?</li><li>Siapa orang yang masih sering dibicarakan walaupun sudah lama tidak ada?</li><li>Apa yang dulu ada dan sekarang tidak?</li><li>Versi orang tua Bapak atau Ibu bagaimana?</li></ol><p style="margin-top:12px">Cara bertanyanya ada di <a href="#cerita-orang">Cerita dari orang lain</a>.</p></div><div><h2>Yang perlu dijaga</h2><ul><li>Cerita rakyat punya banyak versi. Jangan menyebut versimu paling asli.</li><li>Sebagian kisah dianggap suci atau milik satu keluarga. Tanyakan dulu apakah boleh dibagikan.</li><li>Cerita lamanya milik bersama, tetapi tulisan, gambar, dan film yang baru ada pembuatnya. Jangan menyalin kalimat atau gambarnya.</li><li>Jangan menjadikan satu suku bahan ejekan.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Prompt: cari lubang di cerita lama</h2>${kotakSalin(`Aku ingin menceritakan ulang cerita rakyat [judul] dari [daerah]. Ini versi yang kutahu:

<versiku>
(tulis dari ingatanmu, 5 sampai 10 kalimat)
</versiku>

1. Tulis lima pertanyaan yang tidak dijawab oleh versiku. Utamakan soal alasan seseorang
2. Sebutkan siapa yang ada di sana tetapi tidak pernah bicara
3. Tunjukkan satu bagian yang mungkin terasa tidak adil bagi pembaca sekarang
4. Kalau kamu tahu versi lain, katakan bahwa itu perlu kuperiksa ke sumber daerahnya. Jangan mengarang nama, tempat, atau adat
5. Setelah aku memilih satu pertanyaan, tanyakan tiga hal supaya aku bisa menulis pembukanya sendiri`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 15 menit</h2><p>Pilih cerita yang sering kamu dengar waktu kecil. Ceritakan dari orang yang paling dibenci di dalamnya, lima kalimat. Jangan membuatnya baik. Cukup buat ia punya alasan.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let o = 0, l = 0;
      const gambar = () => { const d = DONGENG[o]; $('#u-inti').textContent = 'Intinya: ' + d[1][0].toLowerCase() + d[1].slice(1); $('#u-1').textContent = d[2][l]; $('#u-2').textContent = KET_LENSA[l](d); tandaiPilih(akar, 'o', o); tandaiPilih(akar, 'l', l); };
      akar.onclick = e => { const x = e.target.dataset; if (x.o) { o = +x.o; gambar(); } if (x.l) { l = +x.l; gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
