---
title: 'Your first text in ten minutes'
taxonomy:
    category: docs
---

This short tutorial shows the main ideas of JSesh. We will type the formula *ꞽw rꜥ m p.t*, <jsesh-text>i-w-r:a-C1-m-p*t:pt</jsesh-text>

## 1. Type the code of the first sign

Start JSesh. An empty document opens. **Click in the large white area** (see below). Don't type in the text field below the large white area: you can enter Manuel de Codage code there, but you will miss the facilities of JSesh[^1].

[^1]: it's there because at some point JSesh missed user interface for some *Manuel de Codage* constructions. I personnally seldom use it those days.

![The JSesh Window](jsesh0.png?classes=caption "Where to click to start typing")

Type `i` (a regular “i”, not a yod: the *Manuel de Codage* uses ASCII letters, as it dates back to the 1970'; `i` stands of yod, *ꞽ*).

![The code being typed](first_text_1.png?classes=caption "The code is shown at the bottom of the window while you type it")

Nothing appears in the text yet: the letters you type are shown in the small field at the bottom left of the window, which collects the code of the sign.

## 2. Validate it with the space bar

Press the **space bar**. The sign <jsesh-text>i</jsesh-text> appears in the text, and the code field is empty again.

![The first sign](first_text_2.png?classes=caption "The space bar validates the code")

The blue bar is the **cursor**: the next sign will be placed there.

## 3. Type the next signs

Type `w` and press the space bar. Then type `r`, then a colon `:`, then `a`, which stands for ayin, *“ꜥ”*  and press the space bar.

![a start](first_text_3.png?classes=caption "The colon puts the next sign under the previous one")

The colon has placed <jsesh-text>a</jsesh-text> **under** <jsesh-text mdc>r</jsesh-text>, in the same square. We will use the term **quadrat** for such square grouping of signs (the term seems to be more usual in French Egyptology, with the orthography **cadrat**). The other grouping key is the star `*`, which puts the next sign **beside** the previous one: `p*t:pt` gives <jsesh-text>p*t:pt</jsesh-text>.

Look at the field below the text: it now shows `i-w-r:a`. This is the *Manuel de Codage* code of the line.

## 4. When a code has several signs

We now want to type <jsesh-text>C1</jsesh-text>.

There are two options there.

1. you may know that that the Gardiner code of this sign is `C1`, in which case you can type `C1`, or `c1` and press the space bar. 
2. you type `ra` and press the space bar: JSesh shows <jsesh-text>ra</jsesh-text>. Press the space bar **again**: JSesh replaces it with another sign whose value is *ra* (in this case, the one we want, <jsesh-text>C1</jsesh-text>) and so on. If you prefer to see all[^2] of them, press **Shift+Space**: a list opens, and you can click the sign you want.

[^2]: the values are there for finding the signs. They is a list which can be extended, but it's man-made. So don't expect all possible signs for a given value to be there.

![Using shift space](shift_space.png?classes=caption "Shift+space shows signs with the same transliteration")

Now type `m` and space bar, and get the display <jsesh-text>i-w-r:a-C1-m</jsesh-text>.

## 5. Final group

We know can type the last group. The fastest way to type it is to remember the use of the star `*` and the colon `:`. Type `p*t:pt`, then space bar. When you type `*` and `:` you will see sucessively <jsesh-text>p</jsesh-text> and  <jsesh-text>p\*t</jsesh-text>appear. After validating `pt` with the space bar, you get the final result: <jsesh-text>p\*t:pt</jsesh-text>.

![Ready to tape space](first_text_4.png?classes=caption "'pt' ready to be inserted")

## 6. Copy the text into your word processor

Select the text: press **Ctrl+A** (Mac: **⌘A**) to select everything, or drag the mouse over the signs.

![The selected text](first_text_5.png?classes=caption "Selected signs are shown on a blue background")

Copy it with **Ctrl+C** (Mac: **⌘C**), go to your word processor, and paste. The hieroglyphs appear as a picture in your document. [Copy and paste](../../other_software/copy_paste) explains how to choose the size and quality of the picture.

## 7. Save your work

Choose **File > Save**. JSesh documents are saved with the extension `.gly`.

## 8. What next?

- [A tour of the JSesh window](../window) gives the names of the parts of the window.
- [Typing signs with the keyboard](../../writing/typing) explains the codes in more detail.
- [Finding a sign in the palette](../../writing/palette) helps when you do not know the code of a sign.
