# Kitab prompting AI

Kitab interaktif berbahasa Indonesia tentang cara kerja AI, cara menyuruhnya, dan cara memakainya secara efektif dan efisien. Isinya 35 bab dalam enam jilid. Contohnya memakai Claude, tetapi prinsipnya berlaku untuk AI chat lain.

**Cara membuka:** unduh repo ini lalu buka `index.html` di peramban. Tidak ada yang perlu dipasang.

## Alur belajar

```mermaid
flowchart LR
  A["Cara kerja AI"] --> B["Cara menyuruh"] --> C["Kasus nyata"] --> P["Penghasilan"] --> D["Efektif dan efisien"] --> E["Bekal"]
```

| Jilid | Bab | Berkas di `bab/` |
|---|---|---|
| Cara kerja AI | Mulai, alur jawaban, token, cara AI belajar, konteks dan kuota | `mulai` `alur` `token` `latih` `konteks` |
| Cara menyuruh | Anatomi prompt, 12 teknik, perbaiki hasil, mitos dan bukti, rakit prompt, minta AI membuat prompt | `anatomi` `teknik` `perbaiki` `bukti` `rakit` `rakit-data` `buatkan` `buatkan-data` |
| Kasus nyata | Hasil terukur, kegagalan mahal, 30 resep: usaha, kantor, belajar, kode, harian | `kasus` `gagal` `resep/*` |
| Penghasilan | Kalkulator komisi, 24 resep: kreator, afiliator, freelancer, produk digital dan reseller, aturan dan jebakan | `penghasilan/*` |
| Efektif dan efisien | Kalkulator waktu, kalkulator biaya, pemilih fitur, agen, Claude Code, uji prompt | `pilah` `hemat` `fitur` `agen` `claude-code` `ukur` |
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

- **Menambah resep:** tambahkan satu objek di `bab/resep/<bidang>.js` atau `bab/penghasilan/<bidang>.js`. Bentuknya dijelaskan di `bab/resep/tampilan.js`.
- **Menambah bab:** buat `bab/nama.js` yang memanggil `bab({id, nama, html, mulai})`, muat di `index.html`, lalu tulis id-nya di `js/susunan.js`.
- **Menambah sumber:** isi `js/sumber.js` atau `js/sumber-penghasilan.js`, lalu panggil `rujuk('kunci')` di bab yang memakainya.

Alat bersama ada di `js/alat.js`, tombol Claude di `js/claude.js`, perpindahan bab di `js/app.js`, tampilan di `css/`. Setiap berkas dijaga di bawah 10 KB.

## Sumber

Semua sumber tercatat di `js/sumber*.js` dan tampil di bab Sumber, lengkap dengan keterangan mana yang dibaca langsung dan mana yang hanya dibaca lewat kutipan hasil pencarian. Angka dari kisah pelanggan adalah klaim perusahaan sendiri. Resep dan contoh ditulis untuk kitab ini.

Tombol "Coba ke Claude" hanya muncul saat halaman dibuka sebagai artifact di claude.ai.
