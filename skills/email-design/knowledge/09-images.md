# Images

> Verified: 2026-12-26 · Review by: 2027-12-31 · Time-sensitive: format support and Outlook limits.

## First, does it need one?

An image earns its place when the subject must be **seen**: the product, the place, the person, the chart, the change
in the interface. It does not when it decorates a sentence: a stock team smiling, a 3D envelope, a gradient, confetti.
For many transactional emails the best number of images is zero or one (the logo).

**The message never lives in an image.** Images arrive late, blocked, resized, recolored or not at all, and nothing
reads them: not screen readers, translation, search, or the AI summary in the inbox.

## The markup

```html
<img src="https://images.example.com/wheel-1200.jpg" width="600" alt="Two people truing a wheel at a bench"
     style="display:block;width:100%;max-width:600px;height:auto;border:0;font-family:Arial,sans-serif;font-size:16px;line-height:24px;color:#1a1c1e;">
```

- `width` attribute in px, without unit: it is what Word obeys. Add `height` for logos and icons so the space is kept.
- `display:block` removes the gap under the image; the cell around it takes `font-size:0;line-height:0`.
- Style the alt text through the `img` itself. It is the design with images off.
- Class on `img` is not supported in some Yahoo versions: put phone rules on the parent.
- Export at twice the display size, with a display width that is half a whole number. Word cannot stretch a tiny image
  more than about 65 times: no 1-px spacers.

## Formats

| Format | Use |
| --- | --- |
| JPEG | Photographs. Quality 60 to 75 at double size looks the same and weighs half |
| PNG | Logos, interfaces, transparency |
| GIF | Short animation. Classic Outlook shows the first frame, or plays it a few times: **the first frame must be complete** |
| WebP, AVIF | WebP is not drawn by classic Outlook, and Gmail turns it into JPEG, without transparency. Avoid both |
| SVG | Support widened: the September 2026 test shows it in the main clients, with Gmail turning it into PNG. Older installations and other webmail vary: PNG stays the safe choice for a logo |
| Base64 | Removed by Gmail, and adds weight. Host the file |

## Weight

Aim for under 200 KB per image and under 800 KB in total; a phone on a train pays for each one. Host over HTTPS on a
domain that stays up: receipts are opened years later. Gmail and Apple serve images through their own proxies, so a
changed file with the same address may show the old version: give each version its own name.

## Tall images

Classic Outlook has a limit of 1,728 px of height: beyond it, images are cropped, condensed or dropped. An email made
of one long slice is the case that fails. Cut it into real sections, with text as text.

## Backgrounds

CSS `background-image` works in Apple Mail and, with a Google account, in Gmail. Classic Outlook needs VML
(`templates/components/background-image.html`) with a fixed height. Always a solid color behind, and contrast checked
against the color **and** the busiest part of the photograph. Text over a photo is the least legible option; a flat
field next to it nearly always reads better.

## Animation and video

- One animation, with a purpose: show how something works. No flashing over three times per second; end within five
  seconds or stop, since there is no pause button in an email.
- `<video>` plays in Apple Mail and few others. Send a still frame that links to the page with the video, with a play
  mark drawn in the file and the duration in text below.
- Countdown timers are images generated when the email is opened: caches freeze them, and they pressure. Write the
  date and hour.

## Charts and data

Draw simple bars with table cells: they load, scale, and can be read. For anything else, export the chart and put the
conclusion and the key figures in text next to it.

## Alt text

| Image | Alt |
| --- | --- |
| Logo | The sender's name |
| Product | What it is, if the name is not already next to it; otherwise `alt=""` |
| Photo that sets the scene | What is seen, in one sentence |
| Decorative | `alt=""`, never missing |
| Linked image | Where the link goes |
| Chart | The conclusion |

Up to about 100 characters. Never "image", "banner" or a file name. [This welcome
email](https://mobbin.com/screens/27a1c21b-04df-412e-8550-1a21fecd4717) uses `facebook` in lowercase for a link: it
should name the account and the network. Classic Outlook shows a long security notice before the alt text of a blocked
image, so few people there will read it: another reason to use live text.

Sources: [Constant Contact on the Outlook
limit](https://knowledgebase.constantcontact.com/articles/KnowledgeBase/6247-clipped-images-and-content-in-outlook-and-gmail),
[Litmus on alt text](https://www.litmus.com/blog/the-ultimate-guide-to-styled-alt-text-in-email/), [Can I
email](https://www.caniemail.com/), [email-bugs #163](https://github.com/hteumeuleu/email-bugs/issues/163) and
[#157](https://github.com/hteumeuleu/email-bugs/issues/157). The weight targets are this skill's recommendation, not a
client limit.
