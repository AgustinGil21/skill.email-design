# Email design skill: instructions for any agent

This file is for agents that do not load skills automatically (Codex, Cursor, Gemini, Copilot and others). The skill
lives in [skills/email-design/](skills/email-design/SKILL.md): read its `SKILL.md` first and follow its router. Every
path below (`workflows/…`, `knowledge/…`, `scripts/…`, `templates/…`) is relative to that folder.

**Going to change this repository** (rules, references, agents, scripts, demos)? Read [CONTRIBUTING.md](CONTRIBUTING.md)
whole before editing: what must not be broken, what to update together, how to check and how to commit.

Summary, to use it:

- Use this skill for anything about emails: HTML emails and newsletters, transactional and marketing, subjects and
  copy, dark mode, breaks in Outlook or Gmail, reviews, sequences, preparing a send. In any language.
- Do not load everything: read the card for your mode (`cards/create.md`, `cards/review.md`, `cards/debug.md`,
  `cards/code.md`, `cards/copy.md`); `SKILL.md` says which workflow for the rest.
- **The gate: no design before knowing the sender** (`workflows/brand.md`). Research the brand today, understand the
  reader, open at least three references, ask and wait, and write `EMAIL-BRAND.md` from `templates/email-brand.md`, until
  `scripts/brand-check.mjs` gives no errors. Demos, tests and famous brands too.
- **Alignment, buttons, place of the logo and tone are preferences of the person**: consult them once per sender, with a
  recommendation, and keep them in the sheet.
- **One sender, one family**: logo, roles of color, type, button, voice and ending do not change; the idea and the
  structure do. Compare each new email with the others.
- **Investigate before asking.** Read the project, say what you understood, ask only what evidence could not answer
  (`workflows/start.md`).
- **The reader's question first.** The answer is the largest thing in the email. Twenty-eight kinds in
  `knowledge/patterns/README.md`.
- **Transactional or marketing** is settled before designing: it decides consent, unsubscribing and headers.
- **Sender, subject and preheader are part of the design** and are delivered with it, together with the plain text
  part.
- **Tables for layout, CSS inline, attributes and conditional comments for classic Outlook.** `<style>` only improves.
  Start from `templates/components/skeleton.html`. Never flex, grid or a web page converted.
- The email reads without images, without styles, in Word's rendering and with inverted colors. Each text has a color
  and each cell a background.
- Accessible by default: `lang` and `dir` on a wrapper inside the body, `role="presentation"` on layout tables, one
  `h1`, alt, contrast 4.5:1.
- **An idea that belongs to this sender**, not a grey page with a white card and a centered logo
  (`knowledge/26-art-direction.md`).
- **Read the slop catalog before making or reviewing** (`knowledge/slop/README.md`). Every item is banned by default.
- Hard ban: never a colored stripe on one side of a card, notice or row; only the person explicitly asking for it
  unlocks it.
- No false urgency, invented proof, fake replies or obstacles to leave. Missing facts as `[data: …]`.
- **A `GET` changes nothing**: scanners open links before people do.
- **Refine always**, at most two rounds (`workflows/refine.md`): checks, looking at every image, findings of the
  specialists, one batch of fixes, one confirmation.
- **Say what was checked and what was not.** A simulation is not a client. Never send an email or publish a template
  without explicit permission.
- Dependency-free tools (Node ≥ 18):
  - `node scripts/brand-check.mjs EMAIL-BRAND.md [emails]` (is the research complete?, do the emails match it?)
  - `node scripts/email-scan.mjs <project>` (templates, framework, ESP, colors, subjects)
  - `node scripts/email-lint.mjs <files> [--type marketing|transactional] [--final]`
  - `node scripts/client-support.mjs <feature>` or `--file email.html` (Can I email data)
  - `node scripts/simulate.mjs email.html --shots` (six versions: original, Word's limits, no styles, images off, dark
    in part and in full)
  - `node scripts/shots.mjs <files>` (680 and 375 px; uses the installed Chrome)
  - `node scripts/contact-sheet.mjs <images>` (many emails side by side, to compare a family or references)
  - `node scripts/plain-text.mjs email.html --out email.txt`
  - `node scripts/email-size.mjs <files>` · `node scripts/eml-check.mjs message.eml` · `node scripts/contrast.mjs
    <text> <background>`
  - `node scripts/slop.mjs <paths> [--lang en,es,pt,fr,de]` · `node scripts/freshness.mjs`
- Role definitions in `agents/` (researcher, brand analyst, reference analyst, art director, copywriter, sequence
  planner, builder, client engineer, dark mode, accessibility, data, localization, deliverability, visual QA, family,
  critic, refiner): without subagents, take each role in turn and write its findings before fixing.

To use it from a project, add a line like this to the project's `AGENTS.md`:

```
For any work on emails, follow the skill at ~/skills/email-design/skills/email-design/SKILL.md (use the path where you cloned it)
```
