{
  /* Tambah teknik baru cukup dengan menambah satu objek di sini. */
  const TEKNIK = [
    {n: 'Sebutkan hasil akhirnya', k: 'Kata kabur seperti “bagus” atau “lebih menarik” punya ribuan arti. Jelaskan wujud hasil yang kamu mau.',
      a: 'Perbaiki CV saya.', b: 'Tulis ulang bagian pengalaman kerja di CV ini untuk lamaran analis data.\nSetiap poin diawali kata kerja, menyebut alat yang dipakai, dan memuat hasil terukur bila angkanya ada di teks saya. Jangan menambah angka baru.'},
    {n: 'Beri alasan', k: 'Aturan tanpa alasan hanya diikuti persis bunyinya. Dengan alasan, AI bisa menerapkannya ke kasus yang tidak kamu sebut.',
      a: 'Jangan pakai singkatan.', b: 'Teks ini akan dibacakan oleh aplikasi pembaca layar untuk pendengar lansia, jadi jangan pakai singkatan atau simbol yang janggal bila diucapkan.'},
    {n: 'Tunjukkan contoh', k: 'Contoh adalah cara paling andal untuk mengarahkan format dan nada. Pakai 3 sampai 5 contoh yang beragam, termasuk kasus yang sulit.',
      a: 'Kelompokkan keluhan pelanggan ini.', b: 'Kelompokkan tiap keluhan. Ikuti contoh ini:\n\n<contoh>\n“Paket belum datang 5 hari” → Pengiriman, mendesak\n“Warnanya beda dari foto” → Produk, biasa\n“Kurirnya ramah, tapi kotaknya penyok” → Pengiriman, biasa\n</contoh>\n\n<keluhan>\n(tempel di sini)\n</keluhan>'},
    {n: 'Beri label dengan tag', k: 'Tag memisahkan bahan dari perintah, sehingga isi dokumen tidak tertukar dengan permintaanmu. Nama tag bebas asalkan konsisten.',
      a: 'Ini email dari klien dan ini draf saya, tolong cek sudah menjawab semua belum, lalu ini aturan kantor …', b: '<email_klien>\n…\n</email_klien>\n\n<draf_saya>\n…\n</draf_saya>\n\n<aturan_kantor>\n…\n</aturan_kantor>\n\nPeriksa apakah draf_saya menjawab setiap pertanyaan di email_klien dan mematuhi aturan_kantor. Tampilkan sebagai tabel: pertanyaan, sudah dijawab atau belum, saran kalimat.'},
    {n: 'Dokumen di atas, pertanyaan di bawah', k: 'Untuk bahan yang panjang, taruh pertanyaan di akhir. Dalam pengujian Anthropic, susunan ini meningkatkan mutu jawaban sampai 30%, terutama untuk banyak dokumen.',
      a: 'Apa risiko terbesar kontrak ini?\n\n(kontrak 30 halaman)', b: '<kontrak>\n(isi 30 halaman)\n</kontrak>\n\nPertama, kutip pasal yang mengatur denda, pemutusan, dan tanggung jawab. Lalu, berdasarkan kutipan itu, jelaskan tiga risiko terbesar bagi pihak penyewa.'},
    {n: 'Tentukan peran', k: 'Peran mengatur sudut pandang dan kedalaman. Peran tidak menambah pengetahuan, jadi tetap sertakan bahannya.',
      a: 'Cek proposal ini.', b: 'Kamu anggota panitia hibah yang sudah membaca 50 proposal hari ini dan hanya bisa meloloskan lima. Baca proposal ini, lalu sebutkan bagian yang membuatmu ragu dan bukti yang akan mengubah pikiranmu.'},
    {n: 'Katakan yang harus dilakukan', k: 'Larangan hanya mencoret satu kemungkinan. Perintah positif langsung menunjuk tujuannya.',
      a: 'Jangan kaku, jangan panjang, jangan pakai poin-poin.', b: 'Tulis seperti pesan ke rekan dekat: dua paragraf pendek, kalimat mengalir, langsung ke inti di kalimat pertama.'},
    {n: 'Minta ditanya dulu', k: 'Kamu sering tidak sadar informasi apa yang kurang. Biarkan AI yang menemukannya sebelum bekerja.',
      a: 'Buatkan rencana usaha katering.', b: 'Saya ingin menyusun rencana usaha katering rumahan. Sebelum menulis apa pun, ajukan paling banyak 5 pertanyaan yang jawabannya paling memengaruhi rencana. Tunggu jawaban saya.'},
    {n: 'Pecah pekerjaan besar', k: 'Kesalahan di awal menular ke seluruh hasil. Dengan memecah langkah, kamu bisa memeriksa di titik yang penting.',
      a: 'Tulis makalah 15 halaman tentang sampah plastik.', b: 'Kita susun makalah tentang sampah plastik di pasar tradisional secara bertahap.\nTahap 1 saja sekarang: usulkan 3 rumusan masalah beserta data yang diperlukan untuk menjawabnya. Berhenti di situ sampai saya memilih.'},
    {n: 'Minta periksa ulang dengan kriteria', k: '“Sudah benar?” biasanya dijawab “sudah”. Kriteria yang jelas membuat pemeriksaan ada gunanya. Sebagian model terbaru sudah rajin memeriksa sendiri, jadi pakai saat hasilnya memang penting.',
      a: 'Yakin sudah benar?', b: 'Periksa jawabanmu terhadap daftar ini, lalu perbaiki yang gagal:\n1. Jumlah di tabel sama dengan total di paragraf\n2. Setiap tanggal ada di dokumen sumber\n3. Tidak ada nama yang tidak saya sebut'},
    {n: 'Minta beberapa pilihan yang berbeda', k: 'Satu jawaban cenderung jatuh ke yang paling lazim. Minta perbedaannya secara tegas agar tidak mendapat tiga versi yang mirip.',
      a: 'Kasih ide nama toko.', b: 'Beri 9 nama untuk toko tanaman hias kecil, dalam 3 kelompok yang jelas berbeda: jenaka, puitis, dan lugas. Untuk tiap nama, satu kalimat alasan. Tandai satu yang paling mudah diingat.'},
    {n: 'Minta kritik, bukan pujian', k: 'Pertanyaan yang mengharapkan “ya” akan mendapat “ya”. Minta AI mencari titik lemahnya.',
      a: 'Bagus kan ide saya?', b: 'Ini rencana saya. Anggap enam bulan lagi rencana ini gagal. Tulis tiga penyebab yang paling mungkin, tanda awal masing-masing, dan perubahan termurah yang bisa mencegahnya.'},
  ];

  bab({
    id: 'teknik', nama: '12 teknik',
    html: () => pintu('Dua belas teknik, dari yang paling sering berguna',
      'Pilih magnet untuk melompat ke tekniknya. Masing-masing berisi alasan, contoh lemah, dan versi kuat yang bisa kamu salin.',
      `<div class="papan">${TEKNIK.map((t, i) => `<button type="button" class="m" data-t="${i}">${t.n}</button>`).join('')}</div>`) + `
    <section class="pita">${TEKNIK.map((t, i) => `
      <article class="teknik" id="t-${i}" tabindex="-1">
        <div><h2>${t.n}</h2><p>${t.k}</p></div>
        <div class="ps">${kotak(t.a, 'Lemah')}${kotakSalin(t.b, 'Lebih kuat')}</div>
      </article>`).join('')}
    </section>
    <section class="pita gelap">
      <h2>Yang tidak perlu lagi</h2>
      <div class="petak">
        <div><h3>Mantra dan ancaman</h3><p>“Kamu akan dipecat kalau salah” atau huruf kapital di mana-mana tidak menggantikan konteks. Pada model baru, penekanan berlebihan justru bisa membuatnya terlalu kaku.</p></div>
        <div><h3>Langkah berpikir yang didikte</h3><p>Model dengan mode berpikir sering menyusun langkah lebih baik daripada resep buatan kita. Jelaskan tujuan dan syaratnya, biarkan jalannya ia pilih.</p></div>
        <div><h3>Prompt sepanjang mungkin</h3><p>Panjang bukan ukuran mutu. Buang kalimat yang tidak mengubah hasil.</p></div>
      </div>
      <p class="kecil" style="margin-top:28px">Dirangkum dari <a href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices">panduan prompting Anthropic</a>. Contohnya ditulis untuk tutorial ini.</p>
    </section>`,

    mulai(akar) {
      akar.onclick = e => {
        const i = e.target.closest('[data-t]')?.dataset.t; if (!i) return;
        const t = akar.querySelector('#t-' + i); t.scrollIntoView(); t.focus({preventScroll: true});
      };
      return () => { akar.onclick = null; };
    },
  });
}
