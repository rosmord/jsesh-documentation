---
title: 'Exporting pictures (PNG, JPEG, SVG...)'
taxonomy:
    category: docs
---

The **File > Export** menu saves the selection (or, without selection, the whole text) as a picture file. Use it for slides, web pages and figures.

## Bitmap pictures: PNG and JPEG

**File > Export > Export as JPEG or PNG...** (**Ctrl+Shift+B**, Mac: **⌘⇧B**) asks for:

- **Cadrat Height**: the height of a quadrat, in pixels. For printing, use large values (100 pixels or more); for a web page, the size at which the text will be shown;
- **Transparent Images**: the background is transparent instead of white (PNG only);
- **Output directory** and **Base name for output files**: where to save the picture, and its name;
- **Output format**: PNG or JPEG.

Prefer **PNG**: it is sharper, especially for red signs, and supports transparency. JPEG is meant for photographs.

**Edit > Copy as > Copy as JPEG or PNG** puts the same kind of picture in the clipboard.

## Vector pictures

Vector pictures keep their quality at any size: prefer them for printing and publishing.

| Menu entry | Format | Use |
| --- | --- | --- |
| **export as SVG** | SVG | web pages, drawing programs (Inkscape, Illustrator) |
| **Export as EMF**, **Export as WMF** | Windows metafiles | Microsoft Office on Windows |
| **export as EPS** | Encapsulated PostScript | publishers, LaTeX |
| **Export as MacPict** | PICT | very old Mac programs only |
| **Export as PDF** | PDF | see [Printing and PDF export](../pdf_printing); check **Encapsulated PDF** for a single figure |

SVG is also the format to use if you want to retouch the picture in a drawing program (for instance to add a damaged area of irregular shape).

## HTML pages

**File > Export > Export as HTML** produces a set of web pages, with the text and one picture per line (or per page). It is meant for quick publication of a text on a web site.

## Hieroglyphs on your own web site

To show hieroglyphic texts on a web site without making pictures, you can use the JSesh web component, which draws texts written in *Manuel de Codage* directly in the browser. This manual uses it for all its examples. See the [programmer's guide](../../../jsesh8/developpers_guide).
