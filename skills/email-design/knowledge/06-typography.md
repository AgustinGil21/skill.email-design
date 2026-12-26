# Typography in email

> Verified: 2026-12-26 · Review by: 2027-12-31 · Time-sensitive: web font support.

## Which fonts you really have

`@font-face` works in Apple Mail, Thunderbird and a few others. Gmail, Outlook.com and Yahoo do not load it, and
classic Outlook may fall back to Times New Roman when it meets a font it does not know. So **the fallback is the
design** for many readers; the web font is a bonus.

Choose the stack by character, not by habit:

| Character | Stack |
| --- | --- |
| Neutral, native to the device | `-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif` |
| Neutral, tighter and more graphic | `'Helvetica Neue',Helvetica,Arial,sans-serif` |
| Wide, friendly, readable when small | `Verdana,Geneva,'DejaVu Sans',sans-serif` |
| Humanist, warm | `'Gill Sans','Gill Sans MT',Calibri,'Trebuchet MS',sans-serif` |
| Geometric | `Futura,'Century Gothic','Trebuchet MS',Arial,sans-serif` |
| Editorial | `Georgia,'Times New Roman',serif` |
| Loud headlines | `'Arial Black','Helvetica Neue',Helvetica,Arial,sans-serif` |
| Codes and references | `'SF Mono',Consolas,'Liberation Mono',Menlo,Courier,monospace` |

Fonts in the same stack must have similar widths, or lines and buttons change length. Futura and Gill Sans exist on
Apple devices and in some Office installations; Android will use the last ones. Look at the design in the last font of
the stack before approving it.

For Word, set the family explicitly, because it takes only what it understands:

```html
<!--[if mso]><style>h1,h2,p,td,th,a,li{font-family:Georgia,serif !important;}</style><![endif]-->
```

If a web font is used, declare it with `mso-generic-font-family` and `mso-font-alt`, or hide the `@font-face` from
Word, and keep it to two files. A license for the web does not always cover email: check it.

## Sizes

| Use | Size / line height | Note |
| --- | --- | --- |
| Body | 16/24, up to 18/28 for reading | Small text may be enlarged by a phone client and break the layout |
| Heading | 26/34 to 40/48 | On a phone, reduce display sizes with a media query, but choose a base that already fits 327 px |
| Display | 44 to 72, line height 1.0 to 1.15 | Two to five words. Check the longest word at 320 px |
| Reference | 13/20 or 14/20 | Never below 12 |
| Code | 32 to 48, monospaced or tabular | |

Set line heights in px, multiples of 4. Unitless values work in most clients and not in Word.

## Details

- **Weights**: Word shows 400 or 700: below 600 is regular, from 600 up is bold. A hierarchy built on 300, 500 and 600
  collapses.
- **Letter spacing**: slightly negative on display (−0.5 to −2 px), none on body, positive only on short capitals.
  Office 365 has a known bug with it; the text must still work without.
- **Line length**: 45 to 75 characters. At 16 px that is 480 to 540 px, which is why 32 px of side padding in 600 px
  works.
- **Balance the heading by hand**: read where it breaks at 600 and at 375 px. One word alone on the last line is worth
  rewriting the sentence. A `<br>` in a heading is acceptable when both halves are short enough for a phone; screen
  readers read it as one line.
- **Links** underlined inside text. Color alone fails for people who do not see the difference, and dark mode changes
  it.
- **Numbers** in columns: align right, same decimals, `font-variant-numeric:tabular-nums` as an extra. Use a real
  minus and the currency in the position of the locale.
- **Capitals**: a label of one or two words at most. Screen readers may spell them, translations get longer, and
  shouting is a spam sign.
- Real quotes, apostrophes, en dashes in ranges and non-breaking spaces between a number and its unit.

## What not to do

An image of a headline to keep a font: it is blank with images off, blurry on some screens, cannot be translated or
resized, and AI summaries and search do not see it. If the brand's typeface is essential, use it in the logo and
choose the best live fallback.

Sources: [Can I email: @font-face](https://www.caniemail.com/features/css-at-font-face/), [email-bugs
#164](https://github.com/hteumeuleu/email-bugs/issues/164), [Email on
Acid](https://www.emailonacid.com/blog/article/email-development/how-to-code-emails-for-outlook/).
