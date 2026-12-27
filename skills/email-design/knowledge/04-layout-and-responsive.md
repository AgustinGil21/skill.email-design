# Layout and responsive behavior

> Verified: 2026-12-26 · Review by: 2027-12-31 · Time-sensitive: client behavior on phones.

## Width

600 px is a convention that fits the reading pane of desktop clients and gives comfortable lines at 16 px. 560 to 640
all work. Choose by content: 560 for text, 600 to 640 for products. Wider gains nothing: panes are narrow and lines
get long. On a phone, the screen decides: 320 to 430 px, with 20 to 24 px at the sides.

## Three ways to adapt

| Approach | How it works | Use it when | Costs |
| --- | --- | --- | --- |
| **Fluid single column** | `width:100%` and `max-width` | Most emails. Transactional, personal, editorial | Plain on a wide screen; type and space must carry it |
| **Hybrid columns** | Inline-block boxes with `max-width` that wrap on their own; a table only Word reads | Two or three equal items that may stack | More markup; the widths have to add up |
| **Media queries** | Rules under 480 px change sizes, hide or reorder | Refinements over the other two | Not applied in Gmail with other accounts, classic Outlook, or forwarded copies |

Start with one column. Add a second only when comparing or browsing side by side helps the reader, and check what is
left when it stacks. **Never depend on a media query for legibility.** A 13 px text that "grows on mobile" is a 13 px
text for many people.

`templates/components/columns-hybrid.html` has the hybrid pattern. Arithmetic matters: inline-block elements have a
space between them, so two boxes of 264 px fit in 536 px and two of 268 do not. Outlook.com on some phones applies
`max-width:100%` strangely in webmail; test it.

## What belongs side by side at any width

A name and its price, a label and its value, a small picture and its title. Keep these as a table that never stacks,
with a fixed width on the narrow column and `white-space:nowrap` on amounts. Stacking a price under its product breaks
the relationship.

## Bands that reach the edges

To run a color across the whole pane, give the color to a **full-width row** and put the 600 px table inside. If the
color sits on the 600 px table, a computer shows a block with white margins, which looks like an accident. See
`templates/emails/shipping-update.html`.

## Card or no card

The white card on a grey page is the default of every email builder. It is right when the message is an object (a
ticket, a receipt) or when several senders share a frame. Otherwise, a white page with well-aligned text is calmer,
survives dark mode better and leaves the whole phone width for content. If there is a card: no shadow (it disappears
in Word, Gmail and Yahoo), 16 px at the sides on a phone, and the same alignment inside and out.

## Alignment

A preference of the person, with consequences that you explain (`workflows/brand.md`, step 3):

| | Gives | Costs |
| --- | --- | --- |
| **All to the left** | One edge, easy to read, right for data and lists | A very short email can look unfinished on a computer |
| **By content**: centered if it is short, with one action and no data (password, expiry, cancellation, maintenance); to the left with data, lists or cards | Each kind has its shape | Two shapes to keep in the family |
| **Centered** | Ceremony, one message | Only short lines: in a paragraph each line starts in another place |

The button may follow the text or be centered in all the emails, also with the text to the left: then it is a decision of the
system, with the same place, size and distance each time, and full width on phones. What looks like nobody designed it is
the mix by accident: one axis here and another there, without a rule.

## When somebody replies or forwards

The quoted copy is moved to the right, may lose `<style>`, and a fixed width no longer fits: [an Artsy email inside a
reply](https://mobbin.com/screens/3d5927f2-dac4-44d5-b51d-a701a7e574bb) is cut at the edge of the phone. For messages
that people forward (receipts, tickets, invoices, invitations), use `width:100%` with `max-width`, and send yourself a
reply and a forward as part of the test.

## Reordering and hiding

- `dir="rtl"` on a row to swap columns also changes how text and punctuation behave; reset `dir` inside, and do not
  use it in emails that ship in right-to-left languages.
- Hiding with `display:none` on phones doubles the content for screen readers and for clients without `<style>`, and
  adds weight. Prefer one version that works in both.

## Long emails

Length is a cost to be earned. A newsletter may be long if each story is worth opening; a receipt is as long as the
order. For anything over about three phone screens: say at the top what is inside, repeat the main action at the end,
keep under the clipping limit, and do not rely on anchor links, which fail in several clients.

## Check

- 320, 375, 430, 680 px, and 200% zoom in a browser.
- Classic Outlook at 100% and 125% or 150% system scaling: attributes do not scale the way CSS does.
- No horizontal scroll: `scripts/shots.mjs` reports overflow at 680 and 375 px.

Sources: [Can I email](https://www.caniemail.com/), [email-bugs
#152](https://github.com/hteumeuleu/email-bugs/issues/152), [Email on Acid on
Outlook](https://www.emailonacid.com/blog/article/email-development/how-to-code-emails-for-outlook/).
