bab({
  id: 'agen', nama: 'AI yang bekerja',
  html: () => pintu('Agen AI mengerjakan tugas, bukan hanya menjawab',
    'Ia bertindak, melihat hasilnya, lalu menentukan langkah berikutnya: membuka berkas, mencari di web, menjalankan kode. Kamu tidak mendikte setiap langkah, jadi tujuan dan batasnya harus jelas.',
    `<div class="kertas"><h3>“Buat rekap pengeluaran dari 40 foto nota ini”</h3>
      <div style="display:grid;gap:14px;margin-top:16px">${[
        ['Bertindak', 'Membuka folder dan menghitung isinya', ''], ['Melihat', 'Ada 40 foto, dua di antaranya buram', 'k'],
        ['Bertindak', 'Membaca 38 nota, menulis tabel', ''], ['Melihat', 'Total tabel tidak sama dengan jumlah nota nomor 17', 'k'],
        ['Bertindak', 'Memperbaiki baris 17, menghitung ulang', ''], ['Selesai', 'Tabel jadi. Melaporkan dua foto buram untuk kamu cek', 'p']]
        .map(([a, b, k]) => `<div style="display:grid;grid-template-columns:7.2em minmax(0,1fr);gap:14px;align-items:center"><span class="m s ${k}" style="${k ? '' : 'outline:2px solid #2a0d24'}">${a}</span><span>${b}</span></div>`).join('')}</div></div>`) + `
  <section class="pita">
    <h2>Menyuruh agen berbeda dari bertanya</h2>
    <div class="petak">
      <div><h3>Beri tujuan, bukan resep</h3><p>Jelaskan hasil akhir dan alasannya. Agen bisa memilih jalan yang lebih baik ketika menemukan hal tak terduga.</p></div>
      <div><h3>Beri cara membuktikan selesai</h3><p>“Semua tes lolos” atau “total sama dengan rekening koran”. Agen yang bisa mengecek sendiri akan memperbaiki sendiri.</p></div>
      <div><h3>Tetapkan batas tindakan</h3><p>Sebutkan yang boleh langsung dilakukan dan yang wajib menunggu izin: menghapus, mengirim, membayar, memublikasikan.</p></div>
      <div><h3>Tunjukkan letak bahan</h3><p>Nama folder, berkas contoh, dan dokumen acuan menghemat waktu pencarian dan token.</p></div>
    </div>
  </section>
  <section class="pita lembut">
    <h2>Kerangka tugas untuk agen</h2>
    <div class="dua">
      ${kotakSalin(`Tujuan
Halaman pendaftaran menolak email dengan huruf besar. Perbaiki supaya diterima.

Kenapa
Sekitar sepuluh pengguna mengeluh minggu ini.

Bahan
Kode ada di src/daftar. Contoh gaya tes ada di tests/masuk.test.js.

Selesai bila
- Email “Budi@Contoh.com” bisa mendaftar
- Pendaftaran ganda dengan huruf berbeda tetap ditolak
- Semua tes lama lolos dan ada satu tes baru

Batas
- Jangan mengubah struktur basis data
- Tanya dulu sebelum menghapus berkas atau memasang paket
- Kerjakan hanya masalah ini, laporkan temuan lain di akhir`, 'Contoh untuk Claude Code')}
      <div>
        <h3>Kalimat yang berguna selama agen bekerja</h3>
        <ul>
          <li>“Pelajari dulu, lalu tunjukkan rencana. Jangan ubah apa pun sebelum saya setuju.”</li>
          <li>“Baca berkasnya sebelum menjawab. Jangan menebak isinya.”</li>
          <li>“Kalau tesnya yang keliru, katakan. Jangan mengakali supaya lolos.”</li>
          <li>“Di akhir, sebutkan apa yang sudah diuji dan apa yang belum.”</li>
        </ul>
        <h3 style="margin-top:26px">Simpan aturan yang berulang</h3>
        <p>Claude Code membaca berkas <code>CLAUDE.md</code> di folder proyek pada awal sesi. Isi dengan hal yang selalu kamu ulang: cara menjalankan tes, gaya penulisan, hal yang terlarang. Jaga tetap pendek karena ikut memakan konteks. Di aplikasi chat, padanannya adalah instruksi Project.</p>
      </div>
    </div>
  </section>
  <section class="pita">
    <h2>Pilih tenaga sesuai tugas</h2>
    <div class="petak">
      <div><h3>Haiku</h3><p>Paling ringan dan murah. Cocok untuk memilah, mengekstrak, dan tugas sederhana dalam jumlah banyak.</p></div>
      <div><h3>Sonnet</h3><p>Pilihan tengah untuk pekerjaan harian: menulis, menganalisis, kode sehari-hari.</p></div>
      <div><h3>Opus</h3><p>Untuk penalaran sulit, kode rumit, dan tugas panjang yang perlu ketelitian.</p></div>
      <div><h3>Fable</h3><p>Kelas terkuat yang tersedia luas, untuk pekerjaan paling berat. Tarifnya juga paling tinggi.</p></div>
    </div>
    <p style="margin-top:28px">Sebagian model juga punya pengaturan <strong>effort</strong>, yaitu seberapa dalam ia berpikir. Mulai dari tingkat bawaan. Naikkan bila jawabannya dangkal pada soal sulit, turunkan bila tugasnya ringan dan kamu ingin cepat atau hemat.</p>
  </section>`,
});
