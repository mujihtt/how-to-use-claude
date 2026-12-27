{
  const ISTILAH = [
    ['Afiliasi', 'Mempromosikan produk orang lain dan menerima komisi dari penjualan yang terjadi.', 'resep-afiliasi'],
    ['Agen', 'AI yang memakai alat dan mengambil beberapa langkah sendiri untuk mencapai tujuan.', 'agen'],
    ['Attention', 'Cara model menimbang token mana yang relevan untuk memahami token lain.', 'alur'],
    ['Batch', 'Mengirim banyak permintaan API sekaligus untuk diproses kemudian dengan harga lebih murah.', 'hemat'],
    ['Cache', 'Simpanan sementara untuk bagian yang berulang agar tidak diproses penuh lagi.', 'konteks'],
    ['Context engineering', 'Memilih informasi yang tepat dan secukupnya untuk dimasukkan ke konteks AI.', 'konteks'],
    ['Context rot', 'Menurunnya ketelitian AI ketika konteks makin panjang.', 'bukti'],
    ['Effort', 'Pengaturan seberapa dalam model berpikir. Makin tinggi, makin banyak token terpakai.', 'agen'],
    ['Eval', 'Kumpulan kasus uji dan syarat lulus untuk menilai prompt atau model.', 'ukur'],
    ['Few-shot', 'Memberi beberapa contoh di dalam prompt supaya AI mengikuti polanya.', 'teknik'],
    ['Fine-tuning', 'Pelatihan lanjutan pada model yang sudah jadi dengan data tambahan.', 'latih'],
    ['Halusinasi', 'Jawaban yang terdengar meyakinkan, tetapi keliru atau tidak bersumber.', 'latih'],
    ['Jailbreak', 'Upaya membujuk AI meninggalkan aturan pengamannya. Bisa membuat akunmu dibatasi.', 'terlarang'],
    ['Jendela konteks', 'Banyaknya teks yang bisa dilihat model sekaligus, seperti memori kerja.', 'konteks'],
    ['Konversi', 'Persentase orang yang melakukan tindakan yang diharapkan, misalnya membeli setelah mengeklik.', 'penghasilan'],
    ['LLM', 'Large language model, model bahasa besar yang menjadi mesin di balik chat AI.', 'mulai'],
    ['MCP', 'Protokol terbuka untuk menghubungkan AI dengan data dan alat lain.', 'fitur'],
    ['Meta prompting', 'Menyuruh AI menulis, mengkritik, atau memperbaiki prompt untukmu.', 'buatkan'],
    ['Prompt', 'Semua yang kamu berikan ke AI: perintah, konteks, contoh, dan bahan.', 'anatomi'],
    ['Prompt injection', 'Perintah yang diselipkan di dokumen atau situs untuk membajak AI.', 'aman'],
    ['RAG', 'Mencari dokumen yang relevan dulu, lalu menyertakannya ke prompt agar jawaban bersumber.', 'latih'],
    ['Retensi', 'Seberapa lama penonton bertahan menonton video.', 'resep-kreator'],
    ['RLHF', 'Pelatihan memakai penilaian manusia agar jawaban lebih membantu dan aman.', 'latih'],
    ['Skill', 'Folder petunjuk cara kerja yang dimuat Claude hanya ketika relevan.', 'fitur'],
    ['Subagen', 'Pembantu dengan konteks terpisah yang mengembalikan ringkasan pekerjaannya.', 'claude-code'],
    ['System prompt', 'Instruksi tetap dari pembuat aplikasi yang dibaca sebelum pesanmu.', 'alur'],
    ['Temperature', 'Pengatur keacakan pemilihan kata. Sejumlah model baru tidak lagi menyediakannya.', 'mulai'],
    ['Token', 'Potongan teks terkecil yang dibaca model, sekaligus satuan hitung biaya.', 'token'],
    ['Workslop', 'Hasil AI yang tampak rapi tetapi kosong, sehingga penerimanya yang harus membereskan.', 'gagal'],
  ];
  bab({
    id: 'kamus', nama: 'Kamus',
    html: () => pintu('Kamus istilah AI', 'Ketik untuk mencari. Tekan istilahnya untuk membuka bab yang terkait.',
      `<label for="cari">Cari istilah</label><input type="text" id="cari" autocomplete="off" placeholder="misalnya: token" style="margin-top:6px">`) + `
    <section class="pita"><div class="petak" id="daftar" aria-live="polite"></div></section>`,
    mulai(akar) {
      const cari = akar.querySelector('#cari');
      const gambar = () => {
        const q = cari.value.trim().toLowerCase(), h = ISTILAH.filter(i => (i[0] + ' ' + i[1]).toLowerCase().includes(q));
        akar.querySelector('#daftar').innerHTML = h.map(([a, b, c]) => `<div><h3><a href="#${c}">${a}</a></h3><p>${b}</p></div>`).join('') || '<div><p>Istilah itu belum ada. Coba kata lain.</p></div>';
      };
      cari.oninput = gambar; gambar();
    },
  });
}
