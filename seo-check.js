// Проста SEO-перевірка index.html
const html = require('fs').readFileSync('index.html', 'utf8');
const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '';
const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '';
const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map(m => Number(m[1]));

const checks = [
  ['lang="uk"', /<html[^>]*lang="uk"/i.test(html)],
  [`title: ${title.length} знаків (30–65)`, title.length >= 30 && title.length <= 65],
  [`description: ${desc.length} знаків (70–160)`, desc.length >= 70 && desc.length <= 160],
  ['viewport', /name="viewport"/i.test(html)],
  ['рівно один H1', levels.filter(l => l === 1).length === 1],
  ['заголовки без пропуску рівнів', levels.every((l, i) => l <= (levels[i - 1] || 0) + 1)],
  ['canonical', /rel="canonical"/i.test(html)],
  ['JSON-LD читається', (() => { try { JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]); return true; } catch { return false; } })()],
  ['robots.txt і sitemap.xml', ['robots.txt', 'sitemap.xml'].every(f => require('fs').existsSync(f))],
  ['усі img мають alt', (html.match(/<img\b[^>]*>/gi) || []).every(t => /\salt=/.test(t))],
];

for (const [name, ok] of checks) console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}`);
process.exit(checks.every(c => c[1]) ? 0 : 1);
