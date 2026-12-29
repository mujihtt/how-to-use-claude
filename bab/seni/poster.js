{
  const L = 1080, T = 1350;
  /* [nama, latar, tulisan, blok harga, tulisan di blok] */
  const WARNA = [['Koral', '#f4604f', '#2a0d24', '#ffd23f', '#2a0d24'], ['Malam', '#16243f', '#fff6e0', '#ffb347', '#16243f'], ['Daun', '#eaf3dc', '#173a2a', '#1f6b46', '#ffffff'], ['Kertas', '#ffffff', '#1d1d1d', '#1d1d1d', '#ffffff']];
  const ISIAN = [['judul', 'Yang dijual', 'Nasi pecel sayur segar', 40], ['harga', 'Harga atau penawaran', 'Rp12.000', 24], ['info', 'Cara membelinya', 'Depan SD 3, jam 6 sampai 10 pagi', 70]];
  bab({
    id: 'seni-poster', nama: 'Poster dan foto jualan',
    html: () => pintu('Poster dibaca sambil lewat. Tiga tulisan sudah cukup', 'Isi, pilih warna, lalu unduh. Fotomu tidak dikirim ke mana pun.',
      `<div class="kertas" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:20px"><div style="display:grid;gap:10px;align-content:start">${ISIAN.map(([k, l, c, m]) => `<div><label for="o-${k}">${l}</label><input type="text" id="o-${k}" data-o="${k}" maxlength="${m}" autocomplete="off" placeholder="${c}"></div>`).join('')}<div><label for="o-foto">Foto (boleh kosong)</label><input type="file" id="o-foto" accept="image/*" style="max-width:100%;min-height:44px;padding:8px 0"></div>${barisPilih('w', WARNA.map(r => r[0]), 'Warna')}<div class="baris"><button type="button" class="t u" id="o-unduh">Unduh PNG</button><button type="button" class="t" id="o-ramai" aria-pressed="false">Lihat versi ramai</button></div><p id="o-pesan" class="kecil" aria-live="polite"></p></div><canvas id="o-kanvas" width="${L}" height="${T}" role="img" aria-label="Pratinjau poster" style="${gayaKanvas};align-self:start"></canvas></div>`) + `
    <section class="pita"><h2>Kenapa versi ramai sulit dibaca</h2><p>Tekan “Lihat versi ramai”. Isinya sama, ditambah hal-hal yang biasa disisipkan orang karena sayang tempat kosong.</p>${tabelIsi(['Yang diubah', 'Ramai', 'Rapi'], [['Ukuran tulisan', 'Hampir sama besar semua', 'Satu besar, satu sedang, satu kecil'], ['Warna', 'Lima warna, semuanya kuat', 'Satu latar, satu tulisan, satu penarik mata'], ['Letak', 'Semua di tengah, saling berdesakan', 'Rata kiri, dengan jarak yang sama'], ['Kata', '“TERMURAH!!! BURUAN!!!”', 'Nama, harga, tempat, dan jam']])}</section>
    <section class="pita lembut"><h2>Urutan yang dibaca orang</h2>${alirIsi([['Apa ini?', 'Terbaca dari tiga meter. Paling banyak lima kata.'], ['Berapa?', 'Tulis harga lengkapnya. “Mulai dari” hanya kalau memang ada yang semurah itu.'], ['Lalu bagaimana?', 'Satu cara saja: alamat, nomor, atau kode. Jangan ketiganya sama besar.']])}<p style="margin-top:20px"><strong>Uji tiga meter:</strong> buka poster di ponsel, taruh di meja, lalu mundur. Kalau harganya tidak terbaca, besarkan atau kurangi yang lain.</p></section>
    <section class="pita"><h2>Memilih dan menata huruf</h2><div class="petak"><div><h3>Satu keluarga huruf</h3><p>Tebal untuk judul, biasa untuk keterangan. Huruf kedua hanya kalau ada alasannya.</p></div><div><h3>Hindari huruf besar semua</h3><p>Kalimat panjang dengan huruf kapital terasa seperti teriakan. Simpan untuk satu atau dua kata.</p></div><div><h3>Huruf hias untuk nama saja</h3><p>Huruf sambung cantik di nama warung, tetapi sulit dibaca di alamat.</p></div><div><h3>Jarak membuat kelompok</h3><p>Harga dekat dengan barangnya. Alamat dekat dengan jam buka. Yang tidak berhubungan, jauhkan.</p></div></div></section>
    <section class="pita lembut"><div class="dua"><div><h2>Foto dagangan dengan ponsel</h2><ol><li>Taruh barang di dekat jendela, tidak terkena matahari langsung.</li><li>Matikan lampu kuning di ruangan supaya warnanya tidak bercampur.</li><li>Pasang kertas putih di sisi yang gelap untuk memantulkan cahaya.</li><li>Lap lensa. Kunci fokus dengan mengetuk layar.</li><li>Sertakan satu benda pembanding ukuran, misalnya sendok.</li></ol></div><div><h2>Yang tidak boleh dipercantik</h2><p>Boleh membetulkan terang dan warna supaya sama dengan aslinya. Jangan membuat porsi terlihat lebih banyak, mengganti isinya, atau memakai foto milik orang lain.</p><p style="margin-top:12px">Pembeli yang merasa ditipu foto mungkin membeli sekali, lalu bercerita kepada sepuluh orang.</p></div></div></section>
    <section class="pita"><h2>Prompt: penyunting poster</h2>${kotakSalin(`Periksa posterku. [Lampirkan gambar.] Dilihat dari [jarak dan tempat], oleh [siapa]. Tujuannya supaya orang [satu tindakan].

1. Tulis apa yang kamu tangkap dalam tiga detik pertama
2. Coret tulisan yang bisa dihapus. Sisakan paling banyak dua puluh kata
3. Urutkan yang tersisa: besar, sedang, kecil
4. Tandai tulisan yang kurang kontras dengan latarnya
5. Tandai janji yang harus kubuktikan, misalnya “termurah” atau “asli”
6. Tulis ulang judulnya dalam tiga versi, masing-masing paling banyak lima kata`)}</section>
    <section class="pita gelap"><h2>Tempel satu, lalu hitung</h2><p>Pasang seminggu dan tanya setiap pembeli baru, “Tahu dari mana?” Untuk membandingkan dua poster, pakai <a href="#uji-promosi">Uji dua versi</a>. Kalau gambarnya dibuat AI, periksa dulu <a href="#media-izin">Boleh dipakai jualan?</a></p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), k = $('#o-kanvas'), c = k.getContext('2d'), v = {}; let w = 0, foto = null, ramai = false, hidup = true;
      const x = n => (v[n] || '').trim() || ISIAN.find(r => r[0] === n)[2], huruf = (u, t = 800) => { c.font = `${t} ${u}px Gabarito, "Trebuchet MS", sans-serif`; };
      const pecah = (t, lebar) => t.split(/\s+/).reduce((b, k) => { const y = b.length ? `${b.at(-1)} ${k}` : k; if (b.length && c.measureText(y).width <= lebar) b[b.length - 1] = y; else b.push(k); return b; }, []);
      /* Mengecilkan huruf sampai muat, lalu mengembalikan ukuran dan barisnya. */
      const muat = (t, lebar, besar, baris, tebal) => { for (let u = besar; ; u -= 4) { huruf(u, tebal); const b = pecah(t, lebar); if ((b.length <= baris && b.every(y => c.measureText(y).width <= lebar)) || u <= 24) return [u, b]; } };
      const pasang = (y, h) => { const s = Math.max(L / foto.width, h / foto.height), p = L / s, q = h / s; c.drawImage(foto, (foto.width - p) / 2, (foto.height - q) / 2, p, q, 0, y, L, h); };
      const rapi = () => {
        const [, latar, tinta, blok, tulis] = WARNA[w]; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = latar; c.fillRect(0, 0, L, T);
        if (foto) pasang(0, 640); else { c.fillStyle = blok; c.beginPath(); c.arc(840, 220, 330, 0, 7); c.fill(); }
        let [u, b] = muat(x('judul'), 920, foto ? 130 : 170, foto ? 2 : 3, 800), y = (foto ? 670 : 560) + u; c.fillStyle = tinta; huruf(u); b.forEach(t => { c.fillText(t, 80, y); y += u * 1.02; });
        [u, b] = muat(x('harga'), 840, 96, 1, 800); const lebar = c.measureText(b[0]).width + 72; c.fillStyle = blok; c.fillRect(80, 1010, lebar, 140); c.fillStyle = tulis; c.textBaseline = 'middle'; c.fillText(b[0], 116, 1084); c.textBaseline = 'alphabetic';
        [u, b] = muat(x('info'), 920, 46, 2, 600); c.fillStyle = tinta; b.forEach((t, i) => c.fillText(t, 80, 1228 + i * u * 1.25));
      };
      const kacau = () => {
        c.fillStyle = '#ffe600'; c.fillRect(0, 0, L, T); if (foto) pasang(430, 420); c.textAlign = 'center'; c.textBaseline = 'middle';
        [['TERMURAH!!! TERENAK!!!', 90, '#ff0000'], [x('judul').toUpperCase(), 230, '#0033ff'], ['BURUAN SEBELUM KEHABISAN', 370, '#ff00aa'], [`HANYA ${x('harga')} SAJA!!!`, 900, '#009900'], [x('info').toUpperCase(), 1030, '#ff0000'], ['BISA COD * BISA PESAN * BISA NEGO', 1150, '#0033ff'], ['FOLLOW, LIKE, SHARE, KOMEN', 1260, '#7700cc']].forEach(([t, y, f]) => { c.fillStyle = f; const [, b] = muat(t, 1000, 84, 1, 800); c.fillText(b.join(' '), L / 2, y); });
      };
      const gambar = () => { if (!hidup) return; (ramai ? kacau : rapi)(); tandaiPilih(akar, 'w', w); $('#o-ramai').setAttribute('aria-pressed', ramai); };
      akar.oninput = e => { const n = e.target.dataset.o; if (n) { v[n] = e.target.value; ramai = false; gambar(); } };
      akar.onclick = e => { const y = e.target; if (y.dataset.w) { w = +y.dataset.w; ramai = false; gambar(); } if (y.id === 'o-ramai') { ramai = !ramai; gambar(); } if (y.id === 'o-unduh') k.toBlob(f => unduhBerkas(f, 'poster.png')); };
      $('#o-foto').onchange = async e => { const f = e.target.files[0]; try { foto = f ? await createImageBitmap(f) : null; $('#o-pesan').textContent = ''; } catch { foto = null; $('#o-pesan').textContent = 'Berkas itu tidak bisa dibuka sebagai gambar. Coba JPG atau PNG.'; } gambar(); };
      gambar(); document.fonts?.load('800 40px Gabarito').then(() => document.fonts.load('600 40px Gabarito')).then(gambar, () => {});
      return () => { hidup = false; akar.oninput = akar.onclick = null; foto?.close(); };
    },
  });
}
