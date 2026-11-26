---
title: 'Aligning and justifying'
taxonomy:
    category: docs
---

Each line (or column) can be aligned in four ways:

| Alignment | Effect |
| --- | --- |
| **Start** | at the start of the line: on the left in a left-to-right text (the default) |
| **End** | at the end of the line |
| **Centred** | in the middle |
| **Justified** | stretched over the whole width, by spreading the quadrats |

<jsesh-text mdc="anx-wDA-s:nb-!-nfr-![align=center]-Htp-di-nsw-![align=end]"></jsesh-text>

## Choosing the alignment

Put the cursor in the line, or select several lines, and choose the alignment in the **Line** menu of the toolbar. In a text written in columns, the menu is called **Column**; "start" is the top of the column, and "end" its bottom.

When the selection contains lines with different alignments, the menu shows **—**.

The last line of a text (or of a zone) takes the alignment of the line before it.

## On what width?

Lines are aligned on the width of the page, if the document has [pages](../pages), or on the width of their [zone](../zones) if it has one. Otherwise, they are aligned on the longest line of the text.

A justified line is always stretched to the whole width, however short it is. When a justified line is cut because it is too long for the page, its last part is not justified, as the last line of a paragraph.

## Alignment is not shown when lines are wrapped to the window

When **View > Wrap Lines** is on, the alignment of the lines of the main text is not shown (it is kept in the document, and appears again when you uncheck **Wrap Lines**). Zones and columns keep their alignment.

## In the code

The alignment is written on the line break which ends the line: `![align=center]`, `![align=end]`, `![align=justify]`.
