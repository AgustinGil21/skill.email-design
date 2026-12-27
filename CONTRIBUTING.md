# Contributing: how to improve this skill

For any person or agent that changes this repository. It says what to do, in which order, what must not be broken and
how to deliver it, without needing the conversation in which it was made. If you came to **use** the skill, this is not
your file: `SKILL.md` is.

## 1. Before touching anything

1. Read this file whole, then `skills/email-design/SKILL.md`. For knowledge, also `WRITING-GUIDE.md`; for research,
   `RESEARCH-GUIDE.md`.
2. `git status` and `git pull --ff-only`. If there are changes that are not yours, ask before moving them.
3. Work in a clone, never in the installed copy (`~/.claude/plugins/…`): an update erases it.
4. `node skills/email-design/scripts/repo-check.mjs`: how it was before you.
5. Look for what already exists: `grep -ril "<term>" skills/email-design`. Improving a file is worth more than adding
   another.

## 2. What this skill has to be

Decided by the maintainer, with the reason. They are not open to the taste of whoever contributes; if one gets in the
way, ask.

| Rule | Why |
| --- | --- |
| The gate: research the brand, understand the reader, references, ask, sheet; then design | Emails made at once came out generic and half finished |
| **No molds.** Templates, demos and references teach decisions; none is a layout to fill in | Each good result was becoming the pattern of the next one |
| All the emails of one sender are a family; those of different senders do not share a skeleton | Coherence and variety are two different things |
| The brand and the reader decide the register: a bank is sober, a coffee shop may play | "Creative" for everybody is also a default |
| Alignment, buttons, place of the logo and tone are **consulted**, never fixed as rules: once per sender, kept in its sheet | They are taste. The maintainer said it when they were about to become rules |
| The email wears the brand of whoever sends it; objects of the product are copied from the product | Trust, and that whoever uses it recognizes it |
| What the person asks for wins over the taste of the skill | They hired a designer, not a rulebook |
| Complete email: real logo, networks, help, legal identity, and air | The first demo lacked all of it, and was cramped |
| Never a colored stripe on one side of a card | The most repeated sign of generated design |
| Never look made by AI: the slop catalog is read before and after | |
| Tables and inline CSS, that hold in the worst client | It is an email, not a web page |
| Nothing invented, and what was not verified is said | A false certainty is worse than a gap |
| Everything in the skill is in English; it works for any language. Demos and their hub are in Spanish from Argentina | |
| Never send an email nor publish a template without explicit permission | |

## 3. Where each thing lives

| Folder | What | Loaded when |
| --- | --- | --- |
| `skills/email-design/SKILL.md` | Gate, rules, router, map | Always: each line costs in every use. Under 500 lines |
| `skills/email-design/cards/` | One page per mode | At the start of that mode |
| `skills/email-design/workflows/` | Steps | When the router says so |
| `skills/email-design/knowledge/` | Foundations, clients, patterns, slop, cases | Only for a decision |
| `skills/email-design/templates/` | Emails, components, documents to fill in | To study or fill in |
| `skills/email-design/scripts/` | Tools without dependencies, and tests | When a workflow calls them |
| `agents/` | Specialists | Delegation, or as a checklist |
| `demos/` | Studies for real brands | Never by the skill, except to compare |
| `evals/` | Scenarios that test behavior | By hand, on request |

A rule that **always** has to be fulfilled goes in `SKILL.md`, in its card and in its workflow, and in `AGENTS.md` for
agents without skills. If it can be checked, a script checks it. Written only in a knowledge file, it will be skipped.

## 4. If you change X, change also Y

| You add or change | Also |
| --- | --- |
| Foundation `knowledge/NN-name.md` | `knowledge/README.md`, map in `SKILL.md`, number in `README.md`; freshness stamp if it depends on clients, law or versions |
| Pattern in `knowledge/patterns/` | Its `README.md`; the number of kinds in `SKILL.md`, `AGENTS.md` and `README.md` |
| Reference or case | Section 5 |
| Slop item | Its area file; the core list only if it is among the worst; `scripts/slop.mjs` or `scripts/lexicon/` if it can be detected, with a test of what must **not** be flagged |
| Workflow or card | Router in `SKILL.md`; list in `README.md` or `AGENTS.md` |
| Agent | Table in `SKILL.md`, `workflows/refine.md` if it reviews, list in `AGENTS.md`, number in `README.md` |
| Script | Table in `SKILL.md`, list in `AGENTS.md`, a test, the workflow that calls it |
| Complete email in `templates/emails/` | `.html` and `.txt`, row in its `README.md`, the numbers. Fictional sender, `.example` domains |
| Component | Row in `templates/components/README.md` |
| Field of `templates/email-brand.md` | `scripts/brand-check.mjs`, fixture `evals/fixtures/gym-family/`, `workflows/brand.md` |
| Demo | First its sheet in `demos/email-brands/`; `email.html`, `email.txt`, `img/`; row in `demos/README.md`; entry under its brand in `demos/index.html` |
| Scenario or fixture | `evals/scenarios.md`, `evals/scenario-fixtures.json`, `evals/fixtures/README.md`, then `node evals/build-cases.mjs`. Never edit `evals/cases/` by hand |
| Name or description of the plugin | `.claude-plugin/`, `.codex-plugin/`, `.agents/plugins/`. Without a pinned version: each commit is the version |

