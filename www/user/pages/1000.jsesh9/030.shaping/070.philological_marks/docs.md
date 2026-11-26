---
title: 'Philological marks'
taxonomy:
    category: docs
---

Editions use brackets to show restorations, additions and other editorial interventions. JSesh draws them as in printed publications.

| Menu entry                    | Meaning                                                        | Example                                                       |
| ----------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------- |
| **Lacuna Restauration**       | signs restored in a lacuna                                     | <jsesh-text mdc="i-w-f-[[-Hr-Z1-]]-D&d"></jsesh-text>         |
| **Text added by the Editor**  | signs the scribe forgot, added by the editor                   | <jsesh-text mdc="i-w-f-[&amp;-w-r-&amp;]-D&d"></jsesh-text>   |
| **Superfluous Text**          | signs written by mistake, to be ignored                        | <jsesh-text mdc="i-w-f-[{-w-r-}]-D&d"></jsesh-text>           |
| **Text previously readable**  | signs seen by earlier copyists, now lost                       | <jsesh-text mdc="i-w-f-[&quot;-w-r-&quot;]-D&d"></jsesh-text> |
| **Text added by the Scribe**  | signs added by the scribe himself, above the line for instance | <jsesh-text mdc="i-w-f-['-w-r-']-D&d"></jsesh-text>           |
| **Text omited by the Scribe** | signs omitted by the scribe                                    | <jsesh-text mdc="i-w-f-[(-w-r-)]-D&d"></jsesh-text>           |
| **Dubious**                   | uncertain reading                                              | <jsesh-text mdc="i-w-f-[?-w-r-?]-D&d"></jsesh-text>           |

## Adding marks

The marks are in **Group Manipulation > Philological Markup**. Each kind of mark has a submenu with three entries:

- **Around the selection**: select the signs first; the opening mark is placed before them, the closing mark after them;
- **Start**: places only the opening mark, at the cursor;
- **End**: places only the closing mark, at the cursor.

Each mark is an independent element of the text: you can open a mark in one line and close it in another, leave a mark open, or place a mark inside a group. Real texts need this freedom: an edition may open a restoration once and close it twice. Marks can also be used inside cartouches.

To delete a mark, delete it as a sign (with **Backspace** or **Delete**).

## Arrows

The **Arrows** submenu of **Philological Markup** contains arrows used in editions to indicate the direction of the **signs**.

This convention, which is used for instance in the publications of the IFAO, is used when one wishes to publish the text in a single orientation (usually, in lines and left-to-right), but wants to indicate a different orientation of the original signs.

| sign                         | Meaning                                         |
| ---------------------------- | ----------------------------------------------- |
| <jsesh-text>PF1</jsesh-text> | text in lines, signs looking toward the left    |
| <jsesh-text>PF2</jsesh-text> | text in lines, signs looking toward the right   |
| <jsesh-text>PF4</jsesh-text> | text in columns, signs looking toward the left  |
| <jsesh-text>PF5</jsesh-text> | text in columns, signs looking toward the right |

# Moving a philological markup

The signs used for philological markup are elements of the text and can be placed in groups or moved with the [group editor](../group_editor), when you need to place them exactly.

## In the code

`[[` `]]`, `[&` `&]`, `[{` `}]`, `["` `"]`, `['` `']`, `[(` `)]`, `[?` `?]`, each separated from the signs by `-`: `i-w-f-[[-w-r-]]-D&d`.
