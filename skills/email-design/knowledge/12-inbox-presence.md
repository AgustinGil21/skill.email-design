# Inbox presence: before it is opened

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: inbox features, summaries, BIMI.

Most emails are read only here. Sender, subject and preheader are designed first, together, and shown in the
presentation of any proposal.

## Sender

- **Name**: the one people know. "Halden", not "Halden Notifications Team". A person's name only if that person writes
  and reads the replies: "Ines from The Quiet Grid".
- **Address**: a real domain of yours, the same one every time, readable: `orders@halden.example`. Streams on separate
  subdomains if volume is high.
- **Reply-to**: a mailbox someone reads. A `noreply` address says "we talk, you do not", and wastes the most useful
  feedback channel.
- **Picture**: BIMI shows the logo in Gmail, Apple Mail and Yahoo when the domain authenticates with an enforced DMARC
  policy and has a mark certificate. Without it, inboxes show an initial or a generic icon, as in [this message opened
  in Apple Mail](https://mobbin.com/screens/595d948c-51f6-4374-9ac5-b74ac9961bad).

Google requires the display name to identify the sender and nothing else: no subject in the name, no emoji that
imitates a badge.

## Subject

Phones show about 33 to 48 characters, depending on model and app. Studies about the ideal length contradict each
other, which is what you would expect when length is not the cause. So: **the first 33 characters carry the news**,
and the rest may be useful but not essential.

| Weak | Strong | Why |
| --- | --- | --- |
| Your order update | Arrives Thursday: chain, pads, tyres | The answer, and what it is about |
| Important information about your account | New sign-in from Leeds | The fact |
| You're invited! | Marta invited you to Harbour Lane | Who and what |
| Don't miss out: last chance! | A fifth off carbon steel until Sunday | The offer and its limit |
| Payment issue 😬 | We could not charge your card for Fieldnote | Serious, specific, searchable |

- Searchable: people look for the order number, the event, the city, months later.
- No fake `Re:` or `Fwd:`, no invented urgency, no first name used as bait. Google forbids the first in its rules.
- Capitals and symbols do not add attention; they add suspicion. [This
  campaign](https://mobbin.com/screens/148a4f37-b74f-415f-88b4-2370456415ad) uses both.
- A one-time code can go in the subject: it saves opening the message, and it can be read on a locked screen. Weigh
  it: fine for a streaming service, not for a bank.

## Preheader

It continues the subject; it does not repeat it. 40 to 90 characters, the essential part first. Without one, the
client takes whatever is first in the body: "View in browser", an alt text, or [a button
label](https://mobbin.com/screens/dfb51140-a360-483f-9223-767ce0039f34).

Gmail on phones shares the space between subject and preheader: a long subject leaves nothing for the second.

## Summaries written by a machine

Apple Intelligence can replace the preheader in the list with its own summary, and it is on by default on supported
devices. Gmail offers summaries inside the message. You do not control the text, you control what it is made from:

- News in the first 100 to 200 characters of live text, in a full sentence.
- Never a joke that needs subject and preheader together; the second half may vanish.
- Text in images and alt text are apparently ignored.
- Do not try to instruct the model with hidden text: Google's rules forbid hidden content.

## Categories, bundles and threads

Apple Mail groups the messages of one sender and shows the last subjects as bullets
([example](https://mobbin.com/screens/4a7b840c-5b83-4080-a5dd-829bbcfd05aa)): subjects of the same series must differ
from the first word. Gmail threads messages with the same subject: good for an incident, bad for two different orders.
Put what identifies it in the subject.

Landing in Promotions is normal for promotions. Trying to look transactional to escape it breaks Google's rules and
people's trust.

## Structured data

| Where | What it adds |
| --- | --- |
| Gmail Promotions | An offer, a code, its end date, up to ten images, through annotations in JSON-LD or microdata |
| Gmail | Highlights for orders, parcels, bookings, events, invoices; one-click actions, after registering with Google |
| Apple Mail | Reads bookings and tickets, offers calendar and Wallet |

[Gmail showing a delivery date](https://mobbin.com/screens/fd433465-e5e2-417e-9d74-f1a83ce47d31) in the list saves the
reader an opening. It is an extra: the same data must be in the message.

BIMI in Gmail needs a certificate (verified mark or common mark), DMARC at quarantine or reject for 100% of the mail,
and an SVG Tiny PS of up to 32 KB. Apple shows it from iOS 16 and macOS Ventura.

## Check

Type the three texts into a list of twenty real messages, at phone width, next to the competition.
`templates/test-matrix.md` has a row for it.

Sources: [Google sender guidelines](https://support.google.com/a/answer/81126), [Gmail
promotions](https://developers.google.com/workspace/gmail/promotab/overview), [Gmail
markup](https://developers.google.com/workspace/gmail/markup/overview), [Apple
BIMI](https://developer.apple.com/support/bimi/), [Oracle on
summaries](https://blogs.oracle.com/marketingcloud/post/ai-summaries-for-email-design-impacts-on-marketers), [Courier
preview data](https://www.courier.com/tools/mobile-inbox-preview-generator), [Knak on preview
text](https://knak.com/blog/email-preview-text/).
