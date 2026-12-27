# Belajar prompting AI

Tutorial interaktif berbahasa Indonesia tentang cara kerja AI dan cara menyuruhnya dengan baik. Contohnya memakai Claude, tetapi prinsipnya berlaku untuk AI chat lain.

**Cara membuka:** unduh repo ini lalu buka `index.html` di peramban. Tidak ada yang perlu dipasang.

## Alur belajar

```mermaid
flowchart LR
  A["Cara kerja<br>alur, token, pelatihan, konteks"] --> B["Cara menyuruh<br>anatomi, teknik, perbaikan"] --> C["Praktik<br>rakit prompt, agen, keamanan, kuis"]
```

| Bab | Isi | Berkas |
|---|---|---|
| Mulai | Model bahasa mini yang menebak kata | `bab/mulai.js` |
| Alur jawaban | Attention dan lima langkah menjawab | `bab/alur.js` |
| Token | Pemotong teks dan perkiraan panjang | `bab/token.js` |
| Cara AI belajar | Pelatihan, halusinasi, batas pengetahuan | `bab/latih.js` |
| Konteks dan kuota | Simulasi pemakaian token dan cara berhemat | `bab/konteks.js` |
| Anatomi prompt | Enam bagian prompt, ditempel satu per satu | `bab/anatomi.js` |
| 12 teknik | Contoh lemah dan kuat, siap disalin | `bab/teknik.js` |
| Perbaiki hasil | Gejala, penyebab, kalimat perbaikan | `bab/perbaiki.js` |
| Rakit prompt | Perakit prompt dengan 8 templat | `bab/rakit.js`, `bab/rakit-data.js` |
| AI yang bekerja | Menyuruh agen dan memilih model | `bab/agen.js` |
| Pakai dengan aman | Prompt injection dan data pribadi | `bab/aman.js` |
| Kuis dan latihan | 8 soal dan latihan 7 hari | `bab/kuis.js` |
| Kamus | 17 istilah | `bab/kamus.js` |

## Prompt dalam satu menit

```text
Tugas       : kata kerja + hasil yang diinginkan
Konteks     : situasi dan alasannya
Pembaca     : siapa yang membaca, nadanya bagaimana
Contoh      : satu sampai lima contoh yang kamu suka
Format      : bentuk, panjang, bagian wajib
Tolok ukur  : syarat yang bisa dicek
```

## Menambah bab

1. Buat `bab/nama.js` yang memanggil `bab({id, nama, html, mulai})`. Contoh paling sederhana: `bab/latih.js`.
2. Daftarkan di `index.html`. Urutan `<script>` menentukan urutan bab.

Alat bersama ada di `js/alat.js`, perpindahan bab di `js/app.js`, tampilan di `css/`.

## Sumber

- [Prompting best practices, Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Glosarium Anthropic](https://platform.claude.com/docs/en/about-claude/glossary)
- [Usage limit best practices, Pusat Bantuan Claude](https://support.claude.com/en/articles/9797557-usage-limit-best-practices)

Tombol "Coba ke Claude" hanya muncul saat halaman dibuka sebagai artifact di claude.ai.
