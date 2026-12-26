# Informative notices: changes, maintenance, delays

**The reader's question**: "Does this change anything for me?" For outages and data breaches, see
[incident-notice](incident-notice.md); for prices, terms and closures,
[policy-and-price-change](policy-and-price-change.md).

## Decide first

- **Does it need an email?** If it matters only inside the product, tell it there. If they will not enter before it
  happens, email.
- **Only to whoever it affects.** A notice for everybody "in case" is noise.
- **Action or no action**: it goes in the first two lines. "There is nothing to do" is a complete answer.

## Anatomy

1. The change, with its day and hour: "On Sunday 17 January, from 2:00 to 4:00 (London time), you will not be able to
   export".
2. What it means for them, with their data.
3. What to do before, if anything.
4. What does **not** change, if they may worry.
5. Where to follow it; who to ask.

Example: `templates/emails/service-notice.html`.

## A change to something they have booked

Before and after, both visible, the new one first and larger. [Air
NZ](https://mobbin.com/screens/118195ff-27e2-4fab-8ec4-741446a6e310) does it in a sentence: "now leaves 10 minutes
later at 11:20 AM". [Singapore Airlines](https://mobbin.com/screens/0e6fc45b-8573-4803-bbc5-ca2f02d49ab6) shows
scheduled and estimated hours, and when it was updated. [American
Airlines](https://mobbin.com/screens/2ffba5ef-9b21-48ad-9396-44dafb52ee34) adds the cause and the new gate (its
colored side block is banned here).

Then the options with their cost and limit: accept (nothing to do), change, refund. If they have a legal right, name
it. When the delay is long, the way to a person goes above the options.

## Cancelled by you, today

The person is angry, in a hurry and perhaps already there. The question is "What do I do now?", then "How do I arrive?".

1. The fact, the cause in one sentence, the apology in one, and the solution that is **already booked**, with its hour.
2. What happens from now until it is solved, in order of time. It answers together what would be five sections: where
   to go, food, hotel, luggage, new hour.
3. "If it suits you, there is nothing to do". Then the other ways out, at the same level: change, money back, a person.
4. The right that covers it, by its name. **Read the rule in force**: much of what is published quotes repealed ones.
   In Argentina, Decree 809/2024 replaced Resolution 1532/98; weather and force majeure change what is owed.

Dates with weekday and number: "today" is read tomorrow. No promotion, no networks, no survey. If there is no solution
yet, say when the next message comes, and keep it.

## Alternatives

| | Cost |
| --- | --- |
| Letter in plain text | Without brand; good for one fact |
| Fact table (when, what, who) | Clear with several facts; excessive for one |
| Part of the newsletter | Will not be read by whoever is affected |

## Copy

- Subject: "No exports on Sunday from 2:00 to 4:00". "Your 11:10 flight now leaves at 11:20".
- Not "Important information", "We're making some changes", "Exciting updates ahead!" ([Luma's
  sample](https://mobbin.com/screens/40068601-a934-4afd-88c1-b3d2f9c202b6)), nor "to improve your experience"
  ([Microsoft Teams](https://mobbin.com/screens/39b42790-d672-4319-aa13-349131bb52c3)).
- [Resend's sample](https://mobbin.com/screens/4308ea5b-27ea-40e9-b5f9-eddfa4952a46) says "No action is required",
  which helps, and "minor UI enhancements", which does not.

## States

Announced, changed, starts, finished, cancelled. Write the last one only if somebody was waiting. Correction: a new
email with "Correction" at the front and the right fact, without a joke.

## Frequent mistakes

- Hour without a zone, or in the company's.
- "Some users": say which, or tell them that they are one of them.
- Using a mandatory notice to include a promotion: it may turn it into a commercial message
  ([17-law](../17-law-and-consent.md)).
- Three different explanations of how to unsubscribe in the same footer.

## How to know

Questions to support that the email already answered, people who arrive at the wrong hour, actions done in time.
