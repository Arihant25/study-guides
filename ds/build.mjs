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
let errors = 0, noEst = 0;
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

// Times come only from the <span class="est"> tags. {{TIME}} is this page's total in words,
// {{TIME:storage}} another page's total, {{TIME:all}} the whole guide, and {{SECTIONS}} the
// "Read this first" table with one linked row per numbered section, divided by the page's parts.
const EST = /<span class="est">([\s\S]*?)<\/span>/;
const mins = t => { const h = t.match(/([\d.]+) h/), m = t.match(/(\d+) min/); return (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0); };
const total = p => [...fs.readFileSync(path.join('src/2026', p.src), 'utf8').matchAll(new RegExp(EST, 'g'))].reduce((s, m) => s + mins(m[1]), 0);
const short = n => [Math.floor(n / 60) && `${Math.floor(n / 60)} h`, n % 60 && `${n % 60} min`].filter(Boolean).join(' ');
const long = n => `${Math.floor(n / 60)} hours${n % 60 ? ` ${n % 60} minutes` : ''}`;
function sectionTable(src) {
  let rows = '', part = '';
  const group = t => { rows += `<tr class="grp"><th colspan="3" scope="colgroup">${t}</th></tr>\n`; };
  for (const m of src.matchAll(/<div class="part">([\s\S]*?)<\/div>|<h2 id="([\w-]+)"[^>]*>([\s\S]*?)<\/h2>\s*(<p class="slides"[^>]*>[\s\S]*?<\/p>)?/g)) {
    if (m[1]) { part = m[1].replace(/<span>/, ' · <span>'); group(part); continue; }
    const num = m[3].match(/<span class="num">([\s\S]*?)<\/span>/);
    if (!num) continue;
    if (m[2] === 'exam-hall' && !/exam/.test(part)) group('To finish');
    const name = m[3].replace(num[0], '').replace(EST, ''), s = m[4] || '';
    const from = (s.match(/data-from="([^"]*)"/) || [])[1]
      ?? [...new Set(s.match(/\bL\d\d\b/g) || []), ...(/class notes/i.test(s) ? ['class notes'] : [])].join(', ');
    rows += `<tr><td><a href="#${m[2]}">${num[1]} ${name}</a></td><td>${from.replace(/^c/, 'C')}</td><td class="nw">${(m[3].match(EST) || [, ''])[1]}</td></tr>\n`;
  }
  return `<table class="tbl secs">\n<tr><th>Section</th><th>Lecture</th><th>Time</th></tr>\n${rows}</table>`;
}

