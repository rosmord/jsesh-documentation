// Builds a whole manual as a single page, ready to be printed.
// Injected by make-pdf.mjs into an empty page served from the site's origin,
// so that pages, images and the jsesh-web scripts are fetched from the site.
//
// Parameters (on <body>): data-root (route of the manual, e.g. /jsesh9),
// data-exclude (JSON list of routes), data-lang, data-site (public site URL),
// data-toc-depth.
//
// Steps:
//  1. read the order of the pages in the site's sidebar;
//  2. fetch each page and keep its content (#body-inner);
//  3. make ids unique, turn links between pages into links inside the book,
//     shift headings according to the depth of each page;
//  4. wait for hieroglyphs and images, then set body[data-ready="1"].

const params = document.body.dataset;
const root = params.root;
const exclude = JSON.parse(params.exclude || '[]');
const lang = params.lang;
const site = params.site;
const tocDepth = Number(params.tocDepth || 2);
const TOC_TITLES = { en: 'Contents', fr: 'Table des matières', es: 'Índice', it: 'Indice' };

// "/en/jsesh9/layout/" -> "/jsesh9/layout"
function normalise(path) {
    return path.replace(/^\/(en|fr|es|it)(?=\/|$)/, '').replace(/\/+$/, '') || '/';
}

function sectionId(route) {
    return route.replace(/^\/+/, '').replace(/\//g, '--');
}

async function fetchPage(route) {
    const url = new URL(`/${lang}${route}`, location.origin);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    return { url: response.url, doc };
}

// 1. The tree of pages, as displayed in the sidebar:
//    [{route, url, title, children: [...]}]
function readTree(ul) {
    if (!ul) return [];
    return [...ul.children]
        .filter(li => li.matches('li[data-nav-id]'))
        .filter(li => !exclude.includes(li.dataset.navId))
        .map(li => {
            const node = {
                route: li.dataset.navId,
                url: li.querySelector(':scope > a').getAttribute('href'),
                children: readTree(li.querySelector(':scope > ul')),
            };
            // The site's home page (home.alias in system.yaml) has the route "/"
            // in the sidebar; its real route is the parent of its children's.
            if (node.route === '/' && node.children.length) {
                node.alias = '/';
                node.route = node.children[0].route.replace(/\/[^/]+$/, '');
            }
            return node;
        });
}

function findChildrenList(doc) {
    const li = doc.querySelector(`li[data-nav-id="${root}"]`);
    if (li) return li.querySelector(':scope > ul');
    // Top-level manual (theme option top_level_version): <ul id="jsesh9" class="topics">
    return doc.getElementById(root.replace(/^\//, ''));
}

// 2. Content of a page, with URLs made absolute.
function extractContent({ url, doc }) {
    const inner = doc.querySelector('#body-inner');
    if (!inner) return { title: doc.title, content: document.createElement('div') };
    // Chapter pages: the automatic table of contents is useless here.
    inner.querySelectorAll('nav.chapter-toc').forEach(n => n.remove());
    // Ordinary pages: the template writes the title as first <h1>.
    let title = doc.title.split(' | ')[0];
    if (!inner.closest('#chapter')) {
        const h1 = inner.querySelector(':scope > h1');
        if (h1) {
            title = h1.textContent.trim();
            h1.remove();
        }
    }
    for (const elt of inner.querySelectorAll('[src]')) elt.setAttribute('src', new URL(elt.getAttribute('src'), url).href);
    for (const elt of inner.querySelectorAll('a[href]')) {
        const href = elt.getAttribute('href');
        if (!href.startsWith('#') && !href.startsWith('mailto:')) elt.setAttribute('href', new URL(href, url).href);
    }
    const content = document.createElement('div');
    content.className = 'book-content';
    content.append(...[...inner.childNodes].map(n => document.importNode(n, true)));
    return { title, content };
}

function flatten(tree, level = 1, prefix = '') {
    // The nodes themselves (not copies): their titles are filled in later, and used by the table of contents.
    return tree.flatMap((node, i) => {
        node.level = level;
        node.num = prefix + (i + 1);
        return [node, ...flatten(node.children, level + 1, node.num + '.')];
    });
}

function buildToc(tree, depth) {
    const ol = document.createElement('ol');
    tree.forEach(node => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + sectionId(node.route);
        a.innerHTML = `<span class="toc-num">${node.num}</span> `;
        a.append(node.title);
        li.append(a);
        if (depth > 1 && node.children.length) li.append(buildToc(node.children, depth - 1));
        ol.append(li);
    });
    return ol;
}

// 3. Links and headings.
function fixLinks(sections) {
    const byPath = new Map(sections.map(s => [s.dataset.route, s]));
    for (const s of sections) if (s.dataset.alias) byPath.set(s.dataset.alias, s);
    // Unique ids: prefix the ids of each page with the section id.
    for (const s of sections) {
        for (const elt of s.querySelectorAll('.book-content [id]')) elt.id = `${s.id}--${elt.id}`;
    }
    for (const s of sections) {
        for (const a of s.querySelectorAll('.book-content a[href]')) {
            const href = a.getAttribute('href');
            if (href.startsWith('mailto:')) continue;
            const url = new URL(href, location.href);
            if (url.origin !== location.origin) continue;
            const target = href.startsWith('#') ? s : byPath.get(normalise(url.pathname));
            if (target) {
                const anchor = url.hash ? document.getElementById(`${target.id}--${decodeURIComponent(url.hash.slice(1))}`) : null;
                a.setAttribute('href', '#' + (anchor ? anchor.id : target.id));
            } else {
                // Outside the book: link to the public site.
                a.setAttribute('href', site + url.pathname + url.search + url.hash);
            }
        }
    }
}

function shiftHeadings(block, level) {
    const headings = [...block.querySelectorAll('.book-content :is(h1, h2, h3, h4, h5, h6)')];
    const firstH1 = headings.findIndex(h => h.tagName === 'H1');
    headings.forEach((h, i) => {
        let replacement;
        if (i < firstH1) {
            // Labels such as "Part 4" written before the chapter title.
            replacement = document.createElement('p');
            replacement.className = 'part-label';
        } else {
            replacement = document.createElement('h' + Math.min(Number(h.tagName[1]) + level - 1, 6));
        }
        for (const attr of h.attributes) replacement.setAttribute(attr.name, attr.value);
        replacement.append(...h.childNodes);
        h.replaceWith(replacement);
    });
}

// Pages starting with "### Part N" then "# Title": the label and the title
// get a page of their own (make-pdf.mjs puts it on an odd, right-hand page).
function makePartPage(section) {
    const label = section.querySelector('.book-content > .part-label');
    const title = label?.nextElementSibling;
    if (!title || title.tagName !== 'H1') return;
    const block = document.createElement('div');
    block.className = 'part-page';
    label.before(block);
    block.append(label, title);
    section.dataset.part = '1';
}

// 4. Waiting.
function glyphDone(elt) {
    return new Promise(resolve => {
        if (elt.shadowRoot && elt.shadowRoot.innerHTML !== '') return resolve();
        elt.addEventListener('jsesh-render', resolve, { once: true });
        elt.addEventListener('jsesh-error', resolve, { once: true });
    });
}

function imageDone(img) {
    img.loading = 'eager';
    if (img.complete) return Promise.resolve();
    return new Promise(resolve => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
    });
}

async function build() {
    const rootPage = await fetchPage(root);
    const tree = readTree(findChildrenList(rootPage.doc));
    const pages = flatten(tree);
    if (!pages.length) throw new Error(`No pages found under ${root}`);

    // Cover: the content of the manual's first page.
    const cover = extractContent(rootPage);
    document.title = cover.title;
    const header = document.createElement('header');
    header.className = 'book-cover';
    header.append(cover.content);
    document.body.append(header);
    shiftHeadings(header, 1);

    // Pages are fetched one after the other: "php -S" serves one request at a time anyway.
    const sections = [];
    for (const node of pages) {
        const { title, content } = extractContent(await fetchPage(node.route));
        node.title = title;
        const section = document.createElement('section');
        section.className = `book-page level-${node.level}`;
        section.id = sectionId(node.route);
        section.dataset.route = node.route;
        if (node.alias) section.dataset.alias = node.alias;
        if (!content.querySelector('h1')) {
            const h = document.createElement('h' + Math.min(node.level, 6));
            h.className = 'book-title';
            h.textContent = title;
            section.append(h);
        }
        section.append(content);
        sections.push(section);
    }

    const nav = document.createElement('nav');
    nav.className = 'book-toc';
    nav.id = 'book-toc';
    const tocTitle = document.createElement('h2');
    tocTitle.className = 'book-toc-title';
    tocTitle.textContent = TOC_TITLES[lang] ?? TOC_TITLES.en;
    nav.append(tocTitle, buildToc(tree, tocDepth));
    document.body.append(nav, ...sections);

    // A link from the cover to the table of contents: besides being handy, it
    // makes Chrome record the page of the table of contents in the PDF
    // (make-pdf.mjs needs it for the running heads).
    const coverTitle = header.querySelector('h1');
    if (coverTitle) {
        const a = document.createElement('a');
        a.href = '#book-toc';
        a.className = 'cover-link';
        a.append(...coverTitle.childNodes);
        coverTitle.append(a);
    }

    fixLinks(sections);
    for (const s of sections) shiftHeadings(s, pages.find(p => p.route === s.dataset.route).level);
    sections.forEach(makePartPage);

    await customElements.whenDefined('jsesh-text');
    const glyphs = [...document.querySelectorAll('jsesh-text')];
    await Promise.all([...glyphs.map(glyphDone), ...[...document.images].map(imageDone), document.fonts.ready]);
    const failed = glyphs
        .filter(g => !g.shadowRoot || !g.shadowRoot.querySelector('svg'))
        .map(g => g.getAttribute('mdc') ?? g.textContent);
    // For the running heads, drawn by make-pdf.mjs once the pages are known.
    document.body.dataset.sections = JSON.stringify(
        pages.map((p, i) => ({
            id: sections[i].id, level: p.level, num: p.num, title: p.title, part: Boolean(sections[i].dataset.part),
        })));
    document.body.dataset.tocTitle = tocTitle.textContent;
    document.body.dataset.pages = String(pages.length);
    document.body.dataset.glyphs = String(glyphs.length);
    document.body.dataset.failed = JSON.stringify(failed);
    document.body.dataset.ready = '1';
}

build().catch(e => {
    document.body.dataset.error = e.message;
    document.body.dataset.ready = '1';
});
