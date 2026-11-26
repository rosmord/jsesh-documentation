#!/usr/bin/env node
// Makes PDF files from the JSesh documentation.
//
// Nothing is added to the site: the script runs the Grav site locally,
// opens an empty page on the site's origin, and injects book.js, which reads
// the order of the pages in the sidebar, fetches them and puts them one after
// the other. Chrome waits for the hieroglyphs to be drawn, then prints.
//
// Usage:
//   node make-pdf.mjs [--book jsesh9|jsesh8|devguide|all] [--lang en|fr|es|it|all]
//                     [--url http://localhost:8000] [--out DIR]
//
// Without --url, a PHP server is started on the Grav site (www/) for the
// time of the run. Chrome is looked for in the usual places; set CHROME_PATH
// to use another one.

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { addRunningHeads } from './running-heads.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');

const BOOKS = {
    jsesh9: { root: '/jsesh9', exclude: [], file: 'jsesh9-manual' },
    jsesh8: { root: '/jsesh8', exclude: ['/jsesh8/developpers_guide'], file: 'jsesh8-manual' },
    devguide: { root: '/jsesh8/developpers_guide', exclude: [], file: 'jsesh-programmers-guide' },
};
const LANGS = ['en', 'fr', 'es', 'it'];

// Address of the (fake) book page. It is never asked to Grav: the script answers it.
const BOOK_PATH = '/__pdf_book__';
// Paged.js, which lays out the pages, served from node_modules.
const PAGED_PATH = '/__pdf_paged__.js';
const PAGED_FILE = path.join(here, 'node_modules/pagedjs/dist/paged.js');

function parseArgs(argv) {
    const args = {
        book: 'all', lang: 'en', url: null, out: path.join(here, 'output'), port: 8123, timeout: 300,
        site: 'https://jsesh.qenherkhopeshef.org',
    };
    for (let i = 0; i < argv.length; i++) {
        const name = argv[i].replace(/^--/, '');
        if (name === 'help' || name === 'h') {
            console.log('node make-pdf.mjs [--book jsesh9|jsesh8|devguide|all] [--lang en|fr|es|it|all] [--url URL] [--out DIR] [--site URL] [--timeout SECONDS]');
            process.exit(0);
        }
        if (!(name in args)) throw new Error(`Unknown option ${argv[i]}`);
        args[name] = argv[++i];
    }
    const books = args.book === 'all' ? Object.keys(BOOKS) : args.book.split(',');
    const langs = args.lang === 'all' ? LANGS : args.lang.split(',');
    for (const b of books) if (!BOOKS[b]) throw new Error(`Unknown book ${b}`);
    for (const l of langs) if (!LANGS.includes(l)) throw new Error(`Unknown language ${l}`);
    return { ...args, books, langs, timeout: Number(args.timeout) * 1000 };
}

function findChrome() {
    const candidates = [
        process.env.CHROME_PATH,
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    ];
    const found = candidates.find(c => c && existsSync(c));
    if (!found) throw new Error('Chrome not found. Set CHROME_PATH.');
    return found;
}

async function startServer(port) {
    const www = path.join(repo, 'www');
    const server = spawn('php', ['-S', `localhost:${port}`, 'system/router.php'], { cwd: www, stdio: 'ignore' });
    const url = `http://localhost:${port}`;
    for (let i = 0; i < 50; i++) {
        try {
            await fetch(url, { redirect: 'manual' });
            return { url, stop: () => server.kill() };
        } catch {
            await new Promise(r => setTimeout(r, 200));
        }
    }
    server.kill();
    throw new Error(`Could not start PHP server on ${url}`);
}

const escapeAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

