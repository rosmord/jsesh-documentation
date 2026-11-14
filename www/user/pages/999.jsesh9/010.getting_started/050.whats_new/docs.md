---
title: "What's new in JSesh 9"
taxonomy:
    category: docs
---

This page is for people who already use JSesh 7. It lists the changes you will notice, with links to the pages that explain them.

## Installation and interface

- JSesh now comes with **native installers** for Windows, macOS and Linux, which contain everything needed: Java no longer has to be installed separately. On Windows and Linux, `.gly` files open with a double click ([Installing JSesh](../installing)).
- The interface has a **new, cleaner look**.
- You can **choose the language of the interface** in the preferences, instead of using the language of your system. Arabic has been added to the available languages ([Interface language](../language)).
- The **arrow keys** can follow the logical order of the text, which is more comfortable in right-to-left texts and in columns. **Home** and **End** move to the start and end of the line ([Moving around and selecting](../../writing/moving_selecting)).
- **Shift+Space** opens the list of the signs which match the code you just typed ([Typing signs](../../writing/typing)).
- The **text library** can be browsed from JSesh, with **File > Browse Text Library…** ([The text library](../../searching/text_library)).

## Writing signs and groups

- **Insertions** place a sign in the empty space of another one, as <jsesh-text mdc="%insert[dir=bs](G1,t)"></jsesh-text>. They work with any sign, and replace most uses of the old ligatures. **Ctrl+L** (Mac: **⌘L**) now creates an insertion; the old ligature is in **Group Manipulation > Legacy Ligatures** ([Insertions](../../shaping/insertions)).
- **Kerning** brings two signs or groups closer when the normal spacing leaves too much room between them ([Bringing signs closer](../../shaping/kerning)).
- **Signs specific to a document**: you can add a drawing of a sign that JSesh lacks to one document, without installing anything ([Adding a sign of your own to a document](../../shaping/text_specific_signs)).
- **Haplography and lacuna marks** can be drawn along the text ([Haplography and lacuna marks](../../shaping/haplography_lacunae)).
- Philological marks are grouped in a submenu, and can be used inside cartouches; the cursor can now move inside cartouches.

## Laying out the page

- **Alignment and justification** of lines and columns ([Aligning and justifying](../../layout/alignment)).
- **Zones**: blocks of text with their own layout, placed inside the main text, for instance a column beside a line, or a caption ([Zones](../../layout/zones)).
- **Tabs**, to align several versions of a text, as in a synoptic edition ([Tabs and synoptic editions](../../layout/tabs)).
- **Pages**, with page size, margins, title and page numbers ([Pages](../../layout/pages)).
- **Retrograde writing** ([Retrograde writing](../../layout/retrograde)).
- New document settings to control the size of quadrats and the baseline of alphabetic text ([Document presentation settings](../../layout/document_settings)).

## Exchanging texts

- Texts can be **copied as Unicode hieroglyphs**, and this can be the default way of copying ([Copying as Unicode hieroglyphs](../../other_software/unicode)).

## Changed keyboard shortcuts

| Command | JSesh 7 | JSesh 9 |
| --- | --- | --- |
| Insertion (new kind of ligature) | — | **Ctrl+L** (Mac: **⌘L**) |
| Legacy ligature ("Ligature Elements") | Ctrl+L | **Ctrl+Alt+L** (Mac: **⌘⌥L**) |
| Next line number | — | **Ctrl+Shift+L** (Mac: **⌘⇧L**) |

## Compatibility

JSesh 9 reads all files written by older versions. The opposite is not true: a document which uses zones, tables, insertions, kerning or signs stored in the document will not look right in JSesh 7 (see [Older versions of JSesh](../../reference/older_versions)).
