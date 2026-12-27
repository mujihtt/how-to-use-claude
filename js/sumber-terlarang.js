/* Sumber untuk bab Prompt terlarang dan Uji ketahanan bot. Dibaca lewat kutipan hasil pencarian, Desember 2026, kecuali ditandai lain. */
Object.assign(SUMBER, Object.fromEntries(Object.entries({
  aup: {n: 'Usage Policy', p: 'Anthropic, berlaku 8 Desember 2026', baca: 'langsung', u: 'https://www.anthropic.com/legal/aup'},
  bocorinstruksi: {n: 'LLM07:2025 System Prompt Leakage', p: 'OWASP', u: 'https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/'},
  tahoe: {n: 'A Chevy for $1? Car dealer chatbots show perils of AI', p: 'VentureBeat', u: 'https://venturebeat.com/ai/a-chevy-for-1-car-dealer-chatbots-show-perils-of-ai-for-customer-service'},
  tahoe2: {n: 'Kenapa bot dealer menawarkan mobil US$1', p: 'Position Is Everything', u: 'https://www.positioniseverything.net/why-a-dealerships-ai-offered-chevys-for-1-and-what-actually-happened/'},
  makalah: {n: 'Researchers seek to influence peer review with hidden AI prompts', p: 'TechCrunch, mengutip Nikkei Asia', u: 'https://techcrunch.com/2025/07/06/researchers-seek-to-influence-peer-review-with-hidden-ai-prompts'},
  cvputih: {n: 'Recruiters use AI to scan resumes, applicants try to trick it', p: 'The Star, memuat New York Times', u: 'https://www.thestar.com.my/tech/tech-news/2025/10/09/recruiters-use-ai-to-scan-resumes-applicants-are-trying-to-trick-it'},
  agenserang: {n: 'Mitigating the risk of prompt injections in browser use', p: 'Anthropic, 2025', u: 'https://www.anthropic.com/research/prompt-injection-defenses'},
}).map(([k, v]) => [k, {baca: 'cuplikan', ...v, k: 'Prompt terlarang'}])));
