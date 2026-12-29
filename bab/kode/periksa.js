{
  /* [judul, baris kode, nomor baris berbahaya, penjelasan, perbaikan] */
  const PERIKSA_KODE = [
    ['Halaman toko mengambil data', ['const alamat = "https://toko.example/data";', 'const kunci = "sb_secret_9f2…";', 'fetch(alamat, {headers: {apikey: kunci}});'], 1, 'Kode di halaman web bisa dibaca semua pengunjung. Kunci rahasia di sana sama dengan menempel kunci rumah di pagar.', 'Simpan kunci rahasia di server. Kalau sudah terlanjur tayang, ganti kuncinya. Menghapus barisnya saja tidak cukup.'],
    ['Mencari pelanggan', ['const nama = req.query.nama;', 'const sql = "SELECT * FROM pelanggan WHERE nama = \'" + nama + "\'";', 'const hasil = await db.query(sql);'], 1, 'Tulisan dari pengunjung langsung disambung ke perintah basis data. Orang bisa mengetik perintah, bukan nama.', 'Minta kueri berparameter: perintah dan isinya dikirim terpisah.'],
    ['Menerima pembayaran', ['const {barang, total} = req.body;', 'const pesanan = await cari(barang);', 'await tagih(total);', 'await simpan(pesanan);'], 2, 'Totalnya dikirim dari browser pembeli, jadi pembeli bisa mengubahnya menjadi Rp1.', 'Hitung ulang total di server dari harga yang kamu simpan.'],
    ['Menampilkan ulasan', ['const ulasan = await ambilUlasan();', 'const kotak = document.getElementById("ulasan");', 'kotak.innerHTML = ulasan.isi;'], 2, 'Kalau ulasannya berisi kode, browser pengunjung lain akan menjalankannya.', 'Pakai textContent, atau bersihkan isinya dulu.'],
    ['Membersihkan data lama', ['const batas = tahunLalu();', 'console.log("menghapus sebelum", batas);', 'await db.query("DELETE FROM pesanan");'], 2, 'Tidak ada syarat tanggal, jadi semua pesanan terhapus. Kata “batas” hanya muncul di catatan.', 'Hitung dulu berapa baris yang akan terkena. Cadangkan sebelum menghapus.'],
  ];
  const DAFTAR_RILIS = ['Aku sudah mencobanya sendiri, termasuk dengan isian kosong dan ngawur', 'Tidak ada kunci rahasia atau kata sandi di kode yang dikirim ke browser atau GitHub', 'Setiap paket baru sudah kucari di situs resminya, dan memang itu yang kumaksud', 'Orang yang belum masuk tidak bisa membuka data orang lain lewat alamat langsung', 'Harga, stok, dan hak akses diperiksa di server', 'Ada cadangan data, dan aku pernah mencoba memulihkannya', 'Aku bisa menjelaskan setiap perubahan dalam satu kalimat'];
  bab({
    id: 'kode-periksa', nama: 'Memeriksa kode buatan AI',
    html: () => pintu('Kodenya jalan. Baris mana yang berbahaya?', 'Lima potongan kode yang kelihatannya beres. Tekan baris yang menurutmu bermasalah.',
      `<div class="kertas"><p class="kecil" id="k-ke"></p><h2 id="k-judul" style="font-size:24px;margin:4px 0 14px"></h2><div id="k-baris" style="display:grid;gap:8px"></div><div id="k-kata" aria-live="polite" style="min-height:190px;margin-top:16px"></div><button type="button" class="t u" id="k-lanjut" hidden></button></div>`) + `
    <section class="pita"><h2>Kenapa harus diperiksa?</h2><div class="petak tiga"><div><span class="angka">45%</span><p>contoh kode buatan AI gagal uji keamanan, dari lebih dari 100 model. Pengujinya menjual alat keamanan, jadi baca dengan hati-hati.</p>${rujuk('kodeveracode')}</div><div><span class="angka">5,2%</span><p>paling sedikit, rata-rata paket yang disarankan model komersial ternyata tidak ada. Pada model terbuka 21,7%. Orang jahat bisa mendaftarkan nama itu lebih dulu.</p>${rujuk('kodepaket')}</div><div><h3 style="font-size:24px">Lebih yakin, kurang aman</h3><p>Dalam sebuah percobaan, peserta yang dibantu AI menulis kode yang kurang aman, tetapi lebih yakin kodenya aman. Yang kurang percaya dan lebih sering mengolah promptnya membuat lebih sedikit celah.</p>${rujuk('kodeyakin')}</div></div></section>
    <section class="pita lembut"><h2>Seberapa ketat?</h2>${tabelIsi(['Kodenya untuk', 'Pemeriksaan', 'Contoh'], [['Dirimu sendiri, sekali pakai', 'Coba, lalu pakai. Kerjakan pada salinan data', 'Mengganti nama 200 foto'], ['Orang lain, tanpa data pribadi', 'Daftar periksa di bawah, dan tinjauan di sesi baru', 'Kalkulator ongkir di website'], ['Uang, akun, atau data orang', 'Tinjauan orang yang paham keamanan, sebelum tayang', 'Pembayaran, login, data pasien']])}<p style="margin-top:14px">Membangun dengan mengikuti saran AI tanpa membaca kodenya menyenangkan untuk belajar dan proyek sekali pakai. Batasnya di baris ketiga.</p></section>
    <section class="pita"><div class="dua"><div><h2>Sebelum dipakai orang lain</h2><div style="display:grid;gap:12px;margin-top:14px">${DAFTAR_RILIS.map((t, i) => `<div style="display:flex;gap:12px;align-items:flex-start"><input type="checkbox" id="k-c${i}" data-c="${i}" style="margin-top:5px;flex:none"><label for="k-c${i}" style="font-weight:400">${t}</label></div>`).join('')}</div><p id="k-siap" aria-live="polite" style="margin-top:14px;font-weight:600"></p><button type="button" class="t" id="k-kosong" style="margin-top:12px">Kosongkan untuk proyek lain</button></div>
      <div><h2>Kunci mana yang rahasia?</h2><p>Sebagian layanan memberi dua macam kunci. Di Supabase, <code>sb_publishable_</code> boleh terlihat di browser, asalkan aturan akses tiap barisnya sudah dipasang. <code>sb_secret_</code> melewati aturan itu, jadi tidak boleh ada di halaman web, aplikasi, atau kode sumber.</p>${rujuk('kodekunci')}<h2 style="margin-top:26px">Sebelum memasang paket</h2><ol><li>Cari namanya di npmjs.com atau pypi.org.</li><li>Cocokkan alamat proyeknya dengan situs resminya.</li><li>Curigai yang baru dibuat dan hampir tidak ada pemakainya.</li><li>Tanyakan: bisakah tanpa paket ini?</li></ol></div></div></section>
    <section class="pita lembut"><h2>Prompt: peninjau yang tidak ikut menulis</h2><p>Tempel di percakapan baru. Percakapan baru tidak terbawa alasan yang dipakai saat menulisnya.</p>${kotakSalin(`Tinjau kode ini. Kamu tidak menulisnya.

Kegunaannya: (…)
Yang memakainya: (…)
Data yang disentuh: (uang / akun / data pribadi / tidak ada)

<kode>
(tempel kode atau diff, tanpa kunci rahasia)
</kode>

Periksa berurutan:
1. Data apa yang datang dari luar, dan apakah dipercaya begitu saja?
2. Siapa yang bisa membaca atau mengubah data milik orang lain?
3. Adakah kunci, kata sandi, atau data pribadi yang ikut terkirim ke browser atau catatan?
4. Apa yang bisa terhapus atau tertagih dua kali?
5. Sebutkan setiap paket. Tandai yang tidak kamu yakini ada

Untuk setiap temuan: barisnya, contoh kejadian yang memicunya, akibatnya, dan perbaikan terkecil.
Pisahkan yang pasti dari yang dugaan. Kalau tidak ada temuan, katakan apa saja yang tidak bisa kamu periksa dari potongan ini.`)}<p class="kecil" style="margin-top:12px">Tinjauan AI membantu menemukan masalah, tetapi tidak membuktikan bahwa kodenya aman.</p></section>
    <section class="pita gelap"><h2>Coba sekarang</h2><p>Buka satu kode buatan AI yang sudah kamu pakai. Cari tiga kata: “key”, “password”, dan “DELETE”. Kalau ada kunci rahasia yang pernah tayang, ganti hari ini.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let i = 0, p = -1, benar = 0, c = ambil('kode-rilis', []); if (!Array.isArray(c)) c = [];
      const gambar = () => {
        const [j, b, s, t, u] = PERIKSA_KODE[i], habis = i === PERIKSA_KODE.length - 1;
        $('#k-ke').textContent = `${i + 1} dari ${PERIKSA_KODE.length}`; $('#k-judul').textContent = j;
        $('#k-baris').innerHTML = b.map((x, n) => `<button type="button" class="t" data-b="${n}" aria-pressed="${p >= 0 && n === s}" ${p >= 0 ? 'disabled' : ''} style="text-align:left;font:500 15px/1.5 ui-monospace,monospace;overflow-wrap:anywhere;white-space:normal;opacity:1">${esc(x)}</button>`).join('');
        $('#k-kata').innerHTML = p < 0 ? '' : `<p style="font-weight:600">${p === s ? 'Tepat.' : `Baris ${s + 1} yang berbahaya.`}</p><p style="margin-top:8px">${t}</p><p style="margin-top:8px"><strong>Perbaikannya:</strong> ${u}</p>`;
        $('#k-lanjut').hidden = p < 0; $('#k-lanjut').textContent = habis ? `Ulangi. ${benar} dari ${PERIKSA_KODE.length} tepat` : 'Kode berikutnya';
      };
      const siap = () => { $('#k-siap').textContent = c.length === DAFTAR_RILIS.length ? 'Semua terjawab. Kalau menyangkut uang atau data orang, tetap minta orang lain memeriksanya.' : `${DAFTAR_RILIS.length - c.length} lagi sebelum layak dibagikan.`; akar.querySelectorAll('[data-c]').forEach(x => { x.checked = c.includes(+x.dataset.c); }); };
      akar.onclick = e => {
        const b = e.target;
        if (b.dataset.b && p < 0) { p = +b.dataset.b; if (p === PERIKSA_KODE[i][2]) benar++; gambar(); $('#k-lanjut').focus({preventScroll: true}); }
        if (b.id === 'k-lanjut') { if (++i === PERIKSA_KODE.length) i = benar = 0; p = -1; gambar(); }
        if (b.id === 'k-kosong') { c = []; simpan('kode-rilis', c); siap(); }
      };
      akar.onchange = e => { const k = e.target.dataset.c; if (k) { c = e.target.checked ? [...c, +k] : c.filter(x => x !== +k); simpan('kode-rilis', c); siap(); } };
      gambar(); siap();
      return () => { akar.onclick = akar.onchange = null; };
    },
  });
}
