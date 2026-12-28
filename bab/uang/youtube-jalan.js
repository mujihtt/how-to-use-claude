{
  const SETARA = [['1 murid les sebulan', 400000], ['1 paket balasan chat', 500000], ['1 klien klip bulanan', 1000000], ['1 bulan upah rata-rata', UPAH_RATA]];
  const JALAN = [
    ['Membawa klien untuk jasamu', 'Worth it', 'Video menjawab pertanyaan calon klien, lalu mengarahkan ke WhatsApp. Tidak perlu lolos monetisasi.', 'Jasanya harus sudah ada. Channel tanpa jualan hanya mengumpulkan penonton.', '#contoh-sampingan'],
    ['Mengerjakan video milik orang lain', 'Worth it', 'Kamu dibayar per paket, bukan per tayangan. Risiko sepi ditanggung pemilik channel.', 'Batasi revisi, dan minta persetujuan sebelum mengunggah.', '#celah-2'],
    ['Komisi lewat YouTube Shopping', 'Dengan syarat', 'Terbuka mulai 500 subscriber. Cocok untuk barang yang kamu pakai dan bisa kamu tunjukkan.', 'Jam tonton atau tayangannya juga harus cukup. Sebutkan komisinya dengan jelas.', '#jalur-komisi', ['ytshop', 'ypp27']],
    ['Iklan dari video panjang', 'Bonus saja', 'Uangnya nyata, tetapi datang paling akhir. Video yang dicari orang bertahun-tahun lebih berharga daripada yang ramai sehari.', 'Syaratnya menjadi dua kali lipat untuk kreator baru.', '#youtube', ['ypp27']],
    ['Iklan dari Shorts', 'Tidak worth it', 'Untuk dibayar, kamu harus menjaga 10 juta tayangan dalam 90 hari. Itu sekitar 111 ribu tayangan setiap hari.', 'Pakai Shorts untuk memperkenalkan jasa atau video panjangmu.', '', ['ypp27']],
    ['Channel AI yang dibuat massal', 'Tidak worth it', 'Video yang berulang dan diproduksi massal tidak bisa menghasilkan uang iklan. Seluruh channel ditinjau, bukan satu video.', 'AI boleh membantu riset, naskah, dan potongan. Pengalaman dan pendapatnya harus milikmu.', '#aturan-penghasilan', ['youtube', 'youtube2']],
  ];
  const KISAH = [
    ['Lani, Kabupaten Serang', 'Mulai pada 2020 karena susah mencari kerja, hanya dengan ponsel. Ia membuat tiga video sehari dan baru mendapat uang dua tahun kemudian. Sekarang ia mengaku menghasilkan Rp30 juta sampai Rp40 juta sebulan dari 40 ribu subscriber.', 'Kalau lajunya sama sejak awal, itu sekitar 2.000 video sebelum uang pertama. Dengan perkiraan RPM kami, hasil sebesar itu butuh sekitar 5 sampai 6 juta tayangan sebulan.', 'ytlani'],
    ['Dwi, blogger dan pembuat konten', 'Mulai pada 2017, terhenti saat syarat 1.000 subscriber dan 4.000 jam muncul pada 2018, lalu gajian pertama Januari 2019. Channel ketiganya lolos hanya dalam sebulan. Menurutnya, YouTube itu 60% keberuntungan.', 'Aturannya pernah berubah di tengah jalan, dan pada 2027 terjadi lagi. Karena itu ia tetap punya toko online dan afiliasi.', 'ytdwi'],
    ['Tapen, dosen di Meksiko', 'Butuh sekitar lima tahun untuk mencapai 1.000 subscriber. Topiknya berganti-ganti, dari ekonomi sampai sejarah, dan menurutnya itu salah satu penyebab pertumbuhannya lambat.', 'Itu sekitar 17 subscriber sebulan. Ia melakukannya karena suka, bukan untuk membayar tagihan.', 'yttapen'],
  ];
  const JUDUL = [
    ['Kenapa 1/2 + 1/3 bukan 2/5', 'Orang tua yang melihat PR anaknya salah'], ['Cara mengajari pecahan pakai roti tawar', 'Orang tua yang bingung menjelaskan'], ['5 soal untuk tahu anak sudah paham pecahan atau belum', 'Orang tua yang ingin mengecek'],
    ['Penyebut beda: satu cara yang bisa diingat anak', 'Anak kelas 5 menjelang ulangan'], ['Les 4 kali: apa yang berubah dan apa yang belum', 'Orang tua yang menimbang les'], ['Les atau belajar sendiri? Kapan belum perlu les', 'Orang tua yang ragu soal biaya'],
  ];
  bab({
    id: 'youtube-jalan', nama: 'YouTube: jalan yang layak',
    html: () => pintu('Satu klien bisa bernilai puluhan ribu tayangan', 'Pilih satu pemasukan. Lihat berapa tayangan yang dibutuhkan untuk mendapat uang yang sama dari iklan.',
      `<div class="kertas"><div class="baris">${SETARA.map(([n], i) => `<button type="button" class="t" data-s="${i}" aria-pressed="false">${n}</button>`).join('')}</div>
        <div aria-live="polite" style="margin-top:20px"><p id="z-uang"></p><span class="angka" id="z-tayang" style="font-size:clamp(34px,4.6vw,56px)"></span><p>tayangan video</p></div>
        <label for="z-rpm" style="display:block;margin-top:14px">Uang iklan per 1.000 tayangan <output id="z-r"></output></label><input type="range" id="z-rpm" min="1000" max="40000" step="100"></div>`) + `
    <section class="pita"><h2>Enam jalan, enam penilaian</h2><p class="kecil">Penilaiannya milik penyusun. Harga paketnya mengikuti contoh di bab lain, bukan tarif pasar.</p>${JALAN.map(([n, v, t, a, l, s]) => `<div class="temuan"><div><h3 style="font-size:22px">${n}</h3><span class="vonis ${v === 'Worth it' ? 'ya' : v.startsWith('Tidak') ? 'tidak' : ''}" style="margin-top:8px">${v}</span></div><div><p>${t}</p>${s ? rujuk(...s) : ''}</div><div><p><strong>Awas:</strong> ${a}</p>${l ? `<p><a href="${l}">Baca lanjutannya</a></p>` : ''}</div></div>`).join('')}</section>
    <section class="pita lembut"><h2>Tiga kisah nyata</h2><p class="kecil">Penghasilannya pengakuan mereka sendiri. Hitungannya dibuat penyusun.</p><div class="petak tiga" style="margin-top:18px">${KISAH.map(([n, c, h, s]) => `<div><h3>${n}</h3><p>${c}</p><p><strong>Hitungan dan pelajaran:</strong> ${h}</p>${rujuk(s)}</div>`).join('')}</div></section>
    <section class="pita"><h2>Contoh rencana: channel guru les</h2><p>Contoh rekaan. Tujuannya bukan 1.000 subscriber, melainkan satu murid baru. Setiap judul menjawab satu pertanyaan orang tua.</p>
      <div class="dua" style="margin-top:22px"><div><table class="stack"><thead><tr><th>Judul video</th><th>Siapa yang mencari</th></tr></thead><tbody>${JUDUL.map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Siapa yang mencari">${r[1]}</td></tr>`).join('')}</tbody></table><p class="kecil" style="margin-top:12px">Untuk video tentang murid, minta izin orang tuanya. Jangan tampilkan wajah atau nilai anak.</p></div>
        <div style="display:grid;gap:16px">${kotakSalin(`Kalau anakmu menjawab 1/2 + 1/3 = 2/5, ia tidak malas. Ia menjumlahkan atas dengan atas, bawah dengan bawah.

Ambil dua lembar roti. Potong satu menjadi dua, satu lagi menjadi tiga. Coba tumpuk potongannya. Ukurannya tidak sama, jadi belum bisa dijumlahkan.

Kita samakan dulu ukurannya. Masing-masing dipotong menjadi enam...`, 'Pembuka 20 detik')}${kotakSalin(`Lembar 6 soal pecahan dan kuncinya: (tautan)

Saya mengajar matematika SD di (kecamatan) dan daring. Pertemuan pertama untuk mencari letak salahnya. Rp100 ribu per jam.
WhatsApp: (nomor khusus usaha)`, 'Keterangan video')}</div></div></section>
    <section class="pita lembut"><h2>Uji 90 hari, paling banyak 5 jam seminggu</h2><ol class="alir">
      <li><h3>Minggu 1</h3><p>Kumpulkan 20 pertanyaan yang pernah ditanyakan orang kepadamu. Pilih 8.</p></li><li><h3>Minggu 2 sampai 9</h3><p>Satu video seminggu, 4 sampai 8 menit. Rekam dengan ponsel. Jangan membeli alat.</p></li><li><h3>Minggu 10 sampai 12</h3><p>Perbaiki judul dan 30 detik pertama dari tiga video yang paling banyak ditonton.</p></li><li><h3>Hari ke-90</h3><p>Hitung orang yang menghubungimu. Nol berarti ubah topik atau berhenti. Satu klien berarti teruskan.</p></li></ol></section>
    <section class="pita gelap"><h2>Prompt untuk mencari topik yang membawa klien</h2>${kotakSalin(`Jasa saya: (…). Klien saya: (…). Daerah: (…)
<pertanyaan_nyata>
(20 pertanyaan dari chat dan obrolan, tanpa nama)
</pertanyaan_nyata>

1. Pilih 8 pertanyaan yang diajukan orang tepat sebelum membayar. Jelaskan alasannya
2. Tulis judul yang memakai kata mereka, paling banyak 60 huruf, tanpa janji berlebihan
3. Untuk tiap judul: jawaban singkat, satu bukti yang harus saya rekam sendiri, dan satu ajakan
4. Tandai bagian yang butuh pengalaman saya dengan (ISI SENDIRI). Jangan mengarang pengalaman
5. Buang topik yang ramai tetapi penontonnya tidak mungkin menjadi klien`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {i: 0, r: RPM_ID, ...ambil('youtube-jalan', {})}; if (!SETARA[d.i]) d.i = 0;
      const gambar = () => {
        simpan('youtube-jalan', d); const [, u] = SETARA[d.i];
        akar.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === d.i));
        $('#z-uang').textContent = `Rp${angka(u)} dari iklan membutuhkan sekitar`; $('#z-tayang').textContent = angka(Math.round(u / d.r) * 1000); $('#z-r').textContent = 'Rp' + angka(d.r);
      };
      $('#z-rpm').value = d.r;
      akar.onclick = e => { const s = e.target.dataset.s; if (s) { d.i = +s; gambar(); } };
      akar.oninput = e => { if (e.target.id === 'z-rpm') { d.r = +e.target.value; gambar(); } };
      gambar();
      return () => { akar.onclick = akar.oninput = null; };
    },
  });
}
