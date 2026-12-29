{
  /* [nama, x1, y1, x2, y2, rasa]. Kurva yang sama dengan cubic-bezier di CSS. */
  const KURVA = [['Rata', 0, 0, 1, 1, 'Seperti ban berjalan. Cocok untuk roda, awan, dan mesin.'], ['Berangkat pelan', .6, 0, 1, 1, 'Mengumpulkan tenaga, lalu lepas. Cocok untuk benda jatuh atau pergi.'], ['Tiba pelan', 0, 0, .3, 1, 'Datang cepat, lalu mengerem. Cocok untuk sesuatu yang muncul.'], ['Pelan di dua ujung', .7, 0, .3, 1, 'Berpindah dari diam ke diam, seperti kepala yang menoleh.'], ['Kelewatan', .3, 0, .4, 1.5, 'Melewati tujuan, lalu kembali. Ceria, kalau dipakai sekali.']];
  const L = 640, T = 300;
  /* Mencari nilai y kurva pada waktu x. */
  const nilai = (x, [, a, b, c, d]) => { const f = (s, p, q) => 3 * (1 - s) ** 2 * s * p + 3 * (1 - s) * s * s * q + s ** 3; let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (f(m, a, c) < x) lo = m; else hi = m; } return f((lo + hi) / 2, b, d); };
  bab({
    id: 'animasi-waktu', nama: 'Waktu dan jarak',
    html: () => pintu('Lama gerak memberi tahu beratnya. Jarak gambarnya memberi tahu niatnya', 'Pilih kurva, atur jumlah gambar, lalu lihat titik-titiknya merapat dan merenggang.',
      `<div class="kertas"><canvas id="v-kanvas" width="${L}" height="${T}" role="img" aria-label="Bola bergerak dari kiri ke kanan dan grafik jaraknya" style="${gayaKanvas}"></canvas><div style="margin-top:14px">${barisPilih('v', KURVA.map(r => r[0]), 'Kurva')}</div><p id="v-rasa" aria-live="polite" style="margin-top:12px;min-height:3.2em"></p><label for="v-n">Jumlah gambar <output id="v-angka"></output></label><input type="range" id="v-n" min="4" max="36"><div class="baris"><button type="button" class="t u" id="v-putar">Putar</button><button type="button" class="t" id="v-salin">Salin untuk CSS</button></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Dua kata yang sering tertukar</h2><p><strong>Waktu</strong> adalah berapa gambar yang dipakai dari awal sampai akhir. <strong>Jarak</strong> adalah seberapa jauh benda berpindah di antara dua gambar.</p><p style="margin-top:12px">Dua gerak bisa sama-sama satu detik, tetapi yang satu terasa seperti kucing dan yang lain seperti lift. Bedanya ada di jarak.</p></div><div><h2>Cara membaca titik</h2><ul><li><strong>Rapat:</strong> pelan. Mata sempat melihat.</li><li><strong>Renggang:</strong> cepat. Mata hanya merasakannya.</li><li><strong>Terlalu renggang:</strong> geraknya putus. Tambah gambar, atau buat gambar kabur yang memanjang.</li><li><strong>Satu titik lama:</strong> ditahan. Di sinilah penonton berpikir.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Kepala yang sama, menoleh dengan waktu berbeda</h2><p>Hanya ada tiga pose: melihat kiri, kepala menunduk sedikit, melihat kanan. Yang berubah hanya jumlah gambarnya pada 24 bingkai per detik.</p>${tabelIsi(['Jumlah bingkai', 'Lamanya', 'Kemungkinan artinya'], [['2', 'Kurang dari sepersepuluh detik', 'Terpukul sesuatu'], ['5', 'Seperlima detik', '“Siapa itu?”'], ['9', 'Hampir setengah detik', '“Oh, kamu.”'], ['16', 'Dua pertiga detik', 'Mencari sesuatu dengan santai'], ['30', 'Lebih dari satu detik', 'Curiga, atau pegal']])}<p class="kecil" style="margin-top:14px">Angkanya pegangan awal dari penyusun. Rekam dirimu, hitung bingkainya, lalu percaya pada rekaman itu.</p></section>
    <section class="pita"><h2>Mengukur waktu tanpa menebak</h2>${alirIsi([['Peragakan', 'Lakukan geraknya sambil berdiri. Tiga kali, dengan niat tokohnya.'], ['Rekam', 'Ponsel di depan dan di samping. Pakai stopwatch kalau tidak ada.'], ['Hitung', 'Putar per bingkai. Catat saat kaki mendarat, tangan berhenti, mata berkedip.'], ['Coret di kertas', 'Tulis nomor bingkai dan pose pentingnya. Itu lembar waktumu.'], ['Lebihkan', 'Jangan menyalin rekaman mentah. Percepat yang cepat, dan tahan yang lama.']])}</section>
    <section class="pita lembut"><div class="dua"><div><h2>Bagan jarak</h2><p>Animator kertas menulis garis kecil di samping gambar kuncinya. Garis itu memberi tahu letak gambar antara.</p><div class="kotak" style="margin-top:14px"><strong>Dari pose 1 ke pose 9, tiba pelan</strong><pre>1 ·
3 ············
5 ······················
7 ····························
8 ······························
9 ·······························</pre></div></div><div><h2>Aturan setengah</h2><p>Untuk melambat, letakkan gambar berikutnya di tengah sisa jarak. Lalu tengahnya lagi. Setelah tiga kali, mata sudah merasa bendanya mengerem.</p><p style="margin-top:12px">Kalau semua gambar antara diletakkan tepat di tengah dengan jarak rata, gerakmu akan terasa seperti hasil mesin. Ini juga penyebab gerak “otomatis” dari aplikasi terasa hambar.</p></div></div></section>
    <section class="pita"><div class="dua"><div><h2>Diam juga animasi</h2><p>Pemula takut pada gambar yang ditahan. Padahal lelucon butuh jeda sebelum jatuh, dan kabar buruk butuh waktu untuk sampai.</p><p style="margin-top:12px">Supaya tidak terasa mati, biarkan satu hal kecil tetap hidup: kedipan, napas, atau ujung kain.</p></div><div><h2>Untuk tombol dan halaman web</h2><p>Gerak di aplikasi harus cepat. Sebagai pegangan, mulailah dari sepertiga detik, lalu perpendek kalau dipakai berkali-kali. Pakai “Tiba pelan” untuk yang muncul, dan “Berangkat pelan” untuk yang pergi.</p></div></div></section>
    <section class="pita lembut"><h2>Prompt: menyusun lembar waktu</h2>${kotakSalin(`Bantu aku membuat lembar waktu untuk adegan [lama] detik pada 24 bingkai per detik.

Yang terjadi: [tokoh, tindakan, dan perasaannya].
Hasil rekamanku: [misalnya kaki mendarat di bingkai 9, mata berkedip di bingkai 20].

1. Buat tabel: nomor bingkai, pose penting, gerak yang menyusul, dan suara
2. Tandai di mana gambar ditahan, dan berapa lama
3. Tandai gerak yang perlu gambar baru di setiap bingkai. Sisanya setiap dua bingkai
4. Hitung jumlah gambar yang harus kubuat
5. Usulkan satu tempat untuk memperpanjang jeda, dan jelaskan akibatnya pada perasaan adegan

Pakai angka dari rekamanku. Kalau ada yang belum kuukur, minta aku mengukurnya.`)}</section>
    <section class="pita gelap"><h2>Pakai semuanya sekaligus</h2><p>Berjalan terlihat sederhana, tetapi memakai waktu, berat, lengkung, dan susulan bersamaan. Lanjutkan ke <a href="#animasi-jalan">Siklus jalan</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), c = $('#v-kanvas').getContext('2d'); let i = 3, n = 12;
      const gambar = t => {
        const k = KURVA[i], lama = n / 24, u = t % (lama + .9), b = Math.min(n - 1, Math.floor(u * 24)), x0 = 60, x1 = 470, letak = b => x0 + (x1 - x0) * nilai(b / (n - 1), k);
        c.fillStyle = '#fff6ec'; c.fillRect(0, 0, L, T); for (let q = 0; q < n; q++) { lingkaran(c, letak(q), 78, 24, '#d9483818'); lingkaran(c, letak(q), 130, 4, '#2a0d24'); }
        lingkaran(c, letak(b), 78, 24, '#d94838');
        const gx = 60, gy = 276, g = 110; ruas(c, [[gx, gy - g], [gx, gy], [gx + 260, gy]], 2, '#2a0d24'); ruas(c, Array.from({length: 41}, (_, q) => [gx + 260 * q / 40, gy - g * .72 * nilai(q / 40, k)]), 4, '#d94838'); lingkaran(c, gx + 260 * b / (n - 1), gy - g * .72 * nilai(b / (n - 1), k), 7, '#2a0d24');
        c.fillStyle = '#2a0d24'; c.font = '600 16px Figtree, sans-serif'; c.fillText(`Gambar ${b + 1} dari ${n}`, 370, 214); c.font = '15px Figtree, sans-serif'; c.fillText('Mendatar: waktu', 370, 242); c.fillText('Tegak: letak', 370, 264);
      };
      const p = buatPutar($('#v-putar'), gambar);
      const segar = () => { $('#v-rasa').textContent = KURVA[i][5]; $('#v-n').value = n; $('#v-angka').textContent = `${n} (${(n / 24).toLocaleString('id-ID', {maximumFractionDigits: 2})} detik)`; tandaiPilih(akar, 'v', i); p.segar(); };
      akar.onclick = e => { const x = e.target; if (x.dataset.v) { i = +x.dataset.v; segar(); } if (x.id === 'v-salin') salinTeks(`transition: transform ${Math.round(n / 24 * 1000)}ms cubic-bezier(${KURVA[i].slice(1, 5).join(', ')});`, x); };
      akar.oninput = e => { if (e.target.id === 'v-n') { n = +e.target.value; segar(); } };
      segar();
      return () => { p.henti(); akar.onclick = akar.oninput = null; };
    },
  });
}
