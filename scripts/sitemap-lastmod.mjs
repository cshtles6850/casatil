// Sets each sitemap <lastmod> to the date its page content last changed in Git.
//
// Runs before `next build`. For every URL in public/sitemap.xml it walks the Git
// history of the files that hold that page's text (its object in lib/content*.ts,
// its block in lib/static-locale-content.ts, its page.tsx file, and the prices in
// lib/prices.ts for pages that show prices) and uses the date of the last commit
// that changed that text. Layout or component changes do not move the date.
//
// It never fails the build: if Git history is not available, the committed
// public/sitemap.xml is used unchanged.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const SITE_ORIGIN = 'https://cappadociaairportshuttle.com';
const REPO_URL = 'https://github.com/cshtles6850/casatil.git';
const SITEMAP_PATH = 'public/sitemap.xml';

const LOCALES = [
  { prefix: '', group: '(en)', content: 'lib/content.ts', staticKey: null },
  { prefix: '/zh-cn', group: '(zh)', content: 'lib/content-zh.ts', staticKey: null },
  { prefix: '/es', group: '(es)', content: 'lib/content-es.ts', staticKey: 'es' },
  { prefix: '/pt-br', group: '(pt)', content: 'lib/content-pt.ts', staticKey: 'pt-BR' },
  { prefix: '/ko', group: '(ko)', content: 'lib/content-ko.ts', staticKey: 'ko' },
  { prefix: '/ja', group: '(ja)', content: 'lib/content-ja.ts', staticKey: 'ja' },
];
const STATIC_PAGES = { '': 'home', 'about-us': 'about', 'contact-us': 'contact' };

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
}
function tryGit(args) {
  try { return git(args); } catch { return null; }
}

function ensureHistory() {
  if (tryGit(['rev-parse', '--is-inside-work-tree'])?.trim() !== 'true') return false;
  if (tryGit(['rev-parse', '--is-shallow-repository'])?.trim() === 'true') {
    const head = git(['rev-parse', 'HEAD']).trim();
    // Vercel clones only recent commits. Fetch the rest of the public history.
    const ok = tryGit(['fetch', '--quiet', '--unshallow', 'origin']) !== null
      || tryGit(['fetch', '--quiet', '--unshallow', REPO_URL, head]) !== null;
    if (!ok) return false;
  }
  return true;
}

// --- Reading a file at a commit, cached by blob id -------------------------
const blobAt = new Map();
const blobText = new Map();
function fileAt(sha, path) {
  const key = `${sha}:${path}`;
  if (!blobAt.has(key)) blobAt.set(key, tryGit(['rev-parse', `${sha}:${path}`])?.trim() ?? null);
  const blob = blobAt.get(key);
  if (!blob) return { blob: null, text: '' };
  if (!blobText.has(blob)) blobText.set(blob, git(['cat-file', 'blob', blob]));
  return { blob, text: blobText.get(blob) };
}

