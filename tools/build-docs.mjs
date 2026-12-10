// Builds docs/**/index.html from docs-src/*.md. No dependencies: run `node tools/build-docs.mjs`.
// The Markdown subset: # and ## headings, paragraphs, - and 1. lists, tables, fenced code,
// `code`, **bold** and [links](url).
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_CSS = '/assets/site.css?v=5';
const DOCS_CSS = '/assets/docs.css?v=3';

const NAV = [
  ['Getting started', ['introduction', 'installation', 'first-steps']],
  ['Using Clovolio', ['goals-and-check-ins', 'timeline', 'illiquid-assets', 'import', 'household']],
  ['Self-hosting', ['https', 'email-prices-ai', 'backups', 'upgrades', 'settings']],
  ['Help', ['faq']],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => s.toLowerCase().replace(/[`*]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const url = (slug) => (slug === 'introduction' ? '/docs/' : `/docs/${slug}/`);

function inline(text) {
  const codes = [];
  let s = esc(text).replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, href) => {
    const ext = /^https?:/.test(href);
    return `<a href="${href}"${ext ? ' rel="noopener"' : ''}>${t}</a>`;
  });
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

function render(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  const out = [];
  const toc = [];
  let title = '';
  let lede = '';
  let i = 0;
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) {
      const lang = l.slice(3).trim();
      const body = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) body.push(lines[i]);
      i++;
      out.push(`<div class="code"><span class="lang">${esc(lang || 'text')}</span><pre><code>${esc(body.join('\n'))}</code></pre></div>`);
      continue;
    }
    const img = l.match(/^!\[(.*?)\]\((\S+?)(?: "(.*)")?\)$/);
    if (img) {
      const [, alt, src, cap] = img;
      const size = /\.svg(\?|$)/.test(src) ? 'width="960" height="400"' : 'width="1280" height="800"';
      out.push(`<figure class="shot"><img src="${src}" alt="${esc(alt)}" ${size} loading="lazy" decoding="async" />${cap ? `<figcaption>${inline(cap)}</figcaption>` : ''}</figure>`);
      i++;
      continue;
    }
    if (l.startsWith('# ')) { title = l.slice(2).trim(); i++; continue; }
    if (l.startsWith('## ')) {
      const t = l.slice(3).trim();
      const id = slugify(t);
      toc.push([id, t]);
      out.push(`<h2 id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inline(t)}</h2>`);
      i++;
      continue;
    }
    if (l.startsWith('|')) {
      const head = cells(l);
      const rows = [];
      for (i += 2; i < lines.length && lines[i].startsWith('|'); i++) rows.push(cells(lines[i]));
      out.push(`<div class="table"><table><thead><tr>${head.map((h) => `<th scope="col">${inline(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    const ol = /^\d+\. /.test(l);
    if (ol || l.startsWith('- ')) {
      const items = [];
      while (i < lines.length && (ol ? /^\d+\. /.test(lines[i]) : lines[i].startsWith('- '))) {
        items.push(lines[i].replace(/^(\d+\.|-) /, ''));
        i++;
      }
      const tag = ol ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#|```|\||- |\d+\. |!\[)/.test(lines[i])) para.push(lines[i++].trim());
    const text = para.join(' ');
    if (!lede) lede = text.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    out.push(`<p>${inline(text)}</p>`);
  }
  return { title, lede, toc, html: out.join('\n') };
}

const order = NAV.flatMap(([, slugs]) => slugs);
const pages = Object.fromEntries(order.map((slug) => [slug, render(readFileSync(join(root, 'docs-src', `${slug}.md`), 'utf8'))]));

const GITHUB = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>';

function page(slug) {
  const p = pages[slug];
  const n = order.indexOf(slug);
  const prev = order[n - 1];
  const next = order[n + 1];
  const group = NAV.find(([, s]) => s.includes(slug))[0];
  const side = NAV.map(([name, slugs]) => `<p class="group">${name}</p><ul>${slugs.map((s) => `<li><a href="${url(s)}"${s === slug ? ' aria-current="page"' : ''}>${esc(pages[s].title)}</a></li>`).join('')}</ul>`).join('');
  const toc = p.toc.length > 1 ? `<aside class="toc" aria-label="On this page"><p class="group">On this page</p><ul>${p.toc.map(([id, t]) => `<li><a href="#${id}">${inline(t)}</a></li>`).join('')}</ul></aside>` : '<aside class="toc"></aside>';
  const pager = `<nav class="pager" aria-label="Previous and next">${prev ? `<a class="prev" href="${url(prev)}"><span>Previous</span>${esc(pages[prev].title)}</a>` : '<span></span>'}${next ? `<a class="next" href="${url(next)}"><span>Next</span>${esc(pages[next].title)}</a>` : '<span></span>'}</nav>`;
  const desc = p.lede.length > 158 ? `${p.lede.slice(0, 155).replace(/\s+\S*$/, '')}…` : p.lede;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(p.title)} | Clovolio docs</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="theme-color" content="#14213d" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
  <link rel="stylesheet" href="${SITE_CSS}" />
  <link rel="stylesheet" href="${DOCS_CSS}" />
</head>
<body class="docs">
<a class="skip" href="#doc">Skip to content</a>
<header class="top">
  <nav class="nav docs-nav" aria-label="Main">
    <a class="brand" href="/"><img src="/assets/icon.svg" alt="" width="34" height="34" />Clovolio <span class="tag">Docs</span></a>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/docs/installation/">Install</a></li>
      <li><a href="https://github.com/clovolio/clovolio/releases">Releases</a></li>
    </ul>
    <a class="btn btn-gold" href="https://github.com/clovolio/clovolio">${GITHUB} GitHub</a>
  </nav>
</header>
<div class="docs-grid">
  <nav class="side" aria-label="Docs">
    <button class="side-toggle" type="button" aria-expanded="false" aria-controls="side-list">${esc(group)}: ${esc(p.title)}</button>
    <div class="side-list" id="side-list">${side}</div>
  </nav>
  <main class="doc" id="doc">
    <p class="crumb">${esc(group)}</p>
    <h1>${esc(p.title)}</h1>
    ${p.html}
    ${pager}
    <p class="edit"><a href="https://github.com/clovolio/clovolio.github.io/blob/main/docs-src/${slug}.md">Edit this page on GitHub</a></p>
  </main>
  ${toc}
</div>
<footer class="foot docs-foot">
  <div class="legal"><span>Clovolio is free software under the GNU AGPL-3.0.</span><a href="https://github.com/clovolio/clovolio/issues">Questions and issues</a></div>
</footer>
<script src="/assets/site.js?v=2" defer></script>
</body>
</html>
`;
}

rmSync(join(root, 'docs'), { recursive: true, force: true });
for (const slug of order) {
  const dir = slug === 'introduction' ? join(root, 'docs') : join(root, 'docs', slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), page(slug));
}
console.log(`Built ${order.length} docs pages.`);
