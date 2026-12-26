# How email renders

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: client engines, Outlook timeline, Gmail limits.

There is no single "email browser". The same file is parsed by a mail server, rewritten by the sending platform,
cleaned by the receiving service and drawn by one of several engines. Knowing who does what is what lets you predict a
break instead of collecting hacks.

## What happens between your file and the reader

1. **Your build**: a template, a framework or a visual editor produces HTML. CSS is inlined here or in step 2.
2. **The sending platform (ESP)** fills in data, rewrites links for tracking, adds a pixel, sometimes a footer,
   sometimes inlines or minifies again. The file you tested is not the file that is sent.
3. **Transport**: the message becomes MIME: `text/plain`, `text/html`, sometimes `text/x-amp-html`, encoded as
   quoted-printable or base64. Lines longer than 998 characters are not valid; an unencoded long line can be cut in
   the middle of a tag.
4. **The receiving service** checks authentication, scans links (sometimes by opening them), and may classify the
   message.
5. **The client sanitizes**: removes scripts, forms, unsupported tags and CSS; renames classes; proxies images; may
   replace colors.
6. **The engine draws** what is left, at the reader's width, zoom, language and color scheme.

Most mysteries are step 2 or step 5. Always debug the **received** source, not the template.

## The engines

| Family | Clients | What it means |
| --- | --- | --- |
| WebKit | Apple Mail on iPhone, iPad and Mac | The most capable. Media queries, dark mode queries, web fonts, animation |
| Sanitized web page | Gmail, Outlook.com, new Outlook for Windows, Yahoo, AOL, most webmail | A modern browser that removes and rewrites your CSS first. What is left matters, not what the browser can do |
| Mobile apps over a web view | Gmail, Outlook and Yahoo apps, Samsung Email | Same as above with their own dark mode and their own scaling |
| **Microsoft Word** | Classic Outlook for Windows | No `max-width` except on tables, no flex, grid, float, `position`, background images in CSS, rounded corners, opacity, media queries. Needs tables, attributes and `mso-` CSS |

**The Outlook timeline** decides how long the last row matters. Microsoft documents that classic Outlook stays
supported until at least 2029, that the opt-out stage of the move to new Outlook begins in March 2027 and is
controlled by administrators, and that the final cutover will be announced at least twelve months ahead. In December
2026 a trade publication reported a message-center notice extending classic Outlook to at least 2035; no public
Microsoft page confirming it was found when this was written. Either way: **design for Word rendering unless the
recipients' own data says nobody uses it.** New Outlook, Outlook.com and the mobile apps do not use Word and ignore
`<!--[if mso]>`.

## The limits that bite

| Limit | Effect | Where to read more |
| --- | --- | --- |
| About 102 KB of HTML in Gmail | The rest is hidden behind "View entire message": footer, unsubscribe, open pixel, and all `<style>` | [19-weight](19-weight-and-performance.md) |
| 16,384 characters of `<style>` in Gmail | Blocks beyond it are ignored | [03-inline-css](03-inline-css.md) |
| A syntax error in a `<style>` block in Gmail | That block is discarded | [03-inline-css](03-inline-css.md) |
| Gmail with a non-Google account | No `<style>` at all, no background images, no flex | [clients/gmail](clients/gmail.md) |
| 1,728 px of image height in classic Outlook | The image is cropped, condensed or dropped | [09-images](09-images.md) |
| Forwarding, replying, printing | `<style>` and conditional comments may disappear; layouts shift sideways | [02-html-structure](02-html-structure.md) |

## Progressive enhancement, in email terms

Build in layers and check each one alone:

1. **Text**: the plain text part, and the HTML with every style removed, tell the story in order.
2. **Tables, attributes and inline CSS**: the design as Outlook and Gmail without `<style>` will draw it.
3. **`<style>`**: phone adjustments, dark colors, hover, font files.
4. **Client-specific extras**: VML in Outlook, AMP or annotations in Gmail.

A layer may improve the one below, never repair it. If the email only works on a phone because of a media query, layer
2 is wrong.

## Look it up, do not remember it

Support changes. Ask the data that ships with the skill, then confirm on the live page when the decision is expensive:

```
node scripts/client-support.mjs css-border-radius
node scripts/client-support.mjs --file email.html --clients gmail,outlook
```

Sources: [Can I email](https://www.caniemail.com/), [Microsoft Learn: product
availability](https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/guide-product-availability),
[Office 365 for IT Pros](https://office365itpros.com/2026/12/17/outlook-classic-support-2035/), [Gmail CSS
support](https://developers.google.com/workspace/gmail/design/css).
