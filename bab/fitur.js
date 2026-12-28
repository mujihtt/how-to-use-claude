{
  const F = [
    ['Mengerjakan sesuatu sekali saja', 'Chat biasa', 'Prompt berlaku untuk satu percakapan. Tulis langsung, tidak perlu disiapkan.', 'Bila kamu mengetik instruksi yang sama untuk ketiga kalinya, pindahkan ke Project atau Skill.'],
    ['Memakai bahan yang sama berulang', 'Project', 'Tempat menyimpan pengetahuan latar: dokumen, aturan, contoh. Selalu dimuat di setiap obrolan dalam Project itu.', 'Buat satu Project per pekerjaan, misalnya “Toko” dan “Skripsi”. Buang dokumen yang sudah usang.'],
    ['Mengulang cara kerja yang sama', 'Skill', 'Petunjuk cara mengerjakan sesuatu, dimuat hanya ketika relevan. Bisa dipakai di semua percakapan.', 'Cocok untuk format laporan, gaya merek, atau daftar periksa.'],
    ['Membaca data dari aplikasi lain', 'Konektor (MCP)', 'Menyambungkan Claude ke layanan luar seperti penyimpanan berkas atau kalender.', 'Sambungkan yang perlu saja. Skill menjelaskan apa yang harus dilakukan dengan datanya.'],
    ['Membuat halaman atau alat yang bisa dibuka', 'Artifact', 'Hasil yang berdiri sendiri di samping obrolan: halaman, dokumen, alat kecil. Kitab ini juga sebuah artifact.', 'Minta versi sederhana yang berfungsi dulu, baru dipercantik.'],
    ['Menggali banyak sumber', 'Riset dan pencarian web', 'Claude mencari dan merangkum dengan tautan. Lebih boros kuota daripada chat biasa.', 'Tulis pertanyaan yang sempit dan jenis sumber yang kamu percaya. Buka tautannya.'],
    ['Mengubah berkas atau kode di komputer', 'Claude Code', 'Agen yang membaca, mengubah, dan menjalankan sesuatu di proyekmu.', 'Baca bab Claude Code sebelum memberinya tugas besar.'],
  ];
  bab({
    id: 'fitur', nama: 'Pilih fitur AI',
    html: () => pintu('Fitur yang tepat membuatmu berhenti mengulang penjelasan', 'Pilih yang ingin kamu lakukan.',
      `<div class="papan" style="margin-bottom:18px">${F.map((f, i) => `<button type="button" class="m" data-f="${i}">${f[0]}</button>`).join('')}</div><div class="kertas" id="f-h" aria-live="polite" style="min-height:170px"></div>`) + `
    <section class="pita"><h2>Perbedaannya sekilas</h2><table class="stack"><thead><tr><th>Fitur</th><th>Isinya</th><th>Dimuat</th><th>Bertahan</th></tr></thead><tbody>
      ${[['Prompt', 'Instruksi saat itu juga', 'Setiap pesan', 'Satu percakapan'], ['Project', 'Pengetahuan latar', 'Selalu, di dalam Project', 'Selama Project ada'], ['Skill', 'Cara mengerjakan', 'Saat relevan. Ringkasannya sekitar 100 token, isi lengkap di bawah 5.000 token', 'Di semua percakapan'], ['Konektor', 'Sambungan ke data dan alat', 'Tersedia terus', 'Selama tersambung'], ['Subagen', 'Pembantu dengan konteks sendiri', 'Saat dipanggil', 'Antar sesi']]
        .map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Isinya">${r[1]}</td><td data-l="Dimuat">${r[2]}</td><td data-l="Bertahan">${r[3]}</td></tr>`).join('')}</tbody></table>
      <p style="margin-top:18px">Cara mengingatnya: Project berkata “ini yang perlu kamu ketahui”, Skill berkata “begini cara mengerjakannya”.</p><p>${rujuk('skill', 'skill2')}</p></section>
    <section class="pita lembut"><h2>Dua templat untuk disalin</h2><div class="dua">
      ${kotakSalin(`Tentang usaha
Kedai Sore, kedai kopi dekat kampus di Bandung. Pelanggan utama mahasiswa.

Yang selalu berlaku
- Bahasa Indonesia santai, tanpa emoji
- Harga selalu ditulis Rp18.000, bukan 18K
- Jangan menjanjikan diskon atau stok

Dokumen di sini
- menu.pdf: harga terbaru, menang bila bertentangan dengan yang lain
- gaya.md: contoh caption yang kami suka

Bila informasinya tidak ada di dokumen, tanyakan. Jangan menebak.`, 'Instruksi Project')}
      ${kotakSalin(`---
name: laporan-mingguan
description: Menyusun laporan mingguan dari catatan mentah. Pakai saat diminta membuat laporan minggu ini atau rangkuman Jumat.
---

# Laporan mingguan

1. Baca catatan yang diberikan. Tanyakan bila tanggalnya tidak jelas.
2. Susun: keputusan yang dibutuhkan, hasil, hambatan, rencana.
3. Paling banyak 250 kata. Hasil ditulis dengan angka.

Sebelum selesai, pastikan setiap angka ada di catatan.
Lihat contoh.md untuk nada yang benar.`, 'SKILL.md')}
    </div><p style="margin-top:20px">Bagian <code>description</code> paling menentukan, karena dari situlah Claude tahu kapan Skill ini dipakai. Tidak ingin menulis sendiri? Setelah obrolan yang berhasil, katakan: “Jadikan cara kerja ini sebuah Skill.”</p></section>`,
    mulai(akar) {
      const lihat = i => {
        const [a, n, t, s] = F[i];
        akar.querySelector('#f-h').innerHTML = `<small>${a}</small><h2>${n}</h2><p>${t}</p><p><strong>Saran:</strong> ${s}</p>`;
        akar.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f == i));
      };
      akar.onclick = e => { const b = e.target.closest('[data-f]'); if (b) lihat(b.dataset.f); };
      lihat(1);
      return () => { akar.onclick = null; };
    },
  });
}
