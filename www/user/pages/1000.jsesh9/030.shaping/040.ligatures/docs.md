---
title: 'Ligatures'
taxonomy:
    category: docs
---

Before [insertions](../insertions) existed, JSesh arranged signs with **ligatures**. They are still available in **Group Manipulation > Legacy Ligatures**, and texts which use them are displayed as before. For new texts, prefer insertions: they work with all signs, and you can choose the position of the inserted sign.

## Predefined ligatures

JSesh knows ready-made arrangements for a number of groups. For instance <jsesh-text mdc="w&t"></jsesh-text> (*w* and *t*). Some are rather complex: ligaturing <jsesh-text mdc="stp-n-ra"></jsesh-text> gives <jsesh-text mdc="stp&n&ra"></jsesh-text>.

To use them, select the signs and choose **Group Manipulation > Legacy Ligatures > Ligature Elements** (**Ctrl+Alt+L**, Mac: **⌘⌥L**). You can also type `&` instead of `*` between the signs while typing: `w&t`.

If JSesh knows no ligature for these signs, it tries to place the smaller sign in a predefined area of the larger one. If there is none, the signs are simply placed side by side.

## Ligatures of a sign and a group

Some arrangements put a whole group in front of or after a sign. ![](mr_xAswt.png?classes=inline) is the sign F20 with the group <jsesh-text mdc="xAst:xAst:xAst"></jsesh-text> after it.

- **Legacy Ligatures > Ligature hieroglyph with group** (**Ctrl+M**): the sign, then the group in its "after" area (our example).
- **Legacy Ligatures > Ligature group with Hieroglyph** (**Ctrl+K**): the group, then the sign; the group goes in the "before" area of the sign.

A sign can be ligatured with a group before it and a group after it at the same time.

These areas are computed automatically by JSesh for each sign, but the people who draw signs can define them (as in ![](Hm_kA.png?classes=inline)): see [Preparing a sign for ligatures](../../new_signs/ligature_zones).

## In the code

`w&t` for a ligature of signs, `t^^^w` for a group before a sign, `w&&&t` for a group after it.

## Final note on ligatures

The old version of the ligatures is not very useful anymore. In the encoding, the **insertions** may look more complex, but as far as the user interface is concerned, they are not much more difficult to use, and tend to give better results. “Insertions” or “modern ligatures” will give you <jsesh-text mdc="%insert[dir=b](F20,xAst:xAst:xAst)"></jsesh-text>, <jsesh-text mdc="%insert[dir=t,target=2,dh=40](Hm,kA)"></jsesh-text> or <jsesh-text mdc="%insert[dir=te,dh=30](stp:n,ra)"></jsesh-text>