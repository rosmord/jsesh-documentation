# Documentation: problems to fix by hand

Found while migrating the dokuwiki `.txt` pages and writing the French versions.
Tick items off as you go. (Typos already fixed in `docs.md` of importingGlyphs are not listed.)

## Content problems in the English pages

### `090.extending_sign_list/010.importingGlyphs/docs.md`

- [ ] Empty heading "Actual sign insertion" is directly followed by "JSesh-ready signs" (the `.fr.md` kept this to stay in step; fix all languages together).
- [ ] Closing bullet of the naming section: "In our example, your duck would replace the normal one… `G39`". No duck example appears earlier. It is a leftover from the old text.
- [ ] Image alt text and file name still show the legacy `UG1M2N0` code format, which the page tells readers to avoid.
- [ ] Inconsistent capitalisation: "Manuel de Codage" / "manuel de codage" / "Manuel".
- [ ] A few sentences lack final punctuation.
- [ ] Image syntax mixes `./name.png` and `name.png`. Both work, but it's untidy.
- [ ] Trailing space on line 49 (markdownlint MD009).
- [ ] From the old French `.txt` only (not in English, decide whether to restore): Hannig "(1995)" date; hare mention for E34.

### `090.translitteration/010.unicode/docs.md`

- [ ] Yod section is marked "outdated - add A7BC code" and needs rewriting (the French and Italian versions carry the note too).

### `300.developpers_guide`

- [ ] `010.jsesh_7/900.howto/docs.md`: Java sample `buildImage` has `return result` without a semicolon.
- [ ] `010.jsesh_7/900.howto/docs.md`: `import package jsesh.mdcDisplayer.swing.editor.*;` is invalid Java (should be `import jsesh.mdcDisplayer.swing.editor.*;`).
- [ ] `010.jsesh_7/010.getting_the_code/docs.md`: stray `<code>` line inside the XML block.
- [ ] `010.jsesh_7/010.getting_the_code/docs.md`: the tag example is `release-5.3`. The old French source said `version-5.3`. Check which one the repository actually uses.
- [ ] `010.jsesh_7/chapter.md`: still says "(to add : adding the correct JSesh libraries to a maven project ; links to sample projects...)".

### `090.extending_sign_list/020.inkscape/docs.md`

- [ ] Literal `((in this case, we gave Ptah an osirian beard, which is an error))` is a dokuwiki footnote leftover; use plain parentheses or a real footnote.
- [ ] Capitalisation: "fontforge", "inkscape", "adobe illustrator" in `020.inkscape/docs.md` (lines 11 and 15), and "fontforge" in `000.introduction/docs.md` (line 12), should be FontForge, Inkscape, Adobe Illustrator.
- [ ] "we first convert the string into a stroke" should say into a path (Inkscape "Stroke to Path"); the figure is already a stroke.
- [ ] "Gardiner's lead fonts" and "fontforge" capitalisation (FontForge); "adobe illustrator" in the Introduction vs "Adobe Illustrator".
- [ ] Image syntax mixes `./name.png` and `name.png`; several images (ink6-ink9) have no alt text or caption.
- [ ] Old French source also had a second necklace photo (shpylgoreih.fr) and a link to a free Inkscape tutorial (`https://www.shpylgoreih.fr/documents/Tutoriel_Inkscape_libre_de_droits.pdf`); neither is in the English page, decide whether to restore.
- [ ] Screenshots show Inkscape's old interface; menus may have changed in current Inkscape versions.

### `090.extending_sign_list/030.inkspapeAdvanced/docs.md`

- [ ] Folder name `030.inkspapeAdvanced` and old file `inksapeadvanced.txt` are misspelled (inkscape); renaming the folder changes the URL.
- [ ] Stray trailing spaces ("Introduction " line, "object properties ").
- [ ] Leftover dokuwiki cross-references: "Figure “Zone Properties” below", "the section called “Ligature zones gravity”" (not links), and the final paragraph starts with a bare "“Zone Properties”, ''gravity:te''" (dokuwiki quotes, missing words such as "In Figure ...").
- [ ] "gravity specifications" placeholder in the code block is unclear; "gravity:" syntax should say whether spaces are allowed.
- [ ] Mixed image syntax (`zones1.png` vs `./zoneProperties.png`); `zoneProperties.png` caption is the only one with the figure name; inline images (w_and_t, Hm_kA) have empty alt text.
- [ ] "the U36 <span class="mdc">U36</span> sign" repeats the code (text plus hieroglyph); also "`gravity:te`" example: "t" is top but "e" (end) is not explained as "near the sign" for zone1.
- [ ] Screenshot of Inkscape properties dialog is from an old interface version.

