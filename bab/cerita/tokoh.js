{
  const UJI = [['rugi', 'Ia bisa kehilangan sesuatu'], ['ingin', 'Ia menginginkan sesuatu yang jelas'], ['pilih', 'Ia bisa memilih, bukan hanya mengalami'], ['tabrak', 'Ada dua sifatnya yang bertabrakan'], ['tahu', 'Aku penasaran apa yang akan ia lakukan']];
  const nilai = c => UJI.filter(([k]) => c[k]).length;
  const putusan = calon => {
    const x = calon.map((c, i) => ({n: (c.n || '').trim() || `Calon ${i + 1}`, v: nilai(c), c})), top = Math.max(...x.map(y => y.v)), juara = x.filter(y => y.v === top);
    if (!top) return ['Belum ada yang ditandai', 'Tulis dua atau tiga calon, lalu jawab dengan jujur.'];
    const kurang = UJI.filter(([k]) => !juara[0].c[k]).map(([, t]) => t.toLowerCase());
    if (juara.length > 1) return [`${juara.map(y => y.n).join(' dan ')} sama kuat`, 'Tulis tiga kalimat pembuka untuk masing-masing. Pilih yang membuatmu ingin menulis kalimat keempat.'];
    return [`Coba mulai dari ${juara[0].n}`, kurang.length ? `Yang masih perlu kamu cari: ${kurang.join('; ')}.` : 'Kelimanya terpenuhi. Calon lain bisa menjadi penghalang atau cerminnya.'];
  };
  bab({
    id: 'cerita-tokoh', nama: 'Memilih tokoh cerita',
    html: () => pintu('Ganti tokohnya, dan ceritanya ikut berganti', 'Bioskop tua di kota kecil akan dijual besok pagi. Siapa yang kamu ikuti malam ini?',
      `<div class="kertas">${barisPilih('p', CALON_TOKOH.map(r => r[0]), 'Calon tokoh utama')}<div id="o-isi" aria-live="polite" style="margin-top:18px;min-height:330px"></div></div>`) + `
    <section class="pita"><h2>Audisi untuk ceritamu</h2><p>Jangan memakai orang pertama yang muncul di kepala. Tulis tiga calon untuk cerita yang sama, lalu tandai yang benar.</p><div class="petak tiga" style="margin-top:20px">${[0, 1, 2].map(i => `<fieldset style="border:0;padding:0;margin:0;min-width:0"><label for="o-n${i}">Calon ${i + 1}</label><input type="text" id="o-n${i}" data-c="${i}" data-k="n" maxlength="80" autocomplete="off" placeholder="${['Bidan yang takut air', 'Suami pasiennya', 'Pemilik perahu'][i]}">${UJI.map(([k, t]) => `<label style="display:flex;gap:10px;align-items:center;font-weight:400;min-height:44px;margin-top:4px"><input type="checkbox" data-c="${i}" data-k="${k}" style="width:22px;height:22px;flex:none;accent-color:#d94838"><span>${t}</span></label>`).join('')}</fieldset>`).join('')}</div>
      <div class="kotak baik" aria-live="polite" style="margin-top:22px"><h3 id="o-juara" style="font-size:24px"></h3><p id="o-ket" style="margin-top:8px"></p></div><p class="kecil" style="margin-top:14px">Tersimpan di browser ini saja. Lima syaratnya pegangan penyusun, bukan rumus.</p></section>
    <section class="pita lembut"><h2>Siapa lagi yang perlu masuk?</h2>${tabelIsi(['Peran', 'Tugasnya di cerita', 'Uji dengan pertanyaan ini'], PERAN_TOKOH)}<p style="margin-top:20px">Hapus satu tokoh, lalu ceritakan ulang dalam tiga kalimat. Kalau tidak ada yang rusak, ia belum dibutuhkan. Untuk cerita pendek, mulailah dengan dua atau tiga orang.</p></section>
    <section class="pita"><div class="dua"><div><h2>Tokoh bulat dan tokoh pipih</h2><p>Novelis E. M. Forster membedakan dua jenis tokoh. Tokoh <strong>pipih</strong> dibangun dari satu gagasan atau sifat. Tokoh <strong>bulat</strong> bisa mengejutkan kita, dan kejutannya tetap terasa masuk akal.</p><p style="margin-top:12px">Pipih bukan berarti gagal. Cerita yang rumit sering membutuhkan keduanya.</p>${rujuk('tokohpipih')}</div><div style="display:grid;gap:14px">${kotak('Bu Lurah selalu menawar. Harga cabai, ongkos tambal ban, sampai jumlah doa di pengajian.', 'Pipih: lucu dan langsung dikenali')}<div class="kotak" style="background:var(--kuning);color:#2a0d24"><strong>Bulat: mengejutkan, tetapi masuk akal</strong><pre>Bu Lurah selalu menawar. Hari itu, di toko peti jenazah, ia membayar harga pertama yang disebut.</pre></div></div></div></section>
    <section class="pita lembut"><h2>Dari sifat menjadi tokoh</h2>${alirIsi([['Ambil satu sifat', 'Misalnya: tidak enakan.'], ['Cari sejarahnya', 'Dulu, setiap kali menolak, ia ditinggalkan.'], ['Beri lawannya', 'Ia tidak enakan, tetapi sangat perhitungan.'], ['Taruh di tempat yang salah', 'Ia harus menagih utang sahabatnya.'], ['Paksa memilih', 'Uangnya untuk biaya sekolah anak. Bayarannya hari ini.']])}<p style="margin-top:20px">Butuh bahan? Ada dua puluh sifat lengkap dengan yang terlihat dari luar di <a href="#sifat-manusia">Sifat dan karakter manusia</a>.</p></section>
    <section class="pita"><h2>Belajar dari sastra Indonesia</h2><div class="petak tiga">${CONTOH_TOKOH.map(([k, s, p]) => `<div><h3>${k}</h3><p>${s}</p><p style="margin-top:10px"><strong>Yang bisa ditiru:</strong> ${p}</p></div>`).join('')}</div><p class="kecil" style="margin-top:20px">Ringkasannya sengaja pendek dan sebagian membuka isi cerita. Bacalah karya aslinya.</p></section>
    <section class="pita lembut"><h2>Pilihan yang sering melemahkan cerita</h2>${tabelIsi(['Yang terjadi', 'Akibatnya', 'Coba ini'], [['Tokohnya sempurna', 'Tidak ada yang perlu dikhawatirkan', 'Beri satu kesalahan yang ia sembunyikan'], ['Penjahatnya jahat saja', 'Pembaca sudah tahu akhirnya', 'Tulis satu halaman dari sudutnya, sampai ia terdengar benar'], ['Sifat ditempel dari suku, agama, atau pekerjaan', 'Tokohnya menjadi stereotip', 'Cari satu hal yang hanya dimiliki orang ini'], ['Dua tokoh terdengar sama', 'Pembaca tertukar', 'Gabungkan, atau bedakan keinginan dan <a href="#cerita-dialog">cara bicaranya</a>'], ['Tokohnya jelas orang yang kamu kenal', 'Ia bisa terluka atau dipermalukan', 'Ubah pekerjaan, ciri, dan kejadian kuncinya. Gabungkan beberapa orang']])}</section>
    <section class="pita"><h2>Prompt: uji calon tokohku</h2>${kotakSalin(`Aku yang memilih dan menulis tokohnya. Tugasmu menguji.

Premis: [satu kalimat].
Calon A: [siapa, apa yang ia inginkan, apa yang bisa hilang].
Calon B: [siapa, apa yang ia inginkan, apa yang bisa hilang].

1. Untuk setiap calon, sebutkan cerita ini akan menjadi tentang apa
2. Siapa yang pilihannya paling mahal? Kutip kata-kataku sebagai alasan
3. Tunjukkan bagian yang terasa stereotip atau terlalu sempurna
4. Ajukan lima pertanyaan tentang calon yang kupilih. Tunggu jawabanku satu per satu
5. Jangan mengarang masa lalunya, dan jangan menulis ceritanya untukku`)}</section>
    <section class="pita gelap"><h2>Lanjutkan malam ini</h2><p>Setelah tokohnya terpilih, tentukan <a href="#cerita-sudut">mata siapa yang menceritakannya</a>, lalu beri ia <a href="#cerita-konflik">pilihan yang mahal</a>.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), d = {p: 0, c: [{}, {}, {}], ...ambil('cerita-tokoh', {})};
      const catat = () => simpan('cerita-tokoh', d);
      const contoh = () => {
        const [, n, taruhan, tentang, buka, catatan] = CALON_TOKOH[d.p] || CALON_TOKOH[0];
        $('#o-isi').innerHTML = `<h2 style="margin:0 0 8px">${n}</h2><p>${taruhan}</p><p style="font:600 20px/1.5 var(--judul);margin-top:16px">“${buka}”</p><p style="margin-top:16px"><strong>${tentang}.</strong> ${catatan}</p>`;
        tandaiPilih(akar, 'p', d.p);
      };
      const audisi = () => { const [a, b] = putusan(d.c); $('#o-juara').textContent = a; $('#o-ket').textContent = b; };
      akar.oninput = e => { const {c, k} = e.target.dataset; if (c) { d.c[c][k] = k === 'n' ? e.target.value : e.target.checked; catat(); audisi(); } };
      akar.onclick = e => { const p = e.target.dataset.p; if (p) { d.p = +p; catat(); contoh(); } };
      akar.querySelectorAll('[data-c]').forEach(x => { const v = d.c[x.dataset.c][x.dataset.k]; if (x.dataset.k === 'n') x.value = v || ''; else x.checked = !!v; });
      contoh(); audisi();
      return () => { akar.oninput = akar.onclick = null; };
    },
  });
}