for (const page of built) {
  const root = page.slug ? '../' : '';       // from this page back to ds/2026/
  const href = p => root + (p.slug ? p.slug + '/' : '');
  let body = fs.readFileSync(path.join('src/2026', page.src), 'utf8');
  body = body.replace(/<!--pyq:(\w+)#([\w-]+)-->/g, (m, from, id) => pickPyq(from, id, page.slug));
  body = body.replace(/\{\{ASSETS\}\}/g, root + '../assets/');
  body = body.replace('{{SECTIONS}}', () => sectionTable(body));
  body = body.replace(/\{\{TIME(?::([\w-]+))?\}\}/g, (m, slug) => {
    if (!slug) return long(total(page));
    if (slug === 'all') return `${Math.round(built.reduce((s, p) => s + total(p), 0) / 60)} hours`;
    const p = built.find(p => p.slug === slug);
    if (!p) throw new Error(`TIME: no page ${slug}`);
    return short(total(p));
  });
  const meta = (body.match(/<!--desc:([\s\S]*?)-->/) || [, page.sub])[1].trim();

  // "On this page": every <h2 id> becomes a sidebar link. Headings may hold TeX, so strip it.
  // The list is numbered with each heading's own section number (1.1, B.2, ...); a page with
  // no numbered headings counts 1, 2, 3.
  // A numbered heading carries its time estimate as <span class="est">35 min</span>. The estimate
  // shows next to the heading but is kept out of the sidebar list, and every numbered heading needs one.
  const heads = [...body.matchAll(/<h2 id="([\w-]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(m => ({ id: m[1], num: strip((m[2].match(/<span class="num">([\s\S]*?)<\/span>/) || [, ''])[1]), est: /<span class="est">/.test(m[2]), text: strip(m[2].replace(/<span class="num">[\s\S]*?<\/span>/, '').replace(/<span class="est">[\s\S]*?<\/span>/, '')) }));
  heads.filter(h => h.num && !h.est).forEach(h => { noEst++; console.error(`No time estimate: ${page.src} ${h.num} ${h.text}`); });
  body = body.replace(/<span class="est">([\s\S]*?)<\/span>/g, '<span class="est"><span class="sr">, time to budget </span>$1</span>');
  if (!heads.some(h => h.num)) heads.forEach((h, k) => { h.num = String(k + 1); });
  const pagesNav = `<nav class="pages" aria-label="Pages of the guide">${built.map(p =>
    `<a href="${href(p)}"${p === page ? ' aria-current="page"' : ''}><b>${p.n}</b><span>${p.title}</span></a>`).join('')}</nav>`;
  const toc = heads.map(h => `<a class="tl" href="#${h.id}"><span class="tn">${esc(h.num)}</span><span>${esc(h.text)}</span></a>`).join('\n');
  const i = built.indexOf(page), prev = built[i - 1], next = built[i + 1];
  const pager = `<nav class="pager" aria-label="Previous and next page">${prev ? `<a href="${href(prev)}"><small>Previous</small>${prev.title}</a>` : '<span></span>'}${next ? `<a class="nx" href="${href(next)}"><small>Next</small>${next.title}</a>` : '<span></span>'}</nav>`;

  let html = `<!doctype html>
<html lang="en">
<head>
<!-- Google tag (Google Analytics, property "Study Guides"), loaded only after the visitor accepts the cookie banner -->
<script>
(function () {
  var KEY = 'sg-analytics-consent', ID = 'GTM-MCC2MGJR';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  function load() {
    if (window.sgTagLoaded) return;
    window.sgTagLoaded = true;
    gtag('js', new Date());
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID;
    document.head.appendChild(s);
  }
  function save(choice) { try { localStorage.setItem(KEY, choice); } catch (e) {} }
  function banner() {
    if (document.getElementById('sg-consent')) return;
    var css = document.createElement('style');
    css.textContent =
      '#sg-consent{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:540px;margin:0 auto;padding:14px 16px;border-radius:12px;' +
      'background:#fff;color:#1b1b1f;border:1px solid rgba(0,0,0,.16);box-shadow:0 8px 28px rgba(0,0,0,.18);font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
      '#sg-consent p{margin:0 0 10px}#sg-consent .sg-b{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}' +
      '#sg-consent button{font:inherit;font-weight:600;min-width:96px;padding:7px 14px;border-radius:8px;cursor:pointer;border:1px solid currentColor;background:transparent;color:inherit}' +
      '#sg-consent button[data-c=granted]{background:#1b1b1f;border-color:#1b1b1f;color:#fff}' +
      '#sg-consent button:focus-visible{outline:2px solid #3b6fd8;outline-offset:2px}' +
      '@media (prefers-color-scheme:dark){:root:not([data-theme=light]) #sg-consent{background:#1f2024;color:#ececf1;border-color:rgba(255,255,255,.18)}' +
      ':root:not([data-theme=light]) #sg-consent button[data-c=granted]{background:#ececf1;border-color:#ececf1;color:#151518}}' +
      ':root[data-theme=dark] #sg-consent{background:#1f2024;color:#ececf1;border-color:rgba(255,255,255,.18)}' +
      ':root[data-theme=dark] #sg-consent button[data-c=granted]{background:#ececf1;border-color:#ececf1;color:#151518}' +
      '@media print{#sg-consent{display:none}}';
    document.head.appendChild(css);
    var box = document.createElement('div');
    box.id = 'sg-consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = '<p>This site uses Google Analytics cookies to count visits and see which guides people read. Analytics stays off unless you accept.</p>' +
      '<div class="sg-b"><button type="button" data-c="denied">Decline</button><button type="button" data-c="granted">Accept</button></div>';
    box.addEventListener('click', function (e) {
      var choice = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!choice) return;
      save(choice);
      if (choice === 'granted') load();
      box.remove();
    });
    document.body.appendChild(box);
  }
  window.sgCookieSettings = function () { try { localStorage.removeItem(KEY); } catch (e) {} banner(); };
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === 'granted') load();
  else if (choice !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
    else banner();
  }
})();
</script>
<meta charset="utf-8">
<title>${page.slug ? page.title + ' · ' : ''}DS 2026 prep · Data Systems</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(meta)}">
<link rel="canonical" href="https://arihant25.github.io/study-guides/ds/2026/${page.slug ? page.slug + '/' : ''}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Study Guides">
<meta property="og:title" content="${page.slug ? page.title + ' · ' : ''}DS 2026 prep · Data Systems">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:url" content="https://arihant25.github.io/study-guides/ds/2026/${page.slug ? page.slug + '/' : ''}">
<meta property="og:image" content="https://arihant25.github.io/study-guides/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${root}../../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,400..700;1,400..700&family=JetBrains+Mono:wght@400;500&display=swap">
<style>
${css}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to the notes</a>
<div class="progress" id="progress" aria-hidden="true"></div>
<button class="themebtn" id="themebtn" type="button" aria-label="Switch colour theme (auto, light, dark)"><span class="ico" aria-hidden="true">◐</span> <span class="lbl">Auto</span></button>
<div class="wrap">
<aside class="toc">
  <div class="brand"><a href="${root}../">DS · 2026 prep<small>Data Systems</small></a></div>
  <nav id="tocnav" aria-label="On this page">
  <div class="grp">On this page</div>
  ${toc}
  </nav>
  <div class="grp all">All pages</div>
  ${pagesNav}
  <a class="other" href="${root}../../">All study guides</a>
</aside>
<main id="main">
<div class="tocwrap-mobile">
<details class="mtoc"><summary><span class="here">${SITE} · ${page.title}</span><span class="mbtn">Menu</span></summary>
<div class="mpanel">
<div class="mgrp">On this page</div>
${toc}
<div class="mgrp all">All pages</div>
${pagesNav}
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
console.log(`${noEst} sections without a time estimate`);
if (errors || noEst) process.exit(1);
