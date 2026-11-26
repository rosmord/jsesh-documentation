---
title: 'Writing transliteration'
taxonomy:
    category: docs
---

In JSesh, transliteration is typed with the letters of the *Manuel de Codage*: `A` for *ꜣ*, `a` for *ꜥ*, `H` for *ḥ*, `x` for *ḫ*, and so on (the full table is in [Typing signs](../../writing/typing)). Choose **Edit > Edit Mode > Transliteration** (**Ctrl+T**, Mac: **⌘T**), type `nfr Htp`, and JSesh displays *nfr ḥtp*.

How these letters are displayed, and how they are copied to other programs, depends on the **transliteration font**. There are two possibilities.

**A Unicode font** (recommended)
: Unicode gives every Egyptological letter its own code: *ꜣ* is a real "aleph", not an "A" drawn differently. Your text can then be copied, searched, and read by anyone with a suitable font. See [Transliteration with Unicode fonts](../unicode).

**An old *Manuel de Codage* font**
: In these fonts, the letter "a" is drawn as an *ꜥ*, "A" as an *ꜣ*, and so on. On another computer, without the same font, the text shows as `nfr Htp`. Publishers dislike them, and texts are hard to exchange. Use them only for old documents. See [Transliteration with older fonts](../older_fonts).

The choice is made in **Edit > Preferences... > Font Preferences** (on a Mac, in the application menu).
