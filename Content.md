# JSesh 9 User Manual: proposed content

This is a proposed plan for the JSesh 9 **user** manual. The programmer's guide (`300.developpers_guide`) is a separate section, and this plan does not cover it.

## Guiding principles

- **Readers are Egyptologists, not computer scientists.** Each page starts from what the reader wants to do ("put a sign in a cartouche"), not from how JSesh works internally. Technical words (quadrat, zone, glyph, SVG...) are explained the first time they appear, and collected in the glossary.
- **Tasks first, reference last.** Parts 1 to 9 are task-oriented guides that people read in order. Part 10 is reference material that people look things up in. A page in the guides links to the matching reference page but does not repeat it.
- **Show the result.** Every guide page shows the hieroglyphic result (with `<jsesh-text>`) next to the menu path, the keyboard shortcut, and the *Manuel de Codage* code.
- **One version.** The manual describes JSesh 9 only. Older behaviour is mentioned only where it affects existing files (Part 10, "Older versions of JSesh").

In each entry, *Sources* lists the existing pages to reuse, when there are any.

**Status (2026-11-13):** a first version of every page below has been written in `www/user/pages/999.jsesh9/`. Folders follow the parts (`010.getting_started`, `020.writing`... `110.about`), and the URLs start with `/jsesh9/`.

---

## Part 1. Getting started

1. **Welcome to JSesh**: What JSesh is, what it is useful for (publications, teaching, corpora), and how this manual is organised.
   *Sources: `00.jsesh/000.foreword`, `00.jsesh/010.introduction`.*
2. **Installing JSesh**: How to download and install JSesh 9 on Windows, macOS and Linux, and how to make `.gly` files open in JSesh with a double click.
3. **Your first text in ten minutes**: A short guided tutorial that types, groups, saves and copies a short offering formula into a word processor.
4. **A tour of the JSesh window**: The names and roles of the parts of the window (hieroglyphic view, code field, palette, toolbar, status line, alignment box).
   *Sources: `00.jsesh/030.jsesh_window`.*
5. **What's new in JSesh 9**: A plain-language summary of the changes since JSesh 7 for current users (layout features, custom signs, text library, interface languages, changed shortcuts).
6. **Interface language and appearance**: How to choose the language of the menus (including Arabic) and the look of the application.

## Part 2. Writing hieroglyphic texts

1. **Typing signs with the keyboard**: How to enter signs with Gardiner codes and phonetic values, and how to choose between several possible signs with the completion list (Shift-Space).
   *Sources: `040.editing/020.keyboard`.*
2. **Finding a sign in the palette**: How to browse, filter and search the sign palette, and how to see the variants of a sign.
   *Sources: `040.editing/010.mouse` (palette section).*
3. **The basic hieroglyphs menu**: How to insert the most common signs and words from a menu, without knowing their codes.
   *Sources: `95.jsesh_menus/070.base_hieroglyphs`.*
4. **Grouping signs into quadrats**: How to place signs above, below and beside each other, with the keyboard or the mouse, and how to undo a grouping.
   *Sources: `040.editing/010.mouse`, `040.editing/020.keyboard`.*
5. **Moving around and selecting**: How to move the cursor (arrow keys, Home, End, inside groups and cartouches), select parts of the text, and cut, copy or delete them.
6. **Editing the code directly**: How to read and correct the *Manuel de Codage* code of the text in the code field, for readers who prefer typing codes.
   *Sources: `040.editing/030.direct_editing`.*
7. **Your own shortcuts: the glossary**: How to save frequently used words or groups under a short code and insert them again.
   *Sources: `040.editing/040.glossary_editor`.*
8. **Saving and opening documents**: How JSesh files work, how to keep backups, and what happens when a JSesh 9 document is opened in an older JSesh.

## Part 3. Shaping signs and groups

1. **Size, rotation, reversal and position of a sign**: How to make a sign larger or smaller, turn it, mirror it, or move it slightly inside its quadrat.
2. **Insertions: placing a sign inside another**: How to tuck a small sign into the empty space of a larger one (for instance under the belly of a bird), and how to adjust its position.
3. **Bringing signs closer (kerning)**: How to reduce or increase the space between two signs or groups when the default spacing looks wrong.
4. **Ligatures**: How to use the ready-made ligatures and the older ligature system, and when to prefer insertions.
   *Sources: `040.editing/010.mouse` (ligature sections).*
5. **Cartouches, serekhs and other enclosures**: How to put signs in a cartouche, serekh, *ḥwt* sign or enclosure, choose its variant, and edit the signs inside it.
6. **Shading and red ink**: How to mark destroyed areas with hatching (whole quadrats or parts of them) and how to write signs in red.
   *Sources: `040.editing/050.shading`.*
7. **Philological marks**: How to add editorial brackets (restorations, additions, deletions, uncertain readings) around signs and groups.
8. **Haplography and lacuna marks**: How to draw the running arrows and dashed lines that mark haplographies and lacunae along the text.
9. **Word ends and grammatical marks**: How to mark the end of a word or sentence, and why it matters for searching and for copy as text.
10. **Adding a sign of your own to a document**: How to draw or import a sign that is missing from JSesh and use it in one document, without installing anything.
11. **Placing signs freely: the group editor**: How to place, scale and rotate each sign of a one-of-a-kind group with the mouse.
    *Sources: `040.editing/010.mouse` (group editor section).*

