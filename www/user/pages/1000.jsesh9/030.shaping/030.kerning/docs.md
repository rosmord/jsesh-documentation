---
title: 'Bringing signs closer (kerning)'
taxonomy:
    category: docs
---

JSesh leaves a fixed space between quadrats, and between the signs of a group. With some pairs of signs, this leaves too much room: for instance after a sign whose upper part is narrow, or between two signs whose shapes fit into each other. Typographers call the correction of these spaces **kerning**.

## Kerning two quadrats

1. Put the cursor between the two quadrats.
2. Choose **Insert > Horizontal Kerning**.

The two quadrats come closer, until their nearest parts are separated by the normal space between signs.

| Without kerning | With kerning |
| --- | --- |
| <jsesh-text mdc="r-G41"></jsesh-text> | <jsesh-text mdc="r-%hkern-G41"></jsesh-text> |
| <jsesh-text>Sd:A24</jsesh-text> | <jsesh-text>Sd:%vkern:A24</jsesh-text> (vertical)|

In a text written in **columns**, use **Insert > Vertical Kerning** to bring two quadrats closer vertically.

Kerning allows one to produce better-looking groups. If you consider the text: <jsesh-text>bA-V31:.-f</jsesh-text>, built with a bA-sign, a k above a half-space, and a f, adding horizontal kernings gives <jsesh-text>bA-%hkern-V31:.-%hkern-f</jsesh-text>

## Kerning inside a group

The same commands work inside a group: **Horizontal Kerning** between two signs side by side, **Vertical Kerning** between two signs one above the other. Use **Edit > Move Cursor Inside Quadrats** to place the cursor between them (see [Moving around and selecting](../../writing/moving_selecting)).

## Seeing and removing kerning

Kerning is an invisible element of the text. **View > Show Kerning Marks** shows where it is. To remove it, put the cursor after it and press **Backspace**. The kerning will appear as blue lines.

## In the code

`%hkern` and `%vkern`: `Aa1-%hkern-t`, `p:%vkern:q`.
