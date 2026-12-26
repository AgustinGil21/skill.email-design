# Workflow: start in a project

For the first email task in a project, or open help ("look at our emails"). The aim is to be useful from evidence, not
to hand over a questionnaire.

## 1. Look

```
node scripts/email-scan.mjs <project>
```

Then read, in this order: `EMAIL-BRAND.md`, `EMAIL-CONTEXT.md`, `DESIGN-CONTEXT.md`, `PRODUCT.md`, `DESIGN.md`, README; the email
templates and where they are sent from; the product's texts and tokens; translations.

| Find out | Where |
| --- | --- |
| What the product is, for whom, what is at stake | README, home page, texts of the interface |
| What is sent, when, by which system | Calls to the ESP, queues, webhooks, templates |
| How they are built | Framework, partials, inliner, text part |
| Identity | Tokens, CSS, logo, emails already sent |
| Voice and form of address | Interface texts, translations |
| Languages | Locale files |
| Consent and way out | Preferences, headers, footer |

With subagents, and more than about thirty relevant files, `email-researcher` and `email-brand-analyst` in parallel.

## 2. Render what exists

Build two or three real emails and pass them through `scripts/simulate.mjs --shots`. Opinion without images is
guesswork.

## 3. Answer: "What I understood"

With a level of confidence for each: product · readers and moments · emails today (table) · brand in them · how they
are built · clients and languages. Then the **three** most important problems seen, with evidence.

## 4. Ask only what is missing

Two to four questions, with options and a default value. Typical: which clients weigh (do you have data?), who edits
the templates, is there anything that cannot change, what goes wrong today.

If something can be assumed without much risk, assume it, say so, and go on.

## 5. Offer the way

| | What they receive |
| --- | --- |
| **Report** (`workflows/review.md`) | Findings by priority, without touching anything |
| **Fix the worst** | One email, complete, as a model |
| **Directions** (`workflows/directions.md`) | Two or three looks with the same content |
| **System** (`workflows/system.md`) | Components and rules for all |

Recommend one with a reason. Normally: fix the most sent email first, then extract the system from it.

## 6. Save what was learned

- Before designing anything, the sender's sheet: `workflows/brand.md`. What you learned here fills half of it.
- Offer to save `EMAIL-CONTEXT.md` with `templates/email-context.md`: how the emails are built and sent.

Both without personal data or keys.
