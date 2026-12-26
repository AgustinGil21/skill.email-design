# Workflow: review one email, or all

Without editing files. Result: a report that can be acted on.

## A. One email

1. **Material.** The received `.eml` is the best; then the built HTML; then the source; then an image. Say what you
   had.
2. **First impression**, before the code: list, first screen, whole. Write literally what you understood in three
   seconds.
3. **Tools.**
   ```
   node scripts/email-lint.mjs email.html --type marketing --final
   node scripts/client-support.mjs --file email.html
   node scripts/email-size.mjs email.html
   node scripts/slop.mjs email.html --lang en
   node scripts/simulate.mjs email.html --shots --out email-previews
   node scripts/eml-check.mjs message.eml --type marketing
   ```
4. **By dimensions**

| Dimension | Question | File |
| --- | --- | --- |
| Purpose | Does it answer the reader's question? | `knowledge/patterns/README.md` |
| Inbox | Sender, subject, preheader | `knowledge/12-inbox-presence.md` |
| Copy | News, order, honesty | `knowledge/13-writing.md` |
| Composition | What dominates | `knowledge/05-composition.md` |
| Identity | Whose is it? | `knowledge/26-art-direction.md` |
| Rendering | Word, Gmail, without styles | `knowledge/clients/README.md` |
| Dark mode | Three behaviors | `knowledge/08-dark-mode.md` |
| Accessibility | Requirements | `knowledge/11-accessibility.md` |
| Data | Empty and extreme | `knowledge/14-personalization-and-data.md` |
| Security | Links, phishing | `knowledge/18-security-and-links.md` |
| Sending | Law, headers, weight | `knowledge/16-deliverability.md` |
| Slop | Core and area lists | `knowledge/slop/README.md` |

5. **Try to refute each finding.** Is it in the source? Does it affect somebody? Is it a decision with a reason? What
   does not resist, out.
6. **Write** with `templates/review-report.md`. Verdict first; three to ten findings; what must be kept.

Agents, for a complete review: `email-critic`, `email-client-engineer`, `email-dark-mode-specialist`,
`email-accessibility-auditor`, `email-deliverability-auditor`, in parallel. Join, remove duplicates, resolve
contradictions.

## B. All the emails of a product

1. **Inventory**: name, trigger, kind, volume, owner, last change. Also those of the ESP and those of other services
   (payments, support).
2. **Map of moments** of the person: what is missing (nobody warns of the renewal) and what is excessive (four on the
   same day).
3. **Render all**, and look at them together on one sheet: do they belong to the same sender?
4. **In depth**, the most sent, the most delicate (security, money) and the worst.
5. **Patterns**: a mistake in the common template is one finding, not thirty.
6. **Report**: verdict; table with the state of each; common findings; roadmap in three stages (days, weeks, later)
   with effort; what could not be seen.

Save as Markdown if they want to keep it: `design-reports/emails-YYYY-MM-DD.md`.
