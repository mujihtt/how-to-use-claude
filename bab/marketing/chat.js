{
  /* Tiap langkah: kalimat pembeli, lalu [balasan, nilai 0 sampai 2, alasan]. */
  const ALUR = [
    ['Kak, sepatu yang hitam masih ada?', [['Ada Kak, silakan diorder ya', 1, 'Menjawab, tetapi percakapannya berhenti. Pembeli harus berpikir sendiri langkah berikutnya.'], ['Ada, Kak. Hitam tersedia nomor 39 sampai 43. Kakak biasa pakai nomor berapa?', 2, 'Menjawab lengkap, lalu bertanya satu hal yang mudah.'], ['Cek katalog ya Kak', 0, 'Pembeli bertanya kepadamu supaya tidak perlu mencari.']]],
    ['Nomor 41. Harganya berapa?', [['Harga sudah saya kirim lewat DM ya Kak', 0, 'Menyembunyikan harga menambah satu langkah dan menimbulkan curiga.'], ['Rp289.000 Kak', 1, 'Jelas, tetapi pembeli belum tahu apa yang didapat dan berapa ongkirnya.'], ['Rp289.000, Kak, sudah termasuk ongkir ke Malang. Boleh tukar ukuran sekali dalam 7 hari. Dikirim ke daerah mana?', 2, 'Total, jaminan, dan satu pertanyaan sekaligus.']]],
    ['Wah, di toko sebelah Rp230.000.', [['Kualitas beda Kak, ada harga ada rupa', 0, 'Terdengar menyindir, dan tidak memberi alasan yang bisa diperiksa.'], ['Yaudah saya samakan Rp230.000 deh Kak', 1, 'Mungkin terjual, tetapi pembeli belajar bahwa hargamu bisa ditawar dan labamu hilang.'], ['Bisa jadi, Kak. Yang ini sudah termasuk ongkir dan tukar ukuran. Kalau di sana sudah termasuk juga, ambil yang sana lebih hemat.', 2, 'Membandingkan total dengan jujur. Pembeli yang cocok akan tetap tinggal.']]],
    ['Oke, saya pikir-pikir dulu ya.', [['Siap Kak. Stok tinggal 1 lho, banyak yang tanya', 0, 'Kalau tidak benar, ini kebohongan. Kalau benar pun terasa menekan.'], ['Oke Kak', 1, 'Sopan, tetapi tidak ada alasan untuk melanjutkan.'], ['Siap, Kak. Yang masih mengganjal ukurannya atau harganya? Kalau belum yakin, saya kabari lagi hari Kamis, boleh?', 2, 'Mencari alasan sebenarnya, dan meminta izin menyusul.']]],
  ];
  const BANK = [
    ['Tanya harga saja', '(Produk) Rp(…), sudah termasuk (…). Untuk dipakai sendiri atau hadiah, Kak? Biar saya sarankan yang pas.'],
    ['Kemahalan', 'Saya paham, Kak. Ada pilihan yang lebih kecil, Rp(…), isinya (…). Yang berkurang (…). Mau saya kirim fotonya?'],
    ['Belum percaya', 'Wajar, Kak. Ini foto pesanan kemarin dan ulasan di (tempat). Kalau mau, coba yang paling kecil dulu, Rp(…).'],
    ['Sudah setuju', 'Baik, Kak. Pesanannya: (barang), (ukuran), kirim ke (alamat). Total Rp(…). Bayar ke (…) sebelum (jam) supaya ikut kiriman hari ini.'],
    ['Belum transfer', 'Halo Kak, pesanannya masih saya simpan sampai besok jam 12. Mau dilanjutkan, atau saya lepas dulu? Dua-duanya tidak apa-apa.'],
    ['Barang bermasalah', 'Maaf, Kak. Boleh kirim fotonya? Pilihannya tukar atau uang kembali. Begitu fotonya masuk, saya proses hari ini.'],
  ];
  bab({
    id: 'chat-bayar', nama: 'Chat sampai dibayar',
    html: () => pintu('Pembeli sudah mengetik. Jangan sampai ia pergi karena balasanmu.', 'Balas empat pesan ini. Pembelinya karangan, tetapi situasinya biasa terjadi.',
      `<div class="kertas"><div id="h-chat" role="log" aria-live="polite" style="display:grid;gap:10px"></div><div id="h-pilih" style="display:grid;gap:8px;margin-top:16px"></div></div>`) + `
    <section class="pita"><h2>Kenapa chat layak diurus lebih dulu</h2><div class="petak tiga"><div><span class="angka">71%</span><p>responden pernah membeli langsung lewat chat.</p></div><div><span class="angka">54,3%</span><p>pernah membatalkan pembelian karena layanan lambat.</p></div><div><span class="angka">11,1%</span><p>saja yang lebih suka dilayani asisten AI.</p></div></div><p style="margin-top:18px">Datanya dari survei terhadap lebih dari 300 konsumen online, oleh penjual alat chat. Pelajarannya: pakai AI untuk menyiapkan jawaban, dan tetap manusia yang berbicara.</p>${rujuk('chatbeli', 'waraja')}</section>
    <section class="pita lembut"><h2>Pola tiga bagian</h2><ol class="alir"><li><h3>Jawab</h3><p>Jawab persis yang ditanyakan, di kalimat pertama.</p></li><li><h3>Tambah satu fakta</h3><p>Total harga, waktu kirim, atau aturan tukar.</p></li><li><h3>Tanya satu hal</h3><p>Pertanyaan yang bisa dijawab dengan satu kata.</p></li></ol></section>
    <section class="pita"><h2>Enam balasan untuk disimpan</h2><p>Simpan sebagai balasan cepat di WhatsApp Business. Isi bagian dalam kurung sebelum dikirim.</p>${rujuk('wafitur')}<div class="dua" style="margin-top:18px">${BANK.map(([j, t]) => kotakSalin(t, j)).join('')}</div></section>
    <section class="pita lembut"><h2>Kapan menyusul</h2><table class="stack"><thead><tr><th>Keadaan</th><th>Waktu</th><th>Isi pesan</th></tr></thead><tbody>${[['Bertanya, lalu diam', 'Hari berikutnya, satu kali', 'Jawaban untuk hal yang mungkin mengganjal'], ['Setuju, belum bayar', 'Sebelum batas yang disepakati', 'Lanjut atau dilepas, tanpa memaksa'], ['Barang sudah sampai', 'Hari ke-3', 'Cara memakai, dan apakah ada kendala'], ['Barang hampir habis', 'Beberapa hari sebelumnya', 'Pengingat dan cara memesan lagi'], ['Meminta berhenti', 'Saat itu juga', 'Konfirmasi, lalu hapus dari daftar']].map(r => `<tr>${r.map((x, i) => `<td data-l="${['Keadaan', 'Waktu', 'Isi pesan'][i]}">${i ? x : `<strong>${x}</strong>`}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="kecil" style="margin-top:14px">Jadwal ini pegangan penyusun. Sesuaikan dengan lama pemakaian barangmu.</p></section>
    <section class="pita gelap"><h2>Cari tempat chat-mu berhenti</h2>${kotakSalin(`<chat>
(15 percakapan yang tidak jadi membeli, nama dan nomor dihapus)
</chat>

1. Untuk tiap percakapan, kutip pesan terakhir sebelum pembeli diam
2. Kelompokkan penyebab yang terlihat. Pisahkan fakta dari dugaan
3. Tunjukkan balasan saya yang tidak menjawab, tidak menyebut total, atau tidak bertanya balik
4. Tulis ulang 5 balasan terburuk: jawab, satu fakta, satu pertanyaan. Paling banyak 35 kata
5. Pilih satu perubahan untuk 20 chat berikutnya dan angka yang harus saya catat

Jangan menambah janji, stok, atau diskon yang tidak ada di data.`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s); let n = 0, nilai = 0, log = [];
      const gelembung = (t, aku) => `<p style="margin:0;max-width:88%;padding:10px 14px;border-radius:12px;justify-self:${aku ? 'end' : 'start'};background:${aku ? 'var(--kuning);color:#2a0d24' : 'var(--lembut)'}">${t}</p>`;
      const gambar = fokus => {
        const habis = n >= ALUR.length;
        $('#h-chat').innerHTML = log.slice(-1).map(([p, a, s]) => gelembung(p) + gelembung(a, 1) + `<p class="kecil" style="margin:0"><strong>${['Berisiko.', 'Lumayan.', 'Kuat.'][s[0]]}</strong> ${s[1]}</p>`).join('') + (habis ? `<h3 style="margin-top:8px">Nilaimu ${nilai} dari ${ALUR.length * 2}</h3><p>${nilai >= 7 ? 'Balasanmu menjawab dan menggerakkan. Sekarang periksa chat aslimu dengan ukuran yang sama.' : 'Ulangi sambil memperhatikan tiga hal: jawab dulu, tambah satu fakta, lalu tanya satu hal.'}</p>` : gelembung(ALUR[n][0]));
        $('#h-pilih').innerHTML = habis ? '<button type="button" class="t u" data-ulang="1">Ulangi</button>' : ALUR[n][1].map((o, i) => `<button type="button" class="t" data-o="${i}" style="text-align:left;font-weight:500;line-height:1.4">${o[0]}</button>`).join('');
        if (fokus) $('#h-pilih button').focus({preventScroll: true});
      };
      akar.onclick = e => {
        const {o, ulang} = e.target.dataset;
        if (o) { const [t, s, a] = ALUR[n][1][o]; log.push([ALUR[n][0], t, [s, a]]); nilai += s; n++; gambar(1); }
        else if (ulang) { n = nilai = 0; log = []; gambar(1); }
      };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
