# Workflow: create an email

> Without context, first the evidence steps of `workflows/start.md`.

## 1. Frame

Fill in `templates/brief.md` (in writing if there is more than one person or email). Decisions that change everything:

- **Does it have to exist?** Maybe the product, a push notice or another existing email solves it.
- **Transactional or marketing.**
- **What the person asks**, and what they need to be able to do without opening it.
- **What will happen after the click.** If the page is bad, say so: the email does not fix it.

If the request is badly framed, answer first with reasons and an alternative, and wait. For the rest, state the
assumption and go on.

## 2. Pattern and references

Read the pattern of its kind in `knowledge/patterns/`. For an unfamiliar kind or a new look, two or three references
from `knowledge/cases/` or `workflows/reference.md`. Read the core list of `knowledge/slop/README.md` now.

## 3. Inbox

Sender, subject and preheader before the body (`knowledge/12-inbox-presence.md`). If you cannot write a good subject,
the content is not clear yet.

## 4. Copy and data

All the text, in the product's language, with believable content, and the table of fields of
`knowledge/14-personalization-and-data.md`. Missing facts: `[data: …]`. Without designing yet.

## 5. Idea and composition

- With an existing system or brand: use it. Improve within it.
- Without it, or a campaign: `workflows/directions.md`.
- Write the idea in one sentence, choose the family (document, letter, poster, page, object, signal), and what
  dominates.
- Draw the order in boxes, with a width of 375 px first.
- Roles of color in light and dark; type with its fallback; steps of space. Values, before the code.

## 6. Build

Read `cards/code.md`. From the skeleton, row by row, from top to bottom. Inline first; at the end, `<style>`. If the
project uses a framework, use its components and inspect the output.

Run lint halfway, not only at the end: structural mistakes are cheap there.

## 7. Text part

`node scripts/plain-text.mjs email.html --out email.txt`; read it from start to end and correct by hand.

## 8. Look

```
node scripts/simulate.mjs email.html --shots --out email-previews
```

Open **every** image. Note what fails with location, before correcting. Also render with the minimum and maximum data.

## 9. Refine

`workflows/refine.md`. Required, also when it already looks good.

## 10. Deliver

According to the report of `cards/create.md`. Images, if they help. Offer the next step: send a test, prepare the
sending (`workflows/preflight.md`), do the next email of the family.
