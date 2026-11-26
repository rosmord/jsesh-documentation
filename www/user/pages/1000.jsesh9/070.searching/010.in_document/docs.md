---
title: 'Searching in a document'
taxonomy:
    category: docs
---

**Edit > Find...** (**Ctrl+F**, Mac: **⌘F**) opens the search window. **Edit > Find Next** (**Ctrl+Shift+F**, Mac: **⌘⇧F**) goes to the next occurrence.

![The search window](find.png?classes=caption "The search window")

## Searching for hieroglyphs

Type the signs you are looking for in the white area, as in a document (with codes, or phonetic values), and click **Search**. The first occurrence is selected in the text; **Next** goes to the following one.

By default, JSesh looks for the **sequence of signs**, whatever their layout: searching <jsesh-text mdc="p-t-pt"></jsesh-text> finds <jsesh-text mdc="p*t:pt"></jsesh-text>. Check **Whole Quadrats Match** to find only the same groups.

## Allowing other signs in between: `*`

The **\*** button inserts a "joker": any number of signs. <jsesh-text mdc="ir"></jsesh-text> `*` <jsesh-text mdc="t"></jsesh-text> finds <jsesh-text mdc="ir"></jsesh-text>, then possibly other signs, then <jsesh-text mdc="t"></jsesh-text>.

![Search with a joker](starsearch.png?classes=caption "Searching with *")

As the joker can match a very long passage, use **Max. Skip Length** to limit the number of signs it can skip (0 means no limit).

(This `*` has nothing to do with the `*` used to group signs.)

## Several possible signs: `[...]`

The **[...]** button lets you give several signs, any of which will do. "<jsesh-text mdc="p"></jsesh-text>[<jsesh-text mdc="W-w"></jsesh-text>]" finds both <jsesh-text mdc="p-W"></jsesh-text> and <jsesh-text mdc="p-w"></jsesh-text>.

## Variants

The menu next to **Whole Quadrats Match** (**No variant** by default) also finds the **variants** of the signs, as recorded in JSesh: for instance <jsesh-text mdc="W"></jsesh-text> for <jsesh-text mdc="w"></jsesh-text>. This is less precise than `[...]`, and depends on the quality of JSesh's sign descriptions, which is still uneven.

![Search including variants](variantsinsearch.png?classes=caption "Searching variants")

Signs [stored in the document](../../shaping/text_specific_signs) are found under their own code, and under the code of the sign they are a variant of.

## Searching alphabetic text

Choose **search in alphabetic texts** in the menu at the top of the window, to search translations, transliterations and notes. Upper and lower case are not distinguished.

![Searching alphabetic text](searchamon.png?classes=caption "Searching a translation")
