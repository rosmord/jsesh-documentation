---
title: 'Differences with Hieroglyphica'
taxonomy:
    category: docs
---

With a font comprising around 7,000 signs, occasional errors are, unfortunately, inevitable. For various reasons—legal among them—the font included with JSesh cannot simply reproduce the Winglyph or Macscribe fonts.

In some cases, the differences between JSesh signs and the forms presented in Hieroglyphica[^1] may be purely stylistic. However, in more serious instances, notable details may differ — for example, the shape of a beard, or the presence or absence of an uraeus on a sign representing a deity. The most problematic cases occur when the signs are fundamentally dissimilar. This typically happens when an incorrect code was assigned to a sign in JSesh.

The straightforward solution would be to rename the sign in JSesh and move on. However, as JSesh has now been in use for over twenty years, altering sign codes risks breaking a considerable number of existing texts. For this reason, we have adopted the following approach:

- all changes to sign forms between JSesh versions are documented on the  [JSesh website](https://jsesh.qenherkhopeshef.org/signdiffs);

- when we decide to retain the JSesh version of a sign — which means it will differ from that in Hieroglyphica - we document the discrepancy on this page.

## E. Mammals

- <jsesh-text mdc="E31"></jsesh-text> JSesh uses the original Gardiner shape and description. The goat is wearing a seal, not an *ꜥnḫ* sign (which is the shape chosen in the Hieroglyphica).
- <jsesh-text mdc="E31B"></jsesh-text> is the original Hieroglyphica font shape, with an *ꜥnḫ* sign instead of a sceal.
- <jsesh-text mdc="E187"></jsesh-text> is kept for Hieroglyphica compatibility, but is in fact a “phantom” for E31.
- JSesh has a code US1E31VARA <jsesh-text mdc="US1E31VARA"></jsesh-text> which was added quite early, but which corresponds to Hieroglyphica E186 <jsesh-text mdc="E186"></jsesh-text>. I'd suggest using E186 instead.


About fonts evolutions: the current fonts don't clearly differentiate between the actual shapes of glyphs and more general versions (termed *classes* and *signs) in the [Thot Sign List](https://thotsignlist.org/About). I suppose that the history of <jsesh-text mdc="E31"></jsesh-text> in the Hieroglyphica is the following: 

- first, the original Winglyph, which was mostly limited to the Gardiner font, used the shape  <jsesh-text mdc="E31B"></jsesh-text> for E31. It wasn't a problem. The sign was the only one available for E31 and variants, which means that using it did not suppose this particular variant of the sign was meant to be in the original text. 
- when extending the library, the need arose to differentiate  <jsesh-text mdc="E31B"></jsesh-text> and <jsesh-text mdc="E31"></jsesh-text>, leading to the addition of E187
- the problem is that everyone encoding texts before that, or limiting himself to the Gardiner set, was using the code E31, which means that texts using E31, typed with the Hieroglyphica signs, might:
  - have been created by colleagues thinking in terms of sign values, not caring about the exact variant, maybe even with the “standard”  shape in mind;
  - have been typed by searchers who care about the distinction <jsesh-text mdc="E31"></jsesh-text>/<jsesh-text mdc="E31B"></jsesh-text> - which is probably a diachronic problem;
  - have been typed by colleagues who had access only to the Gardiner set, but who would have cared.
- in any case, except for corpora which were developped with strict encoding rules, it would make any attempt to compute statistics or date the texts according to their sign shapes irrelevant.

This situation can be a bit problematic with text databases. It's also struturally anavoidable if we don't have the distinction between various level of encoding.

## M. Trees and plants

- <jsesh-text mdc="M3A"></jsesh-text> **M3A**. We have used the code `M3A` according to Inscribe and to Gardiner, *Supplement to the Catalogue of the Egyptian Hieroglyphic Printing Type, Showing Acquisitions to December 1953,* p. 4. In the hieroglyphica, this code is used for <jsesh-text mdc="M3G"></jsesh-text>. 
- <jsesh-text mdc="M3G"></jsesh-text> **M3G** this code is specific to JSesh, and used for the Hieroglyphica sign coded as `M3A`.

## N. Sky, earth, water

![](N104.png?classes=inline) **N104**
: JSesh uses this shape instead of the *Hieroglyphica* shape ![](N104B.png?classes=inline). As it's a rather common shape, it's used in many texts, and reverting to the Hieroglyphica encoding would break too many things.

![](N104B.png?classes=inline) **N104B**
: this code, which is specific to JSesh, stands sign originally coded as N104 in the Hieroglyphica.

[^1]: N. Grimal, J. Hallof, D. van der Plas, *Hieroglyphica: sign list - liste des signes - Zeichenliste.* I, Publications Interuniversitaires de Recherches Égyptologiques Informatisées, Utrecht, 2000 (2nd revised and enlarged ed.). 

