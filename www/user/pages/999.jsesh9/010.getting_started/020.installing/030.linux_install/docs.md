---
title: 'Installing JSesh on Linux'
taxonomy:
    category: docs
---

## Installation

Download the Linux package and install it with your system's package manager. On Debian and Ubuntu, double-click the `.deb` file, or type `sudo apt install ./` followed by the file name in a terminal.

JSesh then appears in the applications menu, and `.gly` files open with it.

## If something goes wrong

### The package cannot be installed

Check that the download is complete, and that the package matches your system: the `.deb` package is meant for Debian and its derivatives (Ubuntu, Linux Mint...). If you use another distribution, write to the JSesh author to ask what is available.

### JSesh does not appear in the menu

Log out and log in again: some desktops only update their menu at the start of a session.

### JSesh does not start

Try to start it from a terminal, and look at the messages it prints. If JSesh used to work and now fails to start, its preferences may be damaged. Rename the `.jsesh` folder in your home folder to `.jsesh_old`, and start JSesh again. You will have lost your preferences, but you can copy your glossary back from the old folder.

### Double-clicking a `.gly` file does not open JSesh

In your file manager, right-click on a `.gly` file, choose its properties, and select JSesh as the program used to open this type of file.

### Reporting a problem

If nothing works, write to the JSesh author (see [the JSesh web site](https://jsesh.qenherkhopeshef.org)). Tell them which distribution and version you use, and copy the messages printed in the terminal.
