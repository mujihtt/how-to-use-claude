{
  /* Setiap ubin 100 x 100. Bentuknya disederhanakan untuk belajar mengulang pola. */
  const daun = (x, y, r, a, b) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})"/>`;
  const POLA = [
    ['Empat daun', 'Terinspirasi kawung', 0, () => [[25, 25, 45], [75, 25, -45], [25, 75, -45], [75, 75, 45]].map(([x, y, r]) => daun(x, y, r, 30, 17)).join(''), '<circle cx="50" cy="50" r="5"/><circle r="5"/><circle cx="100" r="5"/><circle cy="100" r="5"/><circle cx="100" cy="100" r="5"/>'],
    ['Miring berombak', 'Terinspirasi parang', 45, () => '<path d="M0 0H8V100H0Z"/><path d="M20 6C62 2 92 22 80 42 72 54 48 44 40 50 30 58 48 70 66 66 40 86 16 66 22 46 28 30 50 34 52 24 52 12 34 12 20 6Z"/>', '<circle cx="89" cy="75" r="6"/>'],
    ['Bunga dalam kotak', 'Terinspirasi ceplok', 0, () => `<path d="M50 2 98 50 50 98 2 50Z" fill="none" stroke="currentColor" stroke-width="5"/>${[0, 45, 90, 135].map(r => daun(50, 50, r, 27, 8)).join('')}`, '<circle r="11"/><circle cx="100" r="11"/><circle cy="100" r="11"/><circle cx="100" cy="100" r="11"/>'],
    ['Bintang tersebar', 'Terinspirasi truntum', 0, () => [[25, 25], [75, 75]].map(([x, y]) => [0, 45, 90, 135].map(r => daun(x, y, r, 19, 3.5)).join('') + `<circle cx="${x}" cy="${y}" r="7"/>`).join(''), '<circle cx="75" cy="25" r="4"/><circle cx="25" cy="75" r="4"/>'],
  ];
  /* [nama, dasar, bentuk, titik] */
  const WARNA = [['Cokelat soga', '#2b1a12', '#f0d9ae', '#b5713a'], ['Biru indigo', '#f5efe0', '#1d3a6b', '#6f94c4'], ['Merah pesisir', '#7d1f22', '#f7e3c4', '#e9a23b'], ['Hijau daun', '#f3ecd6', '#1f5b43', '#c2552f']];
  const TOKOH = () => [
    ['Raden Saleh', '1857', `Melukis penangkapan Pangeran Diponegoro. Pelukis Belanda, Nicolaas Pieneman, sudah melukis peristiwa yang sama sebagai penyerahan diri. Raden Saleh melukis seorang yang ditangkap dan tetap tegak. ${rujuk('senisaleh')}`, 'Pilihan sudut pandang juga sebuah pendapat.'],
    ['Emiria Sunassa', '1940', `Mulai berpameran di Batavia pada 1940, saat hampir semua pelukis yang dikenal adalah laki-laki. Ia melukis orang dari berbagai daerah. ${rujuk('seniemiria')}`, 'Nama yang jarang disebut belum tentu kurang penting.'],
    ['S. Sudjojono', '1930‑an', `Menyindir lukisan pemandangan yang serba indah dengan sebutan Mooi Indie, karena tidak menunjukkan kehidupan orang yang dijajah. ${rujuk('senisudjojono')}`, 'Indah dan jujur bisa bertentangan. Kamu boleh memilih.'],
    ['Affandi', '1950‑an', `Memencet cat langsung dari tabungnya, lalu menariknya dengan tangan. Cerita tentang awal mulanya berbeda-beda. ${rujuk('seniaffandi')}`, 'Alat yang rusak atau hilang bisa menjadi gaya.'],
  ];
  bab({
    id: 'seni-nusantara', nama: 'Seni rupa Indonesia',
    html: () => pintu('Satu bentuk kecil, diulang dengan sabar, menjadi kain', 'Buat pola pengulanganmu sendiri, lalu unduh.',
      `<div class="kertas"><div id="b-kain" role="img" aria-label="Pratinjau pola"></div><div style="display:grid;gap:12px;margin-top:14px">${barisPilih('m', POLA.map(r => r[0]), 'Bentuk')}${barisPilih('c', WARNA.map(r => r[0]), 'Warna')}<div><label for="b-besar">Besar bentuk</label><input type="range" id="b-besar" min="35" max="130"></div></div><div class="baris"><label style="display:flex;gap:10px;align-items:center;font-weight:400;min-height:44px"><input type="checkbox" id="b-titik" checked style="width:22px;height:22px;accent-color:#d94838"> Isi dengan titik</label><button type="button" class="t u" id="b-unduh">Unduh SVG</button></div><p id="b-asal" class="kecil" aria-live="polite" style="margin-top:8px"></p></div>`) + `
    <section class="pita"><h2>Bermula dari tangan di dinding gua</h2><div class="dua"><div><p>Cap tangan di gua Liang Metanduno, Pulau Muna, berumur paling sedikit <strong>67.800 tahun</strong>. Saat diumumkan pada Januari 2026, itu seni cadas tertua yang diketahui di dunia. Caranya: tangan ditempelkan ke dinding, lalu pewarna disemburkan di sekelilingnya.</p>${rujuk('senigua')}</div><div><p>Di gua lain di Sulawesi, Leang Karampuang, ada gambar sosok mirip manusia bersama seekor babi. Umurnya paling sedikit 51.200 tahun, dan para penelitinya membacanya sebagai adegan cerita.</p>${rujuk('seninarasi')}</div></div><p style="margin-top:18px"><strong>Coba:</strong> letakkan tanganmu di kertas, semprotkan air kopi pekat di sekelilingnya, lalu angkat.</p></section>
    <section class="pita lembut"><div class="dua"><div><h2>Batik adalah cara, bukan sekadar motif</h2><p>Lilin panas, atau malam, digoreskan ke kain untuk menahan warna. Kain dicelup, lalu lilinnya dilepas. Kain bermotif batik yang dicetak mesin tanpa malam lebih tepat disebut tekstil bermotif batik.</p><p style="margin-top:12px">UNESCO memasukkan batik Indonesia ke daftar warisan budaya takbenda pada 2009. Yang diakui adalah pengetahuannya, bukan hanya kainnya.</p>${rujuk('senibatik')}</div><div><h2>Motif punya aturan dan pemilik cerita</h2><p>Di Keraton Yogyakarta, beberapa motif seperti parang dan kawung pernah atau masih dibatasi pemakaiannya. Daftarnya berubah menurut sultan yang bertakhta. Umumnya aturan ini berlaku di lingkungan keraton.</p>${rujuk('senilarangan')}<p style="margin-top:12px">Kalau memakai motif daerah untuk usaha, tanya pengrajinnya, sebut asalnya, dan bayar dengan pantas. Pola di atas hanya latihan bentuk, bukan motif pakem.</p></div></div></section>
    <section class="pita"><h2>Empat pelukis, empat keberanian</h2>${tabelIsi(['Siapa', 'Sekitar', 'Yang dilakukan', 'Yang bisa dipelajari'], TOKOH())}<p style="margin-top:18px">Empat orang tentu tidak mewakili seluruh Indonesia. Cari satu perupa dari kotamu, lalu tambahkan sendiri di baris kelima.</p></section>
    <section class="pita lembut"><h2>Lihat di sekitarmu</h2>${petakIsi([['Wayang kulit', 'Wajah dari samping, badan dari depan. Bentuk mata dan arah tunduknya memberi tahu watak tokohnya.'], ['Tenun dan ukiran', 'Benang yang bersilang memaksa bentuk menjadi patah-patah. Batasan alat melahirkan gaya.'], ['Lukisan bak truk', 'Seni yang dilihat ribuan orang setiap hari. Perhatikan huruf, bayangan, dan leluconnya.']])}</section>
    <section class="pita"><div class="dua"><div><h2>Karyamu juga dilindungi</h2><p>Menurut Undang-Undang Hak Cipta 2014, hak ekonomi atas gambar dan lukisan berlaku selama penciptanya hidup, ditambah 70 tahun. Foto berlaku 50 tahun sejak diumumkan.</p>${rujuk('senihak')}</div><div><h2>Kebiasaan yang membantu</h2><ul><li>Simpan sketsa dan berkas kerja bertanggal.</li><li>Unggah ukuran kecil, dan simpan ukuran besarnya.</li><li>Tulis kesepakatan sebelum mengerjakan pesanan: dipakai di mana, berapa lama, dan berapa kali revisi.</li></ul></div></div></section>
    <section class="pita lembut"><h2>Prompt: menelusuri motif di daerahku</h2>${kotakSalin(`Aku ingin mengenal seni rupa dari [kota atau daerah]. Bantu aku menelusurinya dengan hati-hati.

1. Sebutkan tiga bentuk seni rupa yang mungkin ada di sana. Tandai mana yang kamu yakini dan mana yang dugaan
2. Untuk masing-masing, beri kata kunci pencarian dan jenis orang yang bisa kutanya
3. Buat sepuluh pertanyaan sopan untuk pengrajin, termasuk soal makna, aturan pemakaian, dan izin memotret
4. Jangan mengarang arti motif. Kalau tidak tahu, tulis “tanyakan”
5. Bantu aku menulis keterangan asal-usul yang jujur kalau motifnya kupakai untuk usaha`)}</section>
    <section class="pita gelap"><h2>Buat satu, lalu pakai</h2><p>Polamu bisa menjadi latar poster, sampul buku, atau kertas kado. Tata tulisannya di <a href="#seni-poster">Poster dan foto jualan</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {m: 0, c: 0, b: 70}; let titik = true;
      const buat = () => { const [, , r, isi, t] = POLA[d.m], [, dasar, bentuk, aksen] = WARNA[d.c]; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="100%" style="display:block;border-radius:5px"><defs><pattern id="pola-kain" width="100" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(${r}) scale(${d.b / 100})"><g fill="${bentuk}" color="${bentuk}">${isi()}</g>${titik ? `<g fill="${aksen}">${t}</g>` : ''}</pattern></defs><rect width="640" height="360" fill="${dasar}"/><rect width="640" height="360" fill="url(#pola-kain)"/></svg>`; };
      const gambar = () => { $('#b-kain').innerHTML = buat(); $('#b-besar').value = d.b; $('#b-asal').textContent = `${POLA[d.m][1]}, disederhanakan untuk latihan.`; tandaiPilih(akar, 'm', d.m); tandaiPilih(akar, 'c', d.c); };
      akar.onclick = e => { const {m, c} = e.target.dataset; if (m) { d.m = +m; gambar(); } if (c) { d.c = +c; gambar(); } if (e.target.id === 'b-unduh') unduhBerkas(new Blob([buat()], {type: 'image/svg+xml'}), 'pola.svg'); };
      akar.oninput = e => { if (e.target.id === 'b-besar') { d.b = +e.target.value; gambar(); } if (e.target.id === 'b-titik') { titik = e.target.checked; gambar(); } };
      gambar();
      return () => { akar.onclick = akar.oninput = null; };
    },
  });
}
