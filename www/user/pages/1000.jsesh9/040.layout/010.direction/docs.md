---
title: 'Lines, columns and writing direction'
taxonomy:
    category: docs
---

To choose between lines and columns and/or right-to-left or left-to-right writing for the **document-wide** layout, open the **File > Document Settings** menu.

The top of the dialog which will open then allows you to make your choices:

![choice](/captures/dialog_document_1.png?crop=0,80,1800,330&classes=caption "Choosing Direction and Orientation")

## Text in Lines / Text in Columns

These options choose between lines, or columns for the whole document.


## Left-to-Right Text / Right-to-Left Text

Chooses the direction of writing for the whole document.


| Lines, left to right                         | Lines, right to left                                         |
| -------------------------------------------- | ------------------------------------------------------------ |
| <jsesh-text mdc="nw:k-A1-p-w"></jsesh-text> | <jsesh-text direction="rtl" mdc="nw:k-A1-p-w"></jsesh-text> |

You do not need to reverse the signs one by one: JSesh mirrors them, and places the quadrats in the right order. The code of the text does not change: it is always written in reading order.

## Center small signs

Check this box if you want to centre small signs in their quadrat. By default, they are aligned with the bottom of quadrats as the <jsesh-text>.\1:f:.\1</jsesh-text> in the following example: <jsesh-text mdc="i-W-f-Hr:r-%insert[dir=b](D,d)"></jsesh-text>, or centered: <jsesh-text>i-w-.\1:f:.\1</jsesh-text>. The former is quite usual when transcribing *hieratic* texts in hieroglyphs. Texts originaly in hieroglyphs often use the second solution.

## Mixing layouts

Even if you choose *left to right lines* as your document layout, you can still present parts of the text in columns and/or in right-to-left orientation. You need to use [zones](../zones) for this. A whole section of this documentation is devoted to them. The templates **to be written** provide a convenient starting point.

## Moving in a text

When a text mixes different layouts, the behaviour of the arrow keys of your keyboard can become confusing. JSesh allows you to select *how* you want the cursor to move when you type an arrow key: see [Moving around and selecting](/jsesh9/writing/moving_selecting).

