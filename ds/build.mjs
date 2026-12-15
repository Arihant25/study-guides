// Build: node build.mjs
// Each page of the DS 2026 prep guide is one file in src/2026/. This script wraps it in the shared
// head, sidebar and scripts, builds the "On this page" list from its <h2 id> headings, renders
// \( \) and \[ \] TeX to MathML with temml, and writes 2026/<slug>/index.html.
import fs from 'node:fs';
import path from 'node:path';
import temml from 'temml';

const PAGES = [
  { slug: '', src: 'start.html', n: '0', title: 'Start here', sub: 'How the course runs, what to revise, the plan' },
  { slug: 'basics', src: 'basics.html', n: 'B', title: 'Basics', sub: 'Logs, ceilings, bytes, binary, sets, bags, relational algebra' },
  { slug: 'storage', src: 'storage.html', n: '1', title: 'Storage', sub: 'L01–L06: relations, data types, pages, files, external hashing' },
  { slug: 'indexing', src: 'indexing.html', n: '2', title: 'Hashing and indexes', sub: 'L07–L10, L16: dynamic hashing, indexes, B+-trees, bitmaps' },
  { slug: 'execution', src: 'execution.html', n: '3', title: 'Operators and buffers', sub: 'L11–L15: columnar storage, joins, distribution, buffer pool' },
  { slug: 'transactions', src: 'transactions.html', n: '4', title: 'Transactions', sub: 'L17–L22: serializability, 2PL, timestamps, OCC, MVCC, Quiz 2' },
  { slug: 'queries', src: 'queries.html', n: '5', title: 'Query processing', sub: 'L23–L25: query trees, size estimates, join order, the assignment' },
  { slug: 'practice', src: 'practice.html', n: 'P', title: 'Practice papers', sub: 'A mock mid-sem and a mock end-sem, written for this guide' },
  { slug: 'sheet', src: 'sheet.html', n: 'F', title: 'Formula sheet', sub: 'Every formula on one page, with where it comes from' },
];