### `060.graphical_exports/040.bitmap_export/docs.md`

- [ ] Menu path "File/Export As/Export as Bitmap" differs from the old French "Exporter comme JPEG ou PNG"; check the actual menu label in the current JSesh.
- [ ] The bold "note from 2025: things are much better now" sits awkwardly after "sorry state of affairs"; consider rewording or moving it.
- [ ] The PNG/JPEG footnote was restored in English and French; it is still missing in `docs.it.md`.

### `060.graphical_exports/020.word_processors/docs.md`

- [ ] Remaining typo candidates: "Its only" inside the quotation (it is a quote, probably leave), "Mac OS" vs "Mac".
- [ ] Outdated information: "Recently (as of 2016)", Word 2008/2011 and "11th version of Office" are very old; review for current Word and LibreOffice versions.
- [ ] The quotation's source link (`officeformachelp.com`) uses http and may be dead; check it.
- [ ] "A detailed chapter is devoted..." does not link to that chapter (`100.word_processor_issues`); add a link.
- [ ] Possible leftover: NeoOffice and Mellel are barely relevant today; decide whether to keep them.

### `060.graphical_exports/100.word_processor_issues/docs.md`

- [ ] Outdated: "As of today (April 21st, 2016)". Word 2004/2008/2011, Nisus, Mellel, NeoOffice and OpenOffice are obsolete; review for current Word, LibreOffice and macOS versions.
- [ ] "to use PDF" advice for Mac conflicts with the 2025 note on `020.word_processors/docs.md` ("things are much better now"); check consistency between the two pages.
- [ ] The page is not linked from `020.word_processors/docs.md`, and has no `chapter.md`.

### `080.tips_encoding/docs.md`

- [ ] Check the remaining "Kanaïs" spelling (kept on purpose) and whether French/Italian pages should say "Sir".
- [ ] "Before describing the manuel de codage itself" refers to a following page; check this still fits the page order.
- [ ] `hrw` is not in italics/transliteration in the hieratic numbers paragraph; check the `Ff302` sign renders.

### `100.sign_description_system/docs.md`

- [ ] Menu labels not consistent with the editor: "Display Tag Editor" is described as creating tags, while the old French said "Afficher l'éditeur de signes"; check the real menu label.
- [ ] Inconsistent list indentation in the "Edit"/"Tools" menus and the variant "degree" sub-list (markdownlint); trailing space after the "Types" heading and the last intro line.
- [ ] Image syntax mixes `./name.png` and `name.png`; `transliterationEditor.png` has no caption or alt text.
- [ ] Outdated: version "2.4.15" is presented as the main feature; Windows path `c:\Documents and Settings\...` is obsolete (current JSesh versions use the user folder, check actual location); the "mac" start instructions and shortcut details may have changed in JSesh 7.x.
- [ ] Empty "phonogram:" entry in the Types list has no definition.
- [ ] Inconsistent capitalisation of headings ("The Main Sign Info Editor Window" vs "Variant editor").
- [ ] SUBSTANTIVE, present in the old French `appendicea.txt` but missing in the English (and Italian): (a) the translator's footnote on Windows (if the shortcut was not created at install or was deleted: go to e.g. `C:\Programs (x86)\Jsesh-7.5.5`, right-click `SignInfo.exe`, "Send to Desktop - create shortcut"); (b) a "base: original sign" bullet at the start of the variant list. Not added to the French page, decide whether to restore in all languages. (The old French also wrote `sign_definition.xml`, a typo for `signs_definition.xml`.)

### `200.sign_description_file/docs.md`

(Compared with `jsesh-master/.../glyphs/resources/signs_description.xml` and `sign_description.dtd`: the XML example was rewritten to use the real element and attribute names, the `unspecified` comment line was added to the DTD, and the Windows path in `100.sign_description_system` was updated to `C:\Users\...\JSeshData`, as in `ResourcesManager.getUserPrefsDirectory()`. The DTD in the page now matches the real one.)

