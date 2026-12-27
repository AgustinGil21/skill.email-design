# Card: create or redesign an email

The compact version of `workflows/create.md`.

## Sequence

0. **Gate.** `EMAIL-BRAND.md` exists and `scripts/brand-check.mjs` gives no errors. If not, `workflows/brand.md`:
   research the brand today, understand the reader, open three references, ask and wait, write the sheet. Also for
   demos, tests and famous brands. **No HTML before it.**
1. **Context.** The sheet, `EMAIL-CONTEXT.md`, or the evidence step of `workflows/start.md`. Who receives it, what
   happened just before, what they fear.
2. **Kind.** Transactional or marketing. Read its pattern (`knowledge/patterns/README.md`).
3. **Ask, and wait.** Two to four questions with options and a recommendation; always for a new sender, for a known one
   only what this email adds (`workflows/create.md`, step 2). Skip what is already answered. **Alignment, buttons,
   place of the logo and tone are consulted**, once per sender: they are preferences, not rules.
4. **One sentence.** "After reading this they know ___ and do ___." Two "ands": two emails.
5. **Slop core list** (`knowledge/slop/README.md`).
6. **Inbox first.** Sender, three subjects, three preheaders, a recommendation.
7. **Copy** complete, with real data and with the empty cases.
8. **Register, then idea.** Brand, reader, moment and cost of a misunderstanding say how sober or playful it is
   (`knowledge/26-art-direction.md`). Idea: one sentence from the sender's world, turned into the drawing. Open look: two or three directions
   (`workflows/directions.md`). Constants from the sheet; the idea is new.
9. **Parts.** Logo, support, networks, links, legal identity: what has to be there, and where each lives in this idea
   (`knowledge/27-the-complete-email.md`). Skeleton in one line, different from your last emails for other senders.
10. **Build** from `templates/components/skeleton.html`; read `cards/code.md`.
11. **Plain text**: `scripts/plain-text.mjs`, then read and fix.
12. **Look**: `scripts/simulate.mjs --shots`. Open every image. Next to the other emails of the sender:
    `scripts/brand-check.mjs EMAIL-BRAND.md <folder>` and the images side by side.
13. **Refine**: `workflows/refine.md`, required.
14. **Report**, and ask what they would change.

## Defaults

What the person asks for wins, except where it deceives, cannot be read or breaks.

- The answer to the reader's question is the largest thing.
- Tables, inline CSS, ghost table for Outlook, padding on cells.
- It reads without `<style>` and without images.
- Each text has a color and each cell a background; dark version by roles.
- `lang` and `dir` on the wrapper, `role="presentation"`, one `h1`, alt, 4.5:1.
- One main action, that says what happens. 44 px high.
- Marketing: visible unsubscribe, sender's identity, one-click headers. Transactional: without promotion.
- Nothing invented: `[data: …]`.
- **Never a colored stripe on one side of a card, notice or row**, unless explicitly asked for.

## Decide, don't decorate

For each decision (structure, type, color, picture or none), the alternative and what it costs. If two are reasonable
and change the work, show both.

## Open a file only when

| You need to decide | Open |
| --- | --- |
| What dominates and how space works | `knowledge/05-composition.md` |
| Font, sizes | `knowledge/06-typography.md` |
| Colors, dark mode | `knowledge/07-color.md` · `knowledge/08-dark-mode.md` |
| Whether a picture is needed | `knowledge/09-images.md` |
| Kind of button | `knowledge/10-buttons-and-links.md` |
| Consent, law | `knowledge/17-law-and-consent.md` |
| Languages | `knowledge/15-localization-and-rtl.md` |

## Report

What was researched and what could not be found · answers and assumptions · how it fits with the other emails of the
sender · files · sender, subject, preheader · the idea and what was discarded · assumptions and `[data: …]` pending · variables
and what happens when empty · findings of the refinement and what was kept, with reason · level of verification · what
to test before sending, in which clients.
