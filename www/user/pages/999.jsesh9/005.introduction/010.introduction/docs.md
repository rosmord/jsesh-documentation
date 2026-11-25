---
title: Introduction
taxonomy:
    category: docs
---


You are about to use JSesh, which is both an editor for hieroglyphic texts and a toolset for manipulating hieroglyphic texts in Java. As a user, you are probably more interested in JSesh editing and printing capabilities.

JSesh covers most of the *Manuel de Codage* (the standard created in 1969 by Jan Buurman for GLYPH) and can read files coming from a number of other softwares, as Winglyph and Tksesh. Macscribe compatibility has not been tested, and is probably not complete.

The [manuel de codage](https://en.wikipedia.org/wiki/Manuel_de_Codage) is a standard which was created in 1984 for describing hieroglyphic texts in ASCII, based on the GLYPH software by Jan Buurman. It offers a practical and relatively user-friendly way to type a hieroglyphic text using simple ASCII characters, and was very well suited for the technology of the time. Simple MdC texts are quite readable *as is*, and the standard is still the basis of most hieroglyphic text encoding today. In a way, its future is enshrined in the Unicode standard: the logic of the [Operators for hieroglyphic texts in Unicode](https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-11/) is directly inspired by the MdC standard.

JSesh includes quite a few extensions of the *Manuel,* sometimes at the cost of readability; but most users will probably never directly read *Manuel de Codage*. JSesh also allows you to edit hieroglyphic texts, either by typing manuel de codage codes, or by a more intuitive menu system. Some manuel de codage features are not available yet through the menus, but you have always the possibility of writing the code directly.

JSesh has a number of output capabilities. It can print a file, or save it in various interesting graphic formats : pdf, jpg, or even as set of html files. Among the possible outputs, one must note the WMF (windows metafiles output). Metafiles are vector images, which means they are well suited for printing. WMF files can be read by almost all word processors.

JSesh, contrarily to [tksesh](https://tksesh.qenherkhopeshef.org/INWORK/IEXII/), my previous software, is not primarily a text database. It's first and foremost an advanced text editor - but it has some interesting search features.
