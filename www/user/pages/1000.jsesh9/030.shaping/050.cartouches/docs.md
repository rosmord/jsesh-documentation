---
title: 'Cartouches, serekhs and other enclosures'
taxonomy:
    category: docs
---

## Putting signs in a cartouche

1. Type the signs: `ra`, `mn:n`, `xpr`.
2. Select them.
3. Choose **Group Manipulation > Cartouches > Cartouche**, or press **Ctrl+Shift+C** (Mac: **⌘⇧C**).

<jsesh-text mdc="&lt;-ra-mn:n-xpr-&gt;"></jsesh-text>

The same menu contains the other enclosures:

| Menu entry | Result |
| --- | --- |
| **Cartouche** | <jsesh-text mdc="&lt;-ra-mn:n-xpr-&gt;"></jsesh-text> |
| **Serekh** | <jsesh-text mdc="&lt;S-d:n-&gt;"></jsesh-text> |
| **Hwt** | <jsesh-text mdc="&lt;H-sxm-&gt;"></jsesh-text> |
| **Enclosure** (castle) | <jsesh-text mdc="&lt;F-bA-r:i*i-s-qmA-&gt;"></jsesh-text> |
| **Circular enclosure** | <jsesh-text mdc="&lt;G-bA-r:i*i-s-qmA-&gt;"></jsesh-text> |

## Cartouches split over two lines

When a cartouche is broken by the end of a line or column, or when only one end is preserved, use the **Cartouche variants** (and **Serekh variants**, **Hwt variants**) submenus. They give an enclosure with only its beginning, only its end, or none of them.

## Editing inside a cartouche

The cursor goes inside cartouches: you can add, delete or select signs there as anywhere else, and use groups, insertions, colours, shading and philological marks. Line breaks and zones cannot be put inside a cartouche.

## In a text written in columns

In columns, cartouches are drawn vertically, with the knot at the bottom.

## In the code

`<-ra-mn:n-xpr->` for a cartouche, `<S-...->` for a serekh, `<H-...->` for a Hwt-sign, `<F-...->` for a castle, `<G-...->` for a circular enclosure. Digits give the partial forms: `<1-ra-mn-0>` has only its beginning. See the [reference](../../reference/mdc/combining).
