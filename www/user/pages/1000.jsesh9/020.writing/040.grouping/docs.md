---
title: 'Grouping signs into quadrats'
taxonomy:
    category: docs
---

Hieroglyphs are not written one after the other in a single row: they are grouped in imaginary squares, called **quadrats**. In <jsesh-text mdc="p*t:pt"></jsesh-text>, the first quadrat contains three signs: `p` and `t` side by side, above `pt`.

There are three ways to build groups. Use the one you prefer.

## 1. While typing

When you validate a sign (see [Typing signs](../typing)), the key you type says where the next sign goes:

- `:` puts the next sign **under** the previous one;
- `*` puts it **beside** the previous one, in the same quadrat;
- **Space** starts a new quadrat.

To type <jsesh-text mdc="p*t:pt"></jsesh-text>, type `p`, `*`, `t`, `:`, `pt`, then a space.

`*` binds more tightly than `:`: `p*t:pt` means "(`p` beside `t`) above `pt`". For more complex groups, use the methods below, or parentheses in the [code field](../code_field): `(p:t)*n`.

## 2. After typing

If you forgot to group two quadrats, type the grouping key **just after them, without a code**, then press **Space**. The last two quadrats are grouped. For instance, type `p`, Space, `t`, Space: you get two separate quadrats <jsesh-text mdc="p-t"></jsesh-text>. Now type `:` and Space: they become one, <jsesh-text mdc="p:t"></jsesh-text> (the original example used `*` instead of `:`, but it's a bit difficult to distinguish <jsesh-text mdc="p-t"></jsesh-text> from <jsesh-text mdc="p*t"></jsesh-text>!).

## 3. With the menus

Select the signs or quadrats you want to group (see [Moving around and selecting](../moving_selecting)), and choose:

| Menu entry | Shortcut | Result |
| --- | --- | --- |
| **Group Manipulation > Group Horizontally** | **Ctrl+H** (Mac: **⌘J**) | the selected items side by side |
| **Group Manipulation > Group Vertically** | **Ctrl+G** (Mac: **⌘G**) | the selected items one above the other |
| **Group Manipulation > Explode Group** | **Ctrl+Shift+E** (Mac: **⌘⇧E**) | the group is broken into separate quadrats |

**Explode Group** works on the group before the cursor, or on all the groups of the selection. It undoes any kind of group: quadrats, insertions, ligatures.

For complex groups, such as <jsesh-text>n:(x:t)*U30</jsesh-text>, using the menus is sometimes the only solution.

To compose this group: type `n`, `x` and `t`.  group the last two vertically, then type `U30`, and group the last two quadrats horizontally with the menu. You can then group vertically with the `n` quadrat, either with the menu or by typing `:` and Space.

## Centring a sign vertically

Small signs can be either centered vertically in their quadrat, or placed on the baseline. It can be selected in the document properties. Usually, actual hieroglyphs tend to be centered, but hieratic transcription would usually place small signs on the baseline.

If the default is to place small signs on the baseline, **Group Manipulation > Center Vertically** centres the sign (or group) before the cursor in the height of the quadrat. To do so, JSesh adds a very small invisible space above and below it: in the code field, `t` becomes `.\1:t:.\1`.

## Other ways of combining signs

Quadrats are not the only way to combine signs. A sign can also be placed **inside** the empty space of another one (an [insertion](../../shaping/insertions)), and you can place signs freely with the [group editor](../../shaping/group_editor).

## A note on the code

JSesh simplifies groups which do nothing: if you write `i-(mn:n)`, it is the same as `i-mn:n`, and JSesh saves it in the second form.
