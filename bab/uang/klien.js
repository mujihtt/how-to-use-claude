{
  const rp = x => 'Rp' + angka(x);
  bab({
    id: 'klien', nama: 'Klien pertama',
    html: () => pintu('Ide tidak menghasilkan uang sebelum kamu menghubungi orang', 'Hitung berapa orang yang perlu kamu hubungi. Persentase awalnya hanya contoh. Ganti setelah punya catatan sendiri.',
      `<div class="kertas dua" style="gap:22px 32px"><div style="display:grid;gap:10px">
        ${[['target', 'Target sebulan', 500, 10000, 250, 2000], ['harga', 'Bayaran per klien', 50, 3000, 50, 500], ['balas', 'Yang membalas', 1, 100, 1, 20], ['jadi', 'Pembalas yang jadi membayar', 1, 100, 1, 20]]
          .map(([k, j, a, b, c, v]) => `<div><label for="l-${k}">${j} <output id="lo-${k}"></output></label><input type="range" id="l-${k}" min="${a}" max="${b}" step="${c}" value="${v}"></div>`).join('')}</div>
        <div aria-live="polite"><h3>Orang yang perlu dihubungi</h3><span class="angka" id="l-hasil" style="font-size:clamp(40px,5vw,64px)"></span><p id="l-hari" style="margin:8px 0 18px"></p><div id="l-corong"></div><p id="l-saran" style="margin-top:16px"></p></div></div>`) + `
    <section class="pita"><h2>Rencana tujuh hari</h2><ol class="alir">
      <li><h3>Hari 1: pilih satu</h3><p>Satu ide, satu jenis usaha, satu wilayah. Jangan dua.</p></li>
      <li><h3>Hari 2: buat bukti</h3><p>Kerjakan satu contoh kecil memakai masalah nyata yang bisa kamu lihat.</p></li>
      <li><h3>Hari 3: daftar 30 nama</h3><p>Usaha yang masalahnya terlihat dari luar, bukan daftar nomor belian.</p></li>
      <li><h3>Hari 4 dan 5: hubungi</h3><p>Lima belas orang sehari. Datangi langsung kalau dekat.</p></li>
      <li><h3>Hari 6: susul sekali</h3><p>Satu pesan susulan. Kalau tetap diam, berhenti.</p></li>
      <li><h3>Hari 7: kerjakan</h3><p>Tagih uang muka, selesaikan yang kecil, minta izin memakai hasilnya sebagai contoh.</p></li></ol><p style="margin-top:22px">Catat setiap orang di <a href="#jurnal">Jurnal uji 7 hari</a>. Angkanya bisa langsung dipakai di kalkulator di atas.</p></section>
    <section class="pita lembut"><h2>Pesan pertama</h2><div class="ps">${kotak('Halo Kak, perkenalkan saya Rudi. Saya menyediakan jasa AI untuk membantu bisnis Kakak berkembang pesat. Berminat? Harga promo hari ini saja.', 'Mudah diabaikan')}
      ${kotakSalin(`Halo Bu Rina, saya (nama), tinggal di (Sukun).
Kemarin saya mencari bengkel di Maps. Bengkel Ibu tertulis tutup hari Sabtu, padahal saya lewat dan buka.
Saya sudah menuliskan perbaikannya di bawah ini, silakan dipakai, gratis.
Kalau Ibu mau, saya bisa membereskan foto dan balasan ulasannya juga, Rp350 ribu sekali kerja. Boleh saya kirim contohnya?`, 'Punya peluang dibalas')}</div>
      <p style="margin-top:22px">Pesan kedua menyebut satu masalah nyata, memberi sesuatu lebih dulu, dan menutup dengan pertanyaan yang mudah dijawab. Kata “AI” tidak muncul, karena pemilik bengkel tidak sedang mencari AI. Kalau ia bertanya, jawab jujur.</p></section>
    <section class="pita"><h2>Empat prompt untuk mendapatkan bayaran</h2><div class="dua">
      ${kotakSalin(`Jasa saya: (…). Usaha sasaran: (bengkel motor di Malang).
Yang saya lihat sendiri: (jam salah, 6 ulasan belum dibalas)

Tulis pesan pertama paling banyak 60 kata.
Sebut masalah yang saya lihat, beri satu perbaikan gratis, tawarkan satu langkah kecil.
Tanpa pujian palsu, tanpa “solusi”, tanpa tekanan waktu.
Buat 3 versi untuk dibandingkan.`, 'Menghubungi')}
      ${kotakSalin(`Pekerjaan: (…). Perkiraan jam saya: (…)
Kerugian klien sekarang: (3 chat hilang seminggu, nilai pesanan Rp150 ribu)

Hitung nilai masalahnya bagi klien dan biaya waktu saya. Tampilkan asumsinya.
Beri satu harga utama dan satu pilihan yang lebih kecil isinya.
Tulis cara menyebut harga dalam dua kalimat, lalu berhenti bicara.`, 'Menentukan harga')}
      ${kotakSalin(`Jadilah pemilik (bengkel) yang sibuk dan pernah ditipu jasa online.
Saya akan menawarkan (…). Tanggapi satu per satu dengan keberatan yang masuk akal.
Setelah 6 tanggapan, keluar dari peran. Tunjukkan jawaban saya yang paling lemah dan perbaikannya.`, 'Berlatih menghadapi penolakan')}
      ${kotakSalin(`Pekerjaan selesai: (…). Hasil yang terukur: (…)

Tulis laporan setengah halaman untuk klien: keadaan awal, yang dikerjakan, hasil, yang belum berhasil.
Usulkan satu pekerjaan bulanan yang wajar beserta isi dan harganya.
Tulis juga permintaan izin memakai hasil ini sebagai contoh, dan satu kalimat meminta kenalan.`, 'Mengubah menjadi langganan')}</div></section>
    <section class="pita gelap"><h2>Batas yang menjaga namamu</h2><div class="petak">
      <div><h3>Minta uang muka</h3><p>Separuh di depan untuk pekerjaan di atas Rp300 ribu. Tulis kesepakatannya, misalnya dengan <a href="#dokumen">Paket dokumen</a>.</p></div>
      <div><h3>Contoh gratis ada batasnya</h3><p>Satu contoh kecil, paling lama satu jam. Setelah itu berbayar.</p></div>
      <div><h3>Satu pesan, satu susulan</h3><p>Lebih dari itu mengganggu. Gunakan kontak yang memang dipasang untuk usaha.</p></div>
      <div><h3>Jujur soal kemampuan</h3><p>Belum pernah mengerjakan? Katakan ini proyek pertama dan beri harga yang sesuai.</p></div></div></section>`,
    mulai(akar) {
      const $ = s => akar.querySelector(s), K = ['target', 'harga', 'balas', 'jadi'], HARI = 22, lama = ambil('klien', {});
      for (const k of K) if (lama[k] != null) $('#l-' + k).value = lama[k];
      const gambar = () => {
        const v = Object.fromEntries(K.map(k => [k, +$('#l-' + k).value])); simpan('klien', v);
        const klien = Math.ceil(v.target / v.harga), balas = Math.ceil(klien / (v.jadi / 100) - 1e-9), hubungi = Math.ceil(balas / (v.balas / 100) - 1e-9);
        $('#lo-target').textContent = rp(v.target * 1e3); $('#lo-harga').textContent = rp(v.harga * 1e3);
        $('#lo-balas').textContent = v.balas + '%'; $('#lo-jadi').textContent = v.jadi + '%';
        $('#l-hasil').textContent = angka(hubungi);
        $('#l-hari').textContent = `Sekitar ${angka(Math.ceil(hubungi / HARI))} orang per hari kerja, dengan ${HARI} hari sebulan.`;
        $('#l-corong').innerHTML = [['Dihubungi', hubungi], ['Membalas', balas], ['Membayar', klien]].map(([n, x], i) => `<div class="b"><span>${n}</span><i style="width:${Math.max(2, x / hubungi * 100)}%;${i === 2 ? 'background:var(--kuning)' : ''}"></i><b>${angka(x)}</b></div>`).join('');
        $('#l-saran').innerHTML = hubungi / HARI > 15 ? '<strong>Terlalu berat untuk satu orang.</strong> Naikkan nilai per klien, atau pilih usaha yang masalahnya lebih terasa.'
          : '<strong>Masuk akal.</strong> Kalau sebagian klien berlangganan, bulan depan kamu mulai dari separuh jalan.';
      };
      akar.oninput = gambar; gambar();
      return () => { akar.oninput = null; };
    },
  });
}
