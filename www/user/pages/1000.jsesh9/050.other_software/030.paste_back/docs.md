---
title: 'Getting hieroglyphs back into JSesh'
taxonomy:
    category: docs
---

You have pasted hieroglyphs in your article, and you notice a mistake. You do not need to find the original JSesh file: in many cases, JSesh can read the hieroglyphs back from the word processor.

## How it works

When JSesh copies hieroglyphs as a **PDF** or **EMF** picture, it hides the *Manuel de Codage* code of the text inside the picture. If you copy the picture back from your word processor, JSesh can read this code.

1. In your word processor, select the hieroglyphs and copy them.
   - Select the picture **together with the text around it** (click before it and drag over it), rather than clicking on the picture itself: the word processor then copies it as RTF, with the code.
2. In JSesh, choose **File > Import > Import from pasted PDF** or **Import from pasted RTF**.
3. The text replaces the content of the current window. Correct it, and copy it again.

## When it does not work

This depends on the word processor: some programs convert the pictures into their own format when you paste them, and the hidden code is lost. In practice:

- it works with programs which keep PDF pictures as they are (on macOS), and with RTF containing EMF pictures (LibreOffice, in particular);
- it does not work with bitmap pictures (PNG, JPEG), which cannot contain the code;
- it often does not work with Microsoft Word, which converts the pictures.

If you often correct your texts after pasting them, keep the JSesh files, or the *Manuel de Codage* code, next to your article.
