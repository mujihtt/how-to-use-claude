{
  const ANAK = [
    ['Rekam 20 detik, lalu hapus', 'Ceritakan apa yang kamu makan hari ini. Tidak perlu didengarkan.'],
    ['Rekam 60 detik, dengarkan sekali', 'Suaramu terdengar aneh karena biasanya kamu mendengarnya dari dalam kepala. Cari satu bagian yang jelas.'],
    ['Kirim pesan suara ke orang dekat', 'Paling lama 30 detik. Pilih orang yang biasanya ramah.'],
    ['Ceritakan harimu ke orang rumah', 'Satu kejadian saja, bukan seluruh hari. Kalau tinggal sendiri, telepon seseorang.'],
    ['Ceritakan ke satu teman, tatap muka', 'Pakai cerita empat kalimat. Tutup dengan “kamu pernah begitu?”'],
    ['Bercerita ke orang yang baru dikenal', 'Rekan baru, tetangga, atau teman seperjalanan. Satu kalimat dulu, lihat apakah ia ingin tahu.'],
    ['Bercerita ke tiga atau empat orang', 'Di meja makan atau tongkrongan. Mulai saat ada jeda dan topiknya nyambung.'],
    ['Ceritakan saat kamu salah', 'Kesalahan kecil yang sudah selesai dan bisa kamu tertawakan. Bukan luka yang masih baru.'],
    ['Buka pertemuan dengan satu cerita', 'Rapat, arisan, atau kelas. Tiga puluh detik, lalu langsung ke pokok acaranya.'],
    ['Bercerita di depan sepuluh orang', 'Sambutan, presentasi, atau panggung terbuka. Pakai cerita yang sudah pernah kamu ceritakan tiga kali.'],
  ];
  const SARAN = n => n <= 4 ? 'Cukup ringan. Coba anak tangga berikutnya.' : n <= 7 ? 'Masih terasa berat. Ulangi anak tangga yang sama dengan cerita yang sama.' : 'Berat sekali. Turun satu anak tangga, atau pilih pendengar yang lebih dekat. Mundur termasuk latihan.';
  const koma = n => (Math.round(n * 10) / 10).toLocaleString('id-ID');
  bab({
    id: 'cerita-tangga', nama: 'Tangga keberanian',
    html: () => pintu('Naik satu anak tangga, bukan langsung ke panggung', 'Sebelum mencoba, tebak seberapa berat rasanya. Sesudahnya, catat yang benar-benar terjadi.',
      `<div class="kertas"><p class="kecil" id="g-ke"></p><h2 id="g-judul" tabindex="-1" style="margin:4px 0 8px"></h2><p id="g-tugas"></p>
        <div id="g-sebelum" style="margin-top:16px"><label for="g-takut">Seberapa takut kamu? <output id="g-t"></output></label><input type="range" id="g-takut" min="0" max="10" step="1"><label for="g-kira" style="margin-top:10px">Apa yang kamu kira akan terjadi?</label><input type="text" id="g-kira" maxlength="200" autocomplete="off" placeholder="Dia akan melihat ponselnya"><div class="baris" style="margin-top:14px"><button type="button" class="t u" id="g-siap">Simpan, aku akan mencoba</button></div></div>
        <div id="g-sesudah" hidden style="margin-top:16px"><p class="kecil" id="g-ingat" style="overflow-wrap:anywhere"></p><label for="g-nyata" style="margin-top:10px">Ternyata seberapa berat? <output id="g-n"></output></label><input type="range" id="g-nyata" min="0" max="10" step="1"><label for="g-jadi" style="margin-top:10px">Apa yang benar-benar terjadi?</label><input type="text" id="g-jadi" maxlength="200" autocomplete="off" placeholder="Dia tertawa, lalu bercerita juga"><div class="baris" style="margin-top:14px"><button type="button" class="t u" id="g-catat">Sudah kucoba, catat</button><button type="button" class="t" id="g-batal">Belum jadi</button></div></div></div>`) + `
    <section class="pita"><h2>Sepuluh anak tangga</h2><p>Mulai dari yang membuatmu sedikit gugup, bukan yang membuatmu ingin kabur. Boleh melompat, mengulang, atau turun.</p><div class="petak" style="margin-top:20px;gap:10px 28px">${ANAK.map(([n], i) => `<button type="button" class="t" data-g="${i}" style="text-align:left;width:100%"><span>${i + 1}. ${n}</span></button>`).join('')}</div></section>
    <section class="pita lembut"><h2 id="g-ringkas" aria-live="polite"></h2><p id="g-saran"></p><div id="g-daftar"></div><p class="kecil" style="margin-top:16px">Catatanmu tersimpan di browser ini saja.</p></section>
    <section class="pita"><div class="dua"><div><h2>Kenapa menebak dulu?</h2><p>Rasa takut membuat ramalan, lalu ramalannya jarang diperiksa. Dengan mencatat keduanya, kamu bisa melihat sendiri apakah ramalanmu tepat. Kalau tepat, kamu tahu bagian mana yang perlu disiapkan.</p><p style="margin-top:12px">Mendekati hal yang ditakuti sedikit demi sedikit adalah cara yang lazim dalam terapi rasa takut. Urutan sepuluh langkah ini dan batas angkanya buatan penyusun, belum diuji.</p>${rujuk('beranitakut')}</div>
      <div><h2>Aturan yang membuatnya berjalan</h2><ul><li>Satu anak tangga paling banyak sehari.</li><li>Pakai cerita yang sama tiga kali sebelum menggantinya.</li><li>Yang dihitung adalah mencoba, bukan reaksi orang.</li><li>Kalau batal, tidak perlu dibayar dua kali besok.</li></ul></div></div></section>
    <section class="pita gelap"><h2>Latihan dengan AI sebelum ke orang</h2><p style="margin-bottom:18px">Pakai ini di antara anak tangga kedua dan ketiga. Setelah itu, pindah ke orang. AI tidak bisa bosan, jadi ia tidak bisa mengajarimu membaca wajah.</p>${kotakSalin(`Jadilah temanku yang ramah dan sedang santai. Aku pemula dan sedang melatih keberanian bercerita. Aku akan bercerita pendek, seperti sedang mengobrol.

Ronde 1: tanggapi dengan hangat dan jujur, satu atau dua kalimat, lalu ajukan satu pertanyaan tentang ceritaku.
Ronde 2: aku mengulang cerita yang sama. Kali ini tanggapi datar, seperti orang yang sedang sibuk. Jangan kasar.
Ronde 3: aku mengulang sekali lagi. Potong ceritaku di tengah dengan satu komentar, lalu biarkan aku melanjutkan.

Setelah ketiganya, keluar dari peran:
- Kutip satu kalimatku yang paling jelas
- Sebutkan apa yang kulakukan saat dipotong
- Beri satu saran kecil. Satu saja

Jangan memberi nilai angka. Mulai dengan: “Eh, gimana harimu?”`)}</section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {catat: [], coba: null, ...ambil('tangga-berani', {})};
      const sudah = k => d.catat.some(c => c.k === k), awal = ANAK.findIndex((_, k) => !sudah(k));
      let i = d.coba ? d.coba.k : Math.max(0, awal);
      const daftar = () => {
        const n = d.catat.length, rata = k => d.catat.reduce((a, c) => a + c[k], 0) / n;
        $('#g-ringkas').textContent = n ? `Takutnya ${koma(rata('takut'))}, ternyata ${koma(rata('nyata'))}` : 'Belum ada catatan';
        $('#g-saran').textContent = n ? `Rata-rata dari ${n} percobaan, skala 0 sampai 10. ${SARAN(d.catat[n - 1].nyata)}` : 'Setelah percobaan pertama, perbandingan antara tebakan dan kenyataan muncul di sini.';
        $('#g-daftar').innerHTML = d.catat.map((c, x) => `<div class="temuan"><div><h3>${ANAK[c.k][0]}</h3><p>Takut ${c.takut}, ternyata ${c.nyata}</p></div><p style="overflow-wrap:anywhere"><strong>Kukira:</strong> ${esc(c.kira || 'tidak dicatat')}</p><div><p style="overflow-wrap:anywhere"><strong>Ternyata:</strong> ${esc(c.jadi || 'tidak dicatat')}</p><button type="button" class="t" data-hapus="${x}" style="margin-top:8px;padding:6px 12px" aria-label="Hapus catatan ${x + 1}">Hapus</button></div></div>`).reverse().join('');
        akar.querySelectorAll('[data-g]').forEach(b => { const k = +b.dataset.g; b.setAttribute('aria-pressed', sudah(k)); b.setAttribute('aria-label', `${k + 1}. ${ANAK[k][0]}${sudah(k) ? ', sudah dicoba' : ''}`); b.style.outline = k === i ? '3px solid var(--ink)' : ''; b.style.outlineOffset = '2px'; });
      };
      const gambar = () => {
        const c = d.coba && d.coba.k === i ? d.coba : null;
        $('#g-ke').textContent = `Anak tangga ${i + 1} dari ${ANAK.length}`; $('#g-judul').textContent = ANAK[i][0]; $('#g-tugas').textContent = ANAK[i][1];
        $('#g-sebelum').hidden = !!c; $('#g-sesudah').hidden = !c;
        if (c) $('#g-ingat').textContent = `Tebakanmu: ${c.takut} dari 10. ${c.kira}`;
        $('#g-takut').value = $('#g-nyata').value = 5; $('#g-kira').value = $('#g-jadi').value = ''; $('#g-t').textContent = $('#g-n').textContent = 5; daftar();
      };
      const pindah = k => { i = k; gambar(); $('#g-judul').focus({preventScroll: true}); $('#g-judul').scrollIntoView({block: 'center'}); };
      akar.oninput = e => { if (e.target.id === 'g-takut') $('#g-t').textContent = e.target.value; if (e.target.id === 'g-nyata') $('#g-n').textContent = e.target.value; };
      akar.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.g) pindah(+b.dataset.g);
        if (b.id === 'g-siap') { d.coba = {k: i, takut: +$('#g-takut').value, kira: $('#g-kira').value.trim()}; simpan('tangga-berani', d); gambar(); }
        if (b.id === 'g-batal') { d.coba = null; simpan('tangga-berani', d); gambar(); }
        if (b.id === 'g-catat') { d.catat.push({...d.coba, nyata: +$('#g-nyata').value, jadi: $('#g-jadi').value.trim()}); d.coba = null; simpan('tangga-berani', d); gambar(); $('#g-ringkas').scrollIntoView({block: 'center'}); }
        if (b.dataset.hapus) { d.catat.splice(+b.dataset.hapus, 1); simpan('tangga-berani', d); daftar(); }
      };
      gambar();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