const SITE = 'DS 2026 prep';
const css = fs.readFileSync('src/style.css', 'utf8');
const macros = { '\\join': '\\bowtie', '\\R': '\\mathbb{R}', '\\T': '^{\\mathsf T}', '\\argmax': '\\operatorname*{arg\\,max}', '\\argmin': '\\operatorname*{arg\\,min}' };
let errors = 0;
const render = (tex, display) => {
  try { return temml.renderToString(tex, { displayMode: display, throwOnError: true, macros }); }
  catch (e) { errors++; console.error('TeX error:', e.message, '\n  in:', tex.slice(0, 140)); return `<span style="color:red">[TeX error]</span>`; }
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const strip = s => s.replace(/<[^>]+>/g, '').replace(/\\\(|\\\)/g, '').replace(/\s+/g, ' ').trim();

const built = PAGES.filter(p => fs.existsSync(path.join('src/2026', p.src)));

// <!--pyq:midsem#pyq-mid-1-9--> copies that past-paper question (its <div class="pyq"> block, with the
// statement and the worked answer) from the paper page into a topic section. The paper page stays the
// single source. The copy loses its id, its h3 becomes an h4, and it ends with a link back to the paper.
const PAPER = { transactions: 'Quiz 2 section', queries: 'assignment section', practice: 'practice papers' };
function pickPyq(fromSlug, id, intoSlug) {
  const src = fs.readFileSync(path.join('src/2026', fromSlug + '.html'), 'utf8');
  const at = src.indexOf(`<div class="pyq" id="${id}">`);
  if (at < 0) throw new Error(`pyq: no ${id} in ${fromSlug}`);
  let depth = 0, end = -1;
  const re = /<div\b|<\/div>/g; re.lastIndex = at;
  for (let m; (m = re.exec(src));) { depth += m[0] === '</div>' ? -1 : 1; if (depth === 0) { end = re.lastIndex; break; } }
  let block = src.slice(at, end).replace(` id="${id}"`, '').replace(/<h3([^>]*)>/g, '<h4$1>').replace(/<\/h3>/g, '</h4>');
  // links like href="#mlp" in the copy mean the paper page's own sections, so point them back there
  if (fromSlug !== intoSlug) block = block.replace(/href="#([\w-]+)"/g, (m, a) => (intoSlug ? `href="../${fromSlug}/#${a}"` : `href="${fromSlug}/#${a}"`));
  const where = fromSlug === intoSlug ? `#${id}` : `../${fromSlug}/#${id}`;
  return block.replace(/<\/div>$/, `<p class="pyqsrc">This question is also in the <a href="${where}">${PAPER[fromSlug]}</a>.</p>\n</div>`);
}

for (const page of built) {
  const root = page.slug ? '../' : '';       // from this page back to ds/2026/
  const href = p => root + (p.slug ? p.slug + '/' : '');
  let body = fs.readFileSync(path.join('src/2026', page.src), 'utf8');
  body = body.replace(/<!--pyq:(\w+)#([\w-]+)-->/g, (m, from, id) => pickPyq(from, id, page.slug));
  body = body.replace(/\{\{ASSETS\}\}/g, root + '../assets/');
  const meta = (body.match(/<!--desc:([\s\S]*?)-->/) || [, page.sub])[1].trim();

  // "On this page": every <h2 id> becomes a sidebar link. Headings may hold TeX, so strip it.
  const heads = [...body.matchAll(/<h2 id="([\w-]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(m => ({ id: m[1], text: strip(m[2].replace(/<span class="num">[\s\S]*?<\/span>/, '')) }));
  const pagesNav = `<nav class="pages" aria-label="Pages of the guide">${built.map(p =>
    `<a href="${href(p)}"${p === page ? ' aria-current="page"' : ''}><b>${p.n}</b><span>${p.title}<small>${p.sub}</small></span></a>`).join('')}</nav>`;
  const toc = heads.map(h => `<a href="#${h.id}">${esc(h.text)}</a>`).join('\n');
  const i = built.indexOf(page), prev = built[i - 1], next = built[i + 1];
  const pager = `<nav class="pager" aria-label="Previous and next page">${prev ? `<a href="${href(prev)}"><small>Previous</small>${prev.title}</a>` : '<span></span>'}${next ? `<a class="nx" href="${href(next)}"><small>Next</small>${next.title}</a>` : '<span></span>'}</nav>`;

  let html = `<!doctype html>
<html lang="en">
<head>
<!-- Google tag (Google Analytics, property "Study Guides") -->
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MCC2MGJR"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<meta charset="utf-8">
<title>${page.slug ? page.title + ' · ' : ''}DS 2026 prep · Data Systems</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(meta)}">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${root}../../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<style>
${css}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to the notes</a>
<button class="themebtn" id="themebtn" type="button" aria-label="Switch colour theme (auto, light, dark)"><span class="ico" aria-hidden="true">◐</span> <span class="lbl">Auto</span></button>
<div class="wrap">
<aside class="toc">
  <div class="brand"><a href="${root}../">DS</a> · 2026 prep<small>Data Systems</small></div>
  ${pagesNav}
  <nav id="tocnav" aria-label="On this page">
  <div class="grp">On this page</div>
  ${toc}
  </nav>
  <a class="other" href="${root}../../">All study guides</a>
</aside>
<main id="main">
<div class="tocwrap-mobile">
<details class="mtoc"><summary><span class="here">${SITE} · ${page.title}</span><span class="mbtn">Menu</span></summary>
<div class="mpanel">
${pagesNav}
<div class="mgrp">On this page</div>
${toc}
<a href="${root}../../">All study guides</a>
</div>
</details>
</div>
${body}
${pager}
<p class="small credit">Built from the Spring 2026 offering of the course (slides and class notes by Kamal Karlapalem, IIIT Hyderabad. Part of L11 reuses slides by Matthias Boehm, TU Graz, and by Pulkit Singhal and Sheldon Tauro, Databricks). The slides, notes and assignments belong to their authors and are used here for study. Notes under <a href="${root}../../LICENSE-CONTENT">CC BY-SA 4.0</a>. Found a mistake? <a href="https://github.com/Arihant25/study-guides/issues/new/choose">Open an issue</a>.</p>
</main>
</div>
<button class="totop" id="totop" type="button" aria-label="Back to top">↑</button>
<script>
${fs.readFileSync('src/site.js', 'utf8')}
</script>
</body>
</html>
`;
  html = html.replace(/\\\[([\s\S]+?)\\\]/g, (m, t) => render(t.trim(), true));
  html = html.replace(/\\\(([\s\S]+?)\\\)/g, (m, t) => render(t.trim(), false));
  const out = path.join('2026', page.slug, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`${out} written (${(html.length / 1024).toFixed(0)} KB, ${heads.length} sections)`);
}
console.log(`${errors} TeX errors`);
if (errors) process.exit(1);
