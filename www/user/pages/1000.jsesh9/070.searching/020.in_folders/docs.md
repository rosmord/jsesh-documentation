---
title: 'Searching in many documents'
taxonomy:
    category: docs
---

JSesh can search **all the JSesh documents of a folder**, and of its sub-folders. Your texts, with their translations, then become a small corpus that you can query.

1. Choose **Edit > Find in Folder**.
2. Choose the folder.
3. Type your search, as in [Searching in a document](../in_document): jokers, `[...]`, variants and **Max. Skip Length** work the same way. **Ignore sign layout** looks for sequences of signs whatever their grouping.
4. Start the search.

![Searching a folder](foldersearch.png?classes=caption "Looking for the name of Atum in a folder")

The occurrences are listed below the search form, with their document and position. **Double-click** an occurrence to open the document at that place.

In the example above, we look for the name of Atum. `[...]` lists several possible spellings, and **Max. Skip Length** limits the number of signs that `*` may skip, to avoid matches spread over several lines.
