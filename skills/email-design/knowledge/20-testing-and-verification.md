# Testing and verification

A browser shows one of a dozen results. This file says what each check can prove, so that a report never claims more
than what was seen.

## Levels

| Level | What it proves | What it does not |
| --- | --- | --- |
| 1. **Static** (`email-lint`, `client-support`, `slop`) | No known mistakes in the code | That it looks good, or right |
| 2. **Browser** (`shots.mjs`, 680 and 375 px) | Composition, copy, wrapping, overflow | Any client |
| 3. **Simulated** (`simulate.mjs`) | It survives without styles, without images, with Word's limits, with colors changed | The exact drawing of Outlook or Gmail |
| 4. **Rendering service** (Litmus, Email on Acid and others) | Screenshots of real clients | Interaction, screen readers, your account's data |
| 5. **Received** in real clients | The truth for that client, version and account | The others |
| 6. **In production** | What real people do | Why |

Always report the level reached: "Checked at levels 1 to 3. Not seen in real Outlook or Gmail."

## The order

```
node scripts/email-lint.mjs email.html --type transactional
node scripts/client-support.mjs --file email.html
node scripts/email-size.mjs email.html
node scripts/simulate.mjs email.html --shots --out email-previews
node scripts/slop.mjs email.html --lang en
node scripts/plain-text.mjs email.html --out email.txt
```

Then **look** at the images, one by one, on phone and computer. Ask of each: what does it say in three seconds? What
looks wrong? Compare with the list in [polish](polish.md). Checking that the file exists is not looking.

## Choose the matrix from data

Which clients matter depends on the audience: for a B2B tool, classic Outlook may be half; for a consumer app, Apple
and Gmail are almost everything. Public statistics overcount Apple, because its privacy proxy opens emails that nobody
has read. With no data, use `templates/test-matrix.md`.

## Test with data

At least: typical, minimum, maximum, one per locale ([14-personalization](14-personalization-and-data.md)). Automate
the render of all cases and compare images; keep the expected HTML in a snapshot only if somebody reads the
differences.

## Test the message, not only the drawing

- Received source: open it (`Show original` in Gmail), save it as `.eml`, run `node scripts/eml-check.mjs
  message.eml`.
- Subject and preheader in the list of a real phone, in light and dark.
- Every link, from the email received, with tracking on, signed out, on a phone with the app and without it.
- Unsubscribe from the native button and from the footer; then verify that the next campaign does not arrive.
- Reply: does someone receive it?
- Forward once from Outlook and once from Gmail.
- Screen reader: from start to end at least once per template.

## The plain text part

It is a version, for text clients, watches, some assistants and screen-reader users who prefer it. `plain-text.mjs`
makes a draft: read it aloud and fix it. It has the news first, the links with words before the address, lists with
dashes, the same way out, and no table remains.

## Regressions

Clients change without notice. Repeat levels 4 and 5 for the main templates every quarter and when somebody reports a
break. Keep a dated screenshot of the good state: without it, nobody can say what changed.

## When it cannot be checked

Say it, and say what risk remains and how to close it: "The VML background was not seen in classic Outlook. If it
fails, a teal block appears with the same text; send yourself a test before the campaign."
