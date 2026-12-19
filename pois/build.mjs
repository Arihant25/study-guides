// Build: node build.mjs
// Each page of the POIS 2026 guide is one Markdown file in src/2026/. This script turns it into
// 2026/<slug>/index.html. The README explains the block syntax (::: q, ::: game, ::: exam and so on).
// It stops with an error if any question from the four banks is missing or appears twice.
import fs from 'node:fs';
import path from 'node:path';
import temml from 'temml';
import { marked } from 'marked';

const PAGES = [
  { slug: '', src: 'start.md', n: '0', title: 'Start here', sub: 'How the course runs and what to do first' },
  { slug: 'basics', src: 'basics.md', n: 'B', title: 'Basics', sub: 'Bits, chance, remainders, and how security proofs work' },
  { slug: 'encryption', src: 'encryption.md', n: '1', title: 'Secrecy and randomness', sub: 'Problem Set 1: ciphers, PRGs, PRFs, CPA security' },
  { slug: 'integrity', src: 'integrity.md', n: '2', title: 'Integrity and hashing', sub: 'Problem Set 2: groups, MACs, hash functions, CCA security' },
  { slug: 'public-key', src: 'public-key.md', n: '3', title: 'Public keys and sharing', sub: 'Quiz 2 set: RSA, El Gamal, signatures, Shamir' },
  { slug: 'protocols', src: 'protocols.md', n: '4', title: 'Protocols and agreement', sub: 'Problem Set 4: OT, MPC, Byzantine agreement, blockchain' },
  { slug: 'quantum', src: 'quantum.md', n: '5', title: 'Quantum', sub: 'Problem Set 4: BB84, teleportation, no-cloning, Bell, Shor' },
  { slug: 'questions', src: 'questions.md', n: 'Q', title: 'All 111 questions', sub: 'Find any bank question by its number, and tick it off' },
  { slug: 'sheet', src: 'sheet.md', n: 'F', title: 'Definition sheet', sub: 'Every definition, construction and bound on one page' },
];
const BANKS = [
  { id: 'PS1', name: 'Problem Set 1', date: 'January 2026', count: 28 },
  { id: 'PS2', name: 'Problem Set 2', date: '24 February 2026', count: 29 },
  { id: 'Q2', name: 'Quiz 2 problem set', date: 'March 2026', count: 22 },
  { id: 'PS4', name: 'Problem Set 4, the end-sem set', date: 'April 2026', count: 32 },
];
const TYPES = { attack: 'Break it', reduce: 'Prove by reduction', counter: 'Prove or disprove', count: 'Count or use algebra', compute: 'Compute', explain: 'Explain or design' };
const LEVELS = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const level = l => `<span class="lv ${l}"><i aria-hidden="true"></i>${LEVELS[l]}</span>`;
const URL = 'https://arihant25.github.io/study-guides/pois/2026/';

