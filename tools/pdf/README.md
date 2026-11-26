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
- waits for the hieroglyphs (`<jsesh-text>`, drawn in the browser) and the images.

Then Chrome prints the page to PDF, with bookmarks and page numbers.
`book.css` is the style of the printed book.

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
