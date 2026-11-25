---
title: 'Installing JSesh on Windows'
taxonomy:
    category: docs
---

## Installation

1. Download the Windows installer (a file whose name ends in `.msi`).
2. Double-click it, and follow the instructions.
3. JSesh then appears in the Start menu.

The installer associates JSesh with its files: a double click on a `.gly` file (and on a `.hie` file made with the older program Tksesh) opens it in JSesh.

## If something goes wrong

Most of the time, installing JSesh on Windows is just a matter of double-clicking the installer. If it fails, here are the usual suspects.

### Windows says that it "protected your PC"

When you open the installer, Windows (SmartScreen) may display a blue window saying that it prevented an unrecognized program from starting. JSesh is a small program, distributed by an individual and not by a large company, and Windows does not know it.

If you downloaded the installer from the [JSesh web site](https://jsesh.qenherkhopeshef.org), click **More info**, then **Run anyway**.

### The installer does not start, or stops with an error

- Check that the download is complete. If the file is much smaller than announced, download it again.
- Right-click on the installer, and choose **Run as administrator**.
- Your antivirus program may block or remove the installer. Try again after having temporarily disabled it, or add the installer to its list of trusted files.
- If the installer complains that another installation is in progress, wait a minute, or restart your computer and try again.

### JSesh is installed, but does not start

- Restart your computer, and try again.
- Do not look for Java: JSesh brings the one it needs, and an old Java installed on your computer does not interfere with it.
- Some antivirus programs block programs they have just seen for the first time. Look at the quarantine list of your antivirus.
- If JSesh used to work and now fails to start, its preferences may be damaged. Rename the `JSeshData` folder in your user folder (`C:\Users\your name\JSeshData`) to `JSeshData_old`, and start JSesh again. You will have lost your preferences, but you can copy your glossary back from the old folder.

### Double-clicking a `.gly` file does not open JSesh

Right-click on the file, choose **Open with**, then **Choose another app**. Select JSesh, and tick the box which says to always use this app for this kind of file. If JSesh is not in the list, use **Browse** to find it in the program folder.

### Reporting a problem

If nothing works, write to the JSesh author (see [the JSesh web site](https://jsesh.qenherkhopeshef.org)). Tell them which version of Windows you use, and, if there is one, copy the text of the error message.
