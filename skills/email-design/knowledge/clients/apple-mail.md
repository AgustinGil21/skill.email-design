# Apple Mail

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: summaries, categories, BIMI.

The most capable. That is its danger: what looks perfect here says nothing about the rest. **Never approve an email
having seen only Apple Mail or Chrome.**

## Dark mode

- Without a declaration, a very simple email (no backgrounds) may be shown dark automatically, and one with colors
  stays light.
- With `color-scheme: light dark` in meta and `:root` it applies your rules `prefers-color-scheme` and does not
  invert.
- Declaring it and not writing the rules is the worst option: black text over a dark ground that the client supplies.

## Automatic links

Turns dates, addresses, phones and flights into links. Prevent the blue color with `a[x-apple-data-detectors]`, or
better, make a useful link. Future dates are the ones that trigger it, so an old sample does not show the problem.

## Inbox

- **Categories** on iPhone: Primary, Transactions, Updates, Promotions, with groups by sender
  ([Transactions](https://mobbin.com/screens/4a7b840c-5b83-4080-a5dd-829bbcfd05aa),
  [Promotions](https://mobbin.com/screens/f10942df-f122-4215-9462-a2ba4f86801a)).
- **Summary** by Apple Intelligence in place of the preheader: [12-inbox](../12-inbox-presence.md).
- **BIMI** from iOS 16 and macOS Ventura. Native "Unsubscribe" with `List-Unsubscribe`.
- **Privacy**: loads images by proxy, without the person opening. Openings are not a measurement.

## Technical

- Automatic text enlargement on iPhone: `-webkit-text-size-adjust:100%`.
- `x-apple-disable-message-reformatting` prevents scaling to fit.
- A wider element than the screen shrinks the **whole** message: one image without `max-width` makes everything tiny.
- Replies quote the email with a shift, which cuts wide layouts
  ([example](https://mobbin.com/screens/3d5927f2-dac4-44d5-b51d-a701a7e574bb)).
- Web fonts, video, animation, SVG: yes, as an extra.

## Watch and widgets

Apple Watch prefers a simple version; if it does not find what it can draw, it uses the plain text part. One more
reason to take care of it.

Sources: [Apple on BIMI](https://support.apple.com/en-us/108340), [Can I email](https://www.caniemail.com/), [Litmus
on blue links](https://help.litmus.com/article/207-removing-blue-links-on-ios-devices). The behavior of Apple Watch
comes from common practice and was not verified here.