- [ ] Typos that exist in the DTD source itself, and were kept verbatim in the page: "independant", "purporse", "explain" (explains), `User "fr" for french` (Use), "for yet". Fix them in `sign_description.dtd` in the code repository, then copy the DTD into the page again.
- [ ] The page says tags "must be defined before they are used (as tagCategory)". In the real file, the `tagCategory` declarations come after the signs (from line ~41400). Check whether the order matters in practice, and reword.
- [ ] "since version 2.4.13" is very old; the DTD is unchanged in its structure, but reword (current JSesh is 7.x).
- [ ] "In the future, I will add a user friendly editor" is outdated: the sign editor (SignInfo) exists (see `100.sign_description_system`). Link to it.
- [ ] Heading "Appendix B" and the "just after this appendix" / "previous appendix" wording depend on the old manual order; check against the current page order.
- [ ] Italian (`docs.it.md`) has been updated like the English and French pages (XML sample, `unspecified` comment, Windows path).

## Missing content

- [ ] `95.jsesh_menus`: eight English `docs.md` files are empty (005.application, 010.files, 020.edit, 025.insert, 030.group_manipulation, 040.sign, 050.windows, 060.help). The parent `docs.md` says "(to be written)" and `070.base_hieroglyphs` is a one-line stub. French pages now exist for the parent and for files, edit, group_manipulation, sign, windows and help; they can serve as the base for the English text. `005.application`, `025.insert` and `070.base_hieroglyphs` have no French page.
- [ ] French menu pages (`95.jsesh_menus`, written from the old `.txt` files) contain "(à compléter)" for entries with no description in the source: `010.files` ("Utiliser comme modèle"); `020.edit` (all "Éditer…" entries, "Éditer numéros de lignes", "Copie en petite taille", "Copie en grande taille", "Copie tel qu'à l'écran"); `040.sign` ("Basculer signe large/normal", "Signe dans un mot", "Signe en fin de mot", "Signe en fin de phrase", "Basculer grammaire"). Descriptions are needed.
- [ ] Menu screenshots: French ones (`menu*.png`) are now in the menu folders and used by the French pages; Italian ones are `*_it.png`; English ones are missing.
- [ ] `350.differences_with_mdc/050.e`: no Italian version.
- [ ] `092.text_library`: no Italian version.
- [ ] `060.graphical_exports/100.word_processor_issues`: no `chapter.*.md`.
- [ ] Spanish exists for only 4 pages (introduction, jsesh_window, mouse, keyboard).

## New JSesh 8 / development-branch features to document

Sources: `jsesh-master` (branch `development`): `00_Documents/changelog/changelog-8.0.beta.md`, `00_Documents/documentation/manuel-de-codage.md` (the reference for the language), `technical_glossary.md`, `embedded_signs.md`, `thematic/*.md`, the git log since September 2026, and `jsesh-js/documentation/user-guide.md`. The "Document the following new features" list in `00.jsesh/chapter.md` (insertion and kerning, zones, tabs and synoptic edition, justification, page management, custom sign insertion, updated MdC) is the starting point; this section extends it. Check each point against the running application: some are only known from commit messages.

### MdC language and layout (largely missing from the user manual)

