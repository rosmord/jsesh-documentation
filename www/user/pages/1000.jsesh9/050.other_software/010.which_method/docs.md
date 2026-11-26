---
title: 'Which method should I use?'
taxonomy:
    category: docs
---

| You want to... | Use | See |
| --- | --- | --- |
| put a few words or lines in an article or a thesis | copy and paste | [Copy and paste](../copy_paste) |
| put a whole document, with its translation, in a word processor | RTF export | [Exporting as RTF](../rtf) |
| print a text, or send it to a colleague who does not have JSesh | PDF export | [Printing and PDF export](../pdf_printing) |
| send a figure to a publisher | PDF, SVG or EPS export (vector formats) | [Exporting pictures](../pictures) |
| put a text in slides | copy and paste (PDF on a Mac, EMF on Windows), or a PNG picture | [Copy and paste](../copy_paste), [Exporting pictures](../pictures) |
| put a text on a web page | PNG or SVG pictures, or the JSesh web component | [Exporting pictures](../pictures) |
| send the text itself, so that it can be edited | the `.gly` file, or the *Manuel de Codage* code | [Saving](../../writing/saving) |
| put the text in a database or a corpus | the *Manuel de Codage* code, or Unicode | [Copying as Unicode hieroglyphs](../unicode) |

## Pictures and text

Hieroglyphs are not ordinary characters: they are grouped in two dimensions, which word processors cannot do. JSesh therefore gives them to other programs as **pictures**. There are two kinds of pictures:

- **vector** pictures (PDF, SVG, EMF, WMF, EPS) describe the shapes of the signs. They can be enlarged without loss, and print perfectly. Use them whenever you can;
- **bitmap** pictures (PNG, JPEG) are grids of coloured dots. Everyone can open them, but they become blurred when enlarged. Use them for web pages, or when nothing else works, with a high resolution.

**Unicode** includes hieroglyphs as characters, but the fonts and programs which can lay them out correctly are still rare, and the sign list of Unicode is much smaller than JSesh's (see [Copying as Unicode hieroglyphs](../unicode)).
