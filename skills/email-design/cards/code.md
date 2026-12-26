# Card: code of emails

## Before writing

1. The project's way wins: framework, partials, naming. `node scripts/email-scan.mjs <project>`.
2. New project: recommend and ask (`knowledge/24-tooling.md`). Read the tool's current documentation.
3. Judge the **generated HTML**, not the source.

## Structure

- `<!DOCTYPE html>`, `lang`, `dir`, namespaces `v` and `o`; charset, viewport, color-scheme, title.
- `[if mso]` with 96 ppi and font. Separate `<style>` blocks: base and phone · dark · `data-ogsc` · Apple.
- `body` → wrapper with `role="article"`, `lang`, `dir` → preheader → page table → ghost table → sheet → rows.
- Layout with `role="presentation"`; data with `th scope`.

## Inline CSS

- Each text complete: font, size, `mso-line-height-rule:exactly`, line height in px, color, margin.
- Padding on cells. Margin on text. `bgcolor` plus `background-color`.
- px and six-digit hex. Without `rem`, `calc()`, custom properties, `rgb(0 0 0 / x)`.
- Without flex, grid, float or position for structure.
- `width` attribute on images and narrow cells; multiples of 4.
- `!important` in `<style>`; class **and** inline value.

## Components

- Small, by parameters: text, address, tone. The caller does not write CSS.
- Tokens by role in light and dark, in one file.
- Subject and preheader live with the template.
- Typed data, fixtures (typical, minimum, maximum, by language). Escaping enabled.
- Comments in the source, only for what is not seen: which client, which bug, date. Not in the output.

## Output

- Conditional comments intact after minifying; lines under 998 characters; quoted-printable.
- Under 60 KB, 80 at most.
- Absolute `https://` addresses. Two parts, text and HTML.

## Checks

```
node scripts/email-lint.mjs <built> --type transactional --final
node scripts/client-support.mjs --file <built>
node scripts/email-size.mjs <built>
node scripts/simulate.mjs <built> --shots
```

Then `workflows/refine.md`. From development environments never send to real addresses.

## Open only when

| | |
| --- | --- |
| Something in the skeleton is unclear | `knowledge/02-html-structure.md` |
| Two columns | `templates/components/columns-hybrid.html` · `knowledge/04-layout-and-responsive.md` |
| Text over a photo | `templates/components/background-image.html` · `knowledge/09-images.md` |
| An Outlook problem | `knowledge/clients/outlook-windows.md` |
