{
  /* [kekhawatiran, yang biasanya terjadi, yang bisa dilakukan, kalimat] */
  const TAKUT = [
    ['Suaraku gemetar', 'Kamu mendengarnya dari dalam, jadi terasa lebih keras. Pendengar sibuk mengikuti ceritanya.', 'Pelankan kalimat pertama, dan buang napas sebelum mulai.', '“Aku agak gugup, tapi ini harus kuceritakan.”'],
    ['Hidupku biasa saja', 'Orang menikmati cerita yang mirip hidup mereka. Salah kirim pesan lebih mudah dibayangkan daripada naik gunung di luar negeri.', 'Cari satu hal kecil yang tidak berjalan sesuai rencana.', '“Tadi ada kejadian sepele, tapi masih kupikirkan.”'],
    ['Nanti lupa di tengah', 'Hanya kamu yang tahu urutan aslinya. Bagian yang terlewat tidak akan dicari orang.', 'Hafalkan kalimat pertama dan terakhir saja. Di tengah, cukup ingat tiga kata.', '“Sebentar, ada yang terlewat.”'],
    ['Tidak ada yang tertawa', 'Cerita yang tidak lucu tetap cerita. Yang canggung biasanya janji “ini lucu banget” di awal.', 'Jangan menjanjikan apa pun. Kalau tidak ada yang tertawa, lanjutkan ke kalimat berikutnya.', '“Waktu itu rasanya lucu. Sekarang aku malah kasihan sama diriku.”'],
    ['Aku dianggap cari perhatian', 'Yang melelahkan adalah orang yang tidak berhenti. Satu menit, lalu bertanya balik, terasa seperti obrolan.', 'Tutup dengan pertanyaan untuk mereka.', '“Kamu pernah begitu juga?”'],
    ['Ceritaku dipotong orang', 'Kadang orang memotong karena ceritamu mengingatkannya pada sesuatu. Kadang memang tidak sopan. Keduanya bukan nilai untuk ceritamu.', 'Biarkan ia selesai. Kalau masih ada yang bertanya, lanjutkan. Kalau tidak, simpan untuk lain waktu.', '“Nah, lanjut yang tadi, ya. Pintunya belum kubuka.”'],
  ];
  const PENELITIAN = [
    ['Lebih disukai', 'Dalam lima penelitian, orang yang baru berkenalan dan mengobrol menaksir terlalu rendah seberapa besar lawan bicaranya menyukai mereka.', 'Penilaianmu sesudah mengobrol cenderung terlalu keras. Penelitiannya tentang obrolan, bukan pidato.', ['beranisuka']],
    ['Tidak sejelas itu', 'Di kelas berbicara di depan umum, pembicara menilai dirinya lebih gugup daripada penilaian penonton.', 'Gugupmu mungkin tidak terlihat sebesar rasanya. Namun mengetahui hal ini belum tentu memperbaiki penampilan. Satu tesis yang mengujinya tidak menemukan hasil yang sama dengan penelitian sebelumnya.', ['beranigugup', 'beranitesis']],
    ['30 percobaan', 'Rangkuman 30 percobaan dengan 1.355 orang menemukan bahwa bantuan psikologis mengurangi takut berbicara di depan umum. Efeknya 0,74, tergolong sedang sampai besar.', 'Rasa takut ini bisa berkurang. Yang diuji adalah program terarah, bukan membaca kitab ini.', ['beranitakut']],
    ['Pendengar ramah', '73 orang berlatih presentasi di dunia maya. Yang ditonton penonton ramah dinilai pengajarnya lebih percaya diri saat presentasi sungguhan, dibanding yang ditonton penonton tidak ramah.', 'Pilih pendengar pertamamu dengan sengaja. Jangan mulai dari orang yang suka mengejek.', ['beraniramah']],
    ['Sedikit saja', 'Nasihat populer menyuruhmu berkata “aku bersemangat” sebelum tampil. Saat diuji ulang pada 2025, orang merasa lebih bersemangat, tetapi tidak berkurang cemasnya. Penilai juga tidak melihat penampilan yang lebih baik.', 'Boleh dicoba karena gratis. Jangan kecewa kalau tidak terasa.', ['beranisemangat']],
  ];
  bab({
    id: 'cerita-berani', nama: 'Berani bercerita',
    html: () => pintu('Kamu boleh gugup dan tetap bercerita', 'Percaya diri biasanya datang sesudah mencoba, bukan sebelumnya. Pilih yang paling kamu takutkan.',
      `<div class="kertas"><div class="baris" role="group" aria-label="Yang kamu takutkan">${TAKUT.map(([n], i) => `<button type="button" class="t" data-t="${i}" style="padding:10px 12px">${n}</button>`).join('')}</div><div id="t-isi" aria-live="polite" style="min-height:300px;margin-top:18px"></div></div>`) + `
    <section class="pita"><h2>Dua suara di kepalamu</h2><div class="petak tiga">${[['“Aku tidak pandai bercerita.”', 'Aku belum sering bercerita. Itu dua hal yang berbeda.'], ['“Mereka pasti bosan.”', 'Aku belum tahu. Aku akan bercerita satu menit, lalu melihat wajahnya.'], ['“Tadi jelek sekali.”', 'Tadi aku selesai. Bagian mana yang membuat mereka bertanya?'], ['“Dia jauh lebih pandai.”', 'Mungkin ia sudah menceritakannya dua puluh kali. Aku baru sekali.'], ['“Nanti saja kalau sudah siap.”', 'Versi kecilnya bisa hari ini, ke satu orang.'], ['“Aku harus lucu.”', 'Aku hanya perlu jelas: siapa, ingin apa, lalu apa yang terjadi.']].map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
    <section class="pita lembut"><h2>Apa kata penelitian</h2>${PENELITIAN.map(([a, t, p, s]) => `<div class="temuan"><div><span class="angka" style="font-size:clamp(24px,2.6vw,34px)">${a}</span></div><div><p>${t}</p>${rujuk(...s)}</div><p><strong>Untukmu:</strong> ${p}</p></div>`).join('')}</section>
    <section class="pita"><h2>Dua menit sebelum mulai</h2><ol class="alir"><li><h3>Buang napas</h3><p>Pelan, lebih panjang daripada menariknya. Tiga kali.</p></li><li><h3>Pilih satu wajah</h3><p>Cari orang yang biasanya mengangguk. Mulailah dengan melihatnya.</p></li><li><h3>Ucapkan kalimat pertama</h3><p>Dalam hati, sekali. Hanya kalimat pertama.</p></li><li><h3>Mulai sebelum siap</h3><p>Rasa siap jarang datang sambil menunggu.</p></li></ol><p class="kecil" style="margin-top:18px">Ini pegangan penyusun, bukan hasil penelitian.</p></section>
    <section class="pita lembut"><h2>Setelah bercerita, jawab tiga hal ini</h2><div class="petak tiga"><div><h3>Apa yang berhasil?</h3><p>Satu hal, sekecil apa pun. “Aku tidak berhenti di tengah” sudah cukup.</p></div><div><h3>Apa yang mereka tanyakan?</h3><p>Pertanyaan berarti mereka mendengarkan. Taruh jawabannya di cerita berikutnya.</p></div><div><h3>Apa satu hal untuk lain kali?</h3><p>Satu saja. Tiga perbaikan sekaligus membuatmu malas mencoba lagi.</p></div></div>
      <p style="margin-top:20px">Catat di <a href="#cerita-tangga">tangga keberanian</a>. Setelah beberapa kali, kamu punya bukti sendiri.</p></section>
    <section class="pita"><h2>Minta AI memeriksa kekhawatiranmu</h2>${kotakSalin(`Aku ingin bercerita kepada [siapa] tentang [kejadian], tetapi aku takut [kekhawatiranku].

Jangan menghiburku dan jangan bilang semuanya akan baik-baik saja. Lakukan ini, satu langkah setiap kali, dan tunggu jawabanku:

1. Tanyakan apa tepatnya yang kubayangkan akan terjadi
2. Tanyakan kapan itu pernah terjadi, dan apa yang terjadi sesudahnya
3. Bantu aku menulis tiga kemungkinan: yang terburuk, yang paling mungkin, dan yang terbaik
4. Untuk yang terburuk, bantu aku menyiapkan satu kalimat yang bisa kuucapkan
5. Usulkan versi yang lebih kecil dan bisa kulakukan hari ini

Jangan menuliskan ceritanya. Kalau jawabanku menunjukkan rasa takut yang mengganggu hidup sehari-hari, sarankan aku berbicara dengan psikolog.`)}</section>
    <section class="pita gelap"><h2>Kalau takutnya lebih besar dari ini</h2><p>Gugup sebelum bercerita itu umum. Kalau kamu sampai menghindari sekolah, pekerjaan, atau bertemu orang, latihan sendiri mungkin tidak cukup. Bicaralah dengan psikolog, atau tanyakan ke puskesmas terdekat apakah ada layanannya. Itu bukan tanda gagal.</p></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s);
      const gambar = i => {
        const [, a, b, c] = TAKUT[i]; $('#t-isi').innerHTML = `<h3>Yang sering terlupa</h3><p>${a}</p><h3 style="margin-top:14px">Yang bisa kamu lakukan</h3><p>${b}</p><div class="kotak baik" style="margin-top:16px"><strong>Kalimat cadangan</strong><p>${c}</p></div>`;
        akar.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.t === i));
      };
      akar.onclick = e => { if (e.target.dataset.t) gambar(+e.target.dataset.t); };
      gambar(0);
      return () => { akar.onclick = null; };
    },
  });
}
