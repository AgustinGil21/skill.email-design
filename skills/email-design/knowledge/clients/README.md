# Clients: what each one does to your email

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: everything in this folder.

| File | Read it when |
| --- | --- |
| [gmail](gmail.md) | Always. Clipping, style rules, accounts from other providers, dark mode |
| [outlook-windows](outlook-windows.md) | Companies, institutions, B2B. Word rendering |
| [outlook-web-and-mobile](outlook-web-and-mobile.md) | New Outlook, Outlook.com, apps for iPhone and Android |
| [apple-mail](apple-mail.md) | Always. The most capable, with its own dark mode, detected links and summaries |
| [yahoo-aol](yahoo-aol.md) | Consumer in the United States and others |
| [samsung-android](samsung-android.md) | Consumer on Android |
| [others](others.md) | Proton, Thunderbird, Notion Mail, Superhuman, European webmail |
| [bugs](bugs.md) | A break that you do not recognize: symptom, cause, fix |

## Support in one table

Y yes · P partial, or it differs between versions · N no. Generated from `scripts/data/caniemail.json` (Can I email).
Some of its tests are several years old.

| Feature | Apple Mail | Gmail web | Gmail apps | Outlook classic | Outlook.com and apps | Yahoo | Samsung |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `<style>` in head | Y | P | P | P | Y | Y | Y |
| Media queries | Y | P | P | N | P | P | P |
| `prefers-color-scheme` | Y | N | N | N | Y | N | Y |
| Web fonts | Y | N | N | P | N | N | Y |
| `border-radius` | Y | Y | Y | N | Y | P | Y |
| `background-image` | Y | Y | Y | N | Y | P | Y |
| `linear-gradient()` | Y | Y | P | N | N | N | P |
| `box-shadow` | Y | N | P | N | Y | N | Y |
| `max-width` | Y | Y | Y | P | Y | Y | Y |
| `padding` | Y | Y | Y | P | Y | Y | Y |
| `display:flex` | Y | Y | P | N | Y | Y | Y |
| `display:grid` | Y | Y | P | N | Y | Y | Y |
| `rgba()` | Y | P | P | N | Y | P | Y |
| `opacity` | Y | Y | Y | N | Y | Y | Y |
| `rem` | Y | Y | Y | N | Y | N | Y |
| SVG image | Y | P | P | Y | Y | Y | Y |
| WebP image | Y | P | P | N | Y | Y | Y |
| Animated GIF | Y | Y | Y | P | Y | Y | Y |
| Base64 image | Y | N | N | P | Y | Y | Y |
| `aria-label`, `aria-hidden` | Y | Y | Y | Y | Y | N | Y |
| `role` | Y | Y | Y | Y | Y | P | Y |

What the letters hide: the Gmail apps with a **non-Google account** have no `<style>`, media queries,
`background-image`, flex or grid. In classic Outlook `max-width` works only on tables and padding only on cells. Gmail
turns WebP into JPEG and SVG into PNG.

Where P and a decision depends on it: `node scripts/client-support.mjs css-display-flex --notes`.

## Who uses what

Public shares give about three quarters to Apple, but they count images loaded by its privacy proxy, not reading. Your
own data by clicks is better. Rule without data: consumer, Apple and Gmail first, then Outlook.com, Yahoo and Samsung;
companies, classic and new Outlook first.
