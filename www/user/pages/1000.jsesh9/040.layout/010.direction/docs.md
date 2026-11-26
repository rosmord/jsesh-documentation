---
title: 'Lines, columns and writing direction'
taxonomy:
    category: docs
---

The menu **File > Format** sets the layout of the whole document:

**Text in Lines** / **Text in Columns**
: Horizontal lines, or vertical columns.

**Left-to-Right Text** / **Right-to-Left Text**
: The direction of writing. In a right-to-left text, signs face right, as on most monuments.

**Center small signs**
: Centres small signs in their quadrat (see also [Document presentation settings](../document_settings)).

| Lines, left to right                         | Lines, right to left                                         |
| -------------------------------------------- | ------------------------------------------------------------ |
| <jsesh-text mdc="anx-wDA-s:nb"></jsesh-text> | <jsesh-text direction="rtl" mdc="anx-wDA-s:nb"></jsesh-text> |

You do not need to reverse the signs one by one: JSesh mirrors them, and places the quadrats in the right order. The code of the text does not change: it is always written in reading order.

## "Start" and "end"

Since a text can be read in any direction, JSesh speaks of the **start** and the **end** of a line rather than of left and right. In a left-to-right text, the start is on the left; in a right-to-left text, it is on the right. In columns, the start is at the top. You will meet these words in the alignment of lines, in insertions and in shading.

## Mixing layouts

To put some columns inside a text written in lines (or the reverse), or a passage written in the other direction, use [zones](../zones).

## Typing in right-to-left texts and in columns

The arrow keys can follow the reading order rather than the screen: see [Moving around and selecting](../../writing/moving_selecting).
