---
title: 'Haplography and lacuna marks'
taxonomy:
    category: docs
---

Some editions draw a line along the text:

- a line with an arrow head at each end marks a **haplography**, or a passage omitted in this copy of the text (a "running variant");
- a dashed line marks a **lacuna** of known length, where nothing is restored.

<jsesh-text mdc="A1-%haplography[size=200]-B1"></jsesh-text>

<jsesh-text mdc="A1-%lacuna[size=300]-B1"></jsesh-text>

## Adding them

1. Put the cursor where the line should start.
2. Choose **Insert > Haplography...** or **Insert > Extended lacuna...**.
3. Give its length, or check **Fill the line (or the tab cell)**.

![The haplography dialog](haplography.png?classes=caption "Length of the line")

The **Width** is in percent of the height of a quadrat: 200 is two quadrats long.

With **Fill the line**, the line takes all the free space up to the end of the line (or, in a [table](../../layout/tabs), up to the next column). This is useful when the lacuna goes to the end of the line on the monument.

In a text written in columns, the line is vertical.

## In the code

`%haplography[size=200]`, `%lacuna[size=fill]`. Older texts used `^-..-..-^` and `?-..-..-?`; JSesh reads them as these marks.
