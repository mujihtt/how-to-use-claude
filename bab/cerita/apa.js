{
  /* [hal, faktanya, siapa, saat genting, ceritanya] */
  const HAL = [
    ['Gembok', 'Gembok ini tahan karat dan punya dua kunci.', 'Penjaga malam di pasar', 'Kuncinya patah di dalam, dan pedagang mulai berdatangan', 'Pukul empat pagi, kunci Pak Sardi patah di dalam gembok. Sebelas pedagang menunggu dengan sayur di punggung. Sejak hari itu ia membawa dua kunci. Yang satu untuk gembok, yang satu untuk tidurnya.'],
    ['Rumus persen', 'Untuk menghitung kenaikan persen, bagi selisihnya dengan nilai awal.', 'Penjaga toko yang baru seminggu', 'Diskon 50% lalu 20% dikira 70%', 'Rina menempel tulisan “diskon 70%”. Padahal 50% lalu 20%. Pembeli pertama membawa kalkulator. Mereka menghitungnya bersama di meja kasir: 60%. Pembeli itu tetap membeli. Tulisannya diganti.'],
    ['Antrean puskesmas', 'Pasien wajib mengambil nomor sebelum duduk.', 'Kakek yang datang paling pagi', 'Ia duduk dua jam tanpa nomor', 'Kakek itu datang pukul enam dan duduk paling depan. Pukul delapan, orang yang datang belakangan dipanggil lebih dulu. Tidak ada yang memberitahunya tentang nomor. Besoknya, mesin nomor itu dipindah ke samping pintu.'],
    ['Laporan stok', 'Selisih stok bulan ini 14 unit.', 'Dua orang yang bekerja di gudang yang sama', 'Keduanya yakin yang lain salah hitung', 'Empat belas unit hilang, dan dua orang berhenti makan siang bersama. Ternyata barangnya ada di rak retur. Laporannya cukup satu baris. Yang butuh waktu lebih lama adalah mengajak mereka makan bersama lagi.'],
    ['Kabel data', 'Panjangnya dua meter, dengan pelindung serat.', 'Anak rantau dan ibunya', 'Baterai tinggal 3% saat telepon penting', 'Stopkontaknya di dekat pintu, dan kabelnya pendek. Jadi setiap malam Damar menelepon ibunya sambil jongkok. “Kok suaramu begitu?” tanya ibunya. Bulan depan datang paket. Isinya kabel dua meter.'],
  ];
  const LANGKAH = [['Faktanya', 1], ['Siapa yang membutuhkannya?', 2], ['Kapan itu jadi genting?', 3], ['Ceritanya', 4]];
  const GUNA = [['Menjual', 'Pembeli dan harinya sebelum ada produkmu', 'Harus kejadian nyata. Kalau rekaan, sebut “bayangkan”.'], ['Mengajar', 'Orang yang salah karena belum tahu', 'Sebut salahnya, lalu tunjukkan cara benarnya. Lengkapnya di <a href="#cerita-explainer">Explainer yang seru</a>.'], ['Melapor', 'Satu kejadian yang mewakili angkanya', 'Angkanya tetap ditampilkan. Pastikan contohnya memang khas.'], ['Wawancara kerja', 'Saat kamu harus memilih', 'Jangan mengarang. Siapkan di <a href="#cerita-diri">Cerita tentang dirimu</a>.'], ['Mengajak', 'Satu orang yang terbantu, dan bagaimana', 'Minta izin. Jangan membuat orang tampak menyedihkan.'], ['Menjelaskan aturan', 'Hari ketika aturan itu belum ada', 'Akhiri dengan aturannya, satu kalimat.']];
  bab({
    id: 'cerita-apa-saja', nama: 'Cerita untuk hal apa pun',
    html: () => pintu('Tidak ada topik yang membosankan kalau ada orang di dalamnya', 'Pilih bendanya, lalu lihat bagaimana fakta berubah menjadi cerita.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Topik">${HAL.map(([n], i) => `<button type="button" class="t" data-h="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div><div id="n-isi" aria-live="polite" style="min-height:330px;margin-top:18px"></div><div class="baris"><button type="button" class="t u" id="n-lanjut"></button></div><p class="kecil" style="margin-top:12px">Semua contohnya rekaan.</p></div>`) + `
    <section class="pita"><h2>Lima pertanyaan untuk topik apa saja</h2><ol class="alir"><li><h3>Siapa yang repot?</h3><p>Kalau benda atau aturan ini tidak ada, siapa yang paling dulu terganggu?</p></li><li><h3>Hari apa?</h3><p>Pilih satu hari ketika itu benar-benar penting.</p></li><li><h3>Apa yang bisa hilang?</h3><p>Uang, waktu, muka, atau hubungan dengan seseorang.</p></li><li><h3>Apa yang ia pilih?</h3><p>Harus ada tindakan, bukan hanya nasib.</p></li><li><h3>Apa yang berubah?</h3><p>Di sinilah faktanya masuk, dan orang sudah peduli.</p></li></ol></section>
    <section class="pita lembut"><h2>Untuk keperluan apa?</h2><table class="stack"><thead><tr><th>Keperluan</th><th>Cari cerita tentang</th><th>Ingat</th></tr></thead><tbody>${GUNA.map(([a, b, c]) => `<tr><td data-l="Untuk"><strong>${a}</strong></td><td data-l="Cari">${b}</td><td data-l="Ingat">${c}</td></tr>`).join('')}</tbody></table></section>
    <section class="pita"><div class="dua"><div><h2>Kenapa repot memakai cerita?</h2><p>Rangkuman penelitian dengan lebih dari 75 sampel dan 33.000 peserta menemukan bahwa cerita lebih mudah dipahami dan lebih diingat daripada tulisan penjelasan.</p>${rujuk('ceritamudah')}<p style="margin-top:12px">Artinya bukan semua hal harus menjadi cerita. Faktanya tetap harus benar dan tetap disebutkan.</p></div>
      <div><h2>Kapan sebaiknya tidak</h2><ul><li>Keadaan darurat. Sebut langkahnya langsung.</li><li>Orang bertanya angka. Jawab angkanya dulu.</li><li>Kabar buruk. Sampaikan kabarnya, jangan dibuat menegangkan.</li><li>Satu kejadian langka yang membuat orang salah menilai risikonya.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Prompt: gali cerita dari topik yang kering</h2>${kotakSalin(`Aku harus menjelaskan [topik] kepada [siapa] supaya mereka [memahami / melakukan apa].

Fakta yang harus tetap benar:
- [fakta 1]
- [fakta 2]

Bantu aku menemukan ceritanya:
1. Sebutkan lima orang yang hidupnya tersentuh topik ini, termasuk yang tidak terduga
2. Untuk tiap orang, tulis satu saat ketika topik ini menjadi genting. Satu kalimat saja
3. Tanyakan apakah aku punya kejadian nyata yang mirip dengan salah satunya. Tunggu jawabanku

Kalau ada, ajukan lima pertanyaan untuk menggalinya. Jangan menambah detail yang tidak kusebut.
Kalau tidak ada, bantu aku membuat contoh yang dibuka dengan kata "bayangkan", supaya jelas itu rekaan.

Terakhir, tunjukkan di bagian mana setiap fakta sebaiknya masuk. Tandai fakta yang tidak cocok dimasukkan ke cerita dan lebih baik disebut langsung.`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Ambil benda yang paling dekat dengan tangan kirimu. Jawab lima pertanyaan di atas, lalu susun di <a href="#cerita-bengkel">Bengkel cerita</a>. Kalau kamu bisa membuat orang peduli pada benda itu, kamu bisa melakukannya untuk hal lain.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let h = 0, l = 1;
      const gambar = () => {
        $('#n-isi').innerHTML = LANGKAH.slice(0, l).map(([n, k]) => k === 4 ? `<div class="kotak baik" style="margin-top:14px"><strong>${n}</strong><p>${HAL[h][k]}</p></div>` : `<h3 style="margin-top:12px">${n}</h3><p>${HAL[h][k]}</p>`).join('');
        $('#n-lanjut').textContent = l < LANGKAH.length ? ['', 'Cari orangnya', 'Cari saat gentingnya', 'Lihat ceritanya'][l] : 'Topik berikutnya';
        akar.querySelectorAll('[data-h]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.h === h));
      };
      akar.onclick = e => { const b = e.target; if (b.dataset.h) { h = +b.dataset.h; l = 1; gambar(); } if (b.id === 'n-lanjut') { if (l < LANGKAH.length) l++; else { h = (h + 1) % HAL.length; l = 1; } gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
