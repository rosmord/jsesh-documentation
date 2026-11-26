---
title: 'Welcome to JSesh'
taxonomy:
    category: docs
---

JSesh is a program for writing ancient Egyptian hieroglyphic texts on a computer. With it, you can:

- type a text quickly, with the codes of Gardiner's sign list or with transliteration values (typing `nfr` gives <jsesh-text mdc="nfr"></jsesh-text>);
- arrange the signs in groups, cartouches and columns, as on the monuments;
- mix texts in lines and columns;
- create synoptic editions;
- include your own sign drawings in the text;
- mark lacunae, restorations and other editorial interventions;
- put the result in a word processor, a presentation, a PDF file or a web page;
- search your texts, and the texts which come with JSesh.

JSesh is free software. It runs on Windows, macOS and Linux, and its files can be opened on all three systems.

## How JSesh stores a text

JSesh saves texts in the format of the ***Manuel de Codage*** (MdC), the encoding of hieroglyphic texts that Egyptologists have used since 1984. In this format, each sign is written as a code, and a few punctuation marks say how signs are grouped. For instance, `p*t:pt` is <jsesh-text mdc="p*t:pt"></jsesh-text>: the signs `p` and `t` side by side (`*`), above  (`:`) the sign `pt`.

You do not need to learn this code to use JSesh: the editor writes it for you. But it is useful to know it exists:

- your files are plain text, which other programs can read, and which will still be readable in many years;
- you can see and correct the code of the current line at any time, at the bottom of the window;
- the examples in this manual often give the code next to the result.

JSesh uses an *extended* version of the *Manuel de Codage*: it adds constructions which the original did not have, such as insertions and complex layout. The [reference part](/jsesh9/reference/mdc) describes the code in full.

## How this manual is organised

The first parts are **guides**: they explain how to do something, with examples. Read *[Your first text in ten minutes](../first_text)* first, then the parts you need. The **reference** part lists all menus, shortcuts and codes, for when you look for a precise detail.

## Other versions of this manual

This manual is written in English. Translations of the older JSesh 7 manual exist in French, Italian, Spanish and Japanese (see [This manual in other languages](../../about/translations)).
