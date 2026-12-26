# Yahoo Mail and AOL

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: dark mode, attribute support.

They share an engine. A modern browser with CSS cleaned, less strict than Gmail.

- `<style>` and media queries, yes. `prefers-color-scheme`, no: vendors describe that it renames the query to one that
  never applies. The sources contradict each other about whether it changes colors in dark mode: **test both**.
- Removes `aria-label` and `aria-hidden`, and allows `role` only on tables. The filler of the preheader may be read by
  a screen reader: keep it short.
- `class` on `<img>` is not respected in some versions: put it on the cell.
- `rem`, `box-shadow`, `object-fit`, no.
- `!important` partial.
- `#fffffe` and other near-whites used as a trick are strongly altered in dark mode (bug #156).
- Vendors warn of CSS lost after HTML comments within `<head>`: do not put comments between `<style>` blocks more than
  necessary.
- BIMI and AMP, yes; both with registration or requirements.
- Requirements for senders: [16-deliverability](../16-deliverability.md).

Sources: [Can I email](https://www.caniemail.com/), [email-bugs
#156](https://github.com/hteumeuleu/email-bugs/issues/156),
[#157](https://github.com/hteumeuleu/email-bugs/issues/157).
