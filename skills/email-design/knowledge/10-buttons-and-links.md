# Buttons and links

## How many

One button that stands for the reason of the email. A second action, if it exists, is a link in a sentence. Shopify's
default [order email](https://mobbin.com/screens/af0cafb5-f905-4e8f-9728-b76de3810e6b) shows two equal buttons in two
brand colors and a third link: the reader has to study them to choose. Long emails may repeat the **same** action at
the end. Newsletters are the exception: each story has its link, and one story leads.

Some emails need none. "Your address was changed" informs; if the action is only for people with a problem, say so
before the button.

## Words

- Verb and object that match where it lands: "Track the parcel", "Choose a new password", "See the plans".
- Not "Click here", "Learn more", "Submit", "Get started": out of context they say nothing, and a screen reader lists
  links out of context.
- No arrows, no capitals, no exclamation. Two to four words; other languages will need 40% more space.
- First person ("Reserve my place") only if the brand already talks like that.

## Place

On the axis of the text or always centered: the person chooses, once for all the emails of the sender
(`workflows/brand.md`, step 3). In both, full width on phones, and the same distance to the text.

## Construction

| Version | Clickable in classic Outlook | Rounded in classic Outlook | Choose it when |
| --- | --- | --- | --- |
| **Colored cell with a padded link** (`button.html`) | The words only | No | Default. Simple, translates, wraps |
| **VML** (`button-vml.html`) | Whole shape | Yes | Many readers use classic Outlook and the click matters |
| **Border instead of padding on the link** | Whole shape, square | No | Flat rectangular buttons |
| **Image** | Yes | Yes | Never as the only version: it disappears with images off |

The cell carries `bgcolor` and `mso-padding-alt`; the link carries the padding for everybody else. VML costs: fixed
width and height, a label written twice, JAWS reporting an image map after the link, and no nesting inside a VML
background.

- At least 44 px high; a full-width button on phones is easy to hit and to see.
- 16 px or larger, bold, contrast 4.5:1 with its fill in light **and** dark.
- Keep 16 px between two links that are not in the same sentence.
- **Write `color` on the link itself**, not only on the cell or a span: clients and editors paint links blue. [This
  invoice](https://mobbin.com/screens/2c5cbaa4-d741-40c2-abbb-36ff641f9b62) has a blue label on a green button. In a
  system, the color of the button and of its text are chosen together.
- No `role="button"`: it navigates, it is a link.

## Links in text

- Underlined, with the color of the action role. In dark mode they need their own color.
- The words of the link say the destination; the address in full only when the reader needs to check or copy it
  (password reset, security).
- Every `href` absolute and with `https://`. In Word a link without a protocol loses its styles.
- `mailto:` and `tel:` are fine; `target="_blank"` is not needed.
- `#anchors` inside the email fail in several clients: only as a convenience, never as the only way.

## Automatic links

Phones turn dates, addresses, phone numbers and web-like words into blue links, sometimes wrongly.

1. If the automatic action is useful (call, open a map), **make it a real link** with your style.
2. If not, `format-detection` in the head and the rule `a[x-apple-data-detectors]{color:inherit
   !important;text-decoration:none !important;}`.
3. Gmail needs its own rule: `u + .body a { color:inherit; }` limited to a class around the text, so your real links
   keep their style.
4. As a last resort, a zero-width non-joiner inside the number. It breaks copying: never in codes, orders or
   addresses.

## Destinations

The promise ends on the page, not in the email. The landing must show the same thing, work signed out (or ask to sign
in and then continue to the exact place), open in the app when there is one, and explain itself when the link has
expired. Compare how [Asana](https://mobbin.com/screens/45822a5a-03de-4294-9a4d-4030072fba41) and
[hilos](https://mobbin.com/screens/509e8fe1-9d4e-4e84-a8a8-f83cf2478348) handle an invitation opened with the wrong
account.

A `GET` must never change anything: security scanners open links before people do
([18-security](18-security-and-links.md)).

Sources: [a11y.email on VML](https://a11y.email/email-accessibility-alert-vml-code-creates-accessibility-errors/),
[Litmus on blue links](https://www.litmus.com/blog/how-to-remove-blue-links-in-html-emails) and [in
Gmail](https://www.litmus.com/blog/how-to-fix-blue-links-in-gmail), [Customer.io on
auto-linking](https://customer.io/learn/message-composing/email-auto-linking-fixes).
