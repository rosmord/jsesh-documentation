---
title: 'Installing JSesh on macOS'
taxonomy:
    category: docs
---

## Installation

1. Download the macOS disk image (a file whose name ends in `.dmg`).
2. Open it, and drag the JSesh icon into the **Applications** folder.
3. The first time, macOS may refuse to open a program downloaded from the Internet. In this case, right-click (or Ctrl-click) on JSesh in the Applications folder, choose **Open**, and confirm.

The disk image also contains the licence and a short text about JSesh.

## If something goes wrong

On a Mac, the problems almost always come from the protections that macOS applies to programs downloaded from the Internet.

### macOS refuses to open JSesh

You may see a message saying that JSesh "cannot be opened because the developer cannot be verified", or that Apple cannot check it for malicious software.

1. Open the **Applications** folder in the Finder.
2. Right-click (or Ctrl-click) on JSesh, and choose **Open**.
3. In the dialog which appears, click **Open**.

You only have to do this once. After that, JSesh opens normally.

On recent versions of macOS, the **Open** button is not always offered the first time. In this case, try to open JSesh normally, and dismiss the message. Then open **System Settings > Privacy & Security**, scroll down to the Security section: you will find a message about JSesh, and a button **Open Anyway**.

### macOS says that JSesh "is damaged and can't be opened"

Despite its wording, this message usually does not mean that the program is damaged. It is another form of the same protection. First, delete JSesh from the Applications folder, empty the trash, and download the disk image again, in case the download was incomplete. If the message comes back, you can remove the quarantine mark placed on the program. Open the **Terminal** (in Applications > Utilities), and type the following line, then press Enter:

```
xattr -cr /Applications/JSesh.app
```

(Adapt the name if the program in your Applications folder is called differently.) Then open JSesh again.

### JSesh does not appear in the Applications folder

Check that you really *dragged* the icon from the disk image to the **Applications** folder. If you start JSesh directly from the disk image, it may work, but macOS will keep it in a protected state, and it will not be able to save its preferences reliably. Drag it to the Applications folder, eject the disk image, and start JSesh from there.

### Double-clicking a `.gly` file does not open JSesh

Select the file in the Finder, and choose **File > Get Info** (⌘I). In the **Open with** section, select JSesh, then click **Change All…**.

### Reporting a problem

If nothing works, write to the JSesh author (see [the JSesh web site](https://jsesh.qenherkhopeshef.org)). Tell them which version of macOS you use, and whether your Mac has an Intel processor or an Apple chip (**Apple menu > About This Mac**).
