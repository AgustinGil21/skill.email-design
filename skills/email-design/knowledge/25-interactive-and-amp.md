# Interactive email and AMP

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: support by client.

**Usual advice: do not.** The message must work without interaction for many readers, so the interactive version is a
second email to design, test and maintain. Ask first whether a link to a good page, or a one-click answer, solves it.

## Options, from cheap to expensive

| Technique | Works in | Use |
| --- | --- | --- |
| **Links as answers** | All | Five links "1 to 5" that open a page with the answer marked, to be confirmed there |
| **Reply** | All | "Answer with the word yes": best for small teams |
| **`:hover`** | Webmail, Apple Mail on Mac | Subtle color of the button |
| **Schema.org actions** | Gmail, with registration | Confirm, view, RSVP in the list |
| **CSS with hidden checkbox** | Apple Mail and few more | Tabs, carousels, reveal. With a complete fallback |
| **AMP for Email** | Gmail and Yahoo in web and app, with registration per sender | Forms, live lists |
| **`<video>`** | Apple Mail, Outlook for Mac | Rarely worth it |

## Answers inside the email

[Superhuman](https://mobbin.com/screens/6326bc94-6a92-4966-8ecb-f6b73f71c482) puts five labelled options;
[Setel](https://mobbin.com/screens/04020309-c2eb-4e19-ad07-2bd1458f2883) puts a 0 to 10 scale inside a receipt screen.
Rules: labels in words at both ends, targets of 44 px, the same order as in the form, and **the answer counts when the
person confirms on the page**, not on the `GET`: a scanner opens all five links and votes five times.

## AMP

- It is a third MIME part, `text/x-amp-html`, between plain text and HTML. The HTML is still the real email.
- Requires approval by Google and by Yahoo, SPF, DKIM and DMARC, and the endpoints with CORS for email.
- Expires after about 30 days in Gmail and is lost when forwarding.
- Few senders use it. Consider it if the action is frequent, short and inside Gmail, and there is a team to maintain
  it.

## CSS interactivity

Start from the static version visible to all; hide it only in the clients where the interactive one is confirmed (a
media query that only WebKit understands). Without that order, Gmail shows both or neither. Checkboxes need labels and
keyboard: test with a screen reader or do not include it.

Sources: [Can I email: AMP](https://www.caniemail.com/features/amp/), [Gmail
markup](https://developers.google.com/workspace/gmail/markup/overview). The 30-day expiry and registration details of
AMP come from general knowledge, not from a page opened for this file: check before committing.
