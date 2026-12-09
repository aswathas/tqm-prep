import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve, join } from 'node:path';

const dir = resolve(process.argv[2]);
const out = resolve(process.argv[3]);
const files = process.argv.slice(4).map((name) => join(dir, name));

const esc = (value) => String(value).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const inline = (text) => esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

/** Minimal markdown: ## and ### headings, numbered lists, **bold**, blank-line paragraphs. */
function toHtml(markdown) {
  const html = [];
  let list = false;
  const closeList = () => {
    if (list) html.push('</ol>');
    list = false;
  };
  for (const raw of markdown.split('\n')) {
    const line = raw.trim();
    if (!line) {
      closeList();
      continue;
    }
    if (line.startsWith('### ')) {
      closeList();
      html.push(`<h4>${inline(line.slice(4))}</h4>`);
    } else if (line.startsWith('## ')) {
      closeList();
      html.push(`<h3 class="qhead">${inline(line.slice(3))}</h3>`);
    } else if (/^\d+[.)]\s/.test(line)) {
      if (!list) html.push('<ol>');
      list = true;
      html.push(`<li>${inline(line.replace(/^\d+[.)]\s/, ''))}</li>`);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      closeList();
      html.push(`<p class="bullet">${inline(line.slice(2))}</p>`);
    } else {
      closeList();
      const labelled = line.match(/^\*\*(.+?):?\*\*\s*(.*)$/);
      if (labelled) html.push(`<p class="field"><span class="label">${inline(labelled[1])}</span> ${inline(labelled[2])}</p>`);
      else html.push(`<p>${inline(line)}</p>`);
    }
  }
  closeList();
  return html.join('\n');
}

const body = files
  .map((file) => {
    const markdown = readFileSync(file, 'utf8');
    return `<section class="unit">${toHtml(markdown)}</section>`;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<title>21MEO104T — full exam answers with stories and analogies</title>
<style>
  @page { size: A4; margin: 16mm 15mm; }
  * { box-sizing: border-box; }
  body { font-family: "Segoe UI", Arial, sans-serif; font-size: 12.2pt; line-height: 1.72; color: #14181f; margin: 0; }
  h1 { font-size: 21pt; margin: 0 0 8px; }
  h2 { font-size: 17.5pt; color: #0f6b5c; border-bottom: 2px solid #0f6b5c; padding-bottom: 6px; margin: 0 0 14px; }
  h3.qhead { font-size: 14.5pt; margin: 22px 0 8px; padding-top: 10px; border-top: 1.5px solid #0f6b5c; break-after: avoid; }
  h4 { font-size: 12.6pt; margin: 14px 0 6px; color: #0f6b5c; break-after: avoid; }
  p { margin: 0 0 9px; }
  ol { margin: 4px 0 12px 20px; padding: 0; }
  li { margin-bottom: 9px; }
  .field { background: #f3f6f5; border-left: 3px solid #0f6b5c; padding: 7px 10px; }
  .label { color: #0f6b5c; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; font-size: 10.5pt; }
  .unit { break-before: page; }
  .unit:first-of-type { break-before: auto; }
  .cover p { color: #5b6472; font-size: 11pt; }
</style></head><body>
<section class="cover">
  <h1>21MEO104T TQM and Reliability Engineering</h1>
  <h2>${process.env.SUBTITLE ?? 'Full exam answers, with stories and analogies'}</h2>
  <p>${process.env.INTRO ?? 'Every 8-mark and 15-mark question from the three past papers, answered the way to write it in the exam: a story that makes the topic stick, the numbered points that carry the marks, the worked numbers, the diagram to draw, and a closing line.'}</p>
  <p>Both (a) and (b) options are answered for every Part B question. QP1 = July 2025; QP2 and QP3 are the other two papers. Unit grouping follows the CO column printed on the papers, not the official syllabus.</p>
</section>
${body}
</body></html>`;

const htmlPath = join(dir, 'answers.html');
writeFileSync(htmlPath, html);

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage();
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
await page.pdf({
  path: out,
  format: 'A4',
  margin: { top: '16mm', bottom: '16mm', left: '15mm', right: '15mm' },
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: `<div style="font-size:8px;color:#888;width:100%;padding:0 15mm">${process.env.HEADER ?? '21MEO104T — full exam answers'}</div>`,
  footerTemplate: '<div style="font-size:8px;color:#888;width:100%;padding:0 15mm;text-align:right"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
});
await browser.close();
console.log('wrote', out);
