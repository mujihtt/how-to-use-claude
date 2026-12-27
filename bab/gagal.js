{
  const KASUS = [
    {a: 'Denda US$5.000', n: 'Pengacara mengutip putusan yang tidak pernah ada', t: 'Dalam perkara Mata v. Avianca (2023), pengacara di New York menyerahkan dokumen berisi putusan karangan ChatGPT, lengkap dengan kutipan palsu. Hakim menilai mereka beriktikad buruk karena tetap mempertahankannya setelah dipertanyakan. Hakim juga menulis bahwa memakai AI yang andal sebagai alat bantu pada dasarnya tidak salah.', l: 'Setiap kutipan, pasal, dan tautan dibuka di sumber aslinya sebelum dipakai. Bertanya “ini asli?” kepada AI yang sama bukan pemeriksaan.', s: ['mata']},
    {a: 'CA$650,88', n: 'Chatbot maskapai memberi aturan yang salah', t: 'Chatbot Air Canada keliru menjelaskan tarif duka. Maskapai berdalih chatbot bertanggung jawab atas dirinya sendiri. Tribunal menolak dan memerintahkan maskapai membayar ganti rugi (2024).', l: 'Jawaban AI kepada pelanggan adalah janji perusahaanmu. Batasi pada dokumen resmi dan arahkan soal uang ke manusia.', s: ['aircanada']},
    {a: '11 → 2 menit', n: 'Cepat, tetapi mutunya turun', t: 'Klarna melaporkan asisten AI-nya menangani dua pertiga percakapan dan memangkas waktu penyelesaian. Setahun kemudian CEO-nya mengakui penekanan pada biaya menurunkan mutu, dan perusahaan kembali menambah agen manusia. Ia membantah bahwa Klarna mundur dari AI.', l: 'Ukur kepuasan dan masalah yang benar-benar tuntas, bukan kecepatan saja. Selalu sediakan jalan ke manusia.', s: ['klarna', 'klarna2']},
    {a: '±2 jam', n: 'Rapi di luar, kosong di dalam', t: 'Dalam survei terhadap 1.150 pekerja kantor di Amerika, 40% menerima “workslop” dalam sebulan terakhir: hasil AI yang tampak rapi, tetapi tidak berisi. Membereskan satu kejadian memakan hampir dua jam.', l: 'Jangan memindahkan pekerjaanmu ke penerima. Baca, potong, dan tambahkan penilaianmu sebelum mengirim.', s: ['slop']},
  ];
  bab({
    id: 'gagal', nama: 'Kegagalan mahal',
    html: () => pintu('Empat kegagalan nyata dan cara agar kamu tidak mengulanginya', 'Tidak satu pun terjadi karena promptnya kurang canggih. Semuanya karena hasil AI dipakai tanpa diperiksa atau diukur dengan ukuran yang salah.',
      `<div class="dua" style="gap:14px">${KASUS.map((k, i) => `<div class="kertas" style="${i === 0 ? 'background:var(--kuning);color:#2a0d24' : ''}"><span class="angka" style="font-size:clamp(26px,3vw,36px)">${k.a}</span><p style="margin-top:8px">${k.n}</p></div>`).join('')}</div>`) + `
    <section class="pita">${KASUS.map(k => `<div class="temuan"><h2>${k.n}</h2><div><p>${k.t}</p>${rujuk(...k.s)}</div><p><strong>Pencegahnya:</strong> ${k.l}</p></div>`).join('')}</section>
    <section class="pita lembut"><h2>Prompt pemeriksa sebelum dikirim</h2><div class="dua">
      ${kotakSalin(`<draf>
(tempel hasil akhir)
</draf>

<bahan>
(tempel sumber yang dipakai)
</bahan>

Periksa draf sebagai pembaca yang skeptis. Buat tabel:
klaim | kalimat pendukung di bahan | status

Status hanya boleh: didukung, bertentangan, atau tidak ada di bahan.
Setelah tabel, sebutkan bagian draf yang terdengar rapi tetapi tidak memberi informasi. Jangan memperbaiki apa pun dulu.`)}
      <div><h3>Uji satu menit untuk pengirim</h3><ul><li>Bisakah saya menjelaskan setiap bagian tanpa membuka AI?</li><li>Apakah penerima tahu harus melakukan apa?</li><li>Adakah paragraf yang bisa dihapus tanpa kehilangan apa pun?</li><li>Apakah saya mau bertanggung jawab atas angka di dalamnya?</li></ul><p>Kalau satu saja jawabannya mengganggu, hasilnya belum siap dikirim.</p></div></div></section>`,
  });
}
