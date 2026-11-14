---
title: 'Philological marks'
taxonomy:
    category: docs
---

Editions use brackets to show restorations, additions and other editorial interventions. JSesh draws them as in printed publications.

| Menu entry | Meaning | Example |
| --- | --- | --- |
| **Lacuna Restauration** | signs restored in a lacuna | <jsesh-text mdc="n-[[-w-r-]]-a"></jsesh-text> |
| **Text added by the Editor** | signs the scribe forgot, added by the editor | <jsesh-text mdc="n-[&amp;-w-r-&amp;]-a"></jsesh-text> |
| **Superfluous Text** | signs written by mistake, to be ignored | <jsesh-text mdc="n-[{-w-r-}]-a"></jsesh-text> |
| **Text previously readable** | signs seen by earlier copyists, now lost | <jsesh-text mdc="n-[&quot;-w-r-&quot;]-a"></jsesh-text> |
| **Text added by the Scribe** | signs added by the scribe himself, above the line for instance | <jsesh-text mdc="n-['-w-r-']-a"></jsesh-text> |
| **Text omited by the Scribe** | signs omitted by the scribe | <jsesh-text mdc="n-[(-w-r-)]-a"></jsesh-text> |
| **Dubious** | uncertain reading | <jsesh-text mdc="n-[?-w-r-?]-a"></jsesh-text> |

## Adding marks

The marks are in **Group Manipulation > Philological Markup**. Each kind of mark has a submenu with three entries:

- **Around the selection**: select the signs first; the opening mark is placed before them, the closing mark after them;
- **Start**: places only the opening mark, at the cursor;
- **End**: places only the closing mark, at the cursor.

Each mark is an independent element of the text: you can open a mark in one line and close it in another, leave a mark open, or place a mark inside a group. Real texts need this freedom: an edition may open a restoration once and close it twice. Marks can also be used inside cartouches.

To delete a mark, delete it as a sign (with **Backspace** or **Delete**).

## Arrows

The **Arrows** submenu of **Philological Markup** contains arrows used in editions to point to a sign or a passage.

## Moving a mark

As marks are elements of the text, they can be placed in groups and moved with the [group editor](../group_editor), when you need to place them exactly.

## In the code

`[[` `]]`, `[&` `&]`, `[{` `}]`, `["` `"]`, `['` `']`, `[(` `)]`, `[?` `?]`, each separated from the signs by `-`: `n-[[-w-r-]]-a`.
