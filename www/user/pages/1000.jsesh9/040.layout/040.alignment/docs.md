---
title: 'Aligning and justifying'
taxonomy:
    category: docs
---

Each line (or column) can be aligned in four ways:

| Alignment     | Effect                                                                      |
| ------------- | --------------------------------------------------------------------------- |
| **Start**     | at the start of the line: on the left in a left-to-right text (the default) |
| **End**       | at the end of the line                                                      |
| **Centred**   | in the middle                                                               |
| **Justified** | stretched over the whole width, by spreading the quadrats                   |

Alignment is relative to the longuest line or column in the vicinity of the aligned line.

When you have a simple text with only one orientation, the reference is the longuest line or column of the whole text. When you use **zones**, it's the longuest line or column of the current zone, which usually makes more sense.




It allows for interesting effects:

<jsesh-text mdc="+la very long text, just to allow for interesting alignment+s-!+lstart-aligned+s-i-w-r:a-m-p*t:pt-!-+lcenter-aligned+s-nfr-![align=center]+lEnd-aligned+s-i-w-r:a-m-p*t:pt-![align=end]-!+lJustified+s-i-w-r:a-m-p*t:pt-![align=justify]"></jsesh-text>

Usually, it can be used to display a stela: the top of the stela would be centred, whereas the main body would be justified, with possibly a **start**-aligned line at the bottom.

## Choosing the alignment

Put the cursor in the line, or select several lines, and choose the alignment in the **Line** drop-down list of the toolbar. In a text written in columns, the menu is called **Column**; "start" is the top of the column, and "end" its bottom.

When the selection contains lines with different alignments, the menu shows **—**.

The last line of a text (or of a zone) takes the alignment of the line before it.

![Example of text justification](justify.png?classes=caption "Example of text justification")

## On what width?

Alignment and justification suppose that the line is composed withing a given width. This reference width depends on the context:

- by default, it's the width of the longest line of the text (it's the case in the example above);
- if the text has [pages](../pages), it's the width of the page;
- if the text is in a [zone](../zones), it's the width of the zone - which might be the width of the longest line of the zone, except if the zone has an explicit width.

A justified line is always stretched to the whole width, however short it is. When a justified line is cut because it is too long for the page, its last part is not justified, as the last line of a paragraph.

## Alignment is not shown when lines are wrapped to the window

When **View > Wrap Lines** is on, the alignment of the lines of the main text is not shown (it is kept in the document, and appears again when you uncheck **Wrap Lines**). Zones and columns keep their alignment.

## In the code

The alignment is written on the line break which ends the line: `![align=center]`, `![align=end]`, `![align=justify]`.
