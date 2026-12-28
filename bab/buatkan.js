{
  const LANGKAH = [
    ['Kritik sebelum dipakai', 'Kirim di obrolan yang sama setelah promptnya jadi.', `Baca prompt itu seolah kamu AI yang baru pertama kali melihatnya, tanpa tahu obrolan ini.
1. Bagian mana yang bisa diartikan dua cara? Tulis kedua artinya
2. Informasi apa yang harus kamu tebak?
3. Kalimat mana yang bisa dihapus tanpa mengubah hasil?
Lalu tulis versi akhirnya.`],
    ['Uji di obrolan baru', 'Buka obrolan baru, supaya AI tidak terbantu oleh percakapan tadi. Jalankan promptnya dua atau tiga kali dengan bahan nyata, lalu bawa hasilnya kembali.', `Ini hasil dari prompt tadi di obrolan baru:
<hasil>
(tempel)
</hasil>

Yang sudah tepat: (…)
Yang meleset: (…)

Ubah promptnya hanya untuk memperbaiki yang meleset. Jelaskan bagian yang kamu ubah.`],
    ['Adu beberapa versi', 'Untuk prompt yang akan dipakai ratusan kali.', `Tulis 3 versi prompt yang pendekatannya benar-benar berbeda, bukan hanya beda kata:
- A: aturan yang tegas
- B: mengandalkan 3 contoh
- C: sependek mungkin

Buat 5 kasus uji yang sama untuk ketiganya, termasuk satu yang aneh, dan syarat lulus untuk tiap kasus.
Jangan memilih pemenangnya. Saya yang akan mengujinya.`],
    ['Simpan', 'Setelah lolos uji.', `Prompt ini sudah berhasil. Siapkan untuk disimpan:
- nama yang mudah dicari
- kapan dipakai dan kapan tidak
- daftar yang harus saya siapkan
- contoh satu masukan dan hasil yang baik

Lalu sarankan: lebih cocok disimpan sebagai catatan, instruksi Project, atau Skill? Jelaskan alasannya.`],
  ];
  bab({
    id: 'buatkan', nama: 'Minta AI membuatnya',
    html: () => pintu('Tidak tahu cara menulis prompt? Suruh AI yang menulisnya', 'Pilih caranya, tulis kebutuhanmu dengan bahasa sehari-hari, lalu salin permintaannya ke AI mana pun.',
      `<div class="papan" style="margin-bottom:18px">${CARA_BUATKAN.map((c, i) => `<button type="button" class="m" data-c="${i}">${c.n}</button>`).join('')}</div>
       <div class="kertas"><p id="b2-k" aria-live="polite" style="margin-bottom:14px"></p><label for="b2-ide">Kebutuhanmu</label><textarea id="b2-ide" rows="4" style="margin-top:6px"></textarea></div>`) + `
    <section class="pita"><div class="dua">
      <div class="kotak baik"><strong>Kirim ini ke AI</strong><pre id="b2-hasil"></pre><button type="button" class="salin">Salin</button></div>
      <div style="display:grid;gap:18px">
        ${kotakClaude('b2-coba', 'Minta Claude sekarang')}
        <div id="b2-lanjut" hidden><label for="b2-jawab">Jawab pertanyaannya, atau minta perubahan</label><textarea id="b2-jawab" rows="4" style="margin-top:6px"></textarea><p class="kecil">Tulis di sini, lalu tekan tombol di atas sekali lagi.</p></div>
        <div><h2>Tiga kalimat yang paling menentukan</h2><ul><li><strong>“Jangan kerjakan tugasnya.”</strong> Tanpa ini AI sering langsung menulis captionnya, bukan promptnya.</li><li><strong>“Jangan mengarang data saya.”</strong> Yang belum ada ditandai (ISI: …), supaya kamu tahu apa yang harus dilengkapi.</li><li><strong>“Sebutkan anggapanmu.”</strong> Di situlah kamu menemukan salah paham sebelum menjadi hasil yang salah.</li></ul></div>
      </div></div></section>
    <section class="pita lembut"><h2>Contoh perjalanannya</h2><p>Contoh ini ditulis untuk kitab ini. Hasilmu akan berbeda.</p><div class="dua" style="margin-top:18px">
      <div style="display:grid;gap:14px">${kotak('Buatkan prompt untuk caption sambal ibu saya.', 'Kamu')}${kotak(`1. Siapa pembelinya? (contoh: anak kos, ibu rumah tangga)
2. Apa yang membuat sambal ini beda? (contoh: resep nenek, level pedas)
3. Di mana caption dipakai? (contoh: Instagram, WhatsApp)
4. Ada caption yang kamu suka? Tempel satu`, 'AI bertanya')}${kotak('1. Anak kos. 2. Cabai rawitnya digoreng dulu, tahan 2 minggu di kulkas. 3. Instagram. 4. “Nasi anget, telur dadar, udah. Bahagia itu murah.”', 'Kamu')}</div>
      ${kotakSalin(`Tulis 5 caption Instagram untuk sambal rumahan.

Pembeli: anak kos yang makan seadanya dan malas masak.
Fakta yang boleh dipakai: cabai rawit digoreng dulu, tahan 2 minggu di kulkas, harga (ISI: harga).

Tiru nada contoh ini, jangan kalimatnya:
“Nasi anget, telur dadar, udah. Bahagia itu murah.”

Tiap caption paling banyak 20 kata, menggambarkan satu momen makan yang spesifik, dan tidak memakai kata “promo”, “lezat”, atau tanda seru.
Akhiri satu di antaranya dengan cara memesan: (ISI: kontak).`, 'Prompt jadi')}</div></section>
    <section class="pita"><h2>Setelah promptnya jadi</h2>${LANGKAH.map(([n, t, p]) => `<div class="teknik"><div><h3>${n}</h3><p>${t}</p></div>${kotakSalin(p)}</div>`).join('')}</section>
    <section class="pita gelap"><h2>AI menyusun, kamu yang tahu isinya</h2><div class="dua"><div><h3>Serahkan ke AI</h3><ul><li>Susunan dan urutan prompt</li><li>Menemukan informasi yang kurang</li><li>Kasus uji dan variasi</li><li>Menerjemahkan gaya yang kamu suka menjadi aturan</li></ul></div><div><h3>Tetap dari kamu</h3><ul><li>Tujuan sebenarnya dan siapa pembacanya</li><li>Fakta, data, dan contoh asli</li><li>Seleramu tentang hasil yang bagus</li><li>Keputusan bahwa promptnya sudah lolos uji</li></ul></div></div></section>
    <section class="pita"><h2>Yang sering salah</h2><div class="petak">
      <div><h3>Promptnya kepanjangan</h3><p>AI cenderung menulis lengkap dan resmi. Minta versi separuhnya, lalu bandingkan hasil keduanya.</p></div>
      <div><h3>Hiasan yang tidak berguna</h3><p>Buang “kamu pakar kelas dunia” dan sejenisnya. Alasannya ada di bab Mitos prompt diuji.</p></div>
      <div><h3>Diuji di obrolan yang sama</h3><p>AI masih mengingat penjelasanmu, jadi promptnya terlihat lebih bagus daripada kenyataannya.</p></div>
      <div><h3>Dipakai untuk hal sepele</h3><p>Untuk pertanyaan sekali pakai, langsung tanyakan saja. Membuat prompt dulu hanya menambah token.</p></div></div>
      <h2 style="margin-top:44px">Apa kata sumbernya</h2><p>Dalam sebuah penelitian, model bahasa membuat banyak calon instruksi, mengujinya, lalu memilih yang terbaik. Hasilnya menyamai atau mengungguli instruksi buatan manusia pada sebagian besar dari 24 tugas. Angkanya berbeda antarversi makalah, dari 19 sampai 24 tugas. Kuncinya ada pada menguji dan memilih, bukan sekali minta langsung jadi.</p><p>OpenAI menyediakan pengoptimal prompt yang mencari instruksi bertentangan, format yang tidak jelas, dan contoh yang tidak cocok. Anthropic menyarankan meminta Claude menilai atau menambah contoh di dalam promptmu.</p><p>${rujuk('ape', 'optimal', 'praktik')}</p></section>`,

    mulai(akar) {
      const $ = s => akar.querySelector(s);
      let {c = 0, ide} = ambil('buatkan', {}), jawaban = '', riwayat = '', kiriman = '';
      const permintaan = () => CARA_BUATKAN[c].b($('#b2-ide').value.trim() || '(tulis kebutuhanmu)');
      const gambar = () => {
        $('#b2-k').textContent = CARA_BUATKAN[c].k;
        $('#b2-hasil').textContent = permintaan();
        akar.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === c));
        simpan('buatkan', {c, ide: $('#b2-ide').value});
      };
      const ulang = () => { jawaban = ''; $('#b2-lanjut').hidden = true; $('#b2-jawab').value = ''; };
      $('#b2-ide').value = ide ?? CARA_BUATKAN[c].c; gambar();
      $('#b2-ide').oninput = () => { ulang(); gambar(); };
      const lepas = pasangClaude($('#b2-coba'), () => {
        if (!$('#b2-ide').value.trim()) return {galat: 'Tulis kebutuhanmu dulu di kotak atas.'};
        const balas = $('#b2-jawab').value.trim();
        if (jawaban && !balas) return {galat: jawaban + '\n\n(Tulis jawabanmu di kotak bawah dulu.)'};
        /* Setiap kiriman berdiri sendiri, jadi percakapan sebelumnya ikut disertakan. */
        kiriman = jawaban ? `${riwayat}\n\n<balasanmu_sebelumnya>\n${jawaban}\n</balasanmu_sebelumnya>\n\n<balasan_saya>\n${balas}\n</balasan_saya>\n\nLanjutkan. Bila informasinya cukup, tulis promptnya sekarang.` : permintaan();
        return {teks: kiriman};
      }, teks => { jawaban = teks; riwayat = kiriman; $('#b2-jawab').value = ''; $('#b2-lanjut').hidden = false; });
      akar.onclick = e => {
        const b = e.target.closest('[data-c]'); if (!b) return;
        const contohLama = CARA_BUATKAN.some(x => x.c === $('#b2-ide').value.trim());
        c = +b.dataset.c;
        if (contohLama || !$('#b2-ide').value.trim()) $('#b2-ide').value = CARA_BUATKAN[c].c;
        ulang(); gambar();
      };
      return () => { lepas(); akar.onclick = null; };
    },
  });
}