const css = fs.readFileSync('src/style.css', 'utf8'), js = fs.readFileSync('src/site.js', 'utf8'), gtag = fs.readFileSync('src/gtag.html', 'utf8').trim();
const macros = {
  '\\Enc': '\\mathsf{Enc}', '\\Dec': '\\mathsf{Dec}', '\\Gen': '\\mathsf{Gen}', '\\Mac': '\\mathsf{Mac}', '\\Vrfy': '\\mathsf{Vrfy}',
  '\\bits': '\\{0,1\\}', '\\cat': '\\mathbin{\\Vert}', '\\Z': '\\mathbb{Z}', '\\F': '\\mathbb{F}', '\\G': '\\mathbb{G}', '\\M': '\\mathcal{M}',
  '\\negl': '\\mathsf{negl}', '\\adv': '\\mathcal{A}', '\\red': '\\mathcal{B}',
  '\\ket': '|#1\\rangle', '\\bra': '\\langle#1|', '\\bk': '\\langle#1|#2\\rangle', '\\kb': '|#1\\rangle\\langle#2|',
};
let errors = 0;
const fail = m => { errors++; console.error('ERROR', m); };
const tex = (t, display) => {
  try { return temml.renderToString(t, { displayMode: display, throwOnError: true, macros: { ...macros } }); }
  catch (e) { fail('TeX: ' + e.message + '\n   in: ' + t.slice(0, 140)); return ''; }
};
// Long inline maths cannot wrap on a phone, so split it at top-level relations and joins.
function splitInline(t) {
  if (t.length < 22 || /\\left|\\begin|\\middle/.test(t)) return [t];
  const out = []; let depth = 0, cur = '';
  for (let i = 0; i < t.length;) {
    const m = /^\\not\\[a-zA-Z]+|^\\[a-zA-Z]+|^\\./.exec(t.slice(i)), tok = m ? m[0] : t[i];
    if (tok === '{' || tok === '(' || tok === '[' || tok === '\\{' || tok === '\\langle') depth++;
    if (tok === '}' || tok === ')' || tok === ']' || tok === '\\}' || tok === '\\rangle') depth--;
    const rel = /^(=|\\not\\equiv|\\(le|ge|ne|equiv|approx|in|to|mapsto|oplus|cat|iff|Rightarrow))$/.test(tok);
    if (tok === '+' && depth === 0 && cur.replace(/\\[a-z]+/gi, 'x').length > 16 && t.length > 34) { out.push(cur); cur = '{}+'; }
    else if (depth === 0 && rel && cur.trim().length > 5) { out.push(cur); cur = '{}' + tok; }
    else if (depth === 0 && tok === ',' && cur.trim().length > 8) { out.push(cur + ','); cur = ''; }
    else cur += tok;
    i += tok.length;
  }
  if (cur.trim()) out.push(cur);
  return out;
}
// Display maths becomes a row of pieces, cut before top-level relations, that wraps on a narrow screen.
function displayTex(t) {
  const out = []; let depth = 0, cur = '';
  for (let i = 0; i < t.length;) {
    const m = /^\\(left|right|begin|end)(?![a-zA-Z])|^\\not\\[a-zA-Z]+|^\\[a-zA-Z]+|^\\./.exec(t.slice(i)), tok = m ? m[0] : t[i];
    if (/^(\{|\\left|\\begin|\(|\[|\\\{)$/.test(tok)) depth++;
    if (/^(\}|\\right|\\end|\)|\]|\\\})$/.test(tok)) depth--;
    if (depth === 0 && /^(=|<|>|\\(le|ge|equiv|approx))$/.test(tok) && cur.trim().length > 3) { out.push(cur); cur = '{}' + tok; }
    else if (depth === 0 && tok === '\\cdot' && cur.length > 30) { out.push(cur); cur = '{}\\cdot '; }
    else if (depth === 0 && /^\\q+uad$/.test(tok)) { out.push(cur); cur = ''; }
    else cur += tok;
    i += tok.length;
  }
  if (cur.trim()) out.push(cur);
  return out.length < 2 ? `<div class="eq">${tex(t, true)}</div>` : `<div class="eq flow${/\\q+uad/.test(t) ? ' gap' : ''}">${out.map(x => tex(x, true)).join('')}</div>`;
}
// Punctuation after maths stays attached to its last piece.
const inlineTex = (t, end = '') => splitInline(t).map((x, i, a) => end && i === a.length - 1 ? `<span class="nb">${tex(x, false)}${end}</span>` : tex(x, false)).join('<wbr>');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const plain = s => s.replace(/\$([^$]+)\$/g, (m, t) => t.replace(/[\\{}]/g, '')).replace(/<[^>]+>/g, '').replace(/\*/g, '').trim();

