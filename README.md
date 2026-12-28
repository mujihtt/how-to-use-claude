# KitabKu

Kitab interaktif berbahasa Indonesia untuk orang yang ingin menambah penghasilan dengan bantuan AI. Mulainya dari ide dan klien pertama, lalu cara menyuruh AI supaya hasilnya layak dibayar. Isinya 89 bab dalam sebelas jilid. Contohnya memakai Claude, tetapi prinsipnya berlaku untuk AI chat lain.

**Baca langsung:** https://mujihtt.github.io/how-to-use-claude/

**Cara membuka:** unduh repo ini lalu buka `index.html` di peramban. Tidak ada yang perlu dipasang.

## Alur belajar

```mermaid
flowchart LR
  U["Cari uang"] --> M["Marketing"] --> O["SEO"] --> F["Afiliasi"] --> P["Resep penghasilan"] --> B["Cara menyuruh"] --> D["Efektif dan efisien"] --> C["Kasus nyata"] --> S["Bercerita"] --> A["Cara kerja AI"] --> E["Bekal"]
```

| Jilid | Bab | Berkas di `bab/` |
|---|---|---|
| Cari uang | Pemilih ide, kalkulator side hustle worth it, 12 sampingan yang dihitung per jam, 9 kisah nyata, 5 contoh yang dikerjakan sampai selesai, YouTube dan syarat monetisasi 2027, 20 ide jasa, penilaian cara yang sudah ramai, klien pertama, jalur 30 hari, paket dokumen, jurnal uji 7 hari, kalkulator komisi | `uang/*` `penghasilan/hitung` |
| Marketing | Kalkulator kebocoran penjualan, laba setelah potongan, pilih saluran, tulis promosi, chat sampai dibayar, uji dua versi, mitos marketing diuji, rencana Lebaran 2027, 12 celah, peta rival, 12 trik curang dan tandanya, 8 resep, cara kotor dan gantinya | `marketing/*` |
| SEO | Hitungan worth it, kata kunci, pemeriksa judul, isi yang khas, Google Maps, teknis dan data usaha, tautan dan 12 cara curang, jawaban AI, Search Console, marketplace dan YouTube, contoh 8 minggu, menjual jasa, 8 prompt | `seo/*` |
| Afiliasi | Kalkulator komisi yang benar-benar masuk, 18 cara curang dan akhirnya, 14 cara baik dan dasarnya, zona abu-abu, afiliasi lewat SEO dan contoh artikelnya, 6 resep | `afiliasi/*`, `penghasilan/afiliasi.js` |
| Resep penghasilan | 18 resep: kreator, freelancer, produk digital dan reseller, aturan dan jebakan | `penghasilan/*` |
| Cara menyuruh | Anatomi prompt, 12 teknik, perbaiki hasil, mitos dan bukti, rakit prompt, minta AI membuat prompt, prompt terlarang, uji ketahanan bot | `terlarang/*` `anatomi` `teknik` `perbaiki` `bukti` `rakit` `rakit-data` `buatkan` `buatkan-data` |
| Efektif dan efisien | Kalkulator waktu, kalkulator biaya, pemilih fitur, agen, Claude Code, uji prompt | `pilah` `hemat` `fitur` `agen` `claude-code` `ukur` |
| Kasus nyata | Hasil terukur, kegagalan mahal, 30 resep: usaha, kantor, belajar, kode, harian | `kasus` `gagal` `resep/*` |
| Bercerita | Kemampuan pribadi: dari laporan ke cerita, bercerita 60 detik, 3 cerita pendek yang dibedah, ruang menulis, latihan 30 hari | `cerita/*` |
| Cara kerja AI | Tebak kata, alur jawaban, token, cara AI belajar, konteks dan kuota | `mulai` `alur` `token` `latih` `konteks` |
| Bekal | Keamanan dan aturan Indonesia, kuis, kamus, pencarian, sumber | `aman` `kuis` `kamus` `isi` `sumber` |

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
- **Menambah bab:** buat `bab/nama.js` yang memanggil `bab({id, nama, html, mulai})`, muat di `index.html`, lalu tulis id-nya di `js/susunan.js`.
- **Menambah sumber:** isi salah satu `js/sumber*.js`, lalu panggil `rujuk('kunci')` di bab yang memakainya.

Alat bersama ada di `js/alat.js`, tombol Claude di `js/claude.js`, perpindahan bab di `js/app.js`, tampilan di `css/`. Setiap berkas dijaga di bawah 10 KB.

## Sumber

Semua sumber tercatat di `js/sumber*.js` dan tampil di bab Sumber, lengkap dengan keterangan mana yang dibaca langsung dan mana yang hanya dibaca lewat kutipan hasil pencarian. Angka dari kisah pelanggan adalah klaim perusahaan sendiri. Resep dan contoh ditulis untuk kitab ini.

Tombol "Coba ke Claude" hanya muncul saat halaman dibuka sebagai artifact di claude.ai.
