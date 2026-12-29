# KitabKu

Kitab interaktif berbahasa Indonesia untuk orang yang ingin menambah penghasilan dengan bantuan AI. Mulainya dari ide dan klien pertama, lalu cara menyuruh AI supaya hasilnya layak dibayar. Isinya 156 bab dalam sepuluh bagian, ditambah beranda untuk mencari. Contohnya memakai Claude, tetapi prinsipnya berlaku untuk AI chat lain.

**Baca langsung:** https://mujihtt.github.io/how-to-use-claude/

**Cara membuka:** unduh repo ini lalu buka `index.html` di peramban. Tidak ada yang perlu dipasang.

## Susunan

| Bagian | Bab | Kelompok |
|---|---|---|
| [Cari uang](https://mujihtt.github.io/how-to-use-claude/#bagian-uang) | 14 | Pilih jalan, Ide jasa, Dapat klien |
| [Marketing](https://mujihtt.github.io/how-to-use-claude/#bagian-marketing) | 12 | Periksa dulu, Promosi sampai dibayar, Celah dan rival |
| [SEO](https://mujihtt.github.io/how-to-use-claude/#bagian-seo) | 12 | Dasar, Tempat muncul, Rawat dan ukur, Praktik |
| [Konten dan afiliasi](https://mujihtt.github.io/how-to-use-claude/#bagian-konten) | 9 | Hitung dulu, YouTube, Afiliasi yang bertahan, Curang dan batasnya |
| [Prompt siap pakai](https://mujihtt.github.io/how-to-use-claude/#bagian-prompt) | 12 | Untuk penghasilan, Untuk kerja dan hidup |
| [Menyuruh AI](https://mujihtt.github.io/how-to-use-claude/#bagian-menyuruh) | 20 | Menulis prompt, Gambar, video, musik, Hemat dan tepat, Membuat kode, AI yang bekerja sendiri |
| [Memahami AI](https://mujihtt.github.io/how-to-use-claude/#bagian-memahami) | 14 | Cara memandangnya, Cara kerjanya, Bukti di lapangan, Keamanan, Latihan dan rujukan |
| [Psikologi](https://mujihtt.github.io/how-to-use-claude/#bagian-psikologi) | 11 | Mengenal manusia, Emosi dan stres, Yakin dan berani, Mulai dan bertahan, Kreativitas, Uang dan penipuan |
| [Bercerita](https://mujihtt.github.io/how-to-use-claude/#bagian-cerita) | 39 | Mulai dari nol, Keberanian, Membuat cerita, Mengarang, Cerita manusia, Konten dan hal lain, Bercerita langsung, Cerita pendek, Memperdalam, Dibantu AI, Berlatih |
| [Seni visual](https://mujihtt.github.io/how-to-use-claude/#bagian-seni) | 13 | Mata dan tangan, Warna dan tatanan, Dipakai dan diwarisi, Dasar animasi, Membuat animasi |

Susunan ini hanya diatur di `js/susunan.js`. Memindahkan bab ke kelompok lain tidak mengubah alamatnya, jadi tautan lama tetap berlaku. Letak berkas di `bab/` mengikuti topik asalnya, bukan bagiannya.

## Prompt dalam satu menit

```text
Tugas       : kata kerja + hasil yang diinginkan
Konteks     : situasi dan alasannya
Pembaca     : siapa yang membaca, nadanya bagaimana
Contoh      : satu sampai lima contoh yang kamu suka
Format      : bentuk, panjang, bagian wajib
Tolok ukur  : syarat yang bisa dicek
```

## Mengubah isi

- **Menambah ide:** tambahkan satu objek di salah satu `bab/uang/celah-*.js`. Bentuknya dijelaskan di `bab/uang/tampilan.js`, dan pemilih di bab pertama ikut diperbarui.
- **Menambah resep:** tambahkan satu objek di `bab/resep/<bidang>.js` atau `bab/penghasilan/<bidang>.js`. Bentuknya dijelaskan di `bab/resep/tampilan.js`.
- **Menambah bab:** buat `bab/nama.js` yang memanggil `bab({id, nama, html, mulai})`, tulis id-nya di kelompok yang cocok di `js/susunan.js`, lalu jalankan `node skrip/daftar-bab.mjs`.
- **Setelah mengubah nama, judul, atau sumber sebuah bab:** jalankan `node skrip/daftar-bab.mjs` juga. Tambahkan `--periksa` kalau hanya ingin memastikan daftarnya sudah sesuai.
- **Menambah sumber:** isi salah satu `js/sumber*.js`, lalu panggil `rujuk('kunci')` di bab yang memakainya.

Perakit prompt gambar, video, dan musik berbagi satu tampilan di `bab/media/tampilan.js`. Kolom dan contohnya ada di `bab/media/*-isi.js`.

Situs ini satu halaman (SPA). `index.html` hanya memuat inti. Berkas bab dimuat oleh `js/muat.js` saat babnya dibuka, menurut `js/daftar-1.js` sampai `js/daftar-3.js` yang dibuat oleh skrip di atas.

Alat bersama ada di `js/alat.js`, tombol Claude di `js/claude.js`, menu dan perpindahan bab di `js/app.js`, beranda di `bab/isi.js`, halaman depan bagian di `bab/bagian.js`, tampilan di `css/`. Setiap berkas dijaga di bawah 10 KB.

## Sumber

Semua sumber tercatat di `js/sumber*.js` dan tampil di bab Sumber, lengkap dengan keterangan mana yang dibaca langsung dan mana yang hanya dibaca lewat kutipan hasil pencarian. Angka dari kisah pelanggan adalah klaim perusahaan sendiri. Resep dan contoh ditulis untuk kitab ini.

Tombol "Coba ke Claude" hanya muncul saat halaman dibuka sebagai artifact di claude.ai.
