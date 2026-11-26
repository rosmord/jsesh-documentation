---
title: 'Tabs and synoptic editions'
taxonomy:
    category: docs
---

In a **synoptic edition**, several versions of a text are written one above the other, so that corresponding words are aligned. JSesh does this with **tabs**, as in a word processor: a tab pushes what follows to the next **tab stop**, and the stops are shared by all the lines.

![Tabs in a zone](tabs_zone.png?classes=caption "The second sign of each line is aligned on the same tab stop")

**Tabs only work inside a [zone](../zones)**. In the main text, they are kept but have no effect. It's also important, because the parent zone defines the enviroment for the tabs. Tab 1 in zone A is not the same as tab 1 in zone B.

When working with tabs, I'd strongly recommend to use both **View > Show Tabs** and **View > Show Zone Limits** to understand what's going on.

## Building a Tabbing Environment

1. Create a zone (**Group Manipulation > Zone > Insert Zone...**).
2. In the zone, type the first version; at each place where the next "column" of the table starts, choose **Insert > Tabs > Tab** (**Ctrl+Alt+T**, Mac: **⌘⌥T**).
3. Press **Enter**, and type the next version, with tabs at the corresponding places.

The first tab of each line goes to the first stop, the second to the second, and so on. The stop is placed after the longest cell before it, plus a small gap (the **Minimal space before a tab stop** of the zone settings).

**View > Show Tabs** shows the tabs and the number of their stop.

## Skipping a stop

When a version lacks a passage, its line must jump over a column. Put the cursor after the tab and choose **Insert > Tabs > Move Tab to Next Stop** (or **Move Tab to Previous Stop**).

## Aligning a cell

The text before a tab is normally aligned at the start of its cell. **Insert > Tabs** also contains:

- **Align Cell Before Tab at Start**;
- **Center Cell Before Tab**;
- **Align Cell Before Tab at End**;
- **Justify Cell Before Tab**.

## Lacunae in tables

An [extended lacuna or haplography](../../shaping/haplography_lacunae) with **Fill the line** fills the rest of its cell, up to the next stop. This is a convenient way to show that a version lacks a passage.

## In the code

`%tab`, with options: `%tab[n=3]` goes to stop 3, `%tab[align=end]` aligns the cell before the tab at its end.
