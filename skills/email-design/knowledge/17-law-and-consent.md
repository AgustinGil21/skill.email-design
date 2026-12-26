# Law and consent

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: laws and guidance by country.

This is orientation for design decisions, not legal advice. The CAN-SPAM column was read in the FTC's guide. The
others come from summaries of the regulators' pages or common knowledge, because the primary texts could not be
opened: **confirm them before relying on them.**

## Transactional or commercial

The question that decides everything. Ask what the main purpose is, as the reader would see it.

| Transactional or relationship | Commercial |
| --- | --- |
| Confirms or completes something the person asked for | Promotes a product, service, event or brand |
| Security, account changes, warranty, delivery | Newsletter that sells, recommendation, "we miss you" |
| Information about an ongoing subscription | Upsell, even if polite |

Mixed messages: in the United States, if the subject suggests commerce or the transactional part is not first and
main, the whole message is commercial. Elsewhere any promotion can turn it into marketing. **A banner in a receipt has
a legal cost, not only an aesthetic one.**

## By country

| | United States (CAN-SPAM) | European Union (ePrivacy and GDPR) | United Kingdom (PECR and UK GDPR) | Canada (CASL) |
| --- | --- | --- | --- | --- |
| Prior consent for marketing | No, but opt-out must be respected | Generally yes; exception for own customers and similar products, by country | Yes, or "soft opt-in" with the same logic; other rules for companies | Yes, express or implied (the second expires) |
| Identify the sender | True headers, physical postal address, identification as advertising | Yes | Yes, with a valid contact address | Yes, with contact valid for 60 days |
| Way out | Clear, works for 30 days, no payment or sign-in, honored within 10 business days | Free and easy, in each message | In each message, simple | Works for 60 days, honored within 10 business days |
| Subject | Not deceptive | Not deceptive | Not deceptive | Not deceptive |
| Fines | Up to $53,088 per message | By country, and GDPR | ICO | Up to CAD 10 million for companies |

Mailbox providers are stricter than several of these laws (two days to unsubscribe): follow the strictest.

## Consent as design

- A box that is not ticked, next to a sentence that says **what** they will get and **how often**, separate from the
  terms. [This invitation](https://mobbin.com/screens/1adfedc9-aab7-4259-9dd4-e99472614fa2) has the marketing box
  ticked for you.
- Keep the date, the text shown and the source.
- Joining a service is not consent to its marketing in most of Europe.
- Data given for security (a phone, an address for alerts) is not for selling.

## Unsubscribing

- Link in readable text at the bottom of each marketing email, with the word people look for: "Unsubscribe".
- One page, already done or with a single button; no sign-in, no survey before, no "are you sure?" twice.
- Offer less frequency or topics **on the same page**, after or next to the complete way out, never instead of it.
- Confirm on the page. No email "We are sorry to see you go".
- Transactional emails cannot be turned off, and say so:
  [1Password](https://mobbin.com/screens/9fae8e29-e77b-43c2-b467-024cf1f3b6db) explains which ones continue.

## Other rules that touch the design

- **Tracking**: in several European countries, a pixel that follows openings needs consent. Ask counsel; design so
  that nothing depends on it.
- **Subscriptions**: many places require notice before renewal or the end of a trial, with price, date and how to
  cancel.
- **Invoices**: legal data and numbering by country; the email is not always the invoice.
- **Minors**: marketing to children has special limits.
- **Finance, health, gambling, alcohol**: mandatory warnings, with minimum size in some places.
- **Accessibility**: [11-accessibility](11-accessibility.md).

Sources: [FTC guide to
CAN-SPAM](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) (read); [ICO on
electronic mail
marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/)
and [CRTC on CASL](https://crtc.gc.ca/eng/com500/guide.htm) (through search summaries).