async function bookHtml(book, lang, args) {
    const [css, js] = await Promise.all([
        readFile(path.join(here, 'book.css'), 'utf8'),
        readFile(path.join(here, 'book.js'), 'utf8'),
    ]);
    return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>JSesh</title>
<style id="book-css">${css}</style>
<script src="${PAGED_PATH}"></script>
</head>
<body data-root="${escapeAttr(book.root)}" data-exclude="${escapeAttr(JSON.stringify(book.exclude))}"
      data-lang="${lang}" data-site="${escapeAttr(args.site)}">
<script type="module" src="/user/themes/doc-theme/js/jsesh-init.js"></script>
<script type="module">${js}</script>
</body>
</html>`;
}

// Requests made by the page:
//  - the book page itself is answered with the generated HTML;
//  - Grav forbids direct access to .json files in user/ (system/router.php and
//    .htaccess), so the hieroglyph data of jsesh-web (glyph-index.json,
//    sign-info.json) is read from the disk;
//  - everything else goes to the site.
const GLYPH_DATA = /^\/user\/themes\/doc-theme\/js\/jsesh-web\/.*\.json$/;

async function interceptRequests(page, html) {
    await page.setRequestInterception(true);
    page.on('request', async request => {
        const { pathname } = new URL(request.url());
        if (pathname === BOOK_PATH) {
            return request.respond({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
        }
        if (pathname === PAGED_PATH) {
            return request.respond({ status: 200, contentType: 'text/javascript', body: await readFile(PAGED_FILE) });
        }
        if (!GLYPH_DATA.test(pathname)) return request.continue();
        try {
            const body = await readFile(path.join(repo, 'www', decodeURIComponent(pathname)));
            await request.respond({ status: 200, contentType: 'application/json', body });
        } catch {
            await request.respond({ status: 404, body: '' });
        }
    });
}

async function makePdf(browser, baseUrl, bookName, lang, args) {
    const book = BOOKS[bookName];
    const out = path.join(args.out, `${book.file}-${lang}.pdf`);
    console.log(`${bookName} (${lang}) -> ${path.relative(process.cwd(), out)}`);

    const page = await browser.newPage();
    page.on('pageerror', e => console.warn(`  page error: ${e.message}`));
    page.on('response', r => {
        if (r.status() >= 400 && !r.url().endsWith('favicon.ico')) console.warn(`  ${r.status()} ${r.url()}`);
    });
    await interceptRequests(page, await bookHtml(book, lang, args));
    await page.goto(baseUrl + BOOK_PATH, { timeout: args.timeout });

    try {
        await page.waitForSelector('body[data-ready="1"]', { timeout: args.timeout });
    } catch {
        console.warn('  warning: the book was not finished in time; printing anyway.');
    }
    const info = await page.evaluate(() => ({
        error: document.body.dataset.error,
        pages: document.body.dataset.pages,
        glyphs: document.body.dataset.glyphs,
        failed: JSON.parse(document.body.dataset.failed || '[]'),
        sections: JSON.parse(document.body.dataset.sections || '[]'),
        tocTitle: document.body.dataset.tocTitle,
        title: document.title,
    }));
    if (info.error) {
        await page.close();
        throw new Error(`${bookName} (${lang}): ${info.error}`);
    }
    console.log(`  "${info.title}": ${info.pages} pages, ${info.glyphs} hieroglyphic texts`);
    if (info.failed.length) console.warn(`  warning: ${info.failed.length} not drawn: ${info.failed.slice(0, 10).join(' | ')}`);

    const pdf = await page.pdf({
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
        outline: true,
        tagged: true,
        timeout: args.timeout,
    });
    await page.close();
    await writeFile(out, await addRunningHeads(browser, pdf, info.sections, info.tocTitle));
}

async function main() {
    const args = parseArgs(process.argv.slice(2));
    mkdirSync(args.out, { recursive: true });
    const server = args.url ? { url: args.url.replace(/\/$/, ''), stop() {} } : await startServer(args.port);
    const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
    try {
        for (const lang of args.langs) {
            for (const book of args.books) {
                await makePdf(browser, server.url, book, lang, args);
            }
        }
    } finally {
        await browser.close();
        server.stop();
    }
}

main().catch(e => {
    console.error(e.message);
    process.exit(1);
});
