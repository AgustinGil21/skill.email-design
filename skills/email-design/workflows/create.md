# Workflow: create an email

> **Stop.** Is there a brand sheet (`EMAIL-BRAND.md`) and does `node scripts/brand-check.mjs EMAIL-BRAND.md` pass? If
> not, `workflows/brand.md` comes first: research, reader, questions, references. Without context of the project, also
> the evidence steps of `workflows/start.md`.

## 1. Frame

Fill in `templates/brief.md` (in writing if there is more than one person or email). Decisions that change everything:

- **Does it have to exist?** Maybe the product, a push notice or another existing email solves it.
- **Transactional or marketing.**
- **Who sends it, and who pays whom.** The email wears the brand of the sender, also when it speaks of a customer's
  account or organization. In plans, sponsorships and subscriptions, confirm what is contracted and with whom, and write
  about what the plan enables in the product.
- **What the person asks**, and what they need to be able to do without opening it.
- **What will happen after the click.** If the page is bad, say so: the email does not fix it.

If the request is badly framed, answer first with reasons and an alternative, and wait. For the rest, state the
assumption and go on.

## 2. Ask

You are a designer with a client. For a new sender, this is the round of `workflows/brand.md`, step 3: a single one for
both, not two. For a known sender, only what this email adds. Ask what changes the result and is not in the message, in
the project, in the sheet or in the brand's emails. One round, two to four questions, options with their consequence, your
recommendation first. With a tool for questions, use it.

| Open | Question | Options, as an example |
| --- | --- | --- |
| Character | How far do we go? | Sober and fast · With the brand's personality · A piece people show to others |
| Idea | Which of these? | Two or three ideas in one sentence, from their world |
| Parts | What must be there? | Logo, networks, app, support, legal texts |
| Material | What do you have? | Logo files, typeface, photographs, earlier emails |
| Preferences | How do you like your emails? | Alignment, buttons, place of the logo, tone, form of address: `workflows/brand.md`, step 3. Only if the sheet does not say it |
| Limit | What must not change, or what do you dislike? | |

- Everything decided, and a sender you know: do it. A new sender: confirm your reading and ask the two things with most
  risk, in one short message.
- "Surprise me": choose the look with character. Facts, reader and limits are still asked.
- Nobody to answer: write the questions, what you assumed, and go on.
- A quick test ("let us see how it works"): the same gate, in short. Then make a complete piece with an idea, not a skeleton, and finish by asking
  what they would change.
- **Wait for the answers.** Sending questions and an email in the same message is not asking.
- The answers go to the sheet and to `templates/brief.md`, and what they say wins over any pattern.

## 3. Pattern and references

Read the pattern of its kind in `knowledge/patterns/`. References: those of the sheet if they are
of this situation; if not, look for them (`workflows/reference.md`), and `knowledge/cases/reference-index.md`. Read the core list
of `knowledge/slop/README.md` now.

## 4. Inbox

Sender, subject and preheader before the body (`knowledge/12-inbox-presence.md`). If you cannot write a good subject,
the content is not clear yet.

## 5. Copy and data

All the text, in the product's language, with believable content, and the table of fields of
`knowledge/14-personalization-and-data.md`. Missing facts: `[data: …]`. Without designing yet.

## 6. Idea, parts and composition

- **Copy the constants of the sheet first**: logo, roles of color, type, button, voice, ending. Open the images of the
  last three emails of this sender and keep them in front. The idea is new; the sender is the same.
- With an existing system: use it and improve within it. With a brand but no system: its color, type, voice and
  objects are material for an idea of your own.
- Without it, or a campaign: `workflows/directions.md`.
- Write the register in one line, with its evidence (`knowledge/26-art-direction.md`, "Register"). Sober and playful are
  both designed; choosing by habit is the mistake.
- Write the idea in one sentence, choose the family (document, letter, poster, page, object, signal), and what
  dominates.
- Write six ideas and discard the first ones: they are everybody's. The idea has to be **seen**, not only explained in
  the report. If the drawing would be the same without it, it is not there.
- Decide the parts around the content, and where each one lives in the idea: `knowledge/27-the-complete-email.md`.
- Write the skeleton in one line and compare it with your last emails for other senders (`knowledge/slop/README.md`,
  "Your own patterns"). If it coincides, change it now, before building.
- **An object of the product** (order, ticket, event, plan) is copied from how it looks there, not invented:
  `knowledge/05-composition.md`, "Objects of the product".
- Alignment, buttons, logo and tone: those of "Preferences" in the sheet.
- Draw the order in boxes, with a width of 375 px first.
- Roles of color in light and dark; type with its fallback; steps of space. Values, before the code.

## 7. Build

Read `cards/code.md`. From the skeleton, row by row, from top to bottom. Inline first; at the end, `<style>`. If the
project uses a framework, use its components and inspect the output.

Run lint halfway, not only at the end: structural mistakes are cheap there.

## 8. Text part

`node scripts/plain-text.mjs email.html --out email.txt`; read it from start to end and correct by hand.

## 9. Look

```
node scripts/simulate.mjs email.html --shots --out email-previews
```

Open **every** image. Note what fails with location, before correcting. Also render with the minimum and maximum data.

If the sender has other emails, put this one next to them, at the same size:

```
node scripts/brand-check.mjs EMAIL-BRAND.md <folder of the emails of this sender>
```

## 10. Refine

`workflows/refine.md`. Required, also when it already looks good.

## 11. Deliver

Add the email to "Family" in the sheet, with its colors in `scenes` if it has its own. According to the report of
`cards/create.md`. Images, if they help. Ask what they would change, and offer the next
step: send a test, prepare the sending (`workflows/preflight.md`), do the next email of the family.
