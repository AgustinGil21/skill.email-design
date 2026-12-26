# Card: review an email

The compact version of `workflows/review.md`. A review does not edit files unless asked.

## Sequence

1. **What and for whom**: kind, reader, moment, data. If there is a received `.eml`, start there.
2. **Look before reading the code**: in the list, first screen, whole. Note what you understood in three seconds.
3. **Run**: `email-lint`, `client-support --file`, `email-size`, `slop`, `simulate --shots`. With an `.eml`,
   `eml-check`.
4. **Judge** by its pattern, `knowledge/polish.md`, the slop files.
5. **Confirm each finding**: line, image or measure. What you cannot confirm is a question, not a finding.
6. **Order** by harm to the reader.
7. **Write** with `templates/review-report.md`.

## Severity

| | Means | Example |
| --- | --- | --- |
| **Blocker** | Do not send | Unresolved variable, false information, marketing without a way out, does not read in a main client |
| **High** | Fix before sending | News below the first screen, contrast 2.9:1, invisible button in Outlook |
| **Medium** | Soon | Preheader repeats the subject, two equal buttons |
| **Low** | Polish | Orphan word, uneven space |

## Look especially at

- Does the subject say the news? What does the preheader add?
- The largest thing, is it the answer?
- Without images, without styles, in Word, inverted: what is lost?
- Empty name, long name, zero, forty.
- Who answers, how to leave, is it honest?
- With the logo covered, whose is it?
- Next to the other emails of this sender, are they one family? With a sheet, `scripts/brand-check.mjs`.

## Non-negotiables

- Verdict first. Three to ten findings, not forty.
- Each one with evidence, consequence and fix.
- Say what works and must be kept.
- Do not present simulation as a client.
- A colored side stripe is always a finding.
- Do not invent results ("it will raise clicks 20%").

## Report

Verdict · findings by severity · what works · what was checked and what not · proposal of next step, in one sentence.
