# PDF version of the documentation

`make-pdf.mjs` makes one PDF file per documentation:

| Book       | Pages of the site                         | File                                   |
|------------|-------------------------------------------|----------------------------------------|
| `jsesh9`   | `/jsesh9`                                 | `output/jsesh9-manual-LANG.pdf`           |
| `jsesh8`   | `/jsesh8`, without the programmer's guide | `output/jsesh8-manual-LANG.pdf`           |
| `devguide` | `/jsesh8/developpers_guide`               | `output/jsesh-programmers-guide-LANG.pdf` |

Nothing is added to the site itself: everything is in this folder.

## How it works

The script runs the Grav site locally (`php -S`), and opens an empty page on
the site's address in Chrome (headless). In this page, `book.js`:

- reads the order of the pages in the site's sidebar (so the order is the one of the site);
- fetches each page and keeps its content (`#body-inner`);
- adds a cover (the first page of the manual) and a table of contents;
- turns links between pages into links inside the book; other links go to the public site;
- shifts the headings according to the depth of each page, for the PDF bookmarks;
- waits for the hieroglyphs (`<jsesh-text>`, drawn in the browser) and the images;
- cuts the book into pages with [Paged.js](https://pagedjs.org/). Chrome alone
  can't put footnotes at the bottom of the page where they are called; Paged.js
  can (CSS `float: footnote`). As Paged.js copies the elements without their
  shadow DOM, each hieroglyphic text is first replaced by its SVG.

Then Chrome prints the page to PDF, with bookmarks.
`book.css` is the style of the printed book.

Running heads are added afterwards (`running-heads.mjs`), as in LaTeX's book
class: on left pages, the page number and the chapter title; on right pages,
the section title and the page number; on the first page of a chapter, only the
page number, at the bottom. Chrome can't do that by itself (its header is the
same on every page), so we read in the PDF where each section starts, have
Chrome print a second PDF holding only the heads, and lay it over the first
one with [pdf-lib](https://pdf-lib.js.org/).

Pages starting with a heading placed before the title (`### Part N` then
`# Title`, in the JSesh 9 manual) are part pages: "Part N" and the title are
centred, alone on an odd (right) page, without running head. Chrome ignores
`break-before: right`, so the blank page needed before a part page falling on an
even page is inserted afterwards, with pdf-lib too.

## Usage

You need Node.js, PHP and Google Chrome (or Chromium; set `CHROME_PATH` if
it's not found).

```sh
cd tools/pdf
npm install                       # once
node make-pdf.mjs                 # all books, in English
node make-pdf.mjs --lang fr       # all books, in French
node make-pdf.mjs --book jsesh9 --lang all
```

Options:

- `--book jsesh9|jsesh8|devguide|all` (several: `jsesh9,devguide`);
- `--lang en|fr|es|it|all` — untranslated pages fall back to English, as on the site;
- `--url http://localhost:8000` — use an already running site instead of
  starting `php -S` on port 8123;
- `--out DIR` — output folder (default: `output/` in this folder);
- `--site URL` — public site, for links leaving the book (default: https://jsesh.qenherkhopeshef.org);
- `--timeout SECONDS` (default 300).

If a page doesn't change, clear Grav's cache (`cd www && bin/grav clearcache`).

## Hieroglyph data

Grav forbids direct access to `.json` files in `user/` (in `system/router.php`
and in `.htaccess`), so the files `glyph-index.json` and `sign-info.json` of
`jsesh-web` are not served, and `<jsesh-text>` can't draw anything. The script
works around this by reading these files from the disk. The site itself still
has the problem.
