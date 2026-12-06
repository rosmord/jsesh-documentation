---
title: 'Line breaks, page breaks and wrapping'
taxonomy:
    category: docs
---

## Line breaks

Press **Enter** to end a line (or a column, in a text written in columns). Line breaks are part of your text: use them where the original text has a new line or column, so that your encoding follows the monument.

In some context, line breaks work more like **paragraph breaks**: see below for wrapping.

**View > Show Marks/Show Line Breaks** shows a mark at the end of each line.

## Page breaks

**Insert > New Page** (**Shift+Enter**) starts a new page. See [Pages](../pages) for the size of pages. Page breaks can be useful when you create a PDF from your text.

## Wrapping long lines to the window

Long lines can be wider than the window, making the text difficult to read. **View > Wrap Lines** cuts them, **on the screen only**, at the width of the window. The text itself does not change: no line break is added, and the printed or exported text keeps its real lines.

While lines are wrapped to the window, the [alignment](../alignment) of the lines of the main text is ignored (zones and columns keep theirs).

If you set a [page size](../pages), lines are cut at the width of the page instead. In this case, this has an effect on exports too. In this case, line breaks are in fact paragraph limits.

## Spacing between two lines

The space between lines is set for the whole document (see [Document presentation settings](../document_settings)). The *Manuel de Codage* allows for larger line separations, but JSesh has (currently) no interface for this. You can edit the Manuel de Codage code and write the line break as `!=150%` in the [code field](../../writing/code_field): the space after this line is then 150 % of the normal one.
