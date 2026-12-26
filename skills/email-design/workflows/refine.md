# Workflow: refine

Required after building or changing an email. It turns "it is finished" into "it is good", with a limit: **two
rounds**. Without a limit, polishing never ends and starts to undo decisions.

## Size

| Change | Who looks |
| --- | --- |
| One line of text, one color | The scripts and one image. Without agents |
| One email | `email-visual-qa`, `email-client-engineer`, `email-critic`; and those that apply |
| Template used by many, launch, new system | All that apply, in parallel |

Those that apply: `email-family-reviewer` (the sender has other emails), `email-dark-mode-specialist` (there is own color), `email-accessibility-auditor` (new template),
`email-data-qa` (variables), `email-localization-reviewer` (languages), `email-deliverability-auditor` (is going to be
sent), `email-copywriter` (new copy).

Without subagents, take each role one after another, reading its file in `agents/`, and **write its findings before
fixing**: judging and correcting at the same time makes one defend what was done.

## Round 1

1. **Measure.**
   ```
   node scripts/brand-check.mjs EMAIL-BRAND.md <emails of this sender>
   node scripts/email-lint.mjs email.html --type transactional
   node scripts/client-support.mjs --file email.html
   node scripts/email-size.mjs email.html
   node scripts/slop.mjs email.html
   node scripts/simulate.mjs email.html --shots --out email-previews
   ```
2. **Look** at all the images with `knowledge/polish.md`.
3. **Collect** findings from the specialists: where, evidence, harm, fix.
4. **Decide** (`email-refiner`): join duplicates, discard those without evidence, resolve contradictions with the
   order of `knowledge/00-principles.md`. Three lists: **fix now**, **leave, with reason**, **ask the person**.
5. **Fix all in one batch**, without touching what nobody questioned. The idea agreed with the person is not reopened
   here.

## Round 2

1. Repeat measures and images. Compare before and after.
2. Check that each finding is closed and nothing new appeared.
3. One last small batch if there is something serious. **And stop.**

If after the second round there remains a blocker, it is a design problem, not one of finish: say it and return to
`workflows/create.md`, step 6.

## Questions of the last look

- What would I remove? What is missing: logo, support, networks, legal identity, air?
- Can the idea be seen, or only read in my report?
- Side by side with the other emails of **this** sender: one family? What breaks it? Is any one the same email again?
- Side by side with my last emails for other senders: same skeleton, same ending, same sentences?
- What will the reader remember tomorrow?
- Would I be proud of receiving it?
- What have I not seen?

## Record

In the report, in a short table: finding, who, what was done, or why it was left. And the level of verification
reached.
