---
title: 'The Manuel de Codage in JSesh'
taxonomy:
    category: docs
---

# The *Manuel de Codage* in JSesh

JSesh saves texts in the format of the ***Manuel de Codage*** (MdC). These pages describe this format **as JSesh reads and writes it**: you need them if you type codes by hand in the [code field](../../writing/code_field), if you exchange texts with other programs, or if you want to understand a `.gly` file.

JSesh's *Manuel de Codage* is a dialect: it adds constructions of its own (`%zone`, `%insert`, `%hkern`...), and it still reads forms used by older programs.

## A text at a glance

A text is a string in which each hieroglyph is written as a code, and a few signs say how the signs are arranged:

```
i-w-r:a-C1-m-p*t:pt
```

<jsesh-text mdc="i-w-r:a-C1-m-p*t:pt"></jsesh-text>

This text has six quadrats (`i`, `w`, `r:a`, `C1`, `m`, `p*t:pt`). The levels of a text are:

| Level | Written | Contains |
| --- | --- | --- |
| Text | the whole string | items separated by `-` |
| Item | | quadrat, line or page break, zone, alphabetic text, superscript |
| Quadrat | `a:b` | one or more rows, stacked with `:` |
| Row of a quadrat | `a*b` | one or more elements, side by side with `*` |
| Element | | sign, group, ligature, insertion, cartouche... |

A text with a syntax error is refused as a whole.

## Pages of this reference

- [Signs, quadrats and sign modifiers](signs_quadrats)
- [Ligatures, insertions, kerning and enclosures](combining)
- [Colour, shading, philological marks and alphabetic text](marks_text)
- [Lines, pages, zones and files](layout)
- [Older forms of the code](older_forms)
