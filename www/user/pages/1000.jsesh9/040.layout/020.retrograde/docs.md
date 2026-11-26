---
title: 'Retrograde writing'
taxonomy:
    category: docs
---

In **retrograde** texts, the signs face the end of the line instead of its start: the text is read "against" the direction of the signs. This happens for instance in some religious texts, such as the Book of the Dead.

To reproduce it, check **Retrograde writing (mirror signs and quadrats)** in **File > Document Properties**. JSesh then mirrors the signs and the inside of the quadrats, but keeps the order in which the quadrats are read.

Retrograde writing can also be set for a single [zone](../zones), with the option of the same name in the zone settings.

As always, the code of the text does not change: it stays in reading order. Only the drawing changes.

example: <jsesh-text mdc="%zone[retrograde=yes](D36_-P6_-D36_-M17:N35_-U36_-Z1:N35_-R8_-Q3:N35_-G17_-M3:Aa1\*X1_-R4:X1\*Q3_-I9:D21_-D36:D21:D21_-X1:O1_-X1:N35)"></jsesh-text> for *ꜥḥꜥ ꞽn ḥm n nṯr pn m-ḫt ḥtp=f r ꜥrry.t tn*.

The text is originally typed as <jsesh-text mdc="%zone[retrograde=no](D36_-P6_-D36_-M17:N35_-U36_-Z1:N35_-R8_-Q3:N35_-G17_-M3:Aa1*X1_-R4:X1*Q3_-I9:D21_-D36:D21:D21_-X1:O1_-X1:N35)"></jsesh-text>.

Note that retrograde writing can be much trickier than that. What is reversed and what is not depends a lot on the scribe. So, you will probably need some fine tuning.

When using retrograde writing, the text direction you choose is the actual reading direction. In a retrograde left-to-right text, the signs face right, but the text is read from left to right.
