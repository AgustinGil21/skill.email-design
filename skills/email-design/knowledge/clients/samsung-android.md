# Samsung Email and other Android clients

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: forced dark mode.

- A web view with good CSS support, and `prefers-color-scheme` in recent versions.
- **Forced dark mode** by the system: may change colors even if you did not declare anything. It behaves differently
  by version of Android and of the app. Protect it with middle tones and with color plus background in each element.
- **Zoom out**: a vendor reports that `width` attributes in pixels above about 360 make the app show the complete
  message reduced. It could not be confirmed. The skeleton avoids it by leaving 600 only within `[if mso]`.
- Outlook, Yahoo and other accounts can be read here: the client decides, not the domain of the address.
- The person changes the size of the system's text: do not fix heights in cells with text.

Other clients on Android (from the manufacturer, K-9 and Thunderbird) vary: with the base of tables and inline CSS
they are correct, without improvements.

Source: [Dark Mode Checker](https://darkmodechecker.org/), [Can I email](https://www.caniemail.com/).
