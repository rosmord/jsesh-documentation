---
title: 'Older versions of JSesh'
taxonomy:
    category: docs
---

The rhythm of JSesh updates is currently rather slow. But every two years or so, a new version of JSesh is published. It provides new functionalities, bug fixes, new texts, and new or modified hieroglyphic signs.

It is usually a good thing. Most people rejoice in Thebes, and make a great burnt offering to Amun-Rê when a new version of JSesh is published. But... other are less happy. In particular, when you are in the middle of the writing of your PHD, and that, all of a sudden, the shape of the G1 <jsesh-text mdc="G1"></jsesh-text> glyph is modified in all the new texts you write.

Should you refrain from installing new versions? How can you concile having the latest, shining new version of JSesh and keeping your past work intact?

This page is for you. The main real problem, *changes in the drawings of the signs*, is dealt with in [Changes to the sign list](../sign_list_changes).

## File formats

JSesh cares a lot about compatibility. One of its first advantages, in the 2000s, was that it could read both WinGlyph and MacScribe files with good results.

A file **written** by a version of JSesh can be read by all later versions. The reverse is not true: a feature added in a new version is unknown to older ones. JSesh 9 added many features which older versions do not understand:

| Feature of JSesh 9 | In JSesh 7 |
| --- | --- |
| [insertions](../../shaping/insertions) (`%insert`) | not displayed correctly |
| [kerning](../../shaping/kerning) (`%hkern`, `%vkern`) | not displayed correctly |
| [zones](../../layout/zones) and [tabs](../../layout/tabs) | not displayed correctly |
| [alignment](../../layout/alignment) of lines | lost |
| [haplography and lacuna marks](../../shaping/haplography_lacunae) | not displayed correctly |
| [signs stored in the document](../../shaping/text_specific_signs) | shown as codes (`sign1`...) |
| page settings, retrograde writing, new document settings | ignored |

If you share documents with people who use an older version, either ask them to install JSesh 9, or avoid these features. And keep regular backups of your files, not just the current version. If you meet a compatibility problem, contact us (see [Getting help](../../about/help)).

## The text library

The [text library](../../searching/text_library) is part of the JSesh program: it is replaced when you install a new version, and removed when you uninstall JSesh. If you want to work on one of its texts, **save a copy** in your own folders first.

The texts of the library also have their own repository: [MDC-texts](https://github.com/rosmord/MDC-texts).
