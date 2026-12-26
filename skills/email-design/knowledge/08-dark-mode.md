# Dark mode

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: every client's behavior.

There is no "dark mode for email": there are three behaviors, and the reader's client chooses.

| Behavior | Clients | What you control |
| --- | --- | --- |
| **Respects your colors** | Gmail on the web, Yahoo desktop web | Your light design is shown. Nothing to do |
| **Uses your dark version** | Apple Mail, Outlook for Mac, Samsung (varies), some Outlook apps | `prefers-color-scheme: dark` |
| **Changes your colors** | Partly (only light backgrounds): Outlook.com, Outlook apps, Gmail on Android. Fully (everything, even dark designs): Gmail on iPhone, classic Outlook for Windows | Little: colors that survive, a few selectors |

So a good dark email is mostly **a light email with colors that tolerate being changed**, plus a real dark version for
the clients that ask.

## 1. Declare it

```html
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<style>:root { color-scheme: light dark; supported-color-schemes: light dark; }</style>
```

Apple Mail needs this to apply your dark rules. If you do not want dark mode, `content="light only"` keeps Apple light
and, according to Google, stops the inversion in Gmail's phone apps. It is a legitimate choice for a design that
depends on exact color, such as a paint catalogue. Say it as a decision, since it puts a white screen in front of
somebody at night.

## 2. Write the dark version by roles

```css
@media (prefers-color-scheme: dark) {
  .page  { background-color: #121314 !important; }
  .ink   { color: #e9eaec !important; }
  .btn   { background-color: #a8d8bf !important; }
  .btn-text { color: #10251b !important; }
}
[data-ogsb] .page { background-color: #121314 !important; }
[data-ogsc] .ink  { color: #e9eaec !important; }
```

- `!important` always: it has to beat inline values. The two groups in **separate `<style>` blocks**.
- If page and sheet are the same color in light, keep them the same in dark, or a column appears that was not in the
  design.
- Dark is not an inversion: lower the saturation and raise the lightness of the action color, keep the text off pure
  white, and keep a colored field as it is if its text passes contrast.
- Change text and background **together**. A rule that changes one of the two is the usual cause of unreadable text.

## 3. Prepare for forced changes

- Give every text a color and every cell a background, inline.
- Middle tones survive best. Very light text over a saturated field may become dark text over a light version of the
  field: check that the message still reads, not that it looks the same.
- A dark design is not safe: Gmail on iPhone can turn it light. See the simulated `welcome` in
  [cases](cases/README.md).
- Small colored text (a red label) can lose contrast. Use words and weight.
- White text that must stay white in Gmail on iPhone can use the blend-mode technique by Rémi Parmentier ([explained
  here](https://www.hteumeuleu.com/2021/fixing-gmail-dark-mode-css-blend-modes/): a wrapper with `mix-blend-mode:
  screen` inside another with `difference`, targeted at Gmail). It is fragile: only for a headline worth it.

## 4. Images

| Problem | Solution |
| --- | --- |
| Dark logo with transparency disappears | A light outline or glow of 1 to 2 px baked into the PNG, or a plate behind it, or a version with a mid-tone |
| Logo or photo with a white rectangle | Transparent PNG, or make the plate intentional: with padding and the shape of the brand |
| Two versions, one hidden | Works with `prefers-color-scheme` only; the client that inverts shows the light one. Hide the second in a way Word respects (`mso-hide:all`) and give both the same alt, one with `aria-hidden` |
| `<picture>` with dark sources | Barely supported. Do not depend on it |
| Icons | Mid-tone on transparent, or text |
| Outlook.com adds a white background to images in dark mode on hover | Known bug; a plate hides it |

## 5. See it

`node scripts/simulate.mjs email.html --shots` draws your dark version, a partial inversion and a full one. The
inversions are approximations: they catch missing colors and text that depends on one background, not the exact shade.
Confirm in at least Apple Mail, Gmail on iPhone and Outlook before a large send.

In [a Proton reminder](https://mobbin.com/screens/93f0086d-4298-4e79-862f-6b8c2e1bccf2) a white card shines inside a
dark app; in [Fresha's dark theme](https://mobbin.com/screens/264f9191-5218-4d6c-967a-bce971114fca) the text sinks
into the background. Those are the two failures to look for.

Sources: [Gmail CSS support](https://developers.google.com/workspace/gmail/design/css), [Can I email:
prefers-color-scheme](https://www.caniemail.com/features/css-at-media-prefers-color-scheme/), [HTeuMeuLeu on
Outlook](https://www.hteumeuleu.com/2021/emails-react-outlook-com-dark-mode/), [email-bugs
#68](https://github.com/hteumeuleu/email-bugs/issues/68), [#162](https://github.com/hteumeuleu/email-bugs/issues/162),
[Customer.io on forced dark mode](https://customer.io/learn/message-composing/email-forced-dark-mode).
