// node tools/progress-test.mjs [shotsDir]   Checks the reading progress bar on every built page:
// 0 at the top, 1 at the bottom with every answer closed, never going back while scrolling,
// and no jump when the answer being read is opened.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const shots = process.argv[2];
const pages = fs.readdirSync('2026', { recursive: true }).filter(f => f.endsWith('index.html')).map(f => path.join('2026', f));
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
let bad = 0;
for (const file of pages) for (const width of [390, 1200]) {
  const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.setViewport({ width, height: 800 });
  await p.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'load' });
  const r = await p.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    const val = () => +/scaleX\(([\d.]+)/.exec(document.getElementById('prog').style.transform)[1];
    const go = async y => { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); return val(); };
    await document.fonts.ready; await new Promise(r => setTimeout(r, 200));
    const top = await go(0), max = document.documentElement.scrollHeight - innerHeight, steps = [];
    for (let i = 1; i <= 20; i++) steps.push(await go(max * i / 20));
    const back = steps.some((v, i) => i && v < steps[i - 1]);
    let jump = 0; const d = document.querySelectorAll('.q details.ans')[2];
    if (d) { scrollTo(0, d.getBoundingClientRect().top + scrollY - 500); await new Promise(r => setTimeout(r, 80)); const a = val(); d.open = true; await new Promise(r => setTimeout(r, 500)); jump = Math.abs(val() - a); }
    return { top, end: steps.at(-1), back, jump, open: document.querySelectorAll('main details[open]').length };
  });
  if (r.top > 0.001 || r.end < 0.995 || r.back || r.jump > 0.02 || errs.length) { bad++; console.log(file, width, r, errs); }
  if (shots && /encryption|questions/.test(file)) await p.screenshot({ path: path.join(shots, `progress-${file.split(path.sep)[1]}-${width}.png`) });
  await p.close();
}
await b.close();
console.log(`${pages.length} pages, ${bad} problems`);
if (bad) process.exit(1);
