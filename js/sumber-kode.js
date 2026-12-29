/* Sumber untuk tiga bab kode. Dibaca 29 Desember 2026. */
Object.assign(SUMBER, Object.fromEntries(Object.entries({
  kodecopilot: {n: 'Prompt engineering for GitHub Copilot', p: 'GitHub', u: 'https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering'},
  kodecursor: {n: 'Best practices for coding with agents', p: 'Cursor, Januari 2026', u: 'https://cursor.com/blog/agent-best-practices'},
  kodewillison: {n: 'Here’s how I use LLMs to help me write code', p: 'Simon Willison, Maret 2025', u: 'https://simonwillison.net/2025/Mar/11/using-llms-for-code/'},
  kodeveracode: {n: 'GenAI Code Security Report', p: 'Veracode, penjual alat keamanan aplikasi, Juli 2025', u: 'https://www.veracode.com/blog/genai-code-security-report/'},
  kodepaket: {n: 'We Have a Package for You!', p: 'Penelitian paket rekaan oleh AI, USENIX Security 2025, dibaca ringkasannya', u: 'https://arxiv.org/abs/2406.10279'},
  kodeyakin: {n: 'Do Users Write More Insecure Code with AI Assistants?', p: 'CCS 2023, memakai model lama, dibaca ringkasannya', u: 'https://arxiv.org/abs/2211.03622'},
  kodekunci: {n: 'Understanding API keys', p: 'Dokumentasi Supabase', u: 'https://supabase.com/docs/guides/api/api-keys'},
}).map(([k, v]) => [k, {baca: 'langsung', ...v, k: 'Kode'}])));
