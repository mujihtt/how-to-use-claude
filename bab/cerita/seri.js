{
  const CONTOH_SERI = ['Bisakah warung Ibu bertahan sampai Lebaran?', [['Warungnya sepi sejak ada warung baru di seberang.', 'Siapa pemilik warung baru itu?'], ['Pemiliknya Rudi, dulu bekerja untuk Ibu.', 'Kenapa Rudi pergi?'], ['Rudi pergi karena upahnya tiga bulan terlambat.', 'Maukah Ibu meminta maaf?'], ['Ibu menyeberang jalan membawa amplop.', 'Apakah Rudi menerimanya?'], ['Amplopnya dikembalikan. Rudi hanya meminta resep sambal, dan mereka berjualan bersama.', '']]];
  const SAMBUNG = [['Keputusan', 'Ia sudah memegang gagang teleponnya.'], ['Kedatangan', 'Ada yang mengetuk. Bukan orang yang ditunggu.'], ['Temuan', 'Di balik foto itu ada tanggal. Bukan tanggal pernikahan mereka.'], ['Tenggat', 'Pengumumannya besok pukul sembilan.'], ['Ucapan', '“Kamu belum diberi tahu, ya?”'], ['Janji', '“Minggu depan kita coba yang kedua, dan kali ini aku yang mencicipi.”']];
  bab({
    id: 'cerita-seri', nama: 'Cerita bersambung',
    html: () => pintu('Jawab satu pertanyaan, buka satu lagi', 'Untuk konten berseri, utas, atau cerbung. Setiap episode memberi sesuatu, lalu menyisakan sesuatu.',
      `<div class="kertas"><p class="kecil">Pertanyaan besarnya</p><p style="font:600 21px/1.4 var(--judul)">${CONTOH_SERI[0]}</p><ol style="margin-top:14px">${CONTOH_SERI[1].map(([a, b]) => `<li>${a}${b ? `<br><strong>${b}</strong>` : ''}</li>`).join('')}</ol><p class="kecil" style="margin-top:12px">Contoh rekaan. Huruf tebal adalah pertanyaan yang ditinggalkan.</p></div>`) + `
    <section class="pita"><h2>Rencanakan lima episode</h2><label for="m-besar" style="margin-top:12px">Pertanyaan besar yang baru dijawab di episode terakhir</label><input type="text" id="m-besar" maxlength="200" autocomplete="off" placeholder="${CONTOH_SERI[0]}"><div>${CONTOH_SERI[1].map(([a, b], i) => `<div class="teknik"><div><h3>Episode ${i + 1}</h3><p class="kecil" id="m-c${i}"></p></div><div style="display:grid;gap:10px"><div><label for="m-a${i}">Yang terjawab</label><input type="text" id="m-a${i}" data-e="${i}" data-k="0" maxlength="240" autocomplete="off" placeholder="${a}"></div>${i < 4 ? `<div><label for="m-b${i}">Yang ditinggalkan</label><input type="text" id="m-b${i}" data-e="${i}" data-k="1" maxlength="240" autocomplete="off" placeholder="${b}"></div>` : ''}</div></div>`).join('')}</div><p id="m-nilai" aria-live="polite" style="margin-top:18px;font-weight:600"></p><div class="baris" style="margin-top:12px"><button type="button" class="t u" id="m-salin">Salin rencananya</button></div><p class="kecil" style="margin-top:10px">Tersimpan di browser ini saja.</p></section>
    <section class="pita lembut"><h2>Enam cara menutup episode</h2>${petakIsi(SAMBUNG)}</section>
    <section class="pita"><div class="dua"><div><h2>Menyisakan, bukan menipu</h2><ul><li>Pertanyaan yang ditinggalkan harus dijawab di episode berikutnya, bukan di episode kesepuluh.</li><li>Jangan memotong di tengah kalimat. Potong setelah sesuatu terjadi.</li><li>Kalau akhirnya “ternyata cuma kucing”, orang tidak akan percaya dua kali.</li><li>Jangan menjanjikan bagian kedua yang belum kamu buat.</li></ul></div><div><h2>Benarkah yang belum selesai lebih diingat?</h2><p>Banyak yang mengatakannya. Rangkuman penelitian tahun 2025 tidak menemukan bahwa tugas yang belum selesai lebih diingat. Yang terlihat adalah kecenderungan untuk kembali melanjutkannya.</p>${rujuk('serilanjut')}<p style="margin-top:12px">Penelitiannya tentang tugas, bukan tentang konten. Jadi bantu orang ingat: buka setiap episode dengan satu kalimat pengingat.</p></div></div></section>
    <section class="pita lembut"><h2>Mesin yang membuat seri berjalan</h2>${tabelIsi(['Mesin', 'Isinya', 'Contoh'], [['Satu tujuan', 'Setiap episode maju atau mundur selangkah', 'Memperbaiki motor tua sampai bisa dipakai mudik'], ['Satu tempat', 'Orangnya berganti, tempatnya tetap', 'Yang terjadi di bangku tunggu tukang cukur'], ['Satu pertanyaan', 'Setiap orang menjawab berbeda', '“Apa barang yang tidak bisa kamu buang?”'], ['Satu percobaan', 'Ada aturan dan ada catatan harian', 'Tiga puluh hari memasak dengan Rp20 ribu']])}</section>
    <section class="pita"><h2>Satu episode harus bisa berdiri sendiri</h2>${alirIsi([['Pengingat', 'Satu kalimat. “Kemarin Ibu tahu siapa pemilik warung itu.”'], ['Kejadian baru', 'Ada yang berubah di episode ini. Bukan hanya obrolan tentang yang akan datang.'], ['Jawaban', 'Pertanyaan kemarin dijawab sebelum pertanyaan baru dibuka.'], ['Sisa', 'Satu pertanyaan, satu saja.']])}<p style="margin-top:18px">Simpan tiga episode sebelum mengunggah yang pertama. Kalau kamu sakit atau sibuk, serinya tidak ikut berhenti.</p></section>
    <section class="pita lembut"><h2>Prompt: uji rencana seriku</h2>${kotakSalin(`Ini rencana lima episode ceritaku ([nyata / rekaan]):

<rencana>
(tempel rencanamu)
</rencana>

Aku tidak minta naskah. Periksa:
1. Apakah pertanyaan besarnya bisa dijawab terlalu cepat? Di episode berapa penonton akan menebaknya?
2. Episode mana yang tidak mengubah apa pun? Kalau dihapus, apakah ceritanya tetap utuh?
3. Pertanyaan mana yang ditinggalkan tetapi tidak pernah dijawab?
4. Kalau seseorang hanya menonton episode tiga, apa yang membuatnya bingung?
5. Kalau ceritanya nyata, jangan menyarankan kejadian tambahan`)}</section>
    <section class="pita gelap"><h2>Coba sekarang, 15 menit</h2><p>Pilih satu hal yang sedang kamu kerjakan dan belum tahu hasilnya. Itulah pertanyaan besarmu. Rencanakan tiga episode dulu, lalu susun naskahnya di <a href="#cerita-bengkel">Bengkel cerita</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {b: '', e: [], ...ambil('seri-cerita', {})}, isi = (i, k) => (d.e[i]?.[k] || '').trim();
      const nilai = () => {
        let lengkap = 0;
        for (let i = 0; i < 5; i++) { const a = isi(i, 0), b = i === 4 || isi(i, 1); if (a && b) lengkap++; $('#m-c' + i).textContent = a && !b ? 'Belum ada yang ditinggalkan.' : !a && i < 4 && isi(i, 1) ? 'Belum ada yang terjawab. Penonton pulang dengan tangan kosong.' : ''; }
        $('#m-nilai').textContent = !d.b.trim() ? 'Mulai dari pertanyaan besarnya.' : lengkap === 5 ? 'Kelima episode memberi dan menyisakan sesuatu. Sekarang baca ulang: apakah episode 5 menjawab pertanyaan besarnya?' : `${lengkap} dari 5 episode lengkap.`;
      };
      const teks = () => { const ada = d.b.trim() || d.e.some(x => x?.some(y => y?.trim())); const e = ada ? [0, 1, 2, 3, 4].map(i => [isi(i, 0) || '...', i < 4 ? isi(i, 1) || '...' : '']) : CONTOH_SERI[1]; return `Pertanyaan besar: ${ada ? d.b.trim() || '...' : CONTOH_SERI[0]}\n\n` + e.map(([a, b], i) => `Episode ${i + 1}\nTerjawab: ${a}${b ? `\nDitinggalkan: ${b}` : ''}`).join('\n\n'); };
      akar.oninput = e => { const t = e.target; if (t.id === 'm-besar') d.b = t.value; else if (t.dataset.e) { (d.e[+t.dataset.e] ||= ['', ''])[+t.dataset.k] = t.value; } else return; simpan('seri-cerita', d); nilai(); };
      akar.onclick = e => { if (e.target.id === 'm-salin') salinTeks(teks(), e.target); };
      $('#m-besar').value = d.b; akar.querySelectorAll('[data-e]').forEach(x => { x.value = d.e[+x.dataset.e]?.[+x.dataset.k] || ''; }); nilai();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
