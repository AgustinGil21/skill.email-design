# Case 1: reassure first, prove later

*Fictional. The final result is `templates/emails/order-confirmation.html`.*

**Context.** Halden, a workshop that sells bicycle parts. One order email for all, made with an editor: centered logo,
"THANK YOU FOR YOUR ORDER!", photograph of a mountain, table, "VIEW ORDER" and "KEEP SHOPPING".

**Request.** "Make it more modern."

**Reframed.** Support said that the most repeated question is when it arrives, and the second, whether something can
still be changed. The email had the date in 13 px and did not mention changes. The problem was not modernity but
order.

**What was known and what was not.** Known: two frequent questions; many orders of three to five parts; the carrier
gives a date. Supposed: that customers save the email for the warranty. Unknown: which clients they use.

| Alternative | For | Against |
| --- | --- | --- |
| A. Same structure, new style | Fast | Does not answer |
| B. "We have it", with the date in the first line, then the ticket | Answers; serves as proof | The total goes lower |
| C. Total and lines first | Good for accounting | The first question goes without an answer |

**Decision: B**, with the idea of a workshop ticket: a flat green band from edge to edge, and below, the lines with
aligned figures. The green of the workshop's door, not a gradient. The date is still an estimate ("it should arrive on
Thursday 14 January"), so it goes in the first sentence and not as a giant headline: that place is kept for the
shipping email, when the carrier has confirmed the window (`templates/emails/shipping-update.html`).

**What was given up.** The picture of the product: parts are recognized by reference, not by photo. "Keep shopping":
removed; whoever just bought does not need it, and the message could be commercial.

**States.** Without a date yet ("We will write when it leaves the workshop"); two parcels; pick-up in the workshop;
one line and forty; product name of 80 characters; refund.

**Copy.** "We have your order, Priya." "You can change the address or cancel until it is packed, usually the next
working day at 11:00."

**Checked.** Lint, sizes, simulated without styles, images off, Word's limits and three dark modes. **Not checked**:
real Outlook.

**Would change the decision**: if most orders were for pick-up, the hour and address would lead.
