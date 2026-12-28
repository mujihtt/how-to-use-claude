/* Sumber jilid Bercerita. Dibaca 28 Desember 2026. */
Object.assign(SUMBER, Object.fromEntries(Object.entries({
  ceritaingat: {n: 'Stories, Statistics, and Memory', p: 'Graeber, Roth, dan Zimmermann, Quarterly Journal of Economics, 2024', u: 'https://econpapers.repec.org/RePEc:oup:qjecon:v:139:y:2024:i:4:p:2181-2225.'},
  ceritabaru: {n: 'When telling a story, aim for clarity over cutting edge', p: 'Harvard Gazette, 2017, tentang penelitian Cooney, Gilbert, dan Wilson', u: 'https://news.harvard.edu/gazette/story/2017/04/harvard-study-when-telling-a-story-aim-for-clarity-over-cutting-edge/'},
  ceritalatih: {n: 'Writing Next', p: 'Graham dan Perin, rangkuman penelitian menulis untuk kelas 4 sampai 12, 2007', u: 'https://www.readingrockets.org/sites/default/files/guide/writing-next-2007_0.pdf'},
  ceritaai: {n: 'Generative AI enhances individual creativity but reduces collective diversity', p: 'Doshi dan Hauser, Science Advances, 2024', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532/'},
}).map(([k, v]) => [k, {baca: 'langsung', ...v, k: 'Bercerita'}])));
