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
| <jsesh-text mdc="nw:k-A1-p-w"></jsesh-text> | <jsesh-text direction="rtl" mdc="nw:k-A1-p-w"></jsesh-text> |

You do not need to reverse the signs one by one: JSesh mirrors them, and places the quadrats in the right order. The code of the text does not change: it is always written in reading order.

When typing a text in columns, if you want to write a title in lines, you might consider using [zones](../zones).

## Mixing layouts

To put some columns inside a text written in lines (or the reverse), or a passage written in the other direction, use [zones](../zones).

## Moving in a text

When a text mixes different layouts, the behaviour of the arrow keys of your keyboard can become confusing. JSesh allows you to select *how* you want the cursor to move when you type an arrow key: see [Moving around and selecting](/jsesh9/writing/moving_selecting).

