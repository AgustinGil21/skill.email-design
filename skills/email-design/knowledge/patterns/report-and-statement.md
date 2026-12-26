# Scheduled reports, statements and meeting recaps

**The reader's question**: "Is everything normal, and if not, where do I look?" It arrives by the calendar, not
because something happened: it has to earn its place each time.

## Decide first

- **Who asked for it?** If somebody else scheduled it, say who.
  [Trello](https://mobbin.com/screens/a77b9b92-fccc-4c65-a324-4a0f95238311)'s board report names that person, its time
  zone, and how to leave or block it.
- **What happens in an empty period?** Do not send, or send one line if silence would be read as a failure.
  [Hotjar](https://mobbin.com/screens/dc36e8f4-00bd-4340-8199-5de2984a6f02) only sends if there was activity in the
  last seven days.
- **By calendar or by change?** [Plausible](https://mobbin.com/screens/31e12d98-c351-4f0b-b5eb-6a2677762dde) separates
  weekly, monthly, sudden rise and sudden fall. An alert with a threshold beats a report for things that have to be
  noticed.

| Format | Good when | Costs |
| --- | --- | --- |
| The figures in the email | Few, and they change decisions | Private data travels in the message |
| A headline and a link | Money, health, staff | One more step; needs a sign-in that returns to the place |
| PDF attached | Accounting, archive | Weight, blocked by some companies, hard on a phone |

## Anatomy of a report

1. Period, with its days: "7 to 13 December".
2. **The reading**, in one sentence: "Bookings went up a little; cancellations are the thing to look at".
3. One to four figures, each with its comparison and unit.
4. What stands out, with a link to its detail.
5. Who set it up, how to change the frequency, how to leave.

Example: `templates/emails/weekly-report.html`.

## A statement

"Your December statement is ready", with account by its last digits, period, closing balance only if the person chose
to see it by email, how to open it, and until when it will be available.
[Zip](https://mobbin.com/screens/fbd2b49d-17d8-4723-bb72-9ed364b3fc26) shows the order people expect: previous
balance, payments, fees, new balance. If it needs a payment, it is an [invoice](invoice-and-failed-payment.md).

## The recap of a meeting

1. Decisions. 2. **Actions by person**, with date. 3. Link to the notes.
   [Calendly](https://mobbin.com/screens/bbe5c27b-f2ce-4f5f-b950-2ae16a9933ef) groups actions by person;
   [Sana](https://mobbin.com/screens/4e6e5103-7f94-48b7-8451-bc2ab4657ee1) uses a table of task, owner and deadline,
   which on a phone works better as rows of two lines.

If it was written by a machine, say it, and let the organizer read it before it goes to everybody.
[Zoom](https://mobbin.com/screens/22f5c268-8140-4acb-a648-3342d5a0747c) says that there was not enough to extract next
steps; [Manus](https://mobbin.com/screens/bc6560ae-1760-4f43-91b3-df76a61939de) turns an empty recording into a
complete report. The first is honest; the second should not be sent.

## The year in review

- A figure that says something about the person or the group: "34% of you travelled solo"
  ([Exodus](https://emaillove.com/email-inspiration-from-exodus-adventure-travels-34)). One per field, and how it was
  worked out.
- **Decide what is sent to whoever has little.** [Loom](https://emaillove.com/loom-review-email-design) celebrates "1
  meeting" and "0 videos". Under a minimum: another message, or none.
- The form comes from the subject: digits made of dogs
  ([Embark](https://emaillove.com/email-inspiration-from-embark-107)), side A and side B
  ([Seatrees](https://emaillove.com/email-inspiration-from-seatrees-11)). Not the look of a music app.
- A letter is also an answer: [Granola](https://emaillove.com/email-inspiration-from-granola).
- It is marketing: with a way out. Nothing intimate, and no figure that somebody would not want on a shared screen.

## Data

- Division by zero: from 0 to 5 is not "+∞%". Write "5, none last week".
- Small numbers without percentages: "from 2 to 3", not "+50%".
- Closed period in the reader's zone; late data declared ("Sunday is still incomplete").
- Who can see what: [Salesforce](https://mobbin.com/screens/ead364fd-706e-47a6-93cd-49e63c449281) warns that
  recipients see the data of the person who runs the report.
- Charts as cells or as an image with its text ([09-images](../09-images.md)).

## Copy

- Subject: "Cancellations doubled: your week at Ostra, 7 to 13 December". Not "Your weekly report is here!".
- Neutral with bad figures: no confetti, no blame.

## Frequent mistakes

- Twelve figures without a reading.
- Green and red as the only sign, or green for an increase in costs.
- Different from what the product shows, because it was calculated at another hour.
- No sign of who scheduled it, so people mark it as spam.

Statements seen: Kraken [names the month](https://emaillove.com/email-inspiration-from-kraken-16) in one and [not in the other](https://emaillove.com/email-inspiration-from-kraken-17). The month and the account
cost nothing in privacy and tell which one it is.

## How to know

Clicks towards the detail, people who leave it, decisions that mention it, and what happens if it stops one month.