// ---------- read every page once, so questions and sections can be linked from anywhere ----------
const Q = {}, SEC = {};
for (const p of PAGES) {
  p.raw = fs.readFileSync(path.join('src/2026', p.src), 'utf8').replace(/\r/g, '');
  p.secs = []; let sec = null;
  for (const line of p.raw.split('\n')) {
    let m = /^## (?:([\dBF]\.\d+) )?(.+?) \{#([\w-]+)(?: (\d+))?\}$/.exec(line);
    if (m) {
      sec = { num: m[1] || '', title: m[2], id: m[3], min: +m[4] || 0, page: p, qs: [] }; p.secs.push(sec);
      if (sec.num) { if (!sec.min) fail(`no time estimate: ${sec.num}`); if (SEC[sec.num]) fail('two sections ' + sec.num); SEC[sec.num] = sec; }
    } else if (/^## /.test(line)) fail('bad heading: ' + line);
    m = /^::: q (\w+)\.(\d+) \| (.+?) \| (\w+) \| (\w+)(?: bank:(\w+))?$/.exec(line);
    if (m) {
      const id = `${m[1]}.${m[2]}`; if (Q[id]) fail('question twice: ' + id); if (!TYPES[m[4]]) fail('bad type in ' + id); if (!LEVELS[m[5]]) fail('bad difficulty in ' + id);
      Q[id] = { id, bank: m[1], k: +m[2], title: m[3], type: m[4], level: m[5], bankLevel: m[6], page: p, anchor: id.toLowerCase().replace('.', '-') }; sec.qs.push(Q[id]);
    } else if (/^::: q /.test(line)) fail('bad question line: ' + line);
  }
}
for (const b of BANKS) for (let k = 1; k <= b.count; k++) if (!Q[`${b.id}.${k}`]) fail(`question missing: ${b.id}.${k}`);
const total = BANKS.reduce((a, b) => a + b.count, 0);
if (Object.keys(Q).length !== total) fail(`expected ${total} questions, found ${Object.keys(Q).length}`);

const dur = m => { const h = Math.floor(m / 60), r = m % 60; return [h ? h + ' h' : '', r ? r + ' min' : ''].filter(Boolean).join(' '); };
const sum = p => p.secs.reduce((a, s) => a + s.min, 0);

function makeRenderer(page) {
  const root = page.slug ? '../' : '';
  const href = (p, a) => (p === page ? '' : root + (p.slug ? p.slug + '/' : './')) + (a ? '#' + a : '');
  const link = key => {
    const [k, label] = key.split('|');
    if (Q[k]) return `<a class="ref" href="${href(Q[k].page, Q[k].anchor)}">${label || k.replace('.', '&nbsp;')}</a>`;
    if (SEC[k]) return `<a class="ref" href="${href(SEC[k].page, SEC[k].id)}">${label || 'section ' + k}</a>`;
    const p = PAGES.find(p => p.slug === k); if (p) return `<a href="${href(p)}">${label || p.title}</a>`;
    fail(`dead link [[${key}]] on ${page.src}`); return k;
  };
  // Maths is lifted out before Markdown runs, so underscores and stars in TeX stay untouched.
  const md = (src, inline) => {
    const store = [], put = h => `\uE000${store.push(h) - 1}\uE001`;
    src = src.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => '\n\n' + put(displayTex(t.trim())) + '\n\n')
      .replace(/\$([^$\n]+)\$([.,):;?]?)/g, (m, t, p) => put(inlineTex(t, p)))
      .replace(/\[\[([^\]]+)\]\]/g, (m, k) => put(link(k)));
    let h = inline ? marked.parseInline(src) : marked.parse(src);
    h = h.replace(/<p>\s*(\uE000\d+\uE001)\s*<\/p>/g, (m, x) => (/^<div/.test(store[+x.slice(1, -1)]) ? x : m));
    h = h.replace(/<table>/g, '<div class="tbl" tabindex="0"><table>').replace(/<\/table>/g, '</table></div>');
    for (let i = 0; i < 2; i++) h = h.replace(/\uE000(\d+)\uE001/g, (m, i) => store[+i]);
    return h;
  };
  // "- " lines are what to write. "? " lines under one are its explanation, one step per line.
  const writeLines = src => {
    let html = '', open = false, count = 0; // numbering runs on past a table, and restarts after a heading
    const close = () => { if (open) { html += '</ol>'; open = false; } };
    const items = []; let buf = '';
    const flush = () => { if (buf.trim()) items.push({ md: buf }); buf = ''; };
    for (const line of src.split('\n')) {
      if (/^- /.test(line)) { flush(); items.push({ line: line.slice(2), why: [] }); }
      else if (/^\? /.test(line)) { const l = items.at(-1); if (!l?.why) fail('"? " without a line above: ' + line); else l.why.push(line.slice(2)); }
      else buf += line + '\n';
    }
    flush();
    for (const it of items) {
      if (it.md) { close(); if (!/^\|[-| ]+\|$/m.test(it.md)) count = 0; html += md(it.md); continue; }
      if (!open) { html += `<ol class="lines"${count ? ` style="counter-reset:l ${count}"` : ''}>`; open = true; } count++;
      const w = it.why;
      html += `<li><div class="ln">${/\$\$/.test(it.line) ? md(it.line) : md(it.line, true)}</div>${w.length ? `<details class="why"><summary>Why${w.length > 1 ? ` (${w.length} steps)` : ''}</summary>${w.length > 1 ? `<ol>${w.map(x => `<li>${md(x, true)}</li>`).join('')}</ol>` : `<p>${md(w[0], true)}</p>`}</details>` : ''}</li>`;
    }
    close(); return html;
  };
  const game = (title, src) => {
    const rows = src.trim().split('\n').map(l => {
      const m = /^(C>|A>|C:|A:|W:|\.\.\.) ?(.*)$/.exec(l); if (!m) { fail('bad game line: ' + l); return ''; }
      const t = md(m[2], true);
      if (m[1] === 'C:') return `<div class="gc">${t}</div>`;
      if (m[1] === 'A:') return `<div class="ga">${t}</div>`;
      if (m[1] === 'C>') return `<div class="gm toa"><span>${t}</span></div>`;
      if (m[1] === 'A>') return `<div class="gm toc"><span>${t}</span></div>`;
      if (m[1] === 'W:') return `<div class="gw">${t}</div>`;
      return `<div class="gr">${t}</div>`;
    }).join('');
    const [name, left = 'Challenger', right = 'Adversary'] = title.split('|').map(s => s.trim());
    return `<figure class="game${/adv|eve|mallory|attacker|distinguisher/i.test(right) ? '' : ' fair'}"><figcaption>${md(name, true)}</figcaption><div class="lanes"><div class="gh">${md(left, true)}</div><div class="gh adv">${md(right, true)}</div>${rows}</div></figure>`;
  };
  const question = (head, src) => {
    const [id] = head.split(' | '), q = Q[id], parts = { ask: '', use: '', idea: '', write: '', note: '' };
    const bits = src.split(/^== (\w+)$/m), stmt = bits[0];
    for (let i = 1; i < bits.length; i += 2) { if (!(bits[i] in parts)) fail('bad part ' + bits[i] + ' in ' + id); parts[bits[i]] = bits[i + 1]; }
    for (const k of ['ask', 'use', 'idea', 'write']) if (!parts[k].trim()) fail(`${id} has no "${k}" part`);
    return `<article class="q" id="${q.anchor}" data-q="${id}">
<header><a class="qid" href="#${q.anchor}">${q.bank}<b>${q.k}</b></a><div><h3>${md(q.title, true)}</h3><p class="qt">${level(q.level)}<span>${TYPES[q.type]}</span>${q.bankLevel ? `<span>The bank calls it ${q.bankLevel}</span>` : ''}</p></div><button class="tick" type="button" aria-pressed="false" data-tick="${id}"><i></i>Done</button></header>
<div class="stmt">${md(stmt)}</div>
<div class="ask"><h4>In plain words</h4>${md(parts.ask)}</div>
<details class="hint"><summary>Hint</summary>${md(parts.use)}</details>
<details class="idea"><summary>Solution in simple words</summary><div class="ideab">${md(parts.idea)}</div></details>
<details class="ans"><summary>Exam answer</summary><div class="ansb"><h4>Write this in the exam</h4>${writeLines(parts.write)}${parts.note.trim() ? `<div class="note">${md(parts.note)}</div>` : ''}</div></details>
</article>`;
  };
  const LABEL = { def: 'Definition', exam: 'Write this in the exam', remember: 'Remember', reading: 'Reading it', try: 'Try it', warn: 'Careful' };
  const blocks = src => {
    const L = src.split('\n'); let out = '', buf = [];
    const flush = () => { if (buf.join('').trim()) out += md(buf.join('\n')); buf = []; };
    for (let i = 0; i < L.length; i++) {
      const m = /^::: (\w+) ?(.*)$/.exec(L[i]);
      if (!m) { buf.push(L[i]); continue; }
      flush(); let j = i + 1; while (j < L.length && L[j] !== ':::') { if (/^::: /.test(L[j])) fail('unclosed block before: ' + L[j]); j++; }
      if (j >= L.length) fail('unclosed block: ' + L[i]);
      const body = L.slice(i + 1, j).join('\n'), [, kind, head] = m; i = j;
      if (kind === 'q') out += question(head, body);
      else if (kind === 'game') out += game(head, body);
      else if (kind === 'html') out += body;
      else if (kind === 'try') { const [a, b] = body.split(/^==$/m); out += `<aside class="box try"><h4>${LABEL.try}</h4>${md(a)}<details class="hint"><summary>Answer</summary>${md(b || '')}</details></aside>`; }
      else if (kind === 'exam') out += `<section class="box exam"><h4>${LABEL.exam}${head ? `<span>${md(head, true)}</span>` : ''}</h4>${writeLines(body)}</section>`;
      else if (LABEL[kind]) out += `<aside class="box ${kind}"><h4>${LABEL[kind]}${head ? `<span>${md(head, true)}</span>` : ''}</h4>${md(body)}</aside>`;
      else fail('unknown block ' + kind);
    }
    flush(); return out;
  };
  // generated pieces
  const times = () => `<div class="tbl" tabindex="0"><table><thead><tr><th>Section</th><th>Bank questions</th><th class="n">Time</th></tr></thead><tbody>${page.secs.filter(s => s.num).map(s => `<tr><td><a href="#${s.id}">${s.num} ${md(s.title, true)}</a></td><td>${s.qs.map(q => `<a class="qq" href="#${q.anchor}">${q.bank}&nbsp;${q.k}</a>`).join(' ') || 'background'}</td><td class="n">${dur(s.min)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Whole page</td><td>${page.secs.reduce((a, s) => a + s.qs.length, 0) || 'No'} questions</td><td class="n">${dur(sum(page))}</td></tr></tfoot></table></div>`;
  const plan = () => `<div class="tbl" tabindex="0"><table><thead><tr><th>Page</th><th>Questions solved</th><th class="n">Time</th></tr></thead><tbody>${PAGES.filter(p => sum(p) && p.slug).map(p => `<tr><td><a href="${href(p)}">${p.n}. ${p.title}</a></td><td>${p.secs.reduce((a, s) => a + s.qs.length, 0) || 'background'}</td><td class="n">${dur(sum(p))}</td></tr>`).join('')}</tbody><tfoot><tr><td>Everything</td><td>${total}</td><td class="n">${dur(PAGES.filter(p => p.slug).reduce((a, p) => a + sum(p), 0))}</td></tr></tfoot></table></div>`;
  const grid = () => BANKS.map(b => `<section class="bank" data-bank="${b.id}"><h2 id="${b.id.toLowerCase()}">${b.name}</h2><p class="bankmeta">${b.date}. ${b.count} questions, <span data-count="${b.id}">0</span> ticked.</p><ol class="qlist">${Array.from({ length: b.count }, (_, i) => Q[`${b.id}.${i + 1}`]).filter(Boolean).map(q => `<li data-type="${q.type}" data-level="${q.level}" data-q="${q.id}"><a href="${href(q.page, q.anchor)}"><b>${q.k}</b><span>${md(q.title, true)}<small>${level(q.level)}${TYPES[q.type]}</small></span></a><button class="tick" type="button" aria-pressed="false" data-tick="${q.id}" aria-label="${q.bank} ${q.k} done"><i></i></button></li>`).join('')}</ol></section>`).join('');
  const filters = () => `<div class="filters" role="group" aria-label="Show one difficulty">${Object.keys(LEVELS).map(l => `<button type="button" data-filter="${l}" data-by="level" aria-pressed="false">${level(l)} <span>${Object.values(Q).filter(q => q.level === l).length}</span></button>`).join('')}</div><div class="filters" role="group" aria-label="Show one kind of question">${Object.entries(TYPES).map(([t, n]) => `<button type="button" data-filter="${t}" data-by="type" aria-pressed="false">${n} <span>${Object.values(Q).filter(q => q.type === t).length}</span></button>`).join('')}</div>`;
  return { root, href, md, blocks, gen: { times, plan, grid, filters } };
}

for (const page of PAGES) {
  const r = makeRenderer(page), { root, href } = r;
  let src = page.raw;
  const take = k => { const m = new RegExp(`^${k}: (.+)\\n`, 'm').exec(src); if (!m) { fail(`${page.src} has no ${k}`); return ''; } src = src.replace(m[0], ''); return m[1]; };
  const desc = take('desc'), lead = take('lead');
  src = src.replace(/^## .+$/gm, l => {
    const id = /\{#([\w-]+)/.exec(l)[1], s = page.secs.find(s => s.id === id);
    return `\n::: html\n<h2 id="${s.id}">${s.num ? `<span class="num">${s.num}</span>` : ''}${r.md(s.title, true)}${s.min ? `<span class="est"><span class="sr">, time to budget </span>${dur(s.min)}</span>` : ''}</h2>\n:::\n`;
  });
  const body = r.blocks(src).replace(/<p>\{\{(\w+)\}\}<\/p>/g, (m, k) => { if (!r.gen[k]) { fail('unknown {{' + k + '}}'); return ''; } return r.gen[k](); });
  const heads = [...body.matchAll(/<h2 id="([\w-]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(m => {
    const s = page.secs.find(s => s.id === m[1]);
    return { id: m[1], num: s?.num || '', text: s ? plain(s.title) : m[2].replace(/<[^>]+>/g, '') };
  });
  const toc = heads.map(h => `<li><a href="#${h.id}">${h.num ? `<b>${h.num}</b>` : ''}<span>${h.text}</span></a></li>`).join('');
  const pages = PAGES.map(p => `<li><a href="${href(p) || './'}"${p === page ? ' aria-current="page"' : ''}><b>${p.n}</b><span>${p.title}<small>${p.sub}</small></span></a></li>`).join('');
  const i = PAGES.indexOf(page), prev = PAGES[i - 1], next = PAGES[i + 1];
  const title = (page.slug ? page.title + ' · ' : '') + 'POIS 2026 · Principles of Information Security', url = URL + (page.slug ? page.slug + '/' : '');
  const html = `<!doctype html>
<html lang="en">
<head>
${gtag}
<meta charset="utf-8">
<title>${title}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Study Guides">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://arihant25.github.io/study-guides/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#d50000">
<link rel="icon" href="${root}../../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,500..800&family=Atkinson+Hyperlegible+Mono:wght@400;600&family=Atkinson+Hyperlegible+Next:ital,wght@0,400..700;1,400..700&display=swap">
<style>
${css}
</style>
<script>try{var t=localStorage.getItem('pois-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
</head>
<body>
<a class="skip" href="#main">Skip to the notes</a>
<header class="bar"><div class="barin">
  <a class="home" href="${root}../">POIS</a>
  <details class="menu"><summary>Pages</summary><div class="drop"><ol>${pages}</ol><a class="all" href="${root}../../">All study guides</a></div></details>
  <details class="menu sec"><summary>Sections</summary><div class="drop"><ol>${toc}</ol></div></details>
  <a class="find" href="${href(PAGES.find(p => p.slug === 'questions')) || './'}">Questions</a>
  <button class="theme" id="theme" type="button">Theme: auto</button>
</div><div class="prog" aria-hidden="true"><i id="prog"></i></div></header>
<div class="mast"><div class="mastin"><p class="pn" aria-hidden="true">${page.n}</p><div><h1>${page.slug ? page.title : 'Principles of Information Security'}</h1><p class="lead">${r.md(lead, true)}</p></div></div></div>
<div class="wrap">
<nav class="side" id="side" aria-label="On this page"><p>On this page</p><ol>${toc}</ol></nav>
<main id="main">
${body}
<nav class="pager" aria-label="Previous and next page">${prev ? `<a href="${href(prev)}"><small>Previous</small>${prev.title}</a>` : '<span></span>'}${next ? `<a class="nx" href="${href(next)}"><small>Next</small>${next.title}</a>` : '<span></span>'}</nav>
<footer>The questions come from the four problem sets of the Spring 2026 offering, taught by Kannan Srinathan at IIIT Hyderabad, and are restated here for study. The explanations and answers were written for this guide. They are not an official key. Notes under <a href="${root}../../LICENSE-CONTENT">CC BY-SA 4.0</a>. Found a mistake? <a href="https://github.com/Arihant25/study-guides/issues/new/choose">Open an issue</a>.</footer>
</main>
</div>
<button class="totop" id="totop" type="button">Back to top</button>
<script>
${js}
</script>
</body>
</html>
`;
  // Raw TeX must never reach the reader.
  const text = html.replace(/<head>[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<math[\s\S]*?<\/math>/g, ' ').replace(/<[^>]+>/g, '\n');
  for (const m of text.matchAll(/.*(?:\\[a-zA-Z]+|\$|\^\{|_\{|\w_\w).*/g)) fail(`raw TeX on ${page.src}: ${m[0].trim().slice(0, 100)}`);
  const out = path.join('2026', page.slug, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`${out} (${(html.length / 1024).toFixed(0)} KB, ${page.secs.length} sections, ${page.secs.reduce((a, s) => a + s.qs.length, 0)} questions, ${dur(sum(page)) || 'no estimate'})`);
}
console.log(`${Object.keys(Q).length} questions, ${errors} errors`);
if (errors) process.exit(1);
