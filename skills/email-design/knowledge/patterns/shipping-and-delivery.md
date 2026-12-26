# Shipping and delivery

**The reader's question**: "When?" Then: "Do I have to be there?"

## Decide first

- **How many emails**: shipped; out for delivery today; delivered. Three at most. Internal steps of the carrier
  interest nobody. Offer to choose.
- **What you know and how sure**: a day, a window, an estimate. Write the truth: "between Thursday and Saturday" is
  better than a date that fails.
- **Where tracking lives**: preferably on your page, with the carrier's data; people return to the shop and not to a
  stranger's website.

## Anatomy

1. **The date or the hour**, the largest thing.
   [Chipotle](https://mobbin.com/screens/f152a315-2b0f-4eec-854e-f421521060e1) does it with the time;
   [Ro](https://mobbin.com/screens/dedeb3ac-4cf4-41a3-a896-c085d139d1f7) puts "Shipped", the window, one button and
   the items.
2. "Track the parcel".
3. What travels in this parcel, and what does not.
4. Address, and what will happen if nobody is there.
5. Carrier and number, as text that can be copied.

Example: `templates/emails/shipping-update.html`.

- If the date changes, also when it is sooner: the new one in a box and in the preheader
  ([REI](https://emaillove.com/email-inspiration-from-rei-co-op-3)).
- If what arrives needs care, say it: how to open it, the first day, by when to complain. A [plant
  nursery](https://emaillove.com/the-most-useful-shipping-notification-email) does it better than any big brand.
- A block that updates on opening may contradict the fixed headline
  ([Patagonia](https://emaillove.com/patagonia-shipping-confirmation)): write the headline so that it is still true.

**A window is read faster as a piece of the day**: a strip from 8 to 20 with the stretch marked, made of cells with
background and hours below. The same goes in words, for who does not see it. And say what the window allows: "We do not
come before 14:00, so you can go out". Write the date next to "today".

## States

| State | What changes |
| --- | --- |
| Several parcels | "2 of 3 parcels", with what comes in each |
| Delay | A new email, with the cause if you know, the new date and the option to cancel. Before the original date passes |
| Failed attempt | When it returns, or where to collect it, with hours and document needed |
| Delivered | Where it was left, photo if there is one, what to do if it is not there |
| Lost or returned | You take the initiative: replacement or refund, without asking them to investigate |
| Pick-up in shop | Hours, code, until when it is kept |

[Shake Shack](https://mobbin.com/screens/d4ebe5b2-6505-45c5-8a97-94929e215748) gives an estimate **and** the latest
time: useful when it varies. [Bolt](https://mobbin.com/screens/9509b853-f44c-425e-81c0-c6e96efffe2c) lists steps with
their hour.

## Copy

- Subject: "Arrives Thursday between 9 and 13". Not "Your order is on its way! 🚚".
- If the date depends on others: "The carrier estimates Thursday".

## Frequent mistakes

- Progress bar as an image, with labels as an image. Text and one word in bold are enough: "Packed, **Shipped**, Out
  for delivery".
- Tracking link that does not work until the next day: say so.
- Repeating the complete order with prices: it may be a gift, and somebody may be looking.
- Date without weekday.

## Seen in real emails

[REI, late](https://emaillove.com/email-inspiration-from-rei-co-op-5): new date in a box, carrier named, only the affected item. [Nike](https://emaillove.com/email-inspiration-from-nike-37): what has left first,
what remains apart. [Athletic Brewing](https://emaillove.com/athletic-brewing-delivery-notification-email-design): what to do
if it says delivered and it is not there. [Crate & Barrel](https://emaillove.com/crate-barrel-email-designs) shows a bar that
contradicts its text: both must read the same data. More in [emails-by-situation](../cases/emails-by-situation.md).

## How to know

Tickets about delivery, failed attempts, difference between promised and real date.

Source: [Baymard on tracking](https://baymard.com/research-articles/integrate-tracking-info).
