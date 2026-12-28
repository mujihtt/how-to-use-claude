/* Sumber bab gambar, video, dan musik. Dibaca 28 Desember 2026. */
{
  const C = 'https://cloud.google.com/blog/products/ai-machine-learning/', D = 'https://ai.google.dev/gemini-api/docs/', H = 'https://support.google.com/', S = 'https://help.suno.com/en/articles/';
  Object.assign(SUMBER, Object.fromEntries(Object.entries({
    mgambar: ['The ultimate Nano Banana 3 prompting guide', 'Google Cloud, 8 Desember 2026', C + 'ultimate-prompting-guide-for-nano-banana'],
    mgpt: ['GPT-Image-2.6 prompting guide', 'OpenAI, halaman resmi', 'https://developers.openai.com/api/docs/guides/image-prompting'],
    mgambarapp: ['Generate & edit images with Gemini Apps', 'Bantuan Gemini, halaman resmi', H + 'gemini/answer/14286560'],
    mveo: ['Ultimate prompting guide for Veo 3.1', 'Google Cloud', C + 'ultimate-prompting-guide-for-veo-3-1'],
    mveocara: ['Best practices for Veo', 'Google Cloud, dokumentasi', 'https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/best-practice'],
    momni: ['Gemini Omni Flash prompt guide', 'Google AI for Developers, dokumentasi', D + 'omni'],
    mvideoapp: ['Generate videos with Gemini Apps', 'Bantuan Gemini, halaman resmi', H + 'gemini/answer/16126339'],
    msora: ['What to know about the Sora discontinuation', 'Bantuan OpenAI, halaman resmi', 'https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation'],
    mlyria: ['Lyria prompt guide', 'Google AI for Developers, dokumentasi', D + 'lyria-prompt-guide'],
    mlyriapro: ['Ultimate prompting guide for Lyria 3 models', 'Google Cloud', C + 'ultimate-prompting-guide-for-lyria-3-pro'],
    mmusikapp: ['Generate music with Gemini Apps', 'Bantuan Gemini, halaman resmi', H + 'gemini/answer/16901237'],
    msunounduh: ['Upcoming Changes FAQ: Downloads, Models, and Terms of Service', 'Bantuan Suno, halaman resmi', S + '13614785'],
    msunopribadi: ['What is non-commercial use?', 'Bantuan Suno, halaman resmi', S + '9602241'],
    msunokata: ['Music Glossary for Suno', 'Bantuan Suno, halaman resmi', S + '9010177'],
    msunocatatan: ['Release notes', 'Suno, halaman resmi', 'https://suno.com/release-notes'],
    mytlabel: ['Mengungkapkan penggunaan konten GenAI', 'Bantuan YouTube, halaman resmi', H + 'youtube/answer/14328491?hl=id'],
    mhak: ['Hak Cipta AI: Siapa Pencipta dan Pemegang Haknya?', 'BP Lawyers, kantor hukum, 5 Desember 2026', 'https://bplawyers.co.id/2026/12/05/hak-cipta-ai-pencipta-pemegang-hak/'],
  }).map(([k, [n, p, u]]) => [k, {n, p, u, k: 'Gambar, video, musik', baca: 'langsung'}])));
}
