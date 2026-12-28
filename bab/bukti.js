{
  const TRIK = [
    {n: 'Mengancam AI atau menjanjikan uang', v: 'tidak', h: 'Tidak terbukti', t: 'Pada lima model, ancaman dan iming-iming tidak menaikkan akurasi secara berarti. Untuk soal tertentu hasilnya bisa naik 36 poin atau turun 28 poin, dan arahnya tidak bisa ditebak.', l: 'Pakai tenaganya untuk menulis konteks.', s: ['w3']},
    {n: 'Berkata sopan', v: '', h: 'Tergantung soalnya', t: 'Pada 198 soal yang masing-masing diuji 100 kali, “tolong” dibanding nada memerintah bisa menggeser akurasi satu soal sampai 60 poin. Secara keseluruhan, pengaruhnya saling meniadakan.', l: 'Sopanlah karena itu kebiasaan baik, bukan karena mengharapkan akurasi.', s: ['w1']},
    {n: '“Kamu pakar kelas dunia”', v: 'tidak', h: 'Tidak konsisten untuk akurasi', t: 'Peran pakar tidak memberi manfaat yang konsisten pada soal sulit. Peran yang salah bidang kadang malah menurunkan hasil.', l: 'Peran tetap berguna untuk nada dan sudut pandang. Untuk ketepatan, beri bahan dan instruksi khusus.', s: ['w4']},
    {n: '“Pikirkan langkah demi langkah”', v: '', h: 'Makin kecil manfaatnya', t: 'Pada model bernalar, tambahannya tipis: sekitar 2,9% untuk o3-mini dan 3,1% untuk o4-mini, sedangkan Gemini Flash 2.5 turun 3,3%. Model tanpa mode bernalar masih lebih terbantu, dengan jawaban yang lebih lama.', l: 'Kalau AI-mu punya mode berpikir, aktifkan mode itu dan lewati mantranya.', s: ['w2', 'openai']},
    {n: 'Pertanyaan ditaruh setelah dokumen', v: 'ya', h: 'Didukung', t: 'Anthropic mencatat peningkatan mutu sampai 30% dalam pengujian. Google memberi saran yang sama untuk bahan panjang.', l: 'Dokumen dulu, pertanyaan di baris terakhir.', s: ['praktik', 'gemini']},
    {n: 'Memberi contoh', v: 'ya', h: 'Didukung', t: 'Anthropic menyarankan 3 sampai 5 contoh. Google juga menganjurkannya, dengan peringatan bahwa terlalu banyak contoh membuat hasil terlalu meniru. OpenAI menyarankan model bernalar dicoba tanpa contoh lebih dulu.', l: 'Coba tanpa contoh. Bila format atau nadanya meleset, tambahkan contoh.', s: ['praktik', 'gemini', 'openai']},
    {n: 'Menempelkan sebanyak mungkin bahan', v: 'tidak', h: 'Merugikan', t: 'Informasi di tengah teks panjang lebih sering terlewat daripada yang di awal atau akhir. Uji pada 18 model juga menemukan keandalan menurun ketika masukan memanjang, bahkan untuk tugas sederhana.', l: 'Pilih bagian yang relevan. Minta kutipannya dulu sebelum kesimpulan.', s: ['tengah', 'chroma']},
  ];
  bab({
    id: 'bukti', nama: 'Mitos prompt diuji',
    html: () => pintu('Trik prompt mana yang memang terbukti?', 'Tebak dulu. Tekan satu trik untuk melihat hasil pengujiannya.',
      `<div class="papan" style="margin-bottom:18px">${TRIK.map((t, i) => `<button type="button" class="m" data-i="${i}">${t.n}</button>`).join('')}</div><div class="kertas" id="v" aria-live="polite" style="min-height:190px"></div>`) + `
    <section class="pita"><h2>Semua temuannya</h2>
      ${TRIK.map(t => `<div class="temuan"><div><span class="vonis ${t.v}">${t.h}</span><h3>${t.n}</h3></div><div><p>${t.t}</p>${rujuk(...t.s)}</div><p><strong>Lakukan:</strong> ${t.l}</p></div>`).join('')}
      <p class="kecil">Laporan Wharton menguji soal pilihan ganda tingkat lanjut pada model tahun 2025. Hasilnya belum tentu sama untuk menulis, merancang, atau model yang lebih baru.</p>
    </section>
    <section class="pita lembut"><h2>Tiga pembuat AI, satu benang merah</h2>
      <table class="stack"><thead><tr><th>Topik</th><th>Anthropic (Claude)</th><th>OpenAI (GPT)</th><th>Google (Gemini)</th></tr></thead><tbody>
      ${[['Kejelasan', 'Jelas dan langsung. Bayangkan karyawan baru yang cerdas', 'Instruksi singkat dan jelas, dengan syarat hasil yang spesifik', 'Bahasa wajar, seperti bicara kepada orang'],
         ['Kerangka', 'Konteks, contoh, struktur, peran', 'Tujuan jelas, batasan kuat, bentuk keluaran tegas', 'Persona, tugas, konteks, format'],
         ['Contoh', '3 sampai 5, beragam', 'Coba tanpa contoh dulu pada model bernalar', 'Sertakan, jangan berlebihan'],
         ['Pemisah', 'Tag XML', 'Tag atau judul Markdown (dari sumber sekunder)', 'Tag XML atau judul Markdown, pilih satu'],
         ['Bahan panjang', 'Dokumen di atas, pertanyaan di akhir', 'Bagian tetap dulu, bagian yang berubah di akhir', 'Konteks dulu, pertanyaan di akhir']]
        .map(r => `<tr><td><strong>${r[0]}</strong></td><td data-l="Anthropic">${r[1]}</td><td data-l="OpenAI">${r[2]}</td><td data-l="Google">${r[3]}</td></tr>`).join('')}</tbody></table>
      <p style="margin-top:18px">${rujuk('praktik', 'openai', 'gemini', 'workspace')}</p>
    </section>
    <section class="pita gelap"><h2>Jangan menghafal teknik</h2><p>Sebuah survei akademik mendata 58 teknik prompting berbasis teks. Kamu tidak perlu semuanya. Jelaskan tujuan, beri bahan yang tepat, tentukan bentuk hasil, lalu uji. Sisanya dipakai hanya bila hasil ujimu menuntutnya.</p><p>${rujuk('survei')}</p></section>`,
    mulai(akar) {
      const lihat = i => {
        const t = TRIK[i];
        akar.querySelector('#v').innerHTML = `<span class="vonis ${t.v}">${t.h}</span><h3>${t.n}</h3><p>${t.t}</p><p><strong>Lakukan:</strong> ${t.l}</p>`;
        akar.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-pressed', b.dataset.i == i));
      };
      akar.onclick = e => { const b = e.target.closest('[data-i]'); if (b) lihat(b.dataset.i); };
      lihat(0);
      return () => { akar.onclick = null; };
    },
  });
}
