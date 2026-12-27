# Lifecycle and sequences

## Before "a sequence of five emails"

Ask what the person needs to do that they are not doing, why, and if an email can help. Many sequences exist to fill
days. The best sequence is the shortest one that works, and it stops by itself.

## Map

| Moment | Useful email | The mistake |
| --- | --- | --- |
| Sign-up | Verification, then a welcome that starts the first real task | Feature tour, three emails in one day |
| First use | Help with the next step, based on what they did | Same calendar for everyone |
| Habit | Digest that saves a visit | "You have not logged in" |
| Buying | Receipt, delivery, how to use it | Asking for a review before it arrives |
| Problem | Failed payment, incident | Alarm, or silence |
| Renewal | Notice with date, amount and way out | Discovering it on the card statement |
| Leaving | Confirmation, what happens with their data, how to return | Three guilt emails |
| Silence | One question: do you want to continue? | Discounts that rise each week |

## Rules of a sequence

1. **Starts from an event, not a date**, when possible.
2. **Has exit conditions**, checked at the time of sending: goal met, unsubscribed, complaint open, purchase
   cancelled.
3. **Each email has its own job.** If number three only says "we remind you of number two", remove one.
4. **Priority between sequences**: security, transaction, service, relationship, marketing. A person with a failed
   payment does not receive an offer the same day.
5. **Frequency limit** for the set, not for each sequence.
6. **Hours**: the person's zone, waking hours. Transactional always immediately.
7. **Spacing grows**: day 0, 2, 6, 14, rather than daily.

## Examples to compare

- [Churnkey's dunning](https://mobbin.com/screens/4aa47ae7-2e19-4966-a7cc-26e02cbf4b98): days 0, 3, 7, 15, tone rising
  step by step.
- [SavvyCal's workflow](https://mobbin.com/screens/eb8701f9-5248-45dd-9316-d4ec7f263c75): a "Reminder" set for ten
  minutes after the event ends. The builder allows it, so the person who plans has to catch it.

## Dunning, as a model

| When | Says | Tone |
| --- | --- | --- |
| Before (card about to expire) | Which card, date, how to change it | Service |
| Failure | Amount, when we retry, that nothing changes yet | Calm |
| Second failure | Same, plus the date when something will change | Direct |
| Before the consequence | What exactly stops, what is kept, for how long | Clear |
| After | How to return, what is waiting for you | Without reproach |

## Other channels

Email is slow, permanent and searchable. For seconds, SMS or push; for what the person must do now inside the product,
the interface. Do not say the same in three channels at once: choose, and use the second only if the first did not
work.

Document with `templates/sequence-plan.md`: one row per email, with what stops it.

## One email for each state

About to expire, grace period, suspended, limit exceeded: each notice of a process is its own email, not a generic one with
another text. In each state the question, what dominates, the consequence and the action are different.

| State | The reader asks | Dominates |
| --- | --- | --- |
| About to expire | Until when? | The date |
| Grace | What still works, and until when? | What works, and the last day |
| Suspended | What did I lose, and how do I recover it? | The way back, and that the data is kept, if it is true |
| Limit exceeded | What stopped? | The figure against the limit |

They share the constants of the sender. A template with five conditions inside is five emails that nobody has looked at.
