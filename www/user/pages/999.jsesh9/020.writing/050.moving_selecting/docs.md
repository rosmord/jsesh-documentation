---
title: 'Moving around and selecting'
taxonomy:
    category: docs
---

## The cursor

The **cursor** is the blue bar in the text. It shows where the next sign will go. To move it:

- **click** in the text;
- use the **arrow keys**;
- **Home** and **End** go to the start and to the end of the line;
- **Ctrl+Left** and **Ctrl+Right** (Mac: **⌥←** and **⌥→**) move by words, when the word ends are marked (see [Word ends and grammatical marks](../../shaping/word_ends)).

## Arrow keys in right-to-left texts and in columns

What should the left arrow do in a text written from right to left? Some people want the cursor to go to the left of the screen, others want it to go back in the text. JSesh lets you choose, in **Edit > Preferences... > Other Preferences > Arrow keys**:

Follow the screen
: The right arrow always moves to the right of the screen, the down arrow towards the bottom.

Logical: one arrow always moves forward
: The right arrow (or the left one, as you choose) always moves forward **in the text**, whatever its direction. Up and down change lines (in columns, left and right change columns).

Logical, with arrow selectors in the toolbar
: The same, but you can change the setting at any time for the current window, with the two **Keyboard Arrows** menus of the toolbar: **Left to right** or **Right to left** says which arrow moves forward, **Lines** or **Columns** says how the text is read. This is the default.

## Inside quadrats

Normally, the cursor jumps from quadrat to quadrat. To edit the signs **inside** a quadrat (to add a sign in the middle of a group, for instance), choose **Edit > Move Cursor Inside Quadrats** (**Ctrl+Shift+A**, Mac: **⌘⇧A**). The cursor then stops between the signs of each group, and at the top and bottom of each group. Choose the menu entry again to come back to the normal mode.

The cursor always goes inside cartouches, zones and other enclosures.

## Selecting

The **selection** is the part of the text on a light blue background. Many commands act on the selection: copy, cut, grouping, colour, shading... To select:

- **drag** the mouse over the text;
- **Shift+click**: selects from the cursor to the place you click;
- **Shift+arrow keys**: extend the selection from the cursor;
- **Ctrl+Shift+Left** or **Right** (Mac: **⌥⇧←** or **⌥⇧→**): extend it by words;
- **Edit > Select All** (**Ctrl+A**, Mac: **⌘A**) selects the whole text;
- **Edit > Deselect All** removes the selection.

## Deleting, cutting, copying

- **Backspace** deletes the item before the cursor; **Delete** the item after it. With a selection, both delete the selection.
- **Edit > Cut**, **Copy** and **Paste** work as in all programs. Copied text can be pasted in another JSesh window, or in another program (see [Copy and paste](../../other_software/copy_paste)).
- **Edit > Undo** (**Ctrl+Z**, Mac: **⌘Z**) cancels the last change, and **Edit > Redo** (**Ctrl+Y**, Mac: **⌘⇧Z**) restores it.
