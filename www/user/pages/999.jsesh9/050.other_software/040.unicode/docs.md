---
title: 'Copying as Unicode hieroglyphs'
taxonomy:
    category: docs
---

**Unicode** is the international standard which gives a number to every character of every script. It contains Egyptian hieroglyphs: a little over a thousand signs since 2009, and control characters to group them since 2019 (Unicode 12).

## What it is good for

- Text in Unicode is **text**, not pictures: it can be searched, put in a database, sent in an e-mail, and it takes little room.
- More and more fonts, programs and web sites support Egyptian hieroglyphs.

## Its limits

- Unicode has far fewer signs than JSesh. Signs which are not in Unicode cannot be copied this way.
- Grouping signs into quadrats needs a font and a program which know the control characters of Unicode 12. Many do not, and show the signs one after the other.
- Shading, colours, philological marks, insertions computed by JSesh, zones and page layout are not kept.

## Copying as Unicode

Select the text, and choose:

- **Edit > Copy as > Copy as Plain Unicode Text**: the signs only, one after the other, without grouping;
- **Edit > Copy as > Copy as Enhanced Unicode V12 Text**: the signs and the Unicode 12 control characters which describe the quadrats.

Then paste in the other program. The person who reads the text needs a font with hieroglyphs installed.

## Making Unicode the normal copy

If you mainly copy into programs which support Unicode hieroglyphs, make it the default: in **Edit > Preferences... > Clipboard format**, check **plain text**, and choose **Unicode hieroglyphs** or **Unicode 12 hieroglyphs, with format controls**. **Edit > Copy** (Ctrl+C) then also offers the text as Unicode.

## Transliteration and Unicode

Unicode is also the best choice for **transliteration**: see [Transliteration with Unicode fonts](../../transliteration/unicode).
