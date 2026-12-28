/* Perakit prompt bercerita: bantuan yang dicari, bentuk cerita, dan sebanyak apa AI boleh menulis. */
const CERITA_AI = {
  butuh: ['Butuh bantuan apa?', [
    ['Menemukan cerita', 'Aku ingin bercerita, tetapi merasa hidupku biasa saja.', ['Tanyakan satu hal setiap kali, lalu tunggu jawabanku. Paling banyak delapan pertanyaan.', 'Kejar yang bisa dilihat: tempat, benda, ucapan persis, dan apa yang kulakukan sesudahnya.', 'Kalau jawabanku umum, minta satu kejadian tertentu.', 'Di akhir, sebutkan tiga kejadian yang paling kuat dan alasannya. Aku yang memilih.']],
    ['Menyusun urutan', 'Bahannya sudah ada, tetapi urutannya berantakan.', ['Tulis dalam satu kalimat: siapa ingin apa, dan apa yang menghalanginya. Kalau salah satunya tidak ada di bahanku, tanyakan.', 'Tunjukkan kalimat tempat cerita ini sebaiknya mulai.', 'Tandai bagian yang bisa dibuang tanpa merusak cerita.']],
    ['Mencari yang bolong', 'Aku terlalu dekat dengan ceritanya, jadi tidak melihat kekurangannya.', ['Baca sebagai orang yang tidak mengenalku.', 'Kutip tempat kamu bingung, tempat perhatianmu turun, dan tempat kamu ingin tahu lebih banyak.', 'Pilih satu masalah terbesar. Satu saja.']],
    ['Berlatih membawakan', 'Aku akan menceritakannya langsung di depan orang.', ['Berperanlah sebagai pendengar biasa yang sopan, bukan pelatih. Tanggapi seperti orang sungguhan.', 'Setelah aku selesai, keluar dari peran. Sebutkan bagian yang kamu ingat tanpa melihat lagi.', 'Tunjukkan satu tempat untuk jeda dan satu bagian yang terlalu panjang.']],
  ]],
  bentuk: ['Untuk apa?', [['Diceritakan langsung', 'Cerita ini akan diucapkan, sekitar 60 sampai 90 detik.'], ['Ditulis', 'Cerita ini akan dibaca, sekitar 300 sampai 500 kata.']]],
  kadar: ['Sebanyak apa AI boleh menulis?', [
    ['Hanya bertanya', 'JANGAN menulis satu kalimat pun dari ceritaku. Jangan memberi contoh pengganti. Tugasmu bertanya dan menunjuk.', 'Paling berat, dan paling melatihmu. Pakai kalau kemampuan ini ingin kamu miliki.'],
    ['Boleh mengomentari', 'Jangan menulis ulang ceritaku. Kamu boleh menjelaskan apa yang kurang dan kenapa, dengan mengutip kalimatku.', 'Pilihan aman untuk sehari-hari. Kamu tetap yang memperbaiki.'],
    ['Boleh memberi pilihan', 'Untuk bagian yang kutanyakan, beri tiga pilihan yang benar-benar berbeda arah, masing-masing satu kalimat. Aku akan memilih atau menulis sendiri.', 'Berguna saat buntu. Tulis versimu dulu sebelum melihat pilihannya.'],
    ['Boleh menulis draf', 'Tulis satu draf dari bahanku. Pakai hanya kejadian dan detail yang kuberikan. Tandai dengan [KARANGAN] setiap hal yang kamu tambahkan sendiri.', 'Paling cepat. Yang berlatih bukan kamu, dan hasilnya lebih mudah mirip cerita orang lain.'],
  ]],
};
/* Latihan membawakan selalu lisan dan tidak membutuhkan draf dari AI. */
const takCocok = (v, k, n) => v.butuh === 3 && (k === 'bentuk' ? n === 1 : k === 'kadar' && n > 1);
const promptCerita = (v, bahan) => {
  const [, sebab, l] = CERITA_AI.butuh[1][v.butuh];
  const tugas = v.kadar < 3 ? l : [...l, v.butuh === 0 ? 'Setelah aku memilih satu kejadian, tulis drafnya.' : 'Terakhir, tulis drafnya.'];
  return `Bantu aku bercerita. ${sebab} ${CERITA_AI.bentuk[1][v.bentuk][1]}

Batasnya: ${CERITA_AI.kadar[1][v.kadar][1]}

<bahan>
${bahan.trim() || '(tulis kejadiannya di sini, berantakan pun boleh)'}
</bahan>

Yang kuminta:
${tugas.map((x, i) => `${i + 1}. ${x}`).join('\n')}

Pakai bahasa Indonesia sehari-hari. ${v.kadar < 3 ? 'Jangan' : 'Selain yang bertanda [KARANGAN], jangan'} menambah kejadian, perasaan, atau pelajaran yang tidak kutulis. Jangan memuji supaya aku senang.`;
};
