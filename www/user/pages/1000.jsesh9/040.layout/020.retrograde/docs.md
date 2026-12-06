---
title: 'Retrograde writing'
taxonomy:
    category: docs
---

The text below is an example of retrograde writing.

![Retrograde writing from the tomb of Ramses IV](./retrograde_riv.jpg?classes=caption "Retrograde writing from the tomb of Ramses IV. Photo Serge Rosmorduc, CC-BY-SA-NC")

In **retrograde** texts, the signs face the end of the line instead of its start: the text is read "against" the direction of the signs. This happens for instance in some religious texts, such as the Book of the Dead.

In the present case, the reading order would be: <jsesh-text mdc="O34:V13-Ff6-D54-R8-Q3:N35-O29:D36:Y1-M17-S3-R8-Z1:Z2-N14-G4-Z2-O34:Aa28*(D46:W24*X1)-D54-Aa15:N37-N16:X1*O1"></jsesh-text>

To use retrograde writing,  open the **File > Document Settings** menu.

You will find a checkbox to select retrograde writing in the **Options** area of the dialogue:



![Retrograde writing selection](/captures/dialog_document_1.png?crop=0,670,800,400&classes=caption "Retrograde writing selection")

When retrograde writing is selected, JSesh mirrors the signs and the content of the quadrats, but keeps the general reading order.

Retrograde writing can also be set for a single [zone](../zones), with the option of the same name in the zone settings, and I believe it's more versatile this way.

The code of the text does not change: it stays in **reading order.** Only the drawing changes.

example: <jsesh-text mdc="%zone[retrograde=yes](D36_-P6_-D36_-M17:N35_-U36_-Z1:N35_-R8_-Q3:N35_-G17_-M3:Aa1\*X1_-R4:X1\*Q3_-I9:D21_-D36:D21:D21_-X1:O1_-X1:N35)"></jsesh-text> for *ꜥḥꜥ ꞽn ḥm n nṯr pn m-ḫt ḥtp=f r ꜥrry.t tn*.

The text is originally typed as <jsesh-text mdc="%zone[retrograde=no](D36_-P6_-D36_-M17:N35_-U36_-Z1:N35_-R8_-Q3:N35_-G17_-M3:Aa1*X1_-R4:X1*Q3_-I9:D21_-D36:D21:D21_-X1:O1_-X1:N35)"></jsesh-text>. Note how the <jsesh-text mdc="Htp:t*p"></jsesh-text> group is reversed between the two versions.

Note that retrograde writing can be much tricky. What is reversed and what is not depends a lot on the scribe. So, you will probably need some fine tuning.

When using retrograde writing, the text direction you choose is the actual reading direction. In a retrograde left-to-right text, the signs face right, but the text is read from left to right.

To render the text from the tomb of Ramses IV, we would write the following, in columns:

<jsesh-text mdc="%zone[layout=columns,retrograde=no](z-T-D54*%hkern*Ff6-nTr*(p:n)-aA:a:Y1-! i*N-nTr*(Z1:Z2)-%insert[dir=bs,target=2,dw=60](sbA,tyw)-pH*Z1*Z1*Z1-! z-qd*(d:nw*t)-D54-M-S-tA-t*pr-ir:t-! s*(x:r)-Y1-Z2-n-A*Z3-i*(M:z:Ff6))"></jsesh-text>

and then, reverse by checking the **retrograde** box:


<jsesh-text mdc="%zone[layout=columns,retrograde=yes](z-T-D54*%hkern*Ff6-nTr*(p:n)-aA:a:Y1-! i*N-nTr*(Z1:Z2)-%insert[dir=bs,target=2,dw=60](sbA,tyw)-pH*Z1*Z1*Z1-! z-qd*(d:nw*t)-D54-M-S-tA-t*pr-ir:t-! s*(x:r)-Y1-Z2-n-A*Z3-i*(M:z:Ff6))"></jsesh-text>

Using [justification](../alignment/) and enlarging the column width will produce a more faithful rendering.

<jsesh-text mdc="%zone[layout=columns,quadratwidth=150,retrograde=yes](z-T-D54*%hkern*Ff6-nTr*(p:n)-aA:a:Y1-![align=justify] i*N-nTr*(Z1:Z2)-%insert[dir=bs,target=2,dw=60](sbA,tyw)-pH*Z1*Z1*Z1-![align=justify] z-qd*(d:nw*t)-D54-M-S-tA-t*pr-ir:t-![align=justify] s*(x:r)-Y1-Z2-n-A*Z3-i*(M:z:Ff6))"></jsesh-text>