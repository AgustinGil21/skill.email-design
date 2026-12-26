# New Outlook, Outlook.com and Outlook apps

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: dark mode attributes, preview pane.

New Outlook for Windows and Outlook.com share an engine: a modern browser with CSS cleaned. They do **not** read
`<!--[if mso]>`. A fix for classic Outlook does nothing here, and a problem here is not solved with VML.

## What to know

- Media queries yes, not nested; `prefers-color-scheme` yes. Some people have seen the reading pane of new Outlook
  lose styles a moment after loading (bug #148, unconfirmed): one more reason for inline CSS.
- Modern CSS partial: check before using it.
- Rewrites links (Safe Links in companies): the address seen when hovering is Microsoft's.
- Some elements without a real `href` or without a protocol lose their link style.
- On forwarding, some forms of hiding stop working; `<table style="display:none">` holds (bug #168).

## Dark mode

Replaces colors in part and keeps the original values in attributes: `data-ogsc` (text color), `data-ogsb`
(background), `data-ogac` and `data-ogab` (those that were attributes). They serve as selectors:

```css
[data-ogsc] .ink  { color: #e9eaec !important; }
[data-ogsb] .page { background-color: #121314 !important; }
```

Always in their own `<style>` block, because of Gmail. In Outlook.com, on hover, a white background may appear behind
images (bug #162). The person can press the sun and see the original: both must work.

## Phone apps

iPhone and Android: own dark mode with partial inversion, fonts of the system, the person's text size. Reminders show
the time with an [offset from GMT](https://mobbin.com/screens/5100bf6d-223b-4ad8-9dbd-a66b1a6cf960): write the zone in
your text as well.

## No BIMI

Shows the picture of Microsoft's own systems or initials. Do not promise the logo here.

Sources: [HTeuMeuLeu on Outlook.com](https://www.hteumeuleu.com/2021/emails-react-outlook-com-dark-mode/), [Can I
email](https://www.caniemail.com/), [email-bugs #148](https://github.com/hteumeuleu/email-bugs/issues/148),
[#162](https://github.com/hteumeuleu/email-bugs/issues/162),
[#168](https://github.com/hteumeuleu/email-bugs/issues/168).
