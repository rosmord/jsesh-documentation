---
title: 'Zones: Combining Multiple Layouts'
taxonomy:
    category: docs
---

Monuments often combine several layouts: a column of text beside a scene, a horizontal band above several columns, mixed right-to-left and left-to-right text. A **zone** is a block of text with its own layout. It takes its place in the line like a big quadrat. You can use them to create both relatively simple layout or quite complex ones.

The example below is solves a problem JSesh had for texts in columns. Adding a title and textual information did not work well, because this text was supposed to be written in lines, whereas the rest of the document was in columns. With zones, it's very simple.

We keep the document in **lines**, which allows the header to be written normally, and the actual content is placed in a zone written in **columns**.

![Simple zoning](zone-01.png?classes=caption "Title (in line) and content (in a zone)")


The blue dotted line shows the limits of the zone, and is activated by **View > Show Zone Limits**.

## Creating a zone

1. Select the text that should go in the zone (or put the cursor where you want an **empty zone**).
2. Choose **Group Manipulation > Zone > Insert Zone...**.
3. Choose the settings of the zone (see below), and click **Ok**.

The selected text is now in the zone. **View > Show Zone Limits** draws a dashed frame around each zone, to help you see where you type.

The cursor enters zones as any other part of the text. Inside a zone, you can type, use line breaks, **and even create other zones.**

![Creating a zone](zone-02.png?classes=caption "Creating a zone from selected text")

![Choosing the zone layout](zone-03.png?classes=caption "Choosing the zone layout")

## Settings of a zone

You can choose the settings of a zone when you create it, or later: **Group Manipulation > Zone > Edit Zone Settings...** changes the settings of the zone where the cursor is.

![The zone settings](zone.png?classes=caption "Zone settings")

Zone settings have a lot of options, but most of them can be left to their default values.

Each setting has a check box: when it is not checked, the zone **inherits** the value of the zone around it, or of the document. The lengths are in percent of the height of a quadrat: a width of 1200 is twelve quadrats.

**Layout** and **Direction**
: Lines or columns, left to right or right to left.

**Scale of the content**
: To make the signs of the zone smaller or larger than those of the main text, for instance for a caption (in percent).

**Width** and **Height**
: A fixed size for the zone. In a zone written in lines, the lines are cut at this width.

**Minimal space before a tab stop**
: For [synoptic editions](../tabs) - probably not very useful.

**Separator rules between lines or columns**
: Draws a line between the lines or columns of the zone, as the column dividers of many monuments. The value is the thickness of the line.

**Draw a frame**
: Draws a frame around the zone.

**Fill the line**
: The zone stretches to fill the rest of its container (several zones share the free space). For instance, a framed column which is exactly as wide as the line below it.

**Text layout options**
: The right part of the dialog gives the same settings as the [document presentation settings](../document_settings), for the zone only: size of quadrats and signs, spaces, and so on. Note that if you want to change the size of the text globally, the easiest option is to use **Scale of the content** in the left part of the dialog.

## Removing a zone

**Group Manipulation > Zone > Unwrap Zone** removes the zone around the cursor, and *puts its content back in the surrounding text.* The content is **not** deleted.

## Selecting a Zone

You can select the content of the current zone with **Group > Select Zone**.

## Moving out of a Zone

If you need to move just ouside of a zone, you can use **Group > Move to Parent Zone**. This moves the cursor just after the zone, without unwrapping it. It's quite useful when one uses multiple embedded zones.

## Zones, Keyboard Arrows and Cursor Movement

When a document mixes texts in lines, in columns, from left to right and from right to left, the cursor moves becomes somehow confusing.

In previous versions of JSesh, a document had a single orientation and direction, and pressing the right arrow key would always move you to the right. When we added zones, we realized that the old behaviour was quite correct **inside** a zone, but became outwardly confusing when the cursor moved between zones. For instance, when in line, the right key would move to the next quadrat; when in columns, to the next **column**. But what would happen when going from a line to a column?

To solve the problem, the idea is thay the user is in charge. By default, the right arrow key will move the cursor to the **next** quadrat. However, the user can change a different behaviour from the toolbar.

![Toolbar](/captures/toolbar.png?classes=caption "Toolbar with cursor movement options")

The **Keyboard Arrows** drop-down list allows the user to choose between different behaviours, suited for different layouts. If the area of the text you are editing is in right-to-left columns, choosing *Columns, right to left* will make the down arrow move to the next quadrat in the text.

## Embedding Zones

Inserting **zones** in zone, along with some creative use of **alignment**, **tabbing** and **filling** allows one to create quite complex layouts.


## In the code

[raw]`%zone[layout=columns,dir=rl,frame](A1-A2-!-B1-B2)`[/raw]. See the [reference](../../reference/mdc/layout) for all options.
