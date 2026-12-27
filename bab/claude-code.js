bab({
  id: 'claude-code', nama: 'Claude Code',
  html: () => pintu('Beri Claude Code sesuatu yang bisa lulus atau gagal',
    'Ini kebiasaan yang paling berpengaruh. Dengan tes atau perintah pemeriksa, ia bisa memperbaiki hasilnya sendiri sebelum kembali kepadamu.',
    `<div class="dua" style="gap:14px"><div class="kertas"><h3>Tanpa bukti</h3><pre>Perbaiki validasi email.

Claude: Sudah saya perbaiki.
Kamu: Belum bisa.
Claude: Maaf, sekarang sudah.
Kamu: Masih belum.</pre></div>
     <div class="kertas" style="background:var(--kuning);color:#2a0d24"><h3>Dengan bukti</h3><pre>Perbaiki validasi email di daftar.js.
a@b.co harus lolos, a@b harus ditolak.
Tulis tesnya, jalankan, dan lanjutkan sampai lulus. Tunjukkan keluarannya.

Claude: 2 tes baru lulus, 41 tes lama lulus.</pre></div></div>`) + `
  <section class="pita"><h2>Alur kerja yang disarankan</h2><ol class="alir">
    <li><h3>Jelajahi</h3><p>“Baca dulu, jangan ubah apa pun.” Plan mode memisahkan menjelajah dari mengerjakan.</p></li>
    <li><h3>Rencanakan</h3><p>Minta rencana, lalu koreksi di sini. Mengubah rencana jauh lebih murah daripada mengubah kode.</p></li>
    <li><h3>Kerjakan</h3><p>Dengan pemeriksaan setelah tiap bagian. Perhatikan menit pertama, tekan Esc bila arahnya keliru.</p></li>
    <li><h3>Simpan</h3><p>Minta commit dengan pesan yang menjelaskan alasannya, lalu tinjau di sesi baru.</p></li></ol>
    <p style="margin-top:20px">Untuk perbaikan satu baris, lewati perencanaan. Langkah itu menambah waktu dan sepadan hanya untuk perubahan yang lebih besar.</p></section>
  <section class="pita lembut"><h2>CLAUDE.md yang pendek dan berguna</h2><div class="dua">
    ${kotakSalin(`# Perintah
- Tes: npm test -- --run
- Cek tipe: npm run typecheck (jalankan sebelum selesai)

# Yang tidak terlihat dari kode
- src/lama/ masih dipakai aplikasi kasir. Jangan dihapus
- Harga disimpan dalam rupiah bulat, tanpa desimal

# Cara kerja
- Buat cabang baru, jangan langsung ke main
- Tanya sebelum menambah paket`, 'CLAUDE.md')}
    <div><h3>Ujian untuk setiap baris</h3><p>Bisakah Claude menemukannya dengan membaca kode? Kalau ya, hapus. Setiap baris mengambil sedikit perhatian di semua tugas. Anthropic menyarankan di bawah 200 baris.</p>
    <h3>Kalau aturan tetap dilanggar</h3><p>Huruf kapital dan tanda seru bukan jawabannya. Aturan yang wajib dipatuhi dijadikan hook atau larangan izin, karena keduanya dijalankan oleh program, bukan diingat oleh model.</p>
    <h3>Prosedur panjang</h3><p>Pindahkan ke Skill di <code>.claude/skills/</code> supaya hanya dimuat saat diperlukan.</p></div></div></section>
  <section class="pita"><h2>Perintah yang sering dipakai</h2><table class="stack"><thead><tr><th>Perintah</th><th>Kapan</th></tr></thead><tbody>
    ${[['/clear', 'Setiap ganti tugas, atau setelah dua koreksi yang gagal. Tulis satu prompt baru yang memuat pelajaran dari kegagalan tadi.'], ['/compact simpan perubahan API', 'Tugas belum selesai, tetapi percakapan sudah panjang. Sebutkan apa yang harus dipertahankan.'], ['/rewind', 'Arahnya salah. Kembalikan kode, percakapan, atau keduanya. Perubahan lewat perintah terminal tidak ikut kembali, jadi tetap pakai git.'], ['/usage dan /context', 'Melihat pemakaian dan apa yang memenuhi konteks.'], ['/model dan /effort', 'Naikkan untuk bug yang halus, turunkan untuk mengganti nama atau curah gagasan.'], ['@berkas', 'Menyertakan berkas tertentu supaya tidak perlu dicari.'], ['claude -p "…"', 'Menjalankan tanpa obrolan, misalnya di skrip. Coba pada tiga berkas dulu sebelum semuanya.']]
      .map(([a, b]) => `<tr><td style="min-width:12em"><code><strong>${a}</strong></code></td><td>${b}</td></tr>`).join('')}</tbody></table></section>
  <section class="pita gelap"><h2>Biaya dan cara menekannya</h2><div class="dua"><div><span class="angka">±US$13</span><p style="margin-top:8px">rata-rata per pengembang per hari aktif menurut dokumentasi Anthropic, atau US$150 sampai 250 sebulan. Sembilan dari sepuluh pengguna berada di bawah US$30 per hari aktif.</p></div>
    <ul><li>Bersihkan konteks di antara tugas. Konteks basi dibayar ulang di setiap pesan.</li><li>Sebut berkas dan fungsinya. “Perbaiki kode ini” membuatnya membaca segalanya.</li><li>Serahkan pekerjaan yang keluarannya panjang ke subagen, supaya hanya ringkasannya yang kembali.</li><li>Pakai model ringan untuk subagen sederhana.</li><li>Tim agen dapat memakai sekitar tujuh kali token sesi biasa. Pakai bila memang perlu paralel.</li></ul></div>
    <p>${rujuk('cc', 'ccbiaya')}</p></section>
  <section class="pita"><h2>Sebelum meninggalkannya bekerja sendiri</h2><div class="petak"><div><h3>Definisi selesai</h3><p>Tulis hasil yang bisa dibuktikan. Satu asumsi keliru di awal bisa menghabiskan semalam.</p></div><div><h3>Pagar</h3><p>Batasi berkas, perintah, jumlah putaran, dan anggaran.</p></div><div><h3>Persetujuan</h3><p>Hasilnya masuk lewat tinjauan manusia. Lindungi cabang utama dengan aturan yang tidak bisa ia lewati.</p></div></div></section>`,
});
