# Measurement

> Verified: 2026-12-26 · Review by: 2027-12-31 · Time-sensitive: privacy features of clients.

## Start with the decision

"If X happens we will do Y." Without that, the number is decoration. A transactional email succeeds when the person
finishes what they were doing, not when they open it.

| Email | What to watch | Limit that stops it |
| --- | --- | --- |
| Verification, reset | Completed in ten minutes; time to arrive; second requests | Tickets "it does not arrive" |
| Receipt, shipping | Fewer "where is my order?" | Wrong dates |
| Failed payment | Recovered payments, and cards updated | Complaints, cancellations |
| Welcome, onboarding | The first real use, against people who did not receive it | Unsubscribes |
| Newsletter | Clicks per person over months, replies | Complaints, unsubscribes |
| Promotion | Margin, against a group without the email | Complaints, returns |

## Signals that lie

- **Openings**: Apple's Mail Privacy Protection loads images without anybody reading, others block them. An open rate
  is not a count of readers, and tests of subjects measured by openings choose by noise. Click-to-open inherits the
  error.
- **Clicks**: corporate scanners click on everything within seconds. Filter clicks right after delivery, on all links,
  from data centers, or on a link hidden for people (which has its own problems: do not hide things in the email).
- **Revenue attributed** by the ESP: anyone who opened and later bought. Compare with a control group.
- **Unsubscribes low** may mean that the link is hard to find. Read together with complaints.

## Tests

One change that somebody could defend, a hypothesis, a sample calculated beforehand and an outcome that is not
openings. Below a few thousand people per version, almost no difference is distinguishable: decide by judgment and
interviews. Do not test on security or money messages if one version is worse for the reader.

## Deliverability

Complaints under 0.10% in Postmaster Tools, bounces, authentication passes, share by provider. A sudden drop in clicks
in one provider only is usually the spam folder.

## Ask

Replies are the best data and the cheapest. Search support tickets for "email", "link", "code". Show the email to five
people for five seconds and ask what it said: it corrects more than a month of numbers.

## Privacy

Measure the least that answers the question, tell people, and respect refusal. In several countries the opening pixel
needs consent ([17-law](17-law-and-consent.md)).

Sources: [Customer.io on bots](https://customer.io/learn/lifecycle-marketing/bots-are-skewing-your-email-metrics). The
behavior of Mail Privacy Protection is widely described in the industry and was not checked against an Apple document
here.
