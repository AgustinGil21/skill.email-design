# Deliverability for people who design emails

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: sender requirements of Google, Yahoo and Microsoft.

Design does not repair a bad list or a missing record, but it can spoil a good one. Check these before discussing
button colors.

## What the large mailbox providers require

| | Google (personal Gmail) | Yahoo and AOL | Microsoft (Outlook.com, Hotmail, Live) |
| --- | --- | --- | --- |
| Applies to | Everyone; more to those sending about 5,000 a day or more | Everyone; more to bulk senders | Domains sending over 5,000 a day |
| Authentication | SPF or DKIM; bulk: SPF, DKIM **and** DMARC, aligned with From | Bulk: SPF, DKIM and DMARC | SPF, DKIM and DMARC |
| Unsubscribe | One click in marketing, honored within 48 hours | One click, honored within 2 days | Working, visible unsubscribe recommended |
| Complaints | Under 0.10%, never 0.30% | Under 0.3% | |
| If not | Delays and rejections (4.7.x, 5.7.x), tightened since November 2025 | Filtering or rejection | Rejection `550 5.7.515` since May 2025 |

Also: TLS, valid reverse DNS, RFC 5322 format, DKIM keys of 1024 bits at least (2048 recommended).

## One-click unsubscribe

```
List-Unsubscribe: <https://example.com/u/opaque-token>, <mailto:unsubscribe@example.com?subject=opaque-token>
List-Unsubscribe-Post: List-Unsubscribe=One-Click
```

- A `POST` to that address unsubscribes, without cookies, sign-in or redirects. A `GET` shows a page: scanners open
  links.
- DKIM must sign both headers. The token is opaque; it does not contain the address.
- It produces the native button ([Apple Mail](https://mobbin.com/screens/173573f7-9203-4ded-bf93-a716b9ee8b94),
  [Proton](https://mobbin.com/screens/f448ee2e-187c-4006-a666-2075c37b7dcb)). It is an alternative to "report spam",
  and that protects you.
- The visible link in the footer is still needed.

`node scripts/eml-check.mjs message.eml --type marketing` reads a received message and checks these headers.

## Separate streams

Transactional and marketing from different subdomains (`orders.` and `news.`) and, with volume, different IPs. A
campaign with complaints must not delay a password reset. And do not mix content: Google says that promotions do not
belong in receipts.

## What the design does influence

| Decision | Effect |
| --- | --- |
| One image with everything | Looks like spam, empty with images off |
| Plain text part missing or different | A bad sign, and a worse experience |
| Shortened links or many domains | Shared reputation with whoever uses the shortener |
| Visible text of one address and link to another | Phishing pattern |
| Hidden text | Forbidden by Google beyond the normal preheader |
| Unsubscribe hidden or in grey | More complaints, which cost far more than unsubscribes |
| HTML broken or over 102 KB | Clipped; the unsubscribe link disappears |
| Attachments | Many are filtered. Link to the document, or attach a small PDF when law or habit requires |

Lists of "spam words" explain little today. "Free" in a wanted email arrives.

## The list matters more

Confirmed opt-in where abuse or doubtful consent is possible; never bought lists; remove hard bounces at once; stop
writing to those who have not shown signs of life in months, after asking once
([patterns/re-engagement](patterns/re-engagement.md)). Increase volume gradually on a new domain.

## Before a large send

- [ ] Authentication passes and aligns, read in the headers of a received message, not in the panel
- [ ] Postmaster Tools (Google), Sender Hub (Yahoo) and SNDS (Microsoft) with somebody looking at them
- [ ] Unsubscribe tried from the native button and from the footer
- [ ] Segment and suppression list reviewed by a second person
- [ ] A small part first; the rest if nothing strange happens

A test in a "seed list" or a spam score is a hint, not a verdict: filtering depends on each recipient.

Sources: [Google guidelines](https://support.google.com/a/answer/81126),
[FAQ](https://support.google.com/a/answer/14229414), [Yahoo best
practices](https://senders.yahooinc.com/best-practices/), [Microsoft for high-volume
senders](https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730),
[RFC 8058](https://www.rfc-editor.org/rfc/rfc8058).
