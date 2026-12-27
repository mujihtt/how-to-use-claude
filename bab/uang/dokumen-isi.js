/* Isi tujuh dokumen. v = data formulir; r = angka dan tanggal yang sudah dihitung di dokumen.js. */
const DOKUMEN = [
  ['Penawaran', (v, r) => `PENAWARAN

Untuk: ${v.klien}
Dari: ${v.saya}
Tanggal: ${r.kini}

Masalah yang saya lihat
${v.masalah}

Pekerjaan: ${v.kerja}
Yang Anda dapat:
${r.hasil}

Tidak termasuk:
${r.luar}

Biaya: ${r.harga}
${r.muka ? `Uang muka: ${r.uangMuka} (${v.muka}%), sisanya ${r.sisa} setelah selesai` : 'Dibayar setelah selesai'}
Perkiraan selesai: ${r.selesai}
Perbaikan: ${v.revisi} putaran

Penawaran ini berlaku 14 hari sejak tanggal di atas. Kalau cocok, balas “setuju” dan saya kirim kesepakatannya.`],
  ['Kesepakatan', (v, r) => `KESEPAKATAN KERJA

Tanggal: ${r.kini}
Pelaksana: ${v.saya}
Klien: ${v.klien}

1. Pekerjaan
${v.kerja}, dengan hasil:
${r.hasil}

2. Tidak termasuk
${r.luar}

3. Bahan dari klien
${r.bahan}
Klien memastikan bahan itu boleh dipakai.

4. Waktu
Selesai ${r.selesai}. Kalau bahan${r.muka ? ' atau uang muka' : ''} terlambat, tanggal selesai mundur sebanyak hari keterlambatannya.

5. Biaya
Total ${r.harga}. ${r.muka === 100 ? 'Dibayar penuh sebelum pekerjaan dimulai.' : `${r.muka ? `Uang muka ${r.uangMuka} sebelum mulai. ` : ''}${r.muka ? `Sisa ${r.sisa}` : 'Seluruhnya'} dibayar paling lambat ${v.tempo} hari setelah hasil diserahkan.`}

6. Perbaikan
Termasuk ${v.revisi} putaran perbaikan. Satu putaran adalah satu daftar perubahan yang dikirim sekaligus. Pekerjaan tambahan diberi harga terpisah dan disetujui dulu.

7. Penggunaan AI
Pelaksana memakai alat AI sebagai bantuan dan memeriksa hasilnya. Data pribadi atau rahasia klien tidak dimasukkan ke alat AI tanpa izin klien.

8. Hak pakai
Klien boleh memakai hasil akhirnya setelah lunas. Pelaksana hanya menampilkannya sebagai contoh kalau klien mengizinkan secara tertulis.

9. Pembatalan
Kalau klien membatalkan setelah pekerjaan dimulai, klien membayar bagian yang sudah dikerjakan. Kelebihan pembayaran dikembalikan. Kalau pelaksana membatalkan, uang untuk bagian yang belum diserahkan dikembalikan.

10. Perselisihan
Dibicarakan lebih dulu dalam 14 hari sebelum menempuh jalur lain.

Tanda tangan pelaksana:


${v.saya}

Tanda tangan klien:


${v.klien}`],
  ['Tagihan uang muka', (v, r) => !r.muka ? 'Tidak diperlukan, karena uang mukanya 0%.' : `TAGIHAN ${r.nomor}-1

Kepada: ${v.klien}
Dari: ${v.saya}
Tanggal: ${r.kini}

${v.kerja}
Total pekerjaan: ${r.harga}
${r.muka === 100 ? 'Pembayaran penuh di muka' : `Uang muka ${v.muka}%`}

JUMLAH YANG DIBAYAR: ${r.uangMuka}

Pembayaran ke: ${v.rekening}
Pekerjaan dimulai setelah pembayaran diterima. Mohon kirim bukti transfernya.`],
  ['Serah terima dan pelunasan', (v, r) => r.muka === 100 ? `SERAH TERIMA

Halo ${v.klien}, ${v.kerja} sudah selesai. Berikut hasilnya:
${r.hasil}

Pembayaran sudah lunas. Kalau ada yang perlu diperbaiki, kirim dalam satu daftar paling lambat ${v.tempo} hari dari sekarang.` : `SERAH TERIMA DAN TAGIHAN ${r.nomor}-${r.muka ? 2 : 1}

Kepada: ${v.klien}
Dari: ${v.saya}
Tanggal: ${r.kini}

Pekerjaan selesai: ${v.kerja}
Yang diserahkan:
${r.hasil}

Total: ${r.harga}${r.muka ? `\nSudah dibayar: ${r.uangMuka}` : ''}
${r.muka ? 'SISA' : 'JUMLAH'} YANG DIBAYAR: ${r.sisa}
Paling lambat: ${r.tempo}

Pembayaran ke: ${v.rekening}
Kalau ada perbaikan, kirim dalam satu daftar. Terima kasih atas kepercayaannya.`],
  ['Telat 1 hari', (v, r) => `Halo ${v.klien}, saya mengingatkan pembayaran untuk ${v.kerja} sebesar ${r.telat}, yang jatuh tempo kemarin.

Mungkin terlewat. Kalau sudah ditransfer, boleh kirim buktinya. Kalau ada kendala, kabari saya kapan bisa dibayar.

Terima kasih,
${v.saya}`],
  ['Telat 7 hari', (v, r) => `Halo ${v.klien}, pembayaran ${r.telat} untuk ${v.kerja} sudah lewat seminggu.

Pilih salah satu supaya mudah:
1. Dibayar penuh dalam 3 hari
2. Dibagi dua, separuh dalam 3 hari dan sisanya 14 hari kemudian

Mohon jawabannya besok. Sementara menunggu, pekerjaan tambahan saya hentikan dulu.

${v.saya}`],
  ['Telat 14 hari', (v, r) => `Kepada ${v.klien},

Ini pemberitahuan tertulis tentang pembayaran ${r.telat} untuk ${v.kerja}, yang sudah lewat 14 hari.${r.muka === 100 ? ' Pekerjaan belum saya mulai karena pembayarannya belum masuk.' : ' Hasilnya sudah diserahkan sesuai kesepakatan kita.'}

Mohon dibayar paling lambat 7 hari sejak pesan ini. Kalau tidak ada pembayaran atau jawaban, saya akan meminta saran hukum tentang langkah berikutnya.

Saya tetap terbuka untuk membicarakan jadwal pembayaran yang masuk akal.

${v.saya}
${r.kini}`],
];
