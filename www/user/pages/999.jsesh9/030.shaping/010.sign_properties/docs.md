---
title: 'Size, rotation and reversal of a sign'
taxonomy:
    category: docs
---

The **Sign** menu changes the sign **before the cursor**, or all the signs of the selection.

## Reversing a sign

**Sign > Reverse Sign** mirrors the sign, as <jsesh-text mdc="A1\"></jsesh-text> instead of <jsesh-text mdc="A1"></jsesh-text>. Choose it again to put the sign back. In the code, a reversed sign is followed by a backslash: `A1\`.

You do not need to reverse the signs of a whole text written from right to left: change the direction of the text instead (see [Lines, columns and writing direction](../../layout/direction)).

## Size

**Sign > Size** gives the size of the sign, in percent of its normal size: from 1 % to 240 %. In the code, `A1\50` is A1 at half its size.

Note that JSesh already reduces signs when a group is too large for its quadrat: you only need this menu for signs which really are larger or smaller than usual in the original.

## Rotation

**Sign > Rotation** turns the sign clockwise, by steps of 30° and 45°: <jsesh-text mdc="D54\R90"></jsesh-text> is D54 turned by 90°. In the code: `D54\R90`.

To place a sign at any angle or any size, use the [group editor](../group_editor).

## Wide signs

Some signs, such as <jsesh-text mdc="N17"></jsesh-text>, are meant to fill the whole width of a column. **Sign > Toggle Wide Sign** marks the sign as wide: it may then be stretched to fill the available width, instead of being reduced to the normal width of a quadrat. In the code: `N17\l`.

## Ignored signs

**Sign > Toggle Ignored Sign** marks a sign as "not to be read": for instance a sign which belongs to another text, quoted in yours. The sign is drawn in grey. In the code: `A1\i`.

## Red signs

**Sign > Toggle Sign is Red** writes this sign in red, as in rubrics. To colour a whole passage, see [Shading and red ink](../shading_red).

## Shading part of a sign

**Sign > Shading** shades a quarter, a half or the whole of the sign itself (and not of its quadrat). See [Shading and red ink](../shading_red).
