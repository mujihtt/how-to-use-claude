{
  const DUGAAN = ['Harga di data salah', 'Rumus diskon keliru', 'Halaman memakai data lama', 'Server terputus', 'Browsernya terlalu tua', 'Angka disambung sebagai teks'];
  /* [nama, isi laporan, dugaan yang gugur] */
  const PETUNJUK = [
    ['Harusnya dan nyatanya', 'Harusnya 70000. Yang muncul 5000020000.', [1]],
    ['Cara memunculkan', 'Selalu terjadi kalau barangnya dua, dengan harga diketik. Satu barang benar.', [2]],
    ['Pesan kesalahan', 'Konsol browser kosong. Tidak ada permintaan yang gagal.', [3]],
    ['Yang sudah dicoba', 'Sama saja di HP baru, laptop, dan mode penyamaran.', [2, 4]],
    ['Potongan kode', 'total = total + kotakHarga.value;', [0, 1, 3]],
  ];
  const TAMBAL = [['Kesalahannya dibungkam', 'try { bayar() } catch (e) {}', 'Pesannya hilang, masalahnya tidak. Minta kesalahannya ditampilkan atau dicatat.'], ['Dibuat khusus untuk contohmu', 'if (total === "5000020000") total = 70000;', 'Lulus di contoh itu saja. Coba dengan angka lain.'], ['Tesnya yang diubah', 'expect(total).toBe("5000020000")', 'Tes harus menggambarkan yang benar, bukan yang sedang terjadi. Larang mengubah tes tanpa bertanya.'], ['Diperiksa dengan perasaan', '“Seharusnya sekarang sudah bisa.”', 'Belum ada yang dijalankan. Minta keluaran tesnya, atau coba sendiri.']];
  bab({
    id: 'kode-bug', nama: 'Memperbaiki bug dengan AI',
    html: () => pintu('Jangan bilang “masih error”. Beri ia petunjuk.', 'Total belanja di toko salah. Tambahkan petunjuk ke laporanmu, dan lihat dugaan mana yang gugur.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Petunjuk">${PETUNJUK.map(([n], i) => `<button type="button" class="t" data-h="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div><pre id="b-lapor" style="margin-top:14px;min-height:11em;white-space:pre-wrap"></pre><div aria-live="polite"><p id="b-sisa" style="font-weight:600"></p><ul id="b-duga" style="margin-top:8px"></ul></div></div>`) + `
    <section class="pita"><div class="dua"><div><h2>Kenapa jadi 5 miliar?</h2><p>Isi kotak di halaman web selalu berupa teks. Kalau teks ditambah teks, keduanya disambung: “50000” dan “20000” menjadi “5000020000”.</p><p style="margin-top:12px">Kamu tidak perlu tahu itu untuk melapor. Cukup tulis <strong>angka yang muncul</strong> apa adanya. “Totalnya salah” membuang petunjuk terbaiknya.</p></div><div><h2>Mengambil pesan kesalahan</h2><ol><li>Di laptop, buka halamannya lalu tekan F12. Di Mac, Option + Command + I.</li><li>Pilih tab Console.</li><li>Ulangi sampai masalahnya muncul.</li><li>Salin tulisan merahnya lengkap, bukan hanya baris pertama.</li></ol><p style="margin-top:12px">Hapus nama, token, dan alamat email sebelum menempelkannya ke AI.</p></div></div></section>
    <section class="pita lembut"><h2>Laporan bug siap isi</h2>${kotakSalin(`Yang kulakukan:
1. (langkah pertama)
2. (langkah kedua)

Yang kuharapkan: (…)
Yang terjadi: (tulis persis, termasuk angkanya)
Pesan kesalahan lengkap: (tempel, atau “tidak ada”)
Seberapa sering: (selalu / kadang-kadang, saat …)
Terakhir kali benar: (tanggal, atau sebelum perubahan apa)
Yang sudah kucoba: (…)

Jangan memperbaiki dulu.
1. Sebutkan paling banyak tiga dugaan penyebab, urut dari yang paling mungkin, dengan alasannya
2. Untuk dugaan teratas, beri satu pemeriksaan kecil yang bisa membuktikan atau menggugurkannya
3. Setelah penyebabnya terbukti, tulis tes yang gagal karena bug ini
4. Baru perbaiki penyebabnya, jalankan semua tes, dan tunjukkan keluarannya
5. Jangan mengubah tes lama dan jangan menyembunyikan pesan kesalahan. Kalau menurutmu tesnya keliru, tanyakan`)}</section>
    <section class="pita"><h2>Empat langkah, jangan dibalik</h2>${alirIsi([['Munculkan', 'Bug yang tidak bisa diulang tidak bisa dibuktikan sembuh.'], ['Jelaskan', 'Minta penyebabnya dalam dua kalimat biasa. Kalau tidak masuk akal, jangan lanjut.'], ['Perbaiki', 'Satu penyebab, perubahan sekecil mungkin.'], ['Buktikan', 'Tes yang tadinya gagal sekarang lulus, dan yang lama tetap lulus.']])}</section>
    <section class="pita lembut"><h2>Tanda ia hanya menambal</h2>${TAMBAL.map(([n, k, t]) => `<div class="temuan"><h3>${n}</h3><pre style="font-family:ui-monospace,monospace">${esc(k)}</pre><p>${t}</p></div>`).join('')}</section>
    <section class="pita"><div class="dua"><div><h2>Sudah dua kali gagal? Mulai lagi</h2><p>Percakapan yang penuh percobaan salah ikut terbaca di setiap jawaban berikutnya. Panduan Claude Code menyarankan membersihkan percakapan setelah dua koreksi gagal, lalu menulis satu prompt yang lebih baik.</p><p style="margin-top:12px">Kembalikan dulu kodenya ke keadaan sebelum ditambal.</p>${rujuk('cc')}</div><div>${kotakSalin(`Bug ini sudah dua kali gagal diperbaiki. Ini kode sebelum ditambal.

Bug: (laporan lengkap)
Percobaan 1: (yang diubah), hasilnya (…)
Percobaan 2: (yang diubah), hasilnya (…)

Kedua dugaan itu salah atau belum lengkap. Jangan mengulanginya.
Tambahkan catatan sementara di kode untuk melihat nilai sebenarnya di setiap langkah. Beri tahu aku apa yang harus kujalankan dan kutempel kembali.`, 'Untuk percakapan baru')}</div></div></section>
    <section class="pita gelap"><h2>Coba sekarang</h2><p>Ingat satu hal yang pernah kamu laporkan dengan kata “error” saja. Tulis ulang dengan tiga baris: yang kulakukan, yang kuharapkan, yang terjadi. Cara ini juga berlaku saat melapor ke manusia.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), ada = new Set();
      const gambar = () => {
        const x = PETUNJUK.filter((_, i) => ada.has(i)), gugur = new Set(x.flatMap(p => p[2])), sisa = DUGAAN.length - gugur.size;
        $('#b-lapor').textContent = ['Total belanjanya salah. Tolong perbaiki.', ...x.map(p => `${p[0]}: ${p[1]}`)].join('\n');
        $('#b-sisa').textContent = sisa === 1 ? 'Tinggal satu dugaan. Sekarang layak diperbaiki.' : `${sisa} dugaan masih mungkin.${ada.size ? '' : ' AI akan menebak salah satunya.'}`;
        $('#b-duga').innerHTML = DUGAAN.map((n, i) => `<li>${gugur.has(i) ? `<s>${n}</s> (gugur)` : `<strong>${n}</strong>`}</li>`).join('');
        akar.querySelectorAll('[data-h]').forEach(b => b.setAttribute('aria-pressed', ada.has(+b.dataset.h)));
      };
      akar.onclick = e => { const h = e.target.dataset.h; if (h) { ada.has(+h) ? ada.delete(+h) : ada.add(+h); gambar(); } };
      gambar();
      return () => { akar.onclick = null; };
    },
  });
}
