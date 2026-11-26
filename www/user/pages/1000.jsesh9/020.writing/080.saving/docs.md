---
title: 'Saving and opening documents'
taxonomy:
    category: docs
---

## Saving

**File > Save** (**Ctrl+S**, Mac: **⌘S**) saves the document. The first time, JSesh asks for a name and a folder. JSesh documents have the extension `.gly`. **File > Save As...** saves the document under another name.

A `.gly` file is a plain text file, which contains the *Manuel de Codage* code of the text, preceded by a few lines with the presentation settings of the document (sign size, direction of writing, page size...). If the document contains [signs of its own](../../shaping/text_specific_signs), their drawings are saved in the file too. You can therefore send a single `.gly` file to a colleague: it contains everything.

## Opening

**File > Open...** (**Ctrl+O**, Mac: **⌘O**) opens a document. **File > Open Recent** lists the last documents you opened. On Windows and Linux, and on macOS, a double click on a `.gly` file opens it in JSesh.

JSesh also opens:

- files made by older versions of JSesh;
- files made by Tksesh (`.hie`) and other programs using the *Manuel de Codage*, such as WinGlyph. Some constructions of these programs are read in an approximate way (see [Older forms of the code](../../reference/mdc/older_forms)).

## Documents and JSesh versions

- JSesh 9 reads all documents written by older versions.
- Documents written with JSesh 9 can be opened by JSesh 7, but the new features (zones, tables, insertions, kerning, alignments, signs stored in the document...) will be missing or wrong. If you share documents with colleagues, check which version they use. See [Older versions of JSesh](../../reference/older_versions).

## Backups

A text you typed represents hours of work. Keep copies of your `.gly` files in another place (an external disk, a cloud service, your institution's server). As they are small text files, this costs nothing.

*(Non JSesh related section, but my computer-scientist side can't avoid mentioning it):*

Oh, and **make regular backup** with a proper backup software (on Mac, Time Machine is great). Preferably keep at least **two backup** in different places. A proper backup software is one which **keeps several versions** of your files, so that you can go “back in time” to see your files in the past. I like the RESTIC software, which is free and open-source, but a bit technical to set up. One advantage is that it can perform network backups, which protects you from ransomware. 

## Closing

**File > Close** (**Ctrl+W**, Mac: **⌘W**) closes the window. If the document was modified, JSesh asks whether to save it.
