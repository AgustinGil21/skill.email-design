# Email brand: Amazon (design study)

> Written on 2026-12-26 with `workflows/brand.md`. Next check: 2027-12-26. The two Amazon demos were made before this
> sheet: it was written from them and from what follows. Study without any relation with the brand.

**In two lines**: the shop where an order is a date and a box. It is recognized by the smile, dark blue, yellow buttons
and cardboard.
**Register**: direct and close, with one light touch; plain as soon as there is money, delay or security.

## Evidence

| What | Finding | Source | Confidence |
| --- | --- | --- | --- |
| Colors | Orange #FF9900, Squid Ink #333E48 as the darkest one, white and much white space. The demos use #232F3E, which a search summary gave as Squid Ink: they contradict each other, and nobody has confirmed the current one | [Global brand guidelines](https://pages.awscloud.com/rs/112-TZM-766/images/Amazon%20Global_Brand%20Guidelines_DF_v3.pdf) | Medium: the file is from 2017 |
| Type | Amazon Ember, humanist, made for interface; Ember Display for large sizes | The same guidelines, https://pages.awscloud.com/rs/112-TZM-766/images/Amazon%20Global_Brand%20Guidelines_DF_v3.pdf | Medium |
| Logo | Do not alter the smile, nor put anything over or under it | The same guidelines, https://pages.awscloud.com/rs/112-TZM-766/images/Amazon%20Global_Brand%20Guidelines_DF_v3.pdf | Medium |
| Recent change | The brand was renewed after those guidelines, smile and type included. `img/logo.png` may be the earlier version: [data: current logo file] | https://www.fastcompany.com/91325883/amazon-global-brand-refresh-koto refused to open; only the summary of the search was read | Low |
| Voice | Welcoming, authentic, optimistic, empowering, delightful; talks as in person and does not exaggerate | The guidelines, https://pages.awscloud.com/rs/112-TZM-766/images/Amazon%20Global_Brand%20Guidelines_DF_v3.pdf | Medium |
| Emails it sends | Codes with a dense tone: what the company will never ask for, in one long paragraph | [Verification email](https://emaillove.com/email-inspiration-from-amazon-2) | High |
| How readers check it | Its message center (amazon.com/gp/message) keeps every email it sent; what is not there is not theirs | [How to identify fake emails](https://digprjsurvey.amazon.com/csad/help/node/Teu845SZK0ApsIgmGC) | High |
| What it never asks | Payment by phone or email, gift cards, installing programs | [Six tips against scams](https://www.aboutamazon.com/md/news/retail/how-to-avoid-amazon-scams) | High |
| Legal identity | Amazon.com, Inc., with a postal address in Seattle. [data: confirm the entity for Argentina] | `demos/amazon-arriving-today/email.txt` | Low |

## Reader

| Question | Answer | How we know |
| --- | --- | --- |
| Who receives it | Sofía, who buys from Buenos Aires; the caretaker of the building also takes part in the delivery | Sample person of the demos |
| What just happened, and where they read | Opened the account, or is waiting for a box today and decides if they can go out; on the phone | Inferred from the kind of email |
| What they know | Order, package, address, delivery. Not "shipment 1 of 2 dispatched from the fulfillment center" | Inferred |
| What they fear | A false email in the name of Amazon; not being at home; an unexpected charge | Amazon publishes help pages about impersonation; the rest is inferred |
| Language and form of address | Spanish from Argentina, "vos" | The person, in this session |

## Questions

| Asked | Answer, or what was assumed and why | What it changes |
| --- | --- | --- |
| How creative? | "With creativity, but coherent and without repeating a mold": the person, in this session | The box is material of the brand, and each email uses it in another way |
| Which parts? | Logo, networks and legal texts have to be considered: the person, in this session | Complete ending in both |
| Which logo and which entity in Argentina? | Not asked before the demos; assumed the ones in the files | Logo and legal identity |

## Preferences

The demos were made before the skill consulted this: what follows describes them.

| Preference | Choice | Who decided |
| --- | --- | --- |
| Alignment of the text | To the left | Assumed, never asked |
| Buttons | On the axis of the text | Assumed, never asked |
| Place of the logo | Top left | Assumed, from the emails of the brand |
| Tone, and how much humor | Close, one light image per email | The person asked for creativity, in this session |
| Form of address and region | "Vos", Argentina | The person asked for Spanish, in this session; "vos" was assumed |

## References

| Email or screen (link) | What it teaches | What we do not take |
| --- | --- | --- |
| [Amazon, code](https://emaillove.com/email-inspiration-from-amazon-2) | What the company never asks for is expected here | The paragraph nobody reads |
| [Beckett Simonon, out for delivery](https://emaillove.com/email-inspiration-from-beckett-simonon-25) | What comes, and where: to be checked | It gives no hour |
| [Air Canada, boarding](https://emaillove.com/air-canada-its-time-to-start-boarding) | The next step first, without decoration around it | The photograph larger than the gate |

## Constant

| Element | Rule |
| --- | --- |
| Logo | 126 px, on the left, first row, linked to the site; white version in dark |
| Color | Text almost black, blue links, white ground. Dark blue only for labels and tape, never for text |
| Type | Amazon Ember, Arial; text of 16 to 18 px. Headline of 28 when it is a fact and of 38 when it is an arrival |
| Button | Yellow, pill, dark text, one per email; the rest are links |
| Voice | "Vos", short sentences, the fact first. A single light image per email |
| Ending | On cardboard: legal identity and why it arrives |
| Gesture | Cardboard with its brown print |

## Free

| Element | Limit |
| --- | --- |
| What the cardboard is | Box, strip, label: another thing each time, and only if it says something |
| Structure | Order and what dominates come from the question of that email |
| How loud | The first one celebrates; the day of delivery informs. Payments and security without cardboard |

## Values

```json
{
  "width": 600,
  "colors": {
    "ink": ["#0f1111", "#eef1f3"],
    "ground": ["#ffffff", "#0f1418"],
    "soft": ["#565959", "#b4bcc2"],
    "link": ["#14557b", "#8ecbf0"],
    "dark label": ["#232f3e"],
    "action": ["#ffe478", "#ffd814"],
    "cardboard": ["#d9a86c", "#c4935a"],
    "print": ["#3b230c", "#2c1906"]
  },
  "fonts": ["Amazon Ember"],
  "headings": [28, 38],
  "buttons": [{ "background": "#ffe478", "radius": 26 }],
  "logo": { "alt": "amazon", "width": [126] },
  "fixed": ["Amazon.com, Inc., P.O. Box 81226, Seattle, WA 98108-1226, Estados Unidos"],
  "scenes": {
    "amazon-account-created": ["#1b2127", "#4a545c", "#b9bdbd"]
  }
}
```

## Family

| Email | Idea, in one sentence | What it shares and what is its own | Date |
| --- | --- | --- | --- |
| Account created | Opening the account is opening a box | Shares everything in "Constant"; its own, the sheet that comes out and the lines of the list | 2026-12-26 |
| Arriving today | The day is a strip of cardboard and the tape marks when they come | Shares everything in "Constant"; its own, the strip as a scale of hours | 2026-12-26 |
