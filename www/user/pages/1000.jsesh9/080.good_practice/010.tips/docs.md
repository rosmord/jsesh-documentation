---
title: 'Encoding tips'
taxonomy:
    category: docs
---

## How faithful should you be?

You usually work from a source which is already an interpretation: a printed edition with typeset hieroglyphs, a photograph or facsimile, or a hand copy (as in the *Urkunden*). Whatever you do, **your encoded text will not be a facsimile**. If the original is hieratic, you are already producing something quite different.

When you meet a sign, should you choose the most precise variant, or a standard sign? Ask yourself whether the variant is relevant for the text, and for what you will do with it. For instance, the Kanaïs inscriptions of Seti I use many variants of A40 <jsesh-text mdc="A40"></jsesh-text> for the first person pronoun. For a grammatical study, this is not relevant. If you wonder whether these variants are a deliberate play, then it is worth encoding them.

**If you are learning Egyptian**, encode the standard sign: this forces you to **read the text, not copy signs**. Trying to be very precise has its own dangers: many variants have no code anyway, you may give a false impression of accuracy, and you may pick a sign which merely looks similar.

With hand copies, remember that an Egyptologist usually draws signs in the easiest way: V23A <jsesh-text mdc="V23A"></jsesh-text> instead of V22 <jsesh-text mdc="V22"></jsesh-text>, for instance. When the choice of a sign is just the habit of the copyist, use the standard sign. When the copyist drew a very particular form, it deserves more attention.

## Hieratic texts

This rule is even stronger for hieratic: there is no point in distinguishing <jsesh-text mdc="V23A"></jsesh-text> and <jsesh-text mdc="V22"></jsesh-text>, which are written the same way in hieratic.

Some features of hieratic deserve care. They were described by Sir Alan Gardiner in "The Transcription of New Kingdom Hieratic", *JEA* 15 (1929), p. 48-55. A transcription should suggest how the original signs are placed, so that the reader understands it and can go back to the original.

JSesh has a few signs for this purpose:

| Sign | Code | Use |
| --- | --- | --- |
| <jsesh-text mdc="Ff1"></jsesh-text> | Ff1 | a sign of Ramesside texts, used as a kind of "wildcard" (different from Z5 <jsesh-text mdc="Z5"></jsesh-text>). Type a comma `,` to get it. |
| <jsesh-text mdc="Ff100"></jsesh-text> | Ff100 | dot space filler: the dots a scribe may use, when they are not punctuation |
| <jsesh-text mdc="Ff101"></jsesh-text> | Ff101 | horizontal space filler: meaningless strokes used to fill a space |

JSesh also has special signs for **numbers** in hieratic texts, where the determinative stroke is often smaller than the digit. A careless transcription could make <jsesh-text mdc="h:r-W:ra-Z1-Z1-Z1"></jsesh-text> read *hrw 3*, when the original has <jsesh-text mdc="h:r-W:ra-Z1-Ff302"></jsesh-text>, *hrw 2*.

## Layout

Use the means JSesh offers, in this order: groups, [insertions](../../shaping/insertions), [kerning](../../shaping/kerning), and **only if everything else fails**, the [group editor](../../shaping/group_editor). Do not spend time reproducing the exact sizes and proportions of the original, unless you intend to discuss them.

For instance, in the group `i*i:k`, JSesh leaves a normal space between the two reeds: ![](pAyk2.png?classes=inline). They should be closer: ![](pAyk1.png?classes=inline). An insertion or a kerning does it.
