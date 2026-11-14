---
title: 'Installing JSesh'
taxonomy:
    category: docs
---

JSesh can be downloaded for free from its web site, [jsesh.qenherkhopeshef.org](https://jsesh.qenherkhopeshef.org). There is one installer for each system. Each installer contains everything JSesh needs: you do **not** need to install Java separately, as was the case with older versions.

## Windows

1. Download the Windows installer (a file whose name ends in `.msi`).
2. Double-click it, and follow the instructions.
3. JSesh then appears in the Start menu.

The installer associates JSesh with its files: a double click on a `.gly` file (and on a `.hie` file made with the older program Tksesh) opens it in JSesh.

## macOS

1. Download the macOS disk image (a file whose name ends in `.dmg`).
2. Open it, and drag the JSesh icon into the **Applications** folder.
3. The first time, macOS may refuse to open a program downloaded from the Internet. In this case, right-click (or Ctrl-click) on JSesh in the Applications folder, choose **Open**, and confirm.

The disk image also contains the licence and a short text about JSesh.

## Linux

Download the Linux package and install it with your system's package manager (on Debian and Ubuntu, double-click the `.deb` file, or type `sudo apt install ./` followed by the file name in a terminal). JSesh then appears in the applications menu, and `.gly` files open with it.

## Several versions on the same computer

JSesh 9 can be installed next to an older JSesh. Both use the same preferences. Remember that documents which use the new features of JSesh 9 (zones, tables, insertions, signs stored in the document...) are not displayed correctly by older versions (see [Older versions of JSesh](../../reference/older_versions)).

## Uninstalling

Uninstall JSesh as any other program of your system. Your documents are not removed. JSesh also keeps your glossary and its working files in a folder of its own, which you can delete if you want to remove every trace of JSesh:

| System | Folder |
| --- | --- |
| Windows | `JSeshData`, in your user folder (`C:\Users\your name\JSeshData`) |
| macOS | `Library/Preferences/JSesh`, in your home folder |
| Linux | `.jsesh`, in your home folder |
