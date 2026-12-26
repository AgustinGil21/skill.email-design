# Gmail

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: CSS rules, clipping, dark mode, annotations.

## Four Gmails

| Variant | Difference |
| --- | --- |
| Web | Does not change colors in dark theme for the message. Everything documented works |
| Android and iPhone apps, Google account | Same CSS, own dark mode: partial on Android, complete on iPhone |
| Apps with a non-Google account (Outlook, work IMAP) | **No `<style>`, no background images**. Inline is all there is |
| Mobile web | Rare; no `<style>`, and does not respect `max-width:100%` in some cases |

## Rules

- `<style>` only in `<head>`, 16,384 characters in total. A block with an error is discarded: separate blocks, the
  risky one at the end.
- Discards the block with `:is()`, `:where()`, complex `:not()`, range media queries, and some `unicode-range`
  notations. Discards the attribute with colors in space syntax.
- Attribute selectors: only `[class~="…"]`. Renames classes, consistently.
- Removes `position`, `transform`, animations, custom properties, `@font-face`, pseudo-elements, inline `<svg>`,
  base64, `<picture>`, `srcset`, `<video>`.
- Images pass through its proxy and are cached. Broken certificate or host that blocks bots: no image.

## Clipping

At about 102 KB of HTML it cuts and adds "View entire message". Causes and solutions in
[19-weight](../19-weight-and-performance.md). Threads: Gmail also hides as "quoted" the parts that repeat from an
earlier message with the same subject; the footer, or the entire body of a repeated notification, may appear collapsed
behind three dots. Vary the subject or the text, or accept it.

## Dark mode

No support for `prefers-color-scheme`. In the iPhone app it inverts everything, including designs that were already
dark. On Android, light backgrounds and dark texts. Google documents that `<meta name="color-scheme" content="light
only">` prevents it in both apps. Details in [08-dark-mode](../08-dark-mode.md).

## Useful

- Selector only for Gmail: `u + .body .x` with `<body class="body">`. Do not write `<u>` in the email.
- Blue links in addresses and dates: `u + .body .contact a {color:inherit !important;text-decoration:none
  !important;}`.
- Large attachment icon on an image: appears over unlinked images over a certain size. Link the image, or accept it.
- Annotations in Promotions and highlights: [12-inbox](../12-inbox-presence.md).

## Symptoms

| You see | Probable cause |
| --- | --- |
| No phone styles, only for some people | Non-Google account in the app |
| All the styles of a block lost | Syntax error or unsupported selector in that block |
| One element without any style | Inline attribute with a value it rejects |
| Footer disappears | Clipping, or repeated content in a thread |
| White text on a light ground on iPhone | Complete inversion with color missing in one of the two |

Sources: [Google's CSS reference](https://developers.google.com/workspace/gmail/design/css), [Can I
email](https://www.caniemail.com/), [email-bugs #167](https://github.com/hteumeuleu/email-bugs/issues/167),
[#160](https://github.com/hteumeuleu/email-bugs/issues/160). The attachment icon and the collapse in threads are known
from practice, not from those pages.