- [ ] **`%insert` (modern ligature) and `%hkern`/`%vkern`**: syntax, `dir`, `target`, `dw`/`dh`, menu entries and shortcuts. Shortcuts changed: insert is Cmd/Ctrl-L, the old ligature is now Cmd/Ctrl-Alt-L, "insert new line number" is Cmd/Ctrl-Shift-L. Check the menu pages and `040.editing/020.keyboard` for stale shortcuts.
- [ ] **Zones** (`%zone[...]`): creation from the menu, options (width/height, layout lines/columns, `fill`, quadrat width, nesting), editing text inside a zone, keyboard navigation in zones. Needs examples (synoptic texts, cartouches with a caption, etc.).
- [ ] **Tabs and synoptic edition** (`%tab`, `?N` absolute tabs, `tabgap`, `HRule`): how to build a table-like text.
- [ ] **Line and column alignment** (`!` and `!!` with `[align=start|end|center|justify]`): the alignment combo box in the document window ("Line"/"Column" label, mixed state), justification of lines and columns, and the fact that alignments are ignored when the editor wraps lines to its window.
- [ ] **Pagination**: pagination dialog, page limits, page title and page number, how pages show in the editor, and what they mean for PDF/print export (also review `060.graphical_exports/030.pdf_export`, `020.printing` which was deleted).
- [ ] **Running annotations** `%haplography` and `%lacuna` (arrows/dashed line along the text, `size=N` or `fill`); the old `^-..-..-^` forms; menu entries (new "ecdotic marks" submenus).
- [ ] **Retrograde writing** and right-to-left text: text orientation/direction menus, rules reversed in RTL text, Arabic written right to left. Explain "start/end" vs "left/right".
- [ ] **Explicit line-end display** (option to show line ends) and **wrapping** to the window.
- [ ] **Quadrat scaling controls**: new document preference(s) for scaling of quadrats, and the `fitsigns` option (enlarges a low broad sign alone on a line of a quadrat). Update `050.document_preferences` and its screenshot (`drawingpreferences.png` is probably out of date; the zone/document panel layout was changed on 2026-11-07).
- [ ] **Baseline of the text** can now be chosen (check where, in the preferences or the menus).
- [ ] **Philological marks and ecdotic marks** now in submenus; marks work inside cartouches, and full editing (selection, cursor, mouse select) is possible in cartouches. Update `040.editing` pages and the cartouche description.
- [ ] **Superscripts, alphabetic text** (now edited "in a normal way"), comments: check `040.editing/030.direct_editing` is still accurate.
- [ ] `i-(mn:n)` is now read as `i-mn:n` (flattening of useless sub-quadrats); mention in "tips for encoding" if relevant.
- [ ] **Updated *Manuel de Codage*** page: `jsesh-master/00_Documents/documentation/manuel-de-codage.md` is a complete reference (Part I current language, Part II legacy constructs, Part III annotated grammar, traps). Decide how to bring it into the manual (one page per part? link only?) and how it relates to `350.differences_with_mdc` and `080.tips_encoding`. Both pages may now be partly redundant or contradict it. Note that it also lists what is lost on save and the legacy tksesh/MacScribe forms.

### Editing and interface

- [ ] **Custom (embedded) signs**: a user can embed a drawn SVG sign in a document (stored in the `.gly` header, used as `sign1`, `sign2`...), optionally declared as a variant of a Gardiner code; copy/paste between documents keeps them; they are found by the search (also under the code of the sign they vary). New user-level page needed, with the menu entry, the steps, the limits (older versions show `sign1` as unknown), and a link to `090.extending_sign_list` (which describes the *font* route, different from this one). `embedded_signs.md` in the code repository is for programmers only; do not paste it as is.
- [ ] **Sign completion menu / possibilities popup**: Shift-Space (and the menu entry) opens the sign selection; mention in `040.editing/020.keyboard` and in the palette/typing documentation.
- [ ] **Keyboard navigation**: arrow keys now have an explicit mode (preferences, "explicit keyboard arrow control"), HOME and END are supported, navigation inside zones and sub-quadrats (cartouches, `%insert`). Document in `040.editing/020.keyboard` and the preferences page.
- [ ] **Variant arrows** and the **"ligature" GUI** (new ligature menu): document the menu entries.
- [ ] **UI language**: the user can now choose the language of the interface explicitly (it still defaults to the system language). New localisations: Arabic (also: Spanish, Italian, Portuguese, Swedish labels were updated). Document where to choose it, and update the list of languages the manual mentions.
- [ ] **Look and feel**: FlatLaf is now used (light/dark? macOS variant). Screenshots across the manual show the old look. Decide how many to retake (`030.jsesh_window`, menus, preferences).
- [ ] **New group menu entries** (since 7.9): vertically centre a single sign, *explode group* also works on the selection, *add cartouche* shortcut (Cmd/Ctrl-C), palette no longer always on top. Check these are in `95.jsesh_menus/030.group_manipulation`.
- [ ] **Clipboard / copy as Unicode**: Unicode copy can now be chosen as the default clipboard format in the preferences; also `060.graphical_exports/010.copy_paste` (EMF output rounding bug was fixed by a new jvectclipboard).
- [ ] **Menu pages** (`95.jsesh_menus`): the menus were reorganised in the development branch (new zone entries, submenus for ecdotic marks, "directory" renamed "folder"). The eight empty English pages must be written from the actual 8.x menus, not from the old French ones. `070.base_hieroglyphs` and the Application/Insert pages too.
- [ ] **File associations** on Windows and Linux (`.gly` files open with JSesh; new Windows icon), and installers (Mac DMG now contains the licences/texts; Linux installer and icon). Add to the installation/introduction pages (`010.introduction`), with the Java requirement of JSesh 8. Check that the install instructions are not Java-7-era.
- [ ] **Text library**: the page `092.text_library` still says the only way in is *File > Export Text Library*. A (basic) navigable text library window was added on 2026-11-13, opened from a menu entry; rewrite the page, and add the new texts of 7.9 (Prisse papyrus, P. Harris I, Urk IV...) and their credits (`500.credits`).
- [ ] **Search** (`070.searching_text`, English page with Italian only): embedded signs are searched; check the dialogs and screenshots against the 8.x search and the new quadrat-compare behaviour (`A5:Z1` finds `sign1:Z1`).
- [ ] **File format**: new header lines (`++JSesh_embedded_sign_...`, document preferences saved in the header, layout settings), and the fact that documents using zones, tabs, insert, etc. are not readable as intended by older JSesh versions. Add to `360.managing_version_changes` (the page currently has no French/Italian base) and `300.developpers_guide/030.jsesh_7_to_jsesh_8`.
- [ ] **Export**: new default SVG scale; SVG export bug fix; "some fine tuning for export"; check `040.bitmap_export`, `030.pdf_export`, `050.rtf_export` for options and screenshots.
- [ ] **Sign list and fonts**: font management was reworked in 8.0 (user font folder, `UserFontDirectoryManager`), "a lot of modified signs" in 7.9 (list of changes at `/signdiffs/release-7.9`). Check `090.extending_sign_list` (how to install the new font/glyph files in 8.x), `100.sign_description_system` (SignInfo program) and `200.sign_description_file` against the new sign description file. Add a pointer to the sign-differences page.
- [ ] **Preferences** are now immutable "style" objects; check the preferences pages for new options (Unicode default copy, arrow-key mode, line-end display, quadrat scaling, `fitsigns`).

