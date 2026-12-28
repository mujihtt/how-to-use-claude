{
  const JARAK = [
    ['Dari jauh', 'Setelah dua tahun, kakakku pulang.', 'Dua tahun lewat dalam satu kalimat. Pakai untuk bagian yang tidak mengubah apa-apa.'],
    ['Dari seberang jalan', 'Kakakku pulang hari Minggu. Ibu membukakan pintu. Mereka sama-sama tidak tahu harus bicara apa.', 'Kita tahu yang terjadi, tetapi belum ada di sana.'],
    ['Di dalam ruangan', 'Ibu membukakan pintu. Kakakku masih memegang tali tasnya. “Kamu kurusan,” kata Ibu. “Ibu juga.”', 'Ada ucapan, ada tubuh. Waktu berjalan secepat aslinya.'],
    ['Sangat dekat', 'Tali tas kakakku putus dan disambung dengan peniti. Ibu melihat peniti itu lebih dulu, baru wajahnya.', 'Satu benda menceritakan dua tahun. Simpan jarak ini untuk saat yang paling penting.'],
  ];
  const TEBAK = [
    ['Rumahnya berantakan.', 'Barang-barang berserakan di mana-mana.', 'Di sofa ada setrika. Masih hangat.', 1, '“Berserakan” masih kesimpulan. Setrika hangat di sofa membuat orang ikut khawatir.'],
    ['Ia sangat hemat.', 'Ia mencuci sedotan plastik, lalu menjemurnya.', 'Ia tidak suka mengeluarkan uang untuk hal yang tidak perlu.', 0, 'Satu kebiasaan aneh lebih dipercaya daripada penjelasan.'],
    ['Ia gugup saat menandatangani surat itu.', 'Jantungnya berdebar kencang dan keringat dingin bercucuran.', 'Ia menandatangani di kolom yang salah. Dua kali.', 1, 'Jantung berdebar sudah terlalu sering dipakai. Kolom yang salah hanya milik adegan ini.'],
    ['Ia naik bus ke kantor. Tidak ada yang terjadi.', 'Bus biru itu berhenti, pintunya mendesis, ia membayar, lalu duduk di baris ketiga dekat jendela.', 'Ia naik bus ke kantor.', 1, 'Detailnya banyak, tetapi tidak ada gunanya. Lewati saja.'],
    ['Warungnya ramai.', 'Sendoknya habis. Orang di sebelahku makan soto dengan garpu.', 'Pengunjungnya banyak sekali sampai penuh sesak.', 0, 'Orang tidak ingat “penuh sesak”. Orang ingat soto dan garpu.'],
  ];
  bab({
    id: 'cerita-detail', nama: 'Detail dan adegan',
    html: () => pintu('Jauh untuk lewat, dekat untuk tinggal', 'Satu kejadian dilihat dari empat jarak. Geser mendekat.',
      `<div class="kertas"><label for="e-t">Jarakmu dari kejadian <output id="e-n"></output></label><input type="range" id="e-t" min="0" max="${JARAK.length - 1}" value="0"><div aria-live="polite" style="min-height:210px;margin-top:16px"><p id="e-1" style="font:600 21px/1.5 var(--judul)"></p><p id="e-2" style="margin-top:14px"></p></div></div>`) + `
    <section class="pita"><h2>Mana yang lebih hidup?</h2><p>Pilih kalimat yang lebih baik untuk menggantikan kalimat datarnya. Hati-hati, tidak semua kalimat butuh detail.</p><div class="kertas" style="box-shadow:none;background:var(--lembut);margin-top:20px"><p class="kecil" id="e-ke"></p><p id="e-datar" style="font-size:19px"></p><div style="display:grid;gap:10px;margin-top:14px">${[0, 1].map(i => `<button type="button" class="t" data-j="${i}" style="text-align:left;line-height:1.5"></button>`).join('')}</div><p id="e-kata" aria-live="polite" style="margin-top:14px;min-height:3.2em"></p><button type="button" class="t u" id="e-lanjut">Lanjut</button></div></section>
    <section class="pita lembut"><h2>Cara menemukan detailnya</h2>${petakIsi([['Yang tidak cocok', 'Jas rapi, sandal jepit. Pertentangan kecil membuat orang bertanya.'], ['Yang diperbaiki sendiri', 'Selotip, peniti, tali rafia. Di situ terlihat apa yang ia pertahankan.'], ['Yang hilang', 'Bekas bingkai di dinding. Piring yang biasanya empat.'], ['Yang dipegang tangan', 'Orang berbohong dengan mulut, dan tangannya sering tidak ikut.'], ['Bukan mata', 'Bau, bunyi, suhu, rasa. Cukup satu di setiap adegan.'], ['Angka yang aneh', '“Empat belas panggilan tak terjawab” lebih nyata daripada “banyak”.']])}</section>
    <section class="pita"><div class="dua"><div><h2>Ringkasan juga perlu</h2><p>Cerita yang seluruhnya dekat akan melelahkan. Bergantianlah: ringkas, ringkas, lalu berhenti lama di satu tempat.</p><p style="margin-top:12px">Tempat berhenti itu memberi tahu orang bagian mana yang penting. Kalau kamu berlama-lama di sarapan, mereka mengira sarapannya penting.</p></div><div><h2>Tiga batas</h2><ul><li>Satu orang, satu detail. Yang kedua hanya kalau mengubah kesan pertama.</li><li>Untuk cerita nyata, jangan mengarang detail. Kalau lupa, tulis yang memang kamu ingat.</li><li>Kalau bercerita langsung, pakai satu saja. Pendengar tidak bisa membaca ulang.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Prompt: minta ditanyai soal detail</h2>${kotakSalin(`<adegan>
(tulis adeganmu seadanya, 5 sampai 10 kalimat)
</adegan>

Ini [kejadian nyata / rekaan].

1. Tandai setiap kata yang berupa kesimpulan, misalnya ramai, sedih, berantakan, mewah
2. Untuk tiga yang paling penting, ajukan satu pertanyaan supaya aku mengingat atau membayangkan hal yang bisa dilihat, didengar, atau dipegang. Satu per satu, tunggu jawabanku
3. Tunjukkan satu detail yang sebaiknya kubuang karena tidak mengubah apa pun
4. Jangan menuliskan detail untukku. Kalau aku menjawab "tidak ingat", terima saja dan pindah ke pertanyaan lain`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Pilih satu orang yang kamu lihat hari ini. Tulis ia dari empat jarak, masing-masing satu atau dua kalimat. Lalu hapus semuanya kecuali yang terbaik.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let j = 0, i = 0, pilih = -1, benar = 0;
      const geser = () => { $('#e-n').textContent = JARAK[j][0].toLowerCase(); $('#e-1').textContent = JARAK[j][1]; $('#e-2').textContent = JARAK[j][2]; };
      const soal = () => {
        const [datar, a, b, kunci, alasan] = TEBAK[i];
        $('#e-ke').textContent = `${i + 1} dari ${TEBAK.length}`; $('#e-datar').textContent = datar;
        akar.querySelectorAll('[data-j]').forEach((x, k) => { x.textContent = [a, b][k]; x.setAttribute('aria-pressed', pilih === k); });
        $('#e-kata').textContent = pilih < 0 ? '' : (pilih === kunci ? 'Tepat. ' : 'Coba lihat lagi. ') + alasan; $('#e-lanjut').hidden = pilih < 0;
        $('#e-lanjut').textContent = i < TEBAK.length - 1 ? 'Lanjut' : `Ulangi. ${benar} dari ${TEBAK.length} tepat pada pilihan pertama`;
      };
      akar.oninput = e => { if (e.target.id === 'e-t') { j = +e.target.value; geser(); } };
      akar.onclick = e => { const b = e.target; if (b.dataset.j) { const k = +b.dataset.j; if (pilih < 0 && k === TEBAK[i][3]) benar++; pilih = k; soal(); } if (b.id === 'e-lanjut') { if (i === TEBAK.length - 1) benar = 0; i = (i + 1) % TEBAK.length; pilih = -1; soal(); } };
      $('#e-t').value = 0; geser(); soal();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
