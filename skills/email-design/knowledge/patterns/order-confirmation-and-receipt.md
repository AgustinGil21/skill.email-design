# Order confirmation and receipt

**The reader's question**: "Did it work? When does it come? How much was it?" Later, for months: "Where is the proof?"
It is searched, forwarded and printed.

Baymard's research on online shops separates these two uses: confirm and reassure now, serve as proof afterwards. The
first screen is for the first; everything else, for the second.

## Decide first

- **One email or two?** Confirmation now and receipt when charging, if they happen at different times. If not, one.
- **What leads**: the arrival date if it is shipped; the pick-up hour if collected; access if digital; the amount if
  it is a service already used.
- **Is it an invoice?** In many countries that is another document with its own data. Link it.

## Anatomy

1. "Arrives Thursday 14 January" (or what corresponds), order number close.
2. Action: "See the order" or "Track the parcel". One.
3. Items: name, variant, quantity, price. Small picture if it helps to recognize.
4. Subtotal, delivery, tax, discount with a minus sign, **total** with currency.
5. Address, method, last four digits.
6. Until when it can be changed or returned, and how.
7. Who to write to: replying to this email should work.

Example: `templates/emails/order-confirmation.html`.

Until when something can be corrected, with a figure: [TUSHY](https://emaillove.com/email-inspiration-from-tushy)
gives one hour for the address. If it cannot be changed, why
([Vuori](https://emaillove.com/vuori-order-confirmation-email-design)).

## Alternatives

| Structure | When | Cost |
| --- | --- | --- |
| Date first, items after | Shop with delivery | The total stays lower |
| Total first, then lines ([Uber Eats](https://mobbin.com/screens/9b53c39e-4d09-4269-aed4-ccfd903a09c3)) | Service already consumed | Does not reassure about the future |
| Facts in columns ([World of Hyatt](https://mobbin.com/screens/da3decc9-dd5e-409d-8bec-e36ba950c17f)) | Bookings | Needs careful alignment |

## Data

- One item and forty; very long names; free gifts; several shipments; pre-orders; partial payment with a voucher;
  refund.
- Name the currency when there may be doubt: [Skip](https://mobbin.com/screens/0bad962c-5751-4675-9616-f665b43cd814)
  writes "Total (CAD)".
- Aligned decimals and a true minus: [Bolt Food](https://mobbin.com/screens/70dc7021-7f44-4ed7-aa89-a36c4f1f4bd1).
  Fees shown even when zero: [Wise](https://mobbin.com/screens/59943f29-80c7-4999-9b80-79294981aeee).
- Data tables with `th scope`: it is not layout.

## Copy

- Subject: "Your Halden order arrives Thursday: chain, pads, tyres".
- Preheader: "£154.90 paid with Visa ending 4417. You can change it until it is packed."

## Frequent mistakes

- "Thank you for your order!" in 40 px and the date in 14.
- Two equal buttons ([Shopify's default](https://mobbin.com/screens/af0cafb5-f905-4e8f-9728-b76de3810e6b)).
- An advertisement between the total and the payment method
  ([Careem](https://mobbin.com/screens/804c1fc1-e613-465c-9b66-2bde5acc584a)).
- Recommendations before the proof; besides, they can make the message commercial.
- Product page links that no longer exist in six months.
- Survey in the receipt before arrival ([Setel](https://mobbin.com/screens/04020309-c2eb-4e19-ad07-2bd1458f2883) puts
  it at the end of the purchase, where the experience has ended).

Orders seen: [Madewell](https://emaillove.com/madewell-email-design) answers how to change it before the summary;
[Hims](https://emaillove.com/hims-transactional-email-design) says when the next charge will be, but in tiny grey;
[Everlane](https://emaillove.com/everlane-email-design) orders it with lines. More in [emails-by-situation](../cases/emails-by-situation.md).

## How to know

"Where is my order?" tickets, changes made in time, returns by misunderstanding, invoices requested by hand.

Source: [Baymard on the confirmation
email](https://baymard.com/guidelines/597-what-information-to-include-in-the-confirmation-email).