// --- Splitting files into per-page parts (cached by blob id) ---------------
const slugCache = new Map();
function slugParts({ blob, text }) {
  if (!blob) return new Map();
  if (slugCache.has(blob)) return slugCache.get(blob);
  const lines = text.split(/\r?\n/);
  const starts = [];
  lines.forEach((line, i) => {
    const m = line.match(/["']?slug["']?\s*:\s*["']([^"']+)["']/);
    if (m) starts.push({ i, slug: m[1] });
  });
  const parts = new Map();
  starts.forEach((s, k) => {
    const end = k + 1 < starts.length ? starts[k + 1].i : lines.length;
    parts.set(s.slug, lines.slice(s.i, end).join('\n'));
  });
  slugCache.set(blob, parts);
  return parts;
}

const staticCache = new Map();
function staticPart({ blob, text }, localeKey, section) {
  if (!blob) return '';
  const key = `${blob}:${localeKey}:${section}`;
  if (staticCache.has(key)) return staticCache.get(key);
  const lines = text.split(/\r?\n/);
  const localeRe = /^\s*['"]?(es|pt-BR|ko|ja)['"]?\s*:\s*\{/;
  const starts = [];
  lines.forEach((line, i) => { const m = line.match(localeRe); if (m) starts.push({ i, key: m[1] }); });
  const at = starts.findIndex((s) => s.key === localeKey);
  let result = '';
  if (at >= 0) {
    const block = lines.slice(starts[at].i, at + 1 < starts.length ? starts[at + 1].i : lines.length);
    const sectionRe = /^\s*(home|about|contact|privacy|contract|notFound)\s*:\s*\{/;
    const secStarts = [];
    block.forEach((line, i) => { const m = line.match(sectionRe); if (m) secStarts.push({ i, name: m[1] }); });
    const s = secStarts.findIndex((x) => x.name === section);
    if (s >= 0) result = block.slice(secStarts[s].i, s + 1 < secStarts.length ? secStarts[s + 1].i : block.length).join('\n');
  }
  staticCache.set(key, result);
  return result;
}

function priceNumbers({ text }) {
  return (text.match(/\d+(?:\.\d+)?/g) ?? []).join(',');
}

// --- What text makes up each URL -------------------------------------------
function pageFingerprint(sha, url) {
  const path = url.slice(SITE_ORIGIN.length) || '/';
  const locale = LOCALES.slice(1).find((l) => path === l.prefix || path.startsWith(`${l.prefix}/`)) ?? LOCALES[0];
  const rest = path.slice(locale.prefix.length).replace(/^\//, '');
  const prices = priceNumbers(fileAt(sha, 'lib/prices.ts'));

  if (rest in STATIC_PAGES) {
    const section = STATIC_PAGES[rest];
    const dir = `app/${locale.group}${locale.prefix}${rest ? `/${rest}` : ''}`;
    const pageFile = fileAt(sha, `${dir}/page.tsx`).text;
    const staticText = locale.staticKey ? staticPart(fileAt(sha, 'lib/static-locale-content.ts'), locale.staticKey, section) : '';
    if (!pageFile && !staticText) return null;
    return [pageFile, staticText, section === 'home' ? prices : ''].join('\u0000');
  }

  const part = slugParts(fileAt(sha, locale.content)).get(rest);
  if (!part) return null;
  return [part, prices].join('\u0000');
}

// --- Main ------------------------------------------------------------------
const xml = readFileSync(SITEMAP_PATH, 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

if (!ensureHistory()) {
  console.log('sitemap-lastmod: Git history not available; keeping committed sitemap.xml.');
  process.exit(0);
}

try {
  const watched = ['lib/content.ts', 'lib/content-zh.ts', 'lib/content-es.ts', 'lib/content-pt.ts', 'lib/content-ko.ts', 'lib/content-ja.ts', 'lib/static-locale-content.ts', 'lib/prices.ts', 'app'];
  const commits = git(['log', '--reverse', '--format=%H %cI', 'HEAD', '--', ...watched])
    .trim().split('\n').filter(Boolean).map((line) => { const [sha, date] = line.split(' '); return { sha, date }; });

  const last = new Map();
  const lastDate = new Map();
  for (const { sha, date } of commits) {
    for (const url of urls) {
      const fp = pageFingerprint(sha, url);
      if (fp === null) continue;
      if (last.get(url) !== fp) { last.set(url, fp); lastDate.set(url, date); }
    }
  }

  let changed = 0;
  const out = xml.replace(/<url>([\s\S]*?)<\/url>/g, (block) => {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const date = loc && lastDate.get(loc);
    if (!date) return block;
    const next = block.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${date}</lastmod>`);
    if (next !== block) changed += 1;
    return next;
  });

  const missing = urls.filter((u) => !lastDate.has(u));
  writeFileSync(SITEMAP_PATH, out);
  console.log(`sitemap-lastmod: ${urls.length} URLs, ${changed} lastmod values updated from ${commits.length} commits.${missing.length ? ` No source found for: ${missing.join(', ')}` : ''}`);
} catch (error) {
  console.log(`sitemap-lastmod: skipped (${error.message}); keeping committed sitemap.xml.`);
  writeFileSync(SITEMAP_PATH, xml);
}
