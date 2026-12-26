# Invoices, failed payments and dunning

**The reader's question** on an invoice: "How much, until when, how do I pay?" On a failure: "Am I going to lose the
service?"

## Invoice

1. **Amount and due date** as the hero: [Acctual](https://mobbin.com/screens/8d89ac4b-0c4c-49db-ac4d-9b9ee99fe8dc)
   shows amount and "due"; [Squarespace](https://mobbin.com/screens/e019f232-1cde-4824-8435-05d757118fdc) amount,
   date, button, and then lines.
2. "Pay invoice", or "It will be charged to your card on 5 February: there is nothing to do". **Say clearly whether
   they have to act.**
3. What for, period, number, who issues it.
4. PDF attached or linked. The person who pays is often another: make forwarding easy.

[Midday](https://mobbin.com/screens/78f098ad-a73b-4383-8130-bb2a88aebc35) has almost everything in six lines: amount,
date, number, button, "just reply" and the PDF with a clear name.
[Xero](https://mobbin.com/screens/c9763dbd-e365-4b73-870c-d089e748229f) opens as well, then says "Hi ," and repeats
all in prose.

**Already charged by direct debit** is another email: the question is no longer "how do I pay?" but "why this amount?".
Say that there is nothing to pay, and compare with the previous period when it changes: what was added, whether it
repeats, what stays the same. Put the explanation
under each charge ("Same as in November", "You asked for it on 9 December. Charged once") with a single column of
amounts: it has more room and is read faster than a table that compares two months.

**From a bank**, or from any sender that is often imitated: consider an email without links or attachments, that sends
people to the app they already have, with the telephone written out. It costs clicks and it teaches to distrust the
false ones. Leave the amount out of the subject if it can be seen on a locked screen. The fiscal data and legends that
the country requires go with the detail; check the current rule.

Mistakes seen: "Pay invoice" with the label in link blue on green
([QuickBooks](https://mobbin.com/screens/2c5cbaa4-d741-40c2-abbb-36ff641f9b62)); a subject "Invoice #D2" with a
heading "Complete your purchase" ([Shopify](https://mobbin.com/screens/3ca24a79-3389-4b3f-820c-1d2a58e5fdb4)); a
default [invoice from QuickBooks](https://mobbin.com/screens/ad85eb26-f383-4c60-892e-f4aea79c41ba) that is "ready"
with 0.00 due; one from [Bonsai](https://mobbin.com/screens/cea975ff-99d1-437a-91eb-fd3b2f0aac61) without the amount.

## Failed payment

1. The fact, without alarm: "Your January payment failed".
2. How much, which card, when.
3. **What does not change yet**, and what changes and when, if it is not solved.
4. When we will try again by ourselves.
5. "Update the card".
6. The reason only if the bank gives it; if not, "your bank does not tell us why".
7. Who to write to if there is a difficulty paying.

Example: `templates/emails/payment-failed.html`. Compare with [the preview by
Churnkey](https://mobbin.com/screens/e9a3c357-1097-49cf-8b5b-89b5e2ac1a06): names the card, without amount or date,
with an emoji.

## Series

[Churnkey](https://mobbin.com/screens/4aa47ae7-2e19-4966-a7cc-26e02cbf4b98) proposes days 0, 3, 7 and 15. Rules: stops
when it is paid; each one adds a fact (new attempt, date of the change, what is kept); do not send if the retry comes
in minutes; the last says how to return. More in [23-lifecycle](../23-lifecycle-and-sequences.md).

## Reminders of an unpaid invoice

| Moment | Its job |
| --- | --- |
| Some days before | Only if they have to act: amount, date, how |
| The day | Usually unnecessary |
| Some days after | "It has not arrived. If you have paid, ignore this", and ask if there is a problem |
| Later | A person writes. Consequence and date, if they are true |

[Programa](https://mobbin.com/screens/1e10cae4-8d15-40b7-a7b0-05bdf8390f24) sends the same "friendly reminder" at the
three moments: it says nothing new and wears out the relation.
[Acctual](https://mobbin.com/screens/6c2c6c75-0d76-49c1-960f-3b53bb0d3cac) shows when the last one was sent, which
avoids two on the same day.

## Alternatives

| | Advantage | Cost |
| --- | --- | --- |
| Notice before the card expires | Avoids the failure | One more email for those who already changed it |
| Silent retry, and email only at the second failure | Fewer scares | One less chance to fix |
| Notice at the first failure | Transparency | May worry about something that solves itself |

## Data

Several currencies; companies with a purchase order; card shared by a team (who receives it?); paused account; amount
with or without tax.

## Copy

- Subject: "We could not charge your card for Fieldnote". Preheader: "€24.00. We will try again on Monday; nothing
  changes before 1 February."
- Not "⚠️ Action required: your account is at risk".
- Not "Oh no!". Nor blame: "You did not pay".

## Frequent mistakes

- Without an amount or with an incorrect one.
- Button to the home page, or to a sign-in that then loses the destination.
- From a `noreply`: the person who wants to pay cannot ask.
- Pressure about losing data that will not be lost.

## How to know

Payments recovered by email against those recovered by the retry, cancellations, complaints.
