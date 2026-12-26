# Workflow: a system for all the emails

When there are more than four or five emails, or several hands. Before: does the project have a system of its own?
Extend it.

## 1. Agree on the size

| Level | Includes | For |
| --- | --- | --- |
| **Base** | Roles, type, spacing, skeleton, header, footer | One team, few emails |
| **Components** (recommended) | Base, plus six to ten components, rules, fixtures, checks | Normal product |
| **Complete** | The former, plus editor for marketing, brands or languages, governance | Several teams |

Ask once, with recommendation. If nobody answers, components.

## 2. Inventory

`node scripts/email-scan.mjs <project>`; all rendered on one sheet; list of colors, fonts and buttons that really
exist (there are usually seven greys and four buttons). `EMAIL-BRAND.md` says which of them are the brand; without it,
`workflows/brand.md` first.

## 3. Foundations

Six roles of color in light and dark with their contrast; font stack and sizes; steps of space; radius; width; logo in
its versions (`knowledge/22-brand-in-email.md`). In one file of tokens that all templates read.

## 4. Two real emails before the components

One transactional and one marketing or relationship, complete and refined. Components are extracted from what works,
not imagined.

## 5. Components

Few, with parameters that say intention (`tone="quiet"`), not style (`color="#777"`). Each one with: use, not use,
data, what happens empty, images in light, dark and Outlook. Base: skeleton, header, heading, text, button, facts,
item, notice, footer.

## 6. Rules for whoever writes

Sender, subject, preheader, form of address, dates, amounts, when an email deserves to exist, who approves.

## 7. Protect

Fixtures, lint, weight and images in CI (`knowledge/24-tooling.md`); test in real clients each quarter; an owner.

## 8. Document

`templates/email-system.md`, next to the code. Then migrate by families (`workflows/redesign.md`).
