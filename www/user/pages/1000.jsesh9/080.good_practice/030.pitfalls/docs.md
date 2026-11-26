---
title: 'Pitfalls and known limitations'
taxonomy:
    category: docs
---

A few things which may surprise you.

## While typing

- `-` does not separate signs while you type: `p-t` followed by a space gives the single sign `pt` <jsesh-text mdc="pt"></jsesh-text>. Use the space bar between quadrats.
- Upper and lower case matter: `a` is <jsesh-text mdc="a"></jsesh-text>, `A` is <jsesh-text mdc="A"></jsesh-text>; `Aa1`, not `AA1`.
- A code that JSesh does not know is displayed as red text. Check its spelling, or look for the sign in the [palette](../../writing/palette).

## In the code

If you type or correct the *Manuel de Codage* code directly, note that:

- spaces and line breaks after a sign mean "end of word" and "end of sentence" (see [Word ends](../../shaping/word_ends));
- `*` binds more tightly than `:`: `p*t:pt` is (`p*t`) above `pt`;
- a few old forms, coming from older programs, are read but **not kept** when the document is saved: lone `?`, `??` and `^` signs, for instance. See [Older forms of the code](../../reference/mdc/older_forms).

## With older versions and other programs

- Documents which use the new features of JSesh 9 are not displayed correctly by older versions (see [Older versions of JSesh](../../reference/older_versions)).
- Signs stored in a document (`sign1`...) are unknown to other programs.
- Copied pictures depend on the word processor: see [Word processor notes](../../other_software/word_processors).

## Tabs only work in zones

[Tabs](../../layout/tabs) are only laid out inside a zone. In the main text, they are kept, but have no effect.

## Alignment and wrapping

When **View > Wrap Lines** is on, the alignment of the lines of the main text is not shown (see [Aligning and justifying](../../layout/alignment)).