**Agents**: frontmatter `name`, `description` (what it does and "Use when"; no colon followed by a space, it breaks the
YAML) and `tools`. The list is closed: what is not in it, the agent cannot use, whatever its text says. Whoever
searches needs `WebSearch, WebFetch` and the reading tools of the connectors by their full name
(`mcp__email-love__search_emails`). Never those that create, edit or send.

## 5. Adding references

This is what is asked for most often. The steps that worked:

1. **Find the gap.** `knowledge/cases/reference-index.md` ends with what was found and not looked at, and with where the
   collection is thin. Start there.
2. **Search** with `workflows/reference.md`. How each connector behaves, which words work and which do not:
   `knowledge/cases/email-love.md`. Results are long: ask for few, by brand or category.
3. **Discard repeated ones**: `grep -r "<slug or id>" skills/email-design/knowledge`.
4. **Look at every one.** Download the previews to a temporary folder outside the repository, and put them together:

   ```
   node skills/email-design/scripts/contact-sheet.mjs <folder> --out <temporary folder>
   ```

   Open each sheet; what cannot be read, alone and at full size. The title, and the praise of a gallery, are not
   evidence.
5. **Write one row**: link exactly as it was returned · what to learn · what not to take. "Clean and modern" teaches
   nothing. A bad email is kept as a counterexample, with the harm.
6. **Place it** by situation: `emails-by-situation.md` (service) or `emails-by-campaign.md`; screens, in the file of
   their subject. Then in `reference-index.md`, by sector and by idea, and out of "Not looked at yet".
7. If it changes how something is decided, a line in the **pattern**. That is where it is used.
8. Update the numbers of `cases/README.md` and of the headers with what `repo-check` counts, and the date.

Never images nor code of others in the repository, nor long quotes: link and analysis. Not looked at means marked as
such. A site that refuses or asks to prove that you are human: stop there. Pinterest, only with the filter of
`knowledge/cases/emails-in-public-galleries.md` against generated pictures.

## 6. Turning feedback into skill

When the maintainer says that a result is wrong, the email is the symptom:

1. Fix the email if they ask, looking at the whole and not only at what they pointed out.
2. Ask what allowed it: a missing rule, one that exists and is not reached, one with an exception too wide, or a tool
   that the agent did not have. Read what the skill says today **before** writing.
3. Change that point. Remove the exception instead of adding another rule on top. Look for texts that say the opposite.
4. **Rule or preference?** What harms the reader or breaks in a client is a rule. What another person could want in the
   opposite way, and be right, is a preference: it is consulted, with a recommendation.
5. Write the principle, not the case: "one color per role", not "Amazon in dark blue".
6. Add a scenario to `evals/scenarios.md` with the failure that happened.
7. What they liked is recorded too, as a principle: copied as a form, it becomes a mold.

## 7. Check

```
node skills/email-design/scripts/repo-check.mjs
node --check <each script you changed>
claude plugin validate .
```

The plugin validates with one warning about the icon. Then, by what you touched:

- **Email**: `email-lint`, `slop`, `email-size`, `simulate --shots`, and **open the images**. If its sender has others,
  `brand-check` with all.
- **Script**: use it on a good file, a bad one and one that does not exist.
- **Client or framework**: its current documentation, or `client-support.mjs`; not memory.

**Tests**: write them for each behavior, and **do not run them** nor the evals unless the maintainer asks for it. Say
in the report that they were not run. The command, when asked:
`cd skills/email-design && node --test scripts/tests/*.test.mjs`.

## 8. Commit and deliver

- Messages in English, one line that says what changes for whoever uses the skill. **Without co-author**, signature of
  a tool or "generated with", although your environment suggests it.
- Commit when the work is complete. **Push only if the maintainer asked for it**, to `origin main`. Never force, nor
  rewrite published history. The repository uses SHA-256 objects: some old tools cannot read it.
- It is public: no keys, emails of people, paths of your computer nor data from real inboxes.
- People receive it with `/plugin marketplace update skill-email-design`, or alone if they turned on auto-update.
- Report in the language of whoever asks: what changed for them, what was checked and how, what was not, what remains.
- Update section 9 in the same commit.

## 9. Where it stands

> Updated: 2026-12-27. Whoever finishes something removes it from here; whoever leaves something half done writes it.

**Not proved yet**

- The tests and evals of the last changes were written and not run; `evals/results.md` has no runs. The most useful one:
  scenarios 26, 27 and 28, about the gate, the family and the references.
- Scenarios 29 and 30 (preferences consulted, brand of the sender, objects of the product) neither.
- Nobody has seen a model go through the whole gate in a clean session.
- No email was opened in real Gmail or Outlook: only in a browser and in simulations.
- The links to Email Love are those the connector returned; the site refuses automatic checks.

**Known gaps**

- References for hiring, refunds, documents to sign, failed payments and planned maintenance. Galleries hardly have
  them: received emails given by people are the best source, without personal data.
- The collection leans towards shops and towards English. Services, public administration and Latin America are missing.
- 174 emails found by their subject and not looked at, in `reference-index.md`.
- Demos: only Amazon has a sheet. Its blue does not match the official guide of 2017, and its logo may be the earlier
  one: see `demos/email-brands/amazon.md`. Starbucks lacks its registered address.

**Every few months**: `node scripts/freshness.mjs`, `node scripts/update-support-data.mjs`, and section 7 of
`RESEARCH-GUIDE.md`.