### Other products and developer documentation

- [ ] **JavaScript/TypeScript port** (`jsesh-js/`: core, glyphs, Web Components `<jsesh-text>`, palette and editor components, Vue.js support, `@insert`-style constructs). The site's own theme already uses it (`jsesh-init.js`, `jsesh-web`, `palette`). There is no page for it in the manual; the `jsesh-js/documentation/user-guide.md`, `customisation.md` and `maintainer-guide.md` are good sources. Probably a new section in `300.developpers_guide` (or a top-level "JSesh on the web" chapter), plus the way this documentation site embeds `<jsesh-text>`.
- [ ] **Developer guide for JSesh 8** (`300.developpers_guide/020.jsesh_8`): compare with `00_Documents/documentation/programmer_documentation.md` and the package layout (`jsesh-package-dependencies.md`): new package roots (`jsesh.ui.*`, `jsesh.render.layout`, `jsesh.render.view`...), the hand-written lexer/parser and AST (`jsesh.parser.*`, `mdwlexer` module), `HieroglyphResourcesBuilder.buildFull(...)` for embedders, `PortableToolKit` for headless tests, Gradle build (the old Maven pages in `010.jsesh_7` are not valid for 8). Also document `qenherkhopeshefUtils` and the `jseshJsExport` task.
- [ ] **Glossary**: a glossary of terms (hard line break vs soft wrap, quadrat, scope, ligature, zone, tab cell...) exists in `technical_glossary.md`; consider adding it to the user manual (and merging with `040.editing/040.glossary_editor`, which is about the *sign* glossary and has the same name, which may confuse).
- [ ] **Changelog / what's new page**: no page tells users what changed between 7.x and 8.x. The IFAO to-do also asks for "tips and tricks in the documentation" (see `todo20260726-00078` in the `jsesh-todos` branch).
- [ ] **Known parsing limitations** to be mentioned in the encoding tips (from `todo20261030-00153`; check whether they are fixed first): `a#b` loses `b` and switches shading on; `<-n-s>` loses `s`; `?`, `??`, `^` alone are lost on save; tksesh `.hie` files `[(A1)]` and `[?-A1-?]` are damaged; CR LF after a sign counts as end of sentence.
- [ ] **CITATION**: `CITATION.cff` exists in the code repository; add "how to cite JSesh" to the credits page if it is not there.
