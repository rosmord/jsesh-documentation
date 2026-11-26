// Running heads, in the manner of LaTeX's book class.
//
// Chrome can't print running heads that follow the text (its header template
// is the same on every page). So the book is printed without them; we read in
// the PDF on which page each section starts (Chrome writes a named destination
// for each link target, and the table of contents links to every section),
// then have Chrome print a second, transparent PDF holding only the heads, and
// lay it over the first one.
//
//  - left (even) pages: page number, then the chapter title;
//  - right (odd) pages: the section title, then the page number;
//  - first page of a chapter, and of the table of contents: page number at the bottom;
//  - cover, part pages and the blank pages put before them: nothing.

import { PDFDocument, PDFName, PDFArray, PDFDict } from 'pdf-lib';

// Page index (from 0) of each named destination.
function destinationPages(pdf) {
    const pageIndex = new Map(pdf.getPages().map((p, i) => [p.ref.toString(), i]));
    const dests = pdf.catalog.lookup(PDFName.of('Dests'));
    const result = new Map();
    if (!(dests instanceof PDFDict)) return result;
    for (const [name, value] of dests.entries()) {
        let dest = pdf.context.lookup(value);
        if (dest instanceof PDFDict) dest = dest.lookup(PDFName.of('D'));
        if (!(dest instanceof PDFArray)) continue;
        const page = pageIndex.get(dest.get(0).toString());
        if (page !== undefined) result.set(decodeURIComponent(name.asString().slice(1)), page);
    }
    return result;
}

// What to write on each page: {kind: 'none'|'plain'|'head', left, right}.
function pageHeads(pageCount, starts, sections, tocTitle) {
    const placed = sections
        .filter(s => s.level <= 2 && starts.has(s.id))
        .map(s => ({ ...s, page: starts.get(s.id), label: `${s.num}${s.level === 1 ? '.' : ''} ${s.title}` }));
    const chapterStarts = new Set(placed.filter(s => s.level === 1).map(s => s.page));
    const firstChapter = Math.min(...chapterStarts);
    const toc = starts.has('book-toc') ? starts.get('book-toc') : firstChapter;

    const heads = [];
    for (let p = 0; p < pageCount; p++) {
        if (p < toc) heads.push({ kind: 'none' });
        else if (p === toc || chapterStarts.has(p)) heads.push({ kind: 'plain' });
        else if (p < firstChapter) heads.push({ kind: 'head', left: tocTitle, right: tocTitle });
        else {
            const before = placed.filter(s => s.page <= p);
            const chapter = before.filter(s => s.level === 1).at(-1);
            // As \rightmark: the first section starting on the page, or else the current one.
            const section = placed.find(s => s.page === p) ?? before.at(-1);
            heads.push({ kind: 'head', left: chapter.label, right: section.label });
        }
    }
    return heads;
}

const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function headsHtml(heads) {
    const pages = heads.map((h, i) => {
        const n = i + 1;
        if (h.kind === 'none') return '<div class="page"></div>';
        if (h.kind === 'plain') return `<div class="page"><div class="foot">${n}</div></div>`;
        const content = n % 2 === 0
            ? `<span class="num">${n}</span><span class="title">${escapeHtml(h.left)}</span>`
            : `<span class="title">${escapeHtml(h.right)}</span><span class="num">${n}</span>`;
        return `<div class="page"><div class="head">${content}</div></div>`;
    });
    return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
@page { size: A4; margin: 0; }
html, body { margin: 0; background: transparent; }
body { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; color: #555; font-size: 9pt; }
.page { position: relative; width: 210mm; height: 296mm; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
.head {
    position: absolute; top: 10mm; left: 18mm; right: 18mm;
    display: flex; justify-content: space-between; align-items: baseline; gap: 8mm;
    padding-bottom: 1.5mm; border-bottom: 0.4pt solid #bbb;
}
.title {
    font-variant: small-caps; letter-spacing: 0.05em;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.num { font-variant-numeric: tabular-nums; }
.foot { position: absolute; top: 280mm; left: 0; right: 0; text-align: center; }
</style></head><body>${pages.join('\n')}</body></html>`;
}

// book: the PDF printed by Chrome; returns the PDF with its running heads.
// Part pages go on odd (right) pages: Chrome ignores "break-before: right",
// so a blank page is put before those which fall on an even page. The named
// destinations point to page objects, so they follow.
function placePartPages(pdf, sections) {
    const blanks = [];
    const starts = destinationPages(pdf);
    const partPages = sections.filter(s => s.part && starts.has(s.id)).map(s => starts.get(s.id));
    let added = 0;
    for (const page of partPages) {
        const index = page + added;
        if ((index + 1) % 2 === 0) {
            const { width, height } = pdf.getPage(index).getSize();
            blanks.push(pdf.insertPage(index, [width, height]));
            added++;
        }
    }
    return blanks;
}

export async function addRunningHeads(browser, book, sections, tocTitle) {
    const pdf = await PDFDocument.load(book);
    const blanks = new Set(placePartPages(pdf, sections));
    const pages = pdf.getPages();
    const starts = destinationPages(pdf);
    const partPages = new Set(sections.filter(s => s.part && starts.has(s.id)).map(s => starts.get(s.id)));
    const heads = pageHeads(pages.length, starts, sections, tocTitle)
        .map((h, i) => (blanks.has(pages[i]) || partPages.has(i) ? { kind: 'none' } : h));

    const tab = await browser.newPage();
    await tab.setContent(headsHtml(heads));
    const overlay = await tab.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: false });
    await tab.close();

    const overlayPdf = await PDFDocument.load(overlay);
    if (overlayPdf.getPageCount() !== pages.length) throw new Error('running heads: page count mismatch');
    const embedded = await pdf.embedPdf(overlayPdf, heads.map((_, i) => i));
    pages.forEach((page, i) => {
        if (heads[i].kind !== 'none') page.drawPage(embedded[i], { x: 0, y: 0 });
    });
    return pdf.save();
}
