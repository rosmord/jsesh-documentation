---
title: 'Ends of Word and Grammatical Marks'
taxonomy:
    category: docs
---

Hieroglyphic texts do not separate words. You can, however, record where words and sentences end. This does not change the drawing[^1], but it is useful:


[^1]: we might propose at some point an alternative display where colour codes would be used to show word boundaries, but this is not implemented yet. Our Tksesh software did this.

- to move the cursor word by word (**Ctrl+Left** and **Ctrl+Right**, Mac: **⌥←** and **⌥→**);
- to prepare a text for linguistic study, or for export to a database.

The **Sign** menu has four entries, which apply to the sign before the cursor:

**Sign Inside a Word**
: The normal state: no word end after this sign.

**Sign at End of Word**
: A word ends after this sign. In the code: `n_`.

**Sign at End of Sentence**
: A sentence ends after this sign. In the code: `n__`.

**Toggle Grammar**
: Marks the sign as a grammatical sign (an ending, a suffix pronoun...). In the code: `=n`.

In the code, a space between two signs also means "end of word", and two spaces "end of sentence". This is why line breaks and spaces inside a code typed by hand matter.
