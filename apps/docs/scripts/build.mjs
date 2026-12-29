// Builds the site: site/landing.html -> dist/index.html,
// content/*.md + site/template.html -> dist/docs/index.html
// Usage: node scripts/build.mjs [--watch]
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, watch } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import hljs from 'highlight.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = join(root, 'content');
const dist = join(root, 'dist');
const outFile = join(dist, 'docs', 'index.html');

const slugify = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CALLOUTS = { NOTE: 'Note', TIP: 'Tip', WARNING: 'Warning' };

function parseFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { meta: {}, body: src };
  const meta = Object.fromEntries(
    m[1].split('\n').filter(Boolean).map((l) => {
      const i = l.indexOf(':');
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
  );
  return { meta, body: src.slice(m[0].length) };
}

function renderPage(slug, src) {
  const { meta, body } = parseFrontmatter(src);
  const headings = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const id = slugify(html);
        if (depth === 2 || depth === 3) headings.push({ id, text: html.replace(/<[^>]+>/g, ''), level: depth });
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = (lang || '').split(/\s/)[0];
        const out = language && hljs.getLanguage(language)
          ? hljs.highlight(text, { language }).value
          : escape(text);
        return `<div class="code"><button type="button" class="copy">Copy</button><pre><code>${out}</code></pre></div>
`;
      },
      blockquote({ tokens }) {
        let html = this.parser.parse(tokens);
        const m = html.match(/^<p>\[!(NOTE|TIP|WARNING)\]\s*/);
        if (!m) return `<blockquote>${html}</blockquote>\n`;
        html = html.replace(m[0], '<p>');
        return `<aside class="callout ${m[1].toLowerCase()}"><strong>${CALLOUTS[m[1]]}</strong>${html}</aside>\n`;
      },
    },
  });
  // Wrap tables so they scroll on small screens
  const html = marked.parse(body)
    .replace(/<table>/g, '<div class="scroll"><table>')
    .replace(/<\/table>/g, '</table></div>');
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return { slug, title: meta.title || slug, description: meta.description || '', html, headings, text };
}

function build() {
  const nav = JSON.parse(readFileSync(join(contentDir, 'nav.json'), 'utf8'));
  const pages = [];
  for (const group of nav) {
    for (const slug of group.pages) {
      const src = readFileSync(join(contentDir, `${slug}.md`), 'utf8');
      pages.push({ ...renderPage(slug, src), group: group.title });
    }
  }
  const data = JSON.stringify({ nav, pages }).replace(/</g, '\\u003c');
  const template = readFileSync(join(root, 'site', 'template.html'), 'utf8');
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, template.replace('/*__DOCS__*/null', data));
  copyFileSync(join(root, 'site', 'landing.html'), join(dist, 'index.html'));
  console.log(`Built landing -> dist/index.html, ${pages.length} pages -> dist/docs/index.html`);
}

build();

if (process.argv.includes('--watch')) {
  let t;
  for (const dir of [contentDir, join(root, 'site')]) {
    watch(dir, () => {
      clearTimeout(t);
      t = setTimeout(() => {
        try { build(); } catch (e) { console.error(e.message); }
      }, 80);
    });
  }
  console.log('Watching content/ and site/. Open dist/index.html in a browser.');
}
