# Outlook classic for Windows

> Verified: 2026-12-26 · Review by: 2027-03-31 · Time-sensitive: end-of-support dates, Office builds.

Draws with Microsoft Word: a word processor, not a browser. Think in terms of tables, cells and paragraphs with exact
line height.

## Until when

Microsoft Learn, updated 4 December 2026: supported at least until 2029; the stage in which organizations can opt out
begins in March 2027; the final change will have at least 12 months' notice. An industry site reported on 17 December
2026 a notice in the message center (MC1594989) that extends it to at least 2035: secondary source, without a public
page found. **In companies it will be there for years.**

## What it does not do, and the substitute

| Does not | Substitute |
| --- | --- |
| `max-width` reliably | Ghost table with `width` |
| Padding on `p`, `div`, `h1`, `a` | Padding on the cell; `mso-padding-alt` on the button; margin on text |
| Different vertical padding in cells of a row | Takes the largest: equal them, or separate rows |
| `border-radius`, `box-shadow`, `opacity`, `rgba` | Accept rectangles, or VML for the button |
| `background-image` | VML `v:rect` with fixed size |
| `float`, `flex`, `grid`, `position` | Cells |
| Media queries | Not needed: always wide |
| Unitless `line-height` | `mso-line-height-rule:exactly;line-height:24px` |
| `margin:0 auto` | `align="center"` |
| Weights 300, 500, 600 | Up to 599 regular, 600 and above bold |
| Web fonts | `mso-font-alt`, `mso-generic-font-family`, or a rule by `[if mso]`; otherwise Times New Roman |
| `display:none` in nested tables and images | `mso-hide:all` on each, or put it outside with `[if !mso]` |
| Images over 1,728 px in height | Cut |
| Percent width in images | `width` in px |
| WebP | JPEG, PNG (SVG depends on the version: PNG is safer) |
| `ul` padding | Margin in each `li` |

## White lines between rows

They appear from the conversion of pixels to points, above all at 125% and 150% scale. In this order:

1. Heights, paddings and line heights in multiples of 4 (at least even).
2. Same `bgcolor` on table, cell and parent: the line still exists and is not seen.
3. `border-collapse:collapse`, `mso-table-lspace:0pt;mso-table-rspace:0pt`.
4. `font-size:0;line-height:0` in cells with only an image.
5. Join rows of the same color in a single table.
6. The [recipe with a ghost line](https://www.actionrocket.co/blog/fixing-white-lines-in-outlook-the-2026-guide)
   (`<!--[if true]><br>&nbsp;<![endif]-->`) if none of the above works.

## Screen scaling

At 120, 144 or 192 dpi, CSS in px scales and `width` attributes sometimes do not.
`<o:PixelsPerInch>96</o:PixelsPerInch>` reduces it. Test at 100% and at 125%.

## VML

- Backgrounds, rounded buttons and shapes. Fixed measurements, colors in 6 digits.
- Not nested: a VML button over a VML background fails.
- Some screen readers announce it as an image: keep the text outside when possible.
- Reported bug: does not draw beyond about 32,000 px in the document.

## Head that solves half of it

It is in `templates/components/skeleton.html`: namespaces `v` and `o`, `PixelsPerInch`, a font for all and spaces of
tables at zero, all within `[if mso]`.

## Symptoms

| You see | Probable cause |
| --- | --- |
| Times New Roman | Unknown font first in the stack |
| Full width of the window | Ghost table missing, or closed at the wrong place |
| Button as a sentence without color | Color on the link and not on the cell |
| Stacked columns | Sum of widths larger than the table |
| Giant image | `width` attribute missing |
| Text cut after a side table | Bug #158: `align="left"` on the parent table |
| Content duplicated on forwarding | Conditional branches both visible |
| Uneven spaces | Paddings different in the same row, or `line-height` without `exactly` |

Without Windows at hand, say so: `scripts/simulate.mjs --only outlook-word` removes what Word ignores, but **does not
imitate** its line calculation, its scale or VML.

Sources: [Microsoft
Learn](https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/guide-product-availability), [Office
365 for IT Pros](https://office365itpros.com/2026/12/17/outlook-classic-support-2035/), [Email on
Acid](https://www.emailonacid.com/blog/article/email-development/how-to-code-emails-for-outlook/),
[ActionRocket](https://www.actionrocket.co/blog/fixing-white-lines-in-outlook-the-2026-guide),
[email-bugs](https://github.com/hteumeuleu/email-bugs/issues).
