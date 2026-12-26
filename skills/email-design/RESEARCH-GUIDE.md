# Research guide

## 1. A question

"How is a delay announced before the promised date?" and not "shipping emails". Write what you know, what you believe
and what decision will change.

## 2. Technical sources

| What | Where | Care |
| --- | --- | --- |
| Support of HTML and CSS | `scripts/client-support.mjs`, then [Can I email](https://www.caniemail.com/) | Date of each test |
| Bugs | [email-bugs](https://github.com/hteumeuleu/email-bugs/issues) | Open does not mean current |
| Rules for senders | Google, Yahoo, Microsoft: their help pages | They change; copy the date |
| Outlook | Microsoft Learn; specialists for the quirks | Classic is not new |
| Standards | RFC, WCAG, W3C | The text, not a summary |
| Law | The regulator; then counsel | By country |
| Frameworks | Current documentation by version | Not memory |

Order of trust: own test in the client, official document, test by a specialist with a date, article by a vendor,
somebody's memory. Articles copied from each other count as one.

Contradictions are written down, not averaged.

## 3. Real emails

1. **Received**, with their code: subscribe a test address, buy, forget the password, cancel. Without data of other
   people.
2. **Galleries and Mobbin**: search by moment ("failed payment email", "check your email"), by object ("receipt",
   "email inbox list") and by tool ("email template editor"). On phone and web. Ten to twenty per question, several
   sectors, and two failures at least.
3. The screens around it: what announces the email and what it opens.

For each one: product, link as returned, what it is (received, preview, screen), what it answers first, what fails.
Look at the image; the title of a result is not evidence.

## 4. Why did they do it so?

Order, what is large, what they left out, whom they protect. Compare three that solved the same thing in different
ways and write the cost of each one. A big brand can be wrong.

## 5. Own test

The best contribution to this skill: a minimal email, sent to real clients, with an image and a date. Structure:
hypothesis, ten lines of HTML, clients and versions, result, what changes in the knowledge.

## 6. Turn it into knowledge

Rule of decision, not anecdote. Look for where it belongs before creating a file. Update `knowledge/sources.md`: what
was read, what was not.

## 7. Maintenance

Each quarter: `node scripts/freshness.mjs`; `node scripts/update-support-data.mjs` and read the differences; the news
of Outlook, Gmail and Apple Mail; the links of `knowledge/sources.md`. If something changed, the date of the file
changes; if not opened again, no.
