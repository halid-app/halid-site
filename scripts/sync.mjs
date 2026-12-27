// Copies the guides from the app repo and records the latest release, before each build.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const app = path.resolve(root, process.env.HALID_REPO ?? '../halid');
const out = path.join(root, 'src/content/docs/guides');

import { GUIDES, SEO } from './guides.mjs';
const names = GUIDES.flatMap(([, ns]) => ns);
const source = n => path.join(app, 'docs', n === 'cameras' ? 'cameras.md' : `guide/${n}.md`);

const link = (href, from) => {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [file, hash] = href.split('#');
  const name = path.basename(file, '.md');
  if (names.includes(name)) return `/guides/${name}/${hash ? '#' + hash : ''}`;
  return `https://github.com/halid-app/halid/blob/main/${path.posix.normalize(`docs/${from === 'cameras' ? '' : 'guide/'}${file}`)}`;
};

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const firstLines = {};
for (const n of names) {
  if (!fs.existsSync(source(n))) throw new Error(`guide "${n}" is listed in scripts/guides.mjs but ${source(n)} doesn't exist: update the list`);
  const md = fs.readFileSync(source(n), 'utf8');
  const title = md.match(/^# (.+)$/m)[1];
  let body = md.replace(/^# .+\n+/m, '');
  body = body.replace(/\]\(([^)\s]+)\)/g, (_, h) => `](${link(h, n)})`);
  const lede = body.split('\n\n').find(p => /^[A-Za-z`*\[]/.test(p.trim())).replace(/\s+/g, ' ').replace(/`([^`]+)`/g, '$1').replace(/\*\*?([^*]+)\*\*?/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  firstLines[n] = lede.split(/(?<=\.)\s/)[0];
  if (!SEO[n]) throw new Error(`guide "${n}" has no search title and description in scripts/guides.mjs`);
  const [seoTitle, description] = SEO[n];
  fs.writeFileSync(path.join(out, `${n}.md`), `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nhead: [{"tag": "title", "content": ${JSON.stringify(seoTitle)}}, {"tag": "meta", "attrs": {"property": "og:title", "content": ${JSON.stringify(seoTitle.replace(/ \| Halid$/, ''))}}}]\n---\n\n${body}`);
}
const card = ([group, ns], k) => `<section class="gi-group"><h2><span class="num">${k + 1}</span>${group}</h2><ul>${k === 0 ? '<li><a href="/download/"><strong>Install</strong><span>Download Halid, and open it the first time past the warning.</span></a></li>' : ''}${ns.map(n => `<li><a href="/guides/${n}/"><strong>${fs.readFileSync(source(n), 'utf8').match(/^# (.+)$/m)[1]}</strong><span>${firstLines[n].replace(/</g, '&lt;')}</span></a></li>`).join('')}</ul></section>`;
fs.writeFileSync(path.join(out, 'index.mdx'), `---\ntitle: Guides\ndescription: How to convert a roll of camera-scanned negatives with Halid, from import to export.\ntemplate: splash\npagefind: false\n---\n\nFrom a folder of camera scans to finished files. The guides follow one roll, in the order you'll meet each step.\n\n<div class="gi-groups">\n${GUIDES.map(card).join('\n')}\n</div>\n`);

// The latest release, so the download links name its files.
const relFile = path.join(root, 'src/data/release.json');
try {
  const res = await fetch('https://api.github.com/repos/halid-app/halid/releases/latest', { signal: AbortSignal.timeout(15000), headers: { accept: 'application/vnd.github+json', 'user-agent': 'halid-site-build' } });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const r = await res.json();
  const need = [/\.dmg$/, /x64-setup\.exe$/, /\.AppImage$/, /\.deb$/, /^SHA256SUMS\.txt$/];
  const missing = need.filter(re => !r.assets.some(a => re.test(a.name)));
  if (missing.length) throw new Error(`release ${r.tag_name} lacks ${missing.join(', ')}`);
  const release = { tag: r.tag_name, version: r.tag_name.replace(/^v/, ''), assets: r.assets.map(a => ({ name: a.name, size: a.size, url: a.browser_download_url })) };
  fs.writeFileSync(relFile, JSON.stringify(release, null, 2) + '\n');
  console.log(`sync: ${names.length} guides, release ${release.tag}`);
} catch (e) {
  if (!fs.existsSync(relFile)) throw e;
  console.warn(`sync: ${names.length} guides; kept the saved release (${e.message})`);
}
