{
  const KENDARA = [['Misteri', 'Ada yang janggal, lalu dicari sebabnya.', '“Setiap tanggal 25, server ini mati. Hanya tanggal 25.”'], ['Ikuti bendanya', 'Satu benda berjalan dari awal sampai akhir.', '“Kita ikuti satu surat dari tanganmu sampai ke pintu orang lain.”'], ['Sehari tanpanya', 'Hilangkan topiknya, lihat apa yang rusak.', '“Besok pagi semua jam mati. Yang pertama kacau bukan kantor.”'], ['Pengakuan', 'Kamu pernah salah paham, dan ada akibatnya.', '“Dua tahun aku salah membaca tagihan listrikku sendiri.”'], ['Percobaan', 'Orang menebak, lalu diuji di depan mereka.', '“Mana yang lebih dulu beku? Tulis tebakanmu sebelum kubuka.”'], ['Dari satu orang', 'Masalah besar lewat satu orang yang mengalaminya.', '“Bu Ratna punya satu pertanyaan tentang tagihannya.”']];
  const UMPAMA = [['Cache', 'Buku yang sering dipakai, ditaruh di meja dan bukan di rak', 'Isi mejanya bisa sudah lama'], ['API', 'Pelayan yang membawa pesananmu ke dapur', 'Pelayan bisa berimprovisasi, API tidak'], ['Inflasi', 'Uangnya sama, tetapi isi kantong belanjanya berkurang', 'Tidak semua harga naik bersamaan'], ['Enkripsi', 'Surat di dalam peti terkunci, petinya boleh dilihat semua orang', 'Orang tetap tahu siapa mengirim peti ke siapa']];
  const BAWA = [['Jadi orang yang ikut bingung', 'Jangan berdiri sebagai guru. “Aku juga salah mengira” membuat penonton berdiri di sampingmu.'], ['Diam setelah bertanya', 'Dua detik. Kalau langsung dijawab, pertanyaannya hanya hiasan.'], ['Lambat sebelum “ternyata”', 'Pelankan satu kalimat sebelumnya. Kata “ternyata” cukup sekali dalam satu video.'], ['Pakai tangan dan benda', 'Dua gelas di meja lebih jelas daripada kalimat tentang dua gelas.'], ['Pelan saat rumit', 'Beri bagian yang sulit lebih banyak waktu, bukan lebih banyak istilah.'], ['Satu ucapan orang', 'Masukkan satu kalimat langsung dari tokohnya. Suaramu berubah dengan sendirinya.']];
  const TITIP = [['Bangun rasa ingin tahunya', 'Orang lebih ingat jawaban yang memang membuat mereka penasaran, bahkan hal lain yang muncul saat mereka penasaran.', 'jelasingin'], ['Sebut yang keliru', 'Dalam penelitian doktoral Derek Muller, pembuat Veritasium, video yang rapi disebut jelas tetapi nilai penontonnya tidak naik. Video yang memperlihatkan orang salah paham lalu diluruskan terasa membingungkan, tetapi nilainya naik.', 'jelaskeliru'], ['Buang hiasan yang tidak menjelaskan', 'Dari 58 penelitian, selingan yang menarik tetapi tidak ada hubungannya membuat hasil belajar lebih rendah. Jadi ceritanya harus membawa penjelasannya, bukan menyela.', 'jelashias']];
  bab({
    id: 'cerita-explainer', nama: 'Explainer yang seru',
    html: () => pintu('Buat orang penasaran dulu, baru jelaskan', 'Satu penjelasan dibawakan dalam tujuh langkah. Perhatikan: selalu ada pertanyaan yang belum terjawab.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Topik">${TOPIK_JELAS.map(([n], i) => `<button type="button" class="t" data-o="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div>
        <p class="kecil" id="x-ke" style="margin-top:16px"></p><div id="x-isi" aria-live="polite" style="min-height:300px"></div><div class="baris"><button type="button" class="t" id="x-mundur">Mundur</button><button type="button" class="t u" id="x-maju">Lanjut</button></div></div>`) + `
    <section class="pita"><h2>Penjelasan yang sama, dibuka dengan cara biasa</h2><p id="x-biasa" style="font-size:19px"></p><p style="margin-top:12px">Tidak ada yang salah dengan kalimat itu. Hanya saja, jawabannya datang sebelum ada yang bertanya.</p>
      <div class="dua" style="margin-top:26px"><div><h3>Naskah utuh</h3><p id="x-naskah" style="margin-top:8px;white-space:pre-line"></p><div class="baris" style="margin-top:14px"><button type="button" class="t" id="x-salin">Salin naskah</button><span class="kecil" id="x-lama"></span></div></div><div><h3>Mana yang nyata?</h3><p id="x-nyata" style="margin-top:8px"></p><div id="x-sumber"></div></div></div></section>
    <section class="pita lembut"><h2>Tujuh langkahnya</h2><ol style="margin-top:14px">${LANGKAH_JELAS.map(([n, t]) => `<li><strong>${n}.</strong> ${t}</li>`).join('')}</ol></section>
    <section class="pita"><h2>Enam cara membuka penjelasan</h2><p>Kalau semua videomu memakai misteri, misterinya berhenti terasa. Ganti-ganti.</p><div class="petak tiga" style="margin-top:20px">${KENDARA.map(([n, t, c]) => `<div><h3>${n}</h3><p>${t}</p><p class="kecil" style="margin-top:6px">${c}</p></div>`).join('')}</div><p class="kecil" style="margin-top:16px">Kalimat contohnya rekaan, hanya untuk memperlihatkan nadanya.</p></section>
    <section class="pita lembut"><h2>Satu istilah, satu gambar</h2><p>Perumpamaan selalu berhenti cocok di suatu titik. Sebutkan titik itu, supaya orang tidak membawa pulang yang salah.</p><table class="stack" style="margin-top:18px"><thead><tr><th>Istilah</th><th>Mirip dengan</th><th>Berhenti cocok di</th></tr></thead><tbody>${UMPAMA.map(([a, b, c]) => `<tr><td data-l="Istilah"><strong>${a}</strong></td><td data-l="Mirip">${b}</td><td data-l="Batasnya">${c}</td></tr>`).join('')}</tbody></table></section>
    <section class="pita"><h2>Cara membawakannya</h2><div class="petak tiga">${BAWA.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('')}</div><p style="margin-top:20px">Latih jedanya di <a href="#cerita-suara">Suara, jeda, dan tubuh</a>.</p></section>
    <section class="pita lembut"><h2>Tiga hal dari penelitian</h2><div class="petak tiga">${TITIP.map(([n, t, k]) => `<div><h3>${n}</h3><p>${t}</p>${rujuk(k)}</div>`).join('')}</div></section>
    <section class="pita"><div class="dua"><div><h2>Pahami dulu, baru bercerita</h2><p>Orang sering merasa paham cara kerja sesuatu sampai diminta menjelaskannya. Itu juga berlaku untuk pembuat explainer.</p>${rujuk('jelaspaham')}</div><div><h2>Uji sebelum menulis</h2><ol><li>Jelaskan tanpa catatan selama satu menit. Rekam.</li><li>Tandai tempat kamu berkata “pokoknya” atau “semacam”. Di situ kamu belum paham.</li><li>Cari jawabannya di dua sumber, lalu ulangi.</li><li>Cerita boleh menyederhanakan. Kalau ada yang kamu lewati, katakan.</li></ol></div></div></section>
    <section class="pita gelap"><h2>Coba sekarang, 10 menit</h2><p>Pilih satu hal yang baru kamu pahami minggu ini. Tulis apa yang dulu kamu kira. Tebakan keliru itulah pembuka explainermu. Lanjutkan di <a href="#explainer-susun">Susun explainermu</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let o = 0, l = 0;
      const naskah = () => TOPIK_JELAS[o][2].map(x => x[0]).join('\n\n');
      const langkah = () => {
        const [ucap, lihat, tanya] = TOPIK_JELAS[o][2][l];
        $('#x-ke').textContent = `Langkah ${l + 1} dari ${LANGKAH_JELAS.length}`;
        $('#x-isi').innerHTML = `<h3>${LANGKAH_JELAS[l][0]}</h3><p style="font-size:19px;margin-top:6px">${ucap}</p><p class="kecil" style="margin-top:12px">Terlihat: ${lihat}</p><div class="kotak" style="margin-top:12px"><strong>Di kepala penonton</strong><p>${tanya}</p></div>`;
        $('#x-mundur').disabled = !l; $('#x-maju').textContent = l < LANGKAH_JELAS.length - 1 ? 'Lanjut' : 'Topik berikutnya';
      };
      const gambar = () => {
        const [, biasa, , sumber] = TOPIK_JELAS[o];
        $('#x-biasa').textContent = `“${biasa}”`; $('#x-naskah').textContent = naskah(); $('#x-lama').textContent = `Sekitar ${Math.round(naskah().split(/\s+/).length / 130 * 60)} detik kalau dibacakan, belum termasuk jeda.`;
        $('#x-nyata').textContent = ['Percobaannya nyata. Orang yang terjebak macet di pembuka hanya rekaan.', 'Kimianya nyata. Ibu yang mengiris bawang pukul lima hanya rekaan.', 'Dewi rekaan, dan angkanya hitungan sendiri. Bunga flat: 12 x Rp120.000. Bunga dari sisa utang: 1% dari 12 juta, lalu 11 juta, dan seterusnya sampai 1 juta.'][o];
        $('#x-sumber').innerHTML = sumber.map(k => rujuk(k)).join('');
        akar.querySelectorAll('[data-o]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.o === o)); langkah();
      };
      akar.onclick = e => {
        const b = e.target;
        if (b.dataset.o) { o = +b.dataset.o; l = 0; gambar(); }
        if (b.id === 'x-mundur' && l) { l--; langkah(); }
        if (b.id === 'x-maju') { if (l < LANGKAH_JELAS.length - 1) { l++; langkah(); } else { o = (o + 1) % TOPIK_JELAS.length; l = 0; gambar(); } }
        if (b.id === 'x-salin') salinTeks(naskah(), b);
      };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
