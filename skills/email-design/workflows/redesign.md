# Workflow: redesign or migrate

## 1. What it has today

- The brand sheet, or write it now from what exists (`workflows/brand.md`).
- Images of the current one in all the simulations, and dated: they are the "before".
- Data if there are: clicks, tickets, complaints. Not openings.
- What people recognize, what they use, which texts are legal.
- Who depends on it: automations, other languages, tools that read the email.

## 2. Is a redesign needed?

| Situation | Proposal |
| --- | --- |
| Correct look, bad code | New code, same look |
| Bad order, correct identity | Reorganize and rewrite |
| Correct each one, different among them | System (`workflows/system.md`) |
| Old identity | Directions (`workflows/directions.md`) |
| Nobody reads it | Perhaps remove it |

Say it before starting. "More modern" is not a problem: look for which one is behind.

## 3. Decide what stays

Three lists: **is kept** (and why), **changes**, **goes away**. The reader has to recognize the sender in the first
new one.

## 4. Change in steps

1. The most sent email as a model, complete.
2. Extract from it the components.
3. The rest by families, transactional first.
4. A part of the sends first, watching complaints, tickets and provider errors.
5. The old version, available to go back.

## 5. Changing framework or ESP

- Inventory: templates, variables, conditions, languages, headers, unsubscribe, suppression list.
- Syntax of variables and behavior when empty, one by one.
- Compare **received against received**, not source against source.
- Migrate the list of unsubscribed people **before** the first send.
- New domain or IP: gradual volume.

## 6. Compare

Before and after at the same size, with the same data, in the same simulations. Say what improves for the reader, not
only what looks nicer. Then `workflows/refine.md`.
