# Color in email

## Fewer roles than an interface

An email needs six roles. Name them before choosing values, because dark mode will need a second value for each:

| Role | Job | Contrast to keep |
| --- | --- | --- |
| page | Behind everything | |
| sheet | Surface of the message, often the same as page | |
| ink | Text and headings | 7:1 is easy to reach; 4.5:1 is the minimum |
| soft | Labels and footer | 4.5:1, also at 13 px |
| line | Hairlines | Decorative; if it separates something essential, 3:1 |
| action | Button and link | 4.5:1 between label and button; 3:1 between button and surface |

Add a state color only if the message has a state (failed, late), and always with the word.

`node scripts/contrast.mjs "#665768" "#ffffff"` checks a pair.

## Where color earns its place

- **One field.** A single flat band or a whole page in the brand's color identifies the sender faster than a logo,
  works with images off and in Word, and costs one attribute. See [this Squarespace
  template](https://mobbin.com/screens/2377461e-25af-488a-99af-ee2c1c8e8b09).
- **One action.** If the button is the only saturated thing on a neutral email, nobody needs to look for it.
- **Nothing.** A verification code in black on white reads faster and looks less like marketing.

Spreading an accent over headings, icons, links, borders and tints removes its meaning. In [a Klaviyo editor
example](https://mobbin.com/screens/2779bb77-83ee-4526-a3f6-34ffb6852098) pink, peach, green, plum and the photographs
compete, and the button is one of six colored shapes.

## Choosing values

- Start from the brand's real color as used in the product, not from the logo file. If it fails contrast with white,
  use dark text on it or a darker step for text and buttons; keep the original for fields.
- Avoid pure `#000000` and `#ffffff` for large text and surfaces when dark mode matters: some clients invert extremes
  more aggressively, and near-values give you a little control.
- Do not default to beige paper with a serif, to a purple gradient, or to grey `#f4f4f4` with a white card: they are
  the three looks of the moment and say nothing about the sender.
- Colors carry associations that depend on culture and context. Red for an error is a convention worth keeping; "blue
  means trust" is not evidence of anything.

## Meaning never depends on color alone

"Payment failed" in words, with or without red. Discounts with a minus sign. A chart with labels. About one man in
twelve has some color vision deficiency, and dark modes will change your red anyway.

## Every color twice

Write `bgcolor` and `background-color` on the same cell, and `color` on every text element. A colored background
without a written text color is how white text on white happens: one client changes the background and leaves the
text.

Next: [08-dark-mode](08-dark-mode.md).
