/* Prompt bercerita: menemukan, menyusun, dan membawakan. Bentuknya dijelaskan di bab/resep/tampilan.js. */
const RESEP_CERITA = [
  {n: 'Wawancarai aku', w: 'Kamu merasa tidak punya cerita, atau hanya ingat garis besarnya.', s: ['Satu topik, misalnya “kakekku” atau “tahun pertama kerja”'],
    p: `Kamu pewawancara yang sabar. Topikku: [topik].

Aturannya:
- Satu pertanyaan setiap kali. Tunggu jawabanku.
- Jangan bertanya “bagaimana perasaanmu”. Tanyakan apa yang kulihat, kupegang, kudengar, dan kulakukan.
- Kalau jawabanku umum (“dia baik”), minta satu hari tertentu.
- Kalau ada benda atau ucapan yang aneh di jawabanku, kejar itu.
- Jangan menyimpulkan dan jangan memuji.

Berhenti setelah delapan pertanyaan. Lalu kutip persis tiga hal dari jawabanku yang menurutmu menyimpan cerita, masing-masing dengan alasan satu kalimat. Jangan menuliskan ceritanya.`,
    l: ['“Kejar yang nomor dua. Lima pertanyaan lagi.”', 'Simpan ketiganya di <a href="#cerita-lisan">bank ceritamu</a>'], c: 'Kutipannya harus kata-katamu sendiri. Kalau AI merapikannya, minta yang asli.'},
  {n: 'Cari inti ceritanya', w: 'Kejadiannya menarik, tetapi orang bertanya “terus kenapa?”.', s: ['Kejadian itu, ditulis seadanya'],
    p: `<kejadian>
(tulis seadanya)
</kejadian>

Kejadian ini bisa menjadi cerita tentang beberapa hal yang berbeda. Beri empat kemungkinan. Untuk masing-masing:

- Ini cerita tentang seseorang yang ingin [apa], tetapi [apa yang menghalangi]
- Detail dari catatanku yang harus dipertahankan (kutip)
- Detail yang harus dibuang
- Satu pertanyaan yang jawabannya belum ada di catatanku

Buat keempatnya benar-benar berbeda, termasuk satu yang membuatku terlihat kurang baik.
Jangan memilihkan. Tanyakan mana yang paling mengganggu pikiranku.`,
    l: ['Pilih satu, lalu minta: “Sekarang tanyakan hal yang belum kuceritakan.”'], c: 'Pilih yang jujur, bukan yang paling mengharukan.'},
  {n: 'Rapikan urutannya', w: 'Ceritamu melompat-lompat, dan pendengar bingung.', s: ['Transkrip rekaman atau catatan'],
    p: `<catatan>
(tempel transkrip atau catatan)
</catatan>

Jangan menulis ulang. Kerjakan ini saja:

1. Beri nomor pada setiap kejadian, dengan kata-kataku sendiri, paling panjang sepuluh kata
2. Susun nomornya menurut waktu
3. Usulkan urutan bercerita. Mulai sedekat mungkin dengan masalahnya
4. Tandai: MASALAH muncul di nomor berapa, PILIHAN di nomor berapa, PERUBAHAN di nomor berapa. Kalau salah satunya tidak ada, tulis “belum ada”
5. Sebutkan nomor yang bisa dibuang, dan apa yang hilang kalau dibuang`,
    l: ['“Coba urutan lain yang mulai dari akhir.”', '“Informasi apa yang harus sudah diketahui pendengar sebelum nomor 4?”'], c: 'Urutan waktunya. AI bisa salah menebak mana yang terjadi lebih dulu.'},
  {n: 'Pendengar yang jujur', w: 'Kamu akan bercerita di acara, wawancara, atau rapat.', s: ['Transkrip rekamanmu', 'Siapa pendengarnya'],
    p: `Aku akan menceritakan ini langsung kepada [siapa], sekitar [60] detik. Ini transkrip latihanku, termasuk “eh” dan “jadi”:

<transkrip>
(tempel)
</transkrip>

Bacalah kalimat demi kalimat seperti pendengar yang baru pertama kali mendengar.

1. Tabel: kalimat | yang kupikirkan saat mendengarnya | perhatianku naik, tetap, atau turun
2. Kapan aku baru tahu apa masalahnya? Sebutkan kalimat ke berapa
3. Kata pengisi yang paling sering muncul, dan jumlahnya
4. Dua tempat yang pantas diberi jeda. Pakai tanda // di dalam kutipan
5. Satu bagian yang sebaiknya dipotong

Kamu tidak mendengar suaraku, jadi jangan menilai nada atau intonasi.`,
    l: ['Tempel hasil jedanya di <a href="#cerita-suara">Suara, jeda, dan tubuh</a>', '“Ini rekaman keduaku. Apa yang berubah?”'], c: 'Hitungan kata pengisinya. AI bisa salah menghitung.'},
  {n: 'Dongeng untuk anakku', w: 'Malam ini anakmu meminta cerita, dan kamu sudah lelah.', s: ['Umur anak', 'Satu hal yang terjadi hari ini'],
    p: `Buat dongeng sebelum tidur untuk anak umur [4] tahun, dibacakan sekitar [3] menit.
Hari ini ia [takut suara petir].

Aturan:
- Tokohnya binatang atau benda, bukan anak itu sendiri
- Satu kalimat diulang tiga kali supaya ia bisa ikut mengucapkannya
- Paling sedikit dua bunyi yang bisa ditirukan
- Tidak ada penjahat, hukuman, atau ancaman
- Jangan ditutup dengan nasihat
- Kalimatnya makin pendek dan makin tenang menuju akhir

Tandai dengan [ANAK] di tempat aku harus berhenti dan menunggu ia menjawab.`,
    l: ['“Ganti tokohnya dengan [hewan kesukaannya].”', '“Buat kerangka lima barisnya saja. Besok kuceritakan tanpa membaca.”'], c: 'Baca sampai selesai sebelum dibacakan. Yang tidak menakutkan bagimu bisa menakutkan baginya.'},
  {n: 'Sambutan dua menit', w: 'Kamu diminta berbicara di pernikahan, perpisahan, atau acara mengenang seseorang.', s: ['Dua atau tiga kejadian nyata', 'Siapa saja yang hadir'],
    p: `Aku akan berbicara dua menit di [acara], tentang [siapa]. Hubunganku: [hubungan]. Yang hadir: [keluarga, teman kerja].

Kejadian nyata yang kuingat:
1. [kejadian]
2. [kejadian]

Sebelum menulis apa pun:
- Pilih satu kejadian yang paling memperlihatkan orangnya, dan jelaskan alasannya
- Tanyakan tiga detail yang masih kurang
- Sebutkan bagian yang mungkin mempermalukan seseorang di depan hadirin itu

Setelah kujawab, buat kerangka: kalimat pertama, tiga titik (masing-masing paling panjang lima kata), dan kalimat terakhir. Jangan menulis naskah penuh, karena aku akan mengucapkannya dengan kataku sendiri.`,
    l: ['“Beri tiga pilihan kalimat terakhir tanpa kata semoga.”'], c: 'Tanyakan dulu kepada orangnya atau keluarganya apakah kejadian itu boleh diceritakan.'},
];