## Part 4. Laying out the page

1. **Lines, columns and writing direction**: How to write in horizontal lines or vertical columns, from left to right or right to left, and what "start" and "end" mean in each case.
2. **Retrograde writing**: How to encode texts whose signs face against the reading direction.
3. **Line breaks, page breaks and wrapping**: The difference between a line break you choose and the automatic wrapping to the window, and how to display line ends.
4. **Aligning and justifying**: How to align lines or columns to the start, end or centre, or justify them to fill the available space.
5. **Zones: blocks of text placed side by side**: How to build blocks of text inside the main text, such as a scene caption, a column beside a line, or a nested layout.
6. **Tabs and synoptic editions**: How to align several versions of a text in parallel, as in a synoptic edition, using tabs and rules.
7. **Pages, titles and page numbers**: How to split a long text into pages, give them a title and a number, and how pages affect printing and PDF export.
8. **Line numbers, notes and alphabetic text**: How to add line numbers, short notes, superscripts and Latin-alphabet text among the hieroglyphs.
   *Sources: `040.editing/060.short_text`.*
9. **Document presentation settings**: How to set sign size, line spacing, spacing between quadrats, quadrat scaling and the text baseline for one document, and how to set the defaults for new documents.
   *Sources: `050.document_preferences`.*

## Part 5. Using hieroglyphs in other software

1. **Which method should I use?**: A short guide to choosing between copy and paste, PDF, pictures, RTF and Unicode, depending on the destination (article, thesis, slides, web page, publisher).
   *Sources: `060.graphical_exports/chapter.md`.*
2. **Copy and paste into a word processor**: How to copy hieroglyphs into Word, LibreOffice or Pages, and how to choose the copy format and size.
   *Sources: `060.graphical_exports/010.copy_paste`, `060.graphical_exports/020.word_processors`.*
3. **Getting hieroglyphs back into JSesh**: How to paste a hieroglyphic passage from a word processor back into JSesh to correct it.
   *Sources: `060.graphical_exports/010.copy_paste` (last section).*
4. **Copying as Unicode hieroglyphs**: What Unicode hieroglyphs are, their current limits, and how to copy a text as Unicode characters.
5. **Printing and PDF export**: How to print a document or produce a PDF, with its pages, margins and sizes.
   *Sources: `060.graphical_exports/030.pdf_export`.*
6. **Exporting pictures (PNG, JPEG, SVG)**: How to save a text as a picture for slides, web pages or publishers, and which format and resolution to choose.
   *Sources: `060.graphical_exports/040.bitmap_export`.*
7. **Exporting as RTF**: How to export a whole document, with its hieroglyphs, as a file that word processors can open.
   *Sources: `060.graphical_exports/050.rtf_export`.*
8. **Word processor notes**: Known problems and settings for the current versions of Microsoft Word, LibreOffice and Pages on Windows and macOS.
   *Sources: `060.graphical_exports/100.word_processor_issues` (to update).*

## Part 6. Transliteration

1. **Writing transliteration**: The choices available for Egyptological transliteration (Unicode or older fonts), and which one to prefer today.
   *Sources: `090.translitteration/005.introduction`.*
2. **Transliteration with Unicode fonts**: Which fonts to use, how to type the special characters, and the remaining problems (capital *ḫ*, yod).
   *Sources: `090.translitteration/010.unicode`.*
3. **Transliteration with older fonts**: How to use the older *Manuel de Codage* transliteration font, mostly for existing documents.
   *Sources: `090.translitteration/020.non_unicode`.*

## Part 7. Searching and the text library

1. **Searching in a document**: How to find a sign, a word or a sequence of signs in the current text, with or without its variants.
   *Sources: `070.searching_text`.*
2. **Searching in many documents**: How to search a whole folder of JSesh files, for instance a personal corpus.
   *Sources: `070.searching_text` (folder section).*
3. **The text library**: What texts come with JSesh, how to open them from the text library window, and who encoded them.
   *Sources: `092.text_library`.*

## Part 8. Good encoding practice

1. **Encoding tips**: Practical advice for common cases (numbers, hieratic texts, damaged signs, sign layout).
   *Sources: `080.tips_encoding`.*
2. **Encoding for a publication or for a corpus**: How the purpose of the encoding (an exact picture of the monument, or a searchable text) changes the choices you should make.
3. **Pitfalls and known limitations**: Codes and constructions that JSesh does not keep or reads in a surprising way, and how to avoid them.

## Part 9. Adding new signs to JSesh

1. **Two ways to add a sign**: The difference between a sign added to one document (Part 3) and a sign added to your copy of JSesh for all documents, and how to choose.
   *Sources: `090.extending_sign_list/000.introduction`.*
