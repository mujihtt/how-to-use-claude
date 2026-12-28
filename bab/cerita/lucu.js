{
  const PAS = [
    ['Tidak ada yang salah', 'Aku mengirim daftar belanja ke grup keluarga.', 'Datar. Semuanya berjalan seperti seharusnya.'],
    ['Sedikit salah', 'Aku mengirim daftar belanja ke grup kantor.', 'Senyum. Ada yang keliru, tetapi belum ada akibatnya.'],
    ['Pas', 'Aku mengirim “Sayang, jangan lupa popok” ke grup kantor. Bosku menjawab, “Ukuran apa?”', 'Lucu. Aku malu, tidak ada yang terluka, dan jawabannya tidak disangka.'],
    ['Hampir terlalu jauh', 'Aku mengirim keluhan tentang bosku ke grup yang ada bosku.', 'Lucu kalau kamu yang menceritakan dan masalahnya sudah lewat. Kalau baru kemarin, orang malah kasihan.'],
    ['Terlalu jauh', 'Aku mengirim rahasia temanku ke grup kantor.', 'Tidak lucu. Ada orang lain yang menanggung akibatnya.'],
  ];
  const JURUS = [['Dua biasa, satu aneh', '“Di tasnya ada dompet, kunci, dan papan nama kantor kelurahan.” Dua yang pertama membuat orang menebak yang ketiga.'], ['Serius untuk hal kecil', '“Rapat keluarga membahas siapa yang menghabiskan sambal berlangsung dua jam. Notulennya masih ada.”'], ['Rencana yang percaya diri', 'Makin yakin tokohnya di awal, makin lucu gagalnya. Jadi jangan memberi tanda sejak awal.'], ['Panggil lagi', 'Sebut satu hal kecil di awal. Munculkan lagi di akhir, saat orang sudah lupa.'], ['Jawaban yang meleset', '“Kamu bisa berenang?” “Bisa, tapi belum pernah di air.”'], ['Tertawakan diri sendiri', 'Kamu yang salah, kamu yang malu. Orang aman untuk ikut tertawa.']];
  const URUT = [['Ternyata ayamlah yang dari tadi menekan klakson itu.', 'Yang dari tadi menekan klakson itu ternyata ayam.'], ['Ada mantanku di acara itu, dan ia pembawa acaranya.', 'Aku datang ke acara itu untuk melupakan mantanku. Pembawa acaranya mantanku.'], ['Aku jatuh ke kolam waktu sedang menjelaskan cara supaya tidak jatuh.', 'Waktu itu aku sedang menjelaskan cara supaya tidak jatuh. Dari dalam kolam.']];
  bab({
    id: 'cerita-lucu', nama: 'Cerita lucu',
    html: () => pintu('Ada yang salah, tetapi semua orang selamat', 'Geser pelan-pelan. Cari titik saat ceritanya mulai lucu, lalu titik saat berhenti lucu.',
      `<div class="kertas"><label for="g-t">Seberapa salah? <output id="g-n"></output></label><input type="range" id="g-t" min="0" max="${PAS.length - 1}" value="0"><div aria-live="polite" style="min-height:210px;margin-top:16px"><p id="g-1" style="font:600 21px/1.5 var(--judul)"></p><p id="g-2" style="margin-top:14px"></p></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Kenapa kita tertawa?</h2><p>Salah satu teorinya: sesuatu menjadi lucu kalau melanggar yang seharusnya, dan pada saat yang sama terasa tidak berbahaya. Kurang satu saja, hasilnya datar atau menyakitkan.</p>${rujuk('lucuteori')}</div><div><h2>Artinya untuk ceritamu</h2><ul><li>Tidak lucu? Mungkin tidak ada yang dilanggar. Cari yang janggal.</li><li>Orang meringis? Mungkin belum terasa aman. Perlihatkan dulu bahwa kamu baik-baik saja.</li><li>Masih sakit kalau diingat? Simpan dulu. Jarak waktu menolong.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Enam cara membuatnya lucu</h2>${petakIsi(JURUS)}</section>
    <section class="pita"><h2>Kejutannya di kata terakhir</h2><p>Begitu orang tahu, mereka tertawa. Kata sesudahnya hanya menutupi tawanya.</p>${tabelIsi(['Terlalu cepat bocor', 'Kejutannya di belakang'], URUT.map(([a, b]) => [`<span style="font-weight:400">${a}</span>`, b]))}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Bedah satu cerita</h2>${[['Rencana', 'Aku ingin terlihat dewasa di depan calon mertua, jadi waktu ditawari kopi, kubilang, “Tanpa gula, Pak.”'], ['Salah kecil', 'Aku tidak pernah minum kopi.'], ['Ditutupi', 'Kuminum sekali teguk supaya cepat selesai. Beliau senang. “Wah, suka kopi, ya.” Gelasnya diisi lagi.'], ['Makin besar', 'Itu tiga tahun lalu. Sekarang setiap ulang tahun aku diberi kopi satu kilo.'], ['Panggil lagi', 'Tahun ini beliau menambahkan kartu: “Tanpa gula, seperti biasa.”']].map(([a, b]) => `<p class="kecil" style="margin-top:12px">${a}</p><p>${b}</p>`).join('')}</div><div><h2>Kalau tidak ada yang tertawa</h2><ul><li>Lanjutkan ceritanya. Cerita yang bagus tetap bagus tanpa tawa.</li><li>Jangan mengulang atau menjelaskan leluconnya.</li><li>Jangan membuka dengan “ini lucu banget”. Orang jadi menilai, bukan mendengar.</li></ul><h2 style="margin-top:26px">Yang tidak dijadikan bahan</h2><ul><li>Tubuh, penyakit, logat, agama, dan suku orang lain.</li><li>Orang yang tidak ada di sana dan tidak bisa membela diri.</li><li>Orang yang bekerja untukmu.</li></ul></div></div></section>
    <section class="pita"><h2>Prompt: cari yang janggal, jangan buat lelucon</h2>${kotakSalin(`<kejadian>
(ceritakan kejadian memalukanmu apa adanya)
</kejadian>

Aku ingin menceritakannya supaya orang tertawa. Jangan membuat lelucon dan jangan menambah kejadian.

1. Tunjukkan bagian yang paling janggal. Apa yang seharusnya terjadi, dan apa yang benar-benar terjadi?
2. Di mana aku paling yakin sebelum gagal? Kalau belum kutulis, tanyakan
3. Kata apa yang sebaiknya menjadi kata terakhir?
4. Detail apa di awal yang bisa kupanggil lagi di akhir?
5. Adakah orang yang bisa terluka kalau cerita ini kubagikan?`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Ingat satu kesalahan yang kamu tutupi dengan kesalahan kedua. Tulis dalam lima kalimat, dan hapus semua kata sesudah kejutannya. Contoh pendek lain ada di <a href="#cerita-bentuk">Lucu, haru, seram, dongeng</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let i = 0;
      const gambar = () => { $('#g-n').textContent = PAS[i][0].toLowerCase(); $('#g-1').textContent = PAS[i][1]; $('#g-2').textContent = PAS[i][2]; };
      akar.oninput = e => { if (e.target.id === 'g-t') { i = +e.target.value; gambar(); } };
      $('#g-t').value = 0; gambar();
      return () => { akar.oninput = null; };
    },
  });
}
