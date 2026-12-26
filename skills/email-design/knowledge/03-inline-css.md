# Inline CSS that survives

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: Gmail CSS rules and client support.

## Two places, two jobs

| Goes inline, on the element | Goes in `<style>` |
| --- | --- |
| Everything the design needs to be readable and recognizable: font, size, line height, color, background, padding, margin, border, width, alignment | What cannot be inline: media queries, dark mode, `:hover`, `@font-face`, fixes for links the client creates |

Gmail with a non-Google account, forwarded messages, replies and clipped messages keep only the first column. If you
delete every `<style>` and the email still looks like itself on a computer, the split is right. `scripts/simulate.mjs
--only no-styles` shows it.

## Write each text style in full

Inheritance is not reliable across cells: Word applies its own defaults inside tables, and webmail pages have their
own styles.

```html
<p class="ink" style="margin:0 0 16px 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:16px;mso-line-height-rule:exactly;line-height:24px;color:#1a1c1e;">
```

- `mso-line-height-rule:exactly` goes **before** `line-height`, or Word treats the value as a minimum.
- Longhand where Word is picky: `padding:16px 24px 16px 24px` (four values, no `auto`), `border-top:1px solid
  #dcdfe3`.
- `px` for sizes, `%` for widths. `rem` fails in classic Outlook and Yahoo; `calc()` fails in Outlook.com and Yahoo as
  well.
- Six-digit hex colors. `rgba()` and eight-digit hex are lost in Word. The modern `rgb(0 0 0 / 50%)` syntax makes
  Gmail drop the whole attribute, not only that color.
- `!important` inline does not help; in `<style>` it is what lets a rule win over an inline value, so every
  media-query and dark rule needs it.
- `margin:0 auto` centers the sheet in most clients; `align="center"` on the parent cell does it in Word. Use both.

## What to avoid, and what replaces it

| Avoid | Because | Instead |
| --- | --- | --- |
| `display:flex` or `grid`, `float`, `position` for layout | Word ignores them; Gmail with other accounts too; `position` fails in Gmail | Tables, and the hybrid columns in [04-layout](04-layout-and-responsive.md) |
| `gap` | Same | Cell padding |
| Negative margins, `transform` | Dropped by Word and Gmail | Design without overlap, or a single exported image |
| `background-image` with essential text and no color | Not in Word, not in Gmail with other accounts | Solid color behind, VML for Word, contrast checked on both |
| `box-shadow` for separation | Not in Word, Gmail or Yahoo | A tint, a hairline, or space |
| Gradients | Not in Word, Outlook.com or Yahoo; inline ones misbehave in Gmail on Android | Flat color; gradient only as an extra over a solid that works |
| `opacity` for softer text | Not in Word; breaks contrast in dark mode | A real color |
| `max-height`, checkbox tricks for interaction | Partial | [25-interactive](25-interactive-and-amp.md) |

## Rules inside `<style>` for Gmail

Google documents these; breaking one silently removes a block:

- `<style>` only in `<head>`; 16,384 characters in total.
- A block with a syntax error is discarded entirely. That is why the skeleton separates blocks.
- Of attribute selectors, only `[class~="x"]` is accepted. `[data-ogsc]` and `[x-apple-data-detectors]` therefore need
  their own block.
- `:is()`, `:where()`, `:not()` with a list, and range syntax such as `(width <= 480px)` discard the block. Write
  `max-width`.
- Class names are renamed consistently; do not depend on them from outside.

Outlook.com accepts media queries but not nested ones. Yahoo has rewritten `prefers-color-scheme` queries into
something that never matches; treat dark rules there as absent.

## Targeting one client

A last resort, and always with a comment in the source template, not in the sent file, saying what it fixes and when
it was last seen.

| Client | Selector or condition |
| --- | --- |
| Classic Outlook | `<!--[if mso]>` and `mso-` properties |
| Outlook.com and Outlook apps in dark mode | `[data-ogsc]` (text), `[data-ogsb]` (backgrounds) |
| Gmail | `u + .body .thing`, with `class="body"` on `<body>` |
| Apple Mail links | `a[x-apple-data-detectors]` |

These depend on accidents of each client's markup. Prefer code that does not need them.

## Inlining

If the source uses classes, inline at build time and keep the classes: dark mode and phone rules need them. An inliner
must leave media queries, `:hover`, `@font-face`, `mso` conditionals and `[data-…]` rules in `<style>`, keep `mso-`
properties, and add `width`, `bgcolor` and `align` attributes when it can. Inspect one output by hand each time the
inliner or the ESP changes.

## Before moving on

```
node scripts/email-lint.mjs email.html
node scripts/client-support.mjs --file email.html
```

Sources: [Gmail CSS support](https://developers.google.com/workspace/gmail/design/css), [Can I
email](https://www.caniemail.com/), [freshinbox on targeting
Gmail](https://freshinbox.com/blog/targeting-new-gmail-css/),
[howtotarget](https://github.com/customerio/howtotarget).