2. **Installing new signs**: How to choose a folder for your signs, give them a code, and make JSesh use them.
   *Sources: `090.extending_sign_list/010.importingGlyphs`.*
3. **Drawing a sign with Inkscape**: A step-by-step tutorial for drawing a sign from a photograph or a facsimile with the free program Inkscape.
   *Sources: `090.extending_sign_list/020.inkscape`.*
4. **Preparing a sign for ligatures and insertions**: How to mark the areas of a sign where other signs can be placed.
   *Sources: `090.extending_sign_list/030.inkspapeAdvanced`.*
5. **Parts of SVG understood by JSesh**: The rules a sign drawing must follow to be read correctly by JSesh.
   *Sources: `090.extending_sign_list/040.svg`, `embedded_signs.md` (section 6).*
6. **Describing signs: the sign information editor**: How to record the transliterations, variants and descriptions of signs with the SignInfo program, and how to share them.
   *Sources: `100.sign_description_system`.*
7. **Sharing your signs**: How to send new signs and their descriptions to the JSesh project so that other users get them.

## Part 10. Reference

1. **Menus**: One page per menu, listing every entry with its shortcut and a short explanation, with a link to the guide page that uses it.
   1. **The File menu**: Creating, opening, saving, exporting and printing documents.
   2. **The Edit menu**: Undo, selection, copy formats, edit modes and preferences.
   3. **The View menu**: Display options for the current document.
   4. **The Insert menu**: Inserting special signs, line and page breaks, zones, tabs and marks.
   5. **The Group Manipulation menu**: Grouping, ligatures, insertions, cartouches, shading and philological marks.
   6. **The Sign menu**: Size, rotation, reversal, shading and grammatical properties of the selected sign.
   7. **The Window and Help menus**: The palette, the other windows, and the help and update entries.

   *Sources: `95.jsesh_menus` (English pages are empty; French pages are a starting point but must be checked against JSesh 9).*
2. **Keyboard shortcuts**: A printable one-page table of all keyboard shortcuts on Windows, Linux and macOS.
3. **Preferences**: Every option of the application preferences dialog, with its effect and default value.
4. **The *Manuel de Codage* in JSesh**: The full description of the text format used in JSesh files, for readers who type codes or exchange files with other software. Possible subpages:
   1. **Signs, quadrats and sign modifiers**: Codes for signs, the grouping operators and the sign modifiers.
   2. **Ligatures, insertions, kerning and enclosures**: Codes for combined signs and cartouches.
   3. **Colour, shading, marks and alphabetic text**: Codes for everything that is not a sign.
   4. **Lines, pages, zones and files**: Codes for the layout of the text, tabs included, and the format of `.gly` files.
   5. **Older forms of the code**: Forms from older JSesh versions, tksesh and MacScribe that JSesh still reads, and what becomes of them.

   *Sources: `jsesh-master/00_Documents/documentation/manuel-de-codage.md` (Parts I and II; Part III, the formal grammar, could go to the programmer's guide).*
5. **Differences with *Hieroglyphica***: The sign codes where JSesh differs from the *Hieroglyphica* list, family by family.
   *Sources: `350.differences_with_mdc`.*
6. **Changes to the sign list**: How signs have changed between versions, and where to see the list of modified signs.
7. **Older versions of JSesh**: What to check when moving documents between JSesh versions (sign drawings, file format, text library).
   *Sources: `360.managing_version_changes`.*
8. **The sign description file**: The format of the XML file that stores sign descriptions, for advanced users who edit it by hand.
   *Sources: `200.sign_description_file`.*
9. **Glossary**: Short definitions of the words used in this manual (quadrat, group, ligature, insertion, zone, tab, glyph, line break, wrapping...).
   *Sources: `jsesh-master/00_Documents/documentation/technical_glossary.md` (to rewrite for non-specialists).*
10. **Questions and problems**: Answers to frequent questions (JSesh does not start, a sign shows as a code, hieroglyphs look blurred in Word...).

## Part 11. About JSesh

1. **Getting help and reporting problems**: Where to ask questions, how to report a bug in a useful way, and how to follow new releases.
2. **Credits and how to cite JSesh**: The people who made JSesh, its signs, texts and translations, and the reference to use in a publication.
   *Sources: `500.credits`, `jsesh-master/CITATION.cff`.*
3. **Version history**: The main changes in each JSesh version.
4. **This manual in other languages**: The available translations of the manual, and how to help translate it.
   *Sources: `400.otherTranslations`.*

---

## Notes on the existing pages

- The "Appendix A/B/D/E" titles go away. These pages move to Part 9 or Part 10 and get plain titles.
- `040.editing/010.mouse` (about 1,500 words) is split between Part 2 (palette, grouping) and Part 3 (ligatures).
- `060.graphical_exports/020.printing` was deleted; Part 5, page 5 replaces it.
- New pages with no existing source: Part 1 pages 2, 3, 5, 6; Part 2 pages 5 and 8; most of Parts 3 and 4; Part 5 page 4; Part 8 pages 2 and 3; Part 9 page 6; Part 10 pages 2, 3, 6, 10; Part 11 pages 1 and 3.
