babResep({
  id: 'resep-seo', nama: 'Prompt SEO',
  judul: 'Delapan prompt SEO yang meminta bukti', teks: 'AI tidak tahu jumlah pencarian, peringkatmu, atau isi 10 besar hari ini kecuali kamu memberinya. Karena itu, setiap prompt dimulai dari bahan nyata.',
  resep: [
    {n: 'Kata kunci dari chat', w: 'Kamu tidak tahu kata yang dipakai pembeli.', s: ['30 chat pertama, nama dan nomor dihapus'],
      p: `<chat>(…)</chat>
Layanan saya: (…). Daerah: (…)

1. Kumpulkan kalimat yang mungkin diketik orang di Google. Pertahankan kata mereka
2. Kelompokkan menurut maksud: siap membayar, membandingkan, ingin tahu
3. Gabungkan yang bisa dijawab satu halaman. Paling banyak 5 halaman
4. Sebutkan kutipan chat yang mendukung setiap halaman

Jangan menulis jumlah pencarian. Kamu tidak punya datanya.`, l: ['“Halaman mana yang harus dibuat pertama, dan bukti apa yang belum saya punya?”'], c: 'Cari tiga katanya di Google. Lihat apakah jenis halaman yang muncul memang cocok.'},
    {n: 'Membaca 10 besar', w: 'Kamu ingin tahu apa yang belum dijawab pesaing.', s: ['Judul dan isi 5 hasil teratas yang kamu buka sendiri'],
      p: `Pencarian: (…)
<hasil nomor="1">(…)</hasil>
<hasil nomor="2">(…)</hasil>

Buat tabel: jenis halaman, pertanyaan yang dijawab, bukti yang ditunjukkan, dan yang tidak ada.
Lalu jawab:
1. Apa yang dicari orang ini sebenarnya?
2. Pertanyaan apa yang tidak dijawab siapa pun?
3. Pengalaman apa dari saya yang bisa mengisinya? Ajukan 5 pertanyaan kepada saya

Jangan menyarankan artikel yang lebih panjang hanya supaya lebih panjang.`, l: ['“Apakah saya sebaiknya tidak membuat halaman ini?”'], c: 'Jangan menyalin susunan atau kalimat mereka.'},
    {n: 'Wawancara sebelum menulis', w: 'Tulisan AI terasa umum.', s: ['Topik', 'Waktu 15 menit'],
      p: `Saya ingin menulis halaman tentang: (…). Pembacanya: (…)

Wawancarai saya dulu. Ajukan satu pertanyaan setiap kali, paling banyak 8. Cari kejadian, angka, kesalahan, dan foto yang hanya saya punya.

Setelah selesai, buat kerangka. Tandai setiap bagian dengan sumbernya: (jawaban saya), (perlu dicek), atau (umum). Buang bagian (umum) yang tidak dibutuhkan pembaca.`, l: ['“Tulis bagian pertama hanya dari jawaban saya.”'], c: 'Setiap angka harus kembali ke catatanmu.'},
    {n: 'Judul dan ringkasan', w: 'Halaman terlihat, tetapi jarang diklik.', s: ['Isi halaman', 'Data Search Console'],
      p: `<halaman>(…)</halaman>
Pencarian utama: (…). Tayangan (…), klik (…), posisi (…)

Tulis 5 judul dan 5 ringkasan. Syarat:
- Hanya menjanjikan yang ada di halaman
- Judul paling banyak 60 huruf, ringkasan paling banyak 155 huruf
- Satu angka nyata kalau ada
- Tanpa “terbaik”, “terlengkap”, atau “dijamin”

Hitung hurufnya. Jelaskan perbedaan sudutnya dalam satu kalimat.`, l: ['“Pilih dua yang paling berbeda untuk diuji bergantian.”'], c: 'Hitung ulang hurufnya. AI bisa salah menghitung.'},
    {n: 'Membaca Search Console', w: 'Datanya banyak, tindakannya tidak jelas.', s: ['Ekspor CSV 3 bulan'],
      p: `<csv>(kueri, klik, tayangan, posisi)</csv>
Yang saya jual: (…)

1. Abaikan kueri di bawah 100 tayangan
2. Pilih 5 kueri dengan posisi 8 sampai 20 yang dekat dengan pembelian
3. Pilih 3 kueri dengan posisi di bawah 8 yang jarang diklik
4. Untuk setiap baris: dugaan sebab, cara memeriksanya, satu perubahan, dan tanggal menilai

Bedakan data dari dugaan. Tunjukkan baris yang kamu pakai.`, l: ['“Urutkan menurut kemungkinan uangnya, bukan jumlah kliknya.”'], c: 'Cocokkan lima baris dengan berkas aslinya.'},
    {n: 'Audit halaman sendiri', w: 'Kamu terlalu dekat dengan tulisanmu.', s: ['Teks halaman', 'Maksud pencarian'],
      p: `Bacalah sebagai orang yang mengetik “(…)” dan sedang terburu-buru.
<halaman>(…)</halaman>

1. Setelah 5 detik, apa yang kamu tahu? Apa yang masih kamu cari?
2. Kutip tiga kalimat yang bisa ditulis siapa saja
3. Kutip klaim yang tidak ada buktinya
4. Apa yang membuatmu ragu menghubungi?
5. Beri 3 perbaikan, dari yang paling berpengaruh dan paling cepat`, l: ['“Tunjukkan satu bagian yang harus dihapus.”'], c: 'Uji ke satu pelanggan sungguhan.'},
    {n: 'Balasan ulasan', w: 'Semua ulasan dibalas dengan kalimat yang sama.', s: ['Ulasan', 'Catatan pekerjaan'],
      p: `<ulasan>(…)</ulasan>
Yang sebenarnya terjadi: (…)

Tulis balasan paling banyak 50 kata. Sebut satu detail nyata. Kalau kami salah, akui dan sebutkan perbaikannya. Jangan membuka data pribadi, jangan menawarkan imbalan, dan jangan menyelipkan kata kunci.`, l: ['“Buat versi yang lebih tenang.”'], c: 'Jangan mengakui hal yang tidak terjadi.'},
    {n: 'Data usaha dan teks gambar', w: 'Kodenya membingungkan.', s: ['Data usaha', 'Daftar foto'],
      p: `Data yang tampil di halaman: (nama, alamat, telepon, jam, layanan)
Foto: (nama berkas dan isinya)

1. Buat JSON-LD schema.org yang paling cocok. Pakai hanya data di atas
2. Tulis teks alt untuk setiap foto, paling banyak 120 huruf, menggambarkan isinya
3. Sebutkan bagian yang kosong. Jangan mengisinya sendiri
4. Jangan menambahkan ulasan atau bintang`, l: ['“Jelaskan setiap baris untuk orang awam.”'], c: 'Uji di Rich Results Test dan cocokkan dengan isi halaman.'},
  ],
});
