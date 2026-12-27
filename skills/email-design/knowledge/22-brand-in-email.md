# The brand in an email

## Read it before inventing it

Sources, in order of trust: what the product looks like today (screens, CSS, tokens), the emails already sent, brand
files, the website, what people say. Note colors with their role, type with its weights, radius, density, kind of
picture, voice. `node scripts/email-scan.mjs <project>` finds the templates and what they use.

Say which parts are identity and which are habit. A grey page with a white card is almost never identity.

## Translate, do not copy

| In the product or website | In email |
| --- | --- |
| Custom typeface | The closest live stack, tuned in size, weight and spacing; the original in the logo |
| Gradient, glass, shadow | The flat color that people remember from it |
| Icon set | None, or PNG with meaning; often a word |
| Animation | The final state |
| Component library | Same names and roles, drawn with tables |
| Photography | One picture, with the same light and subject |
| Dark theme | Same roles, checked with inversion |

## What makes a sender recognizable without a logo

1. **A color used always in the same place**: a full band, the ground, or only the button.
2. **A typographic gesture**: huge lowercase figures, Georgia with hairlines, mono for numbers.
3. **A way to organize**: the date first, the column of facts, the numbered paragraphs.
4. **A voice**: how it greets, how it says that something failed.
5. **An ending**: who signs, what the footer says.

Choose two or three and hold them for years. Recognition comes from repetition.

## One system, several tones

Transactional: the signature in small, the information large. Relationship: a field of color, a person. Marketing: the
full expression. They share roles, type and voice; they differ in how loud they are. If promotions and receipts look
the same, one of the two is wrong.

`EMAIL-BRAND.md` keeps who the sender is; `templates/email-system.md`, the components. A good system for a team of three has six to ten components, one page of
rules and an example for each kind of email.

**The second email of a brand** repeats the signature and not the scene. Keep type, roles of color, button, voice and
ending; look again for the idea in the question of that email. If the first one drew an object, the second can keep
only its material: the box of a welcome becomes the cardboard and tape of a delivery strip.

## Coherence

A reader sees one email a week, in a list full of others. What makes them say "it is them" is what does not change;
what makes them open it is what does.

| | Constant in every email | Free in each one |
| --- | --- | --- |
| **Logo** | File, size, place (the one chosen in "Preferences"), space around it | |
| **Alignment and buttons** | The rule that was chosen, also if it is "by content" | |
| **Color** | Each role, always the same value: ink, action, background, in light and dark | One color or scene of the idea, written in the sheet |
| **Type** | Stack, two or three sizes of headline, text size | Which of those sizes |
| **Button** | Color, shape, height, type | The verb |
| **Voice** | Form of address, how it names things, how it admits a mistake | How much humor the moment allows |
| **Ending** | Legal identity, help, order of the links | How it joins the idea |
| **Structure** | Margins, width | Order, picture, what dominates |

Two faults, and both are common:

- **Strays**: another blue, almost the same; a button with other corners; "you" formal on Monday and informal on Friday;
  "order" here and "purchase" there. Nobody decides them: they come from designing each email from zero.
- **Twins**: the same scene with other text. It is coherent and nobody looks at it.

Test: the last five in a row with the logo covered. One company? And can you tell at a glance which one is which?

The decisions are kept in `EMAIL-BRAND.md` (`templates/email-brand.md`), and `scripts/brand-check.mjs` compares each email
with it. It catches strays by value. Twins, voice and proportion are seen with the images together.

If the brand itself has changed: the new one in the most sent emails first, all in a short period, and with a date in
the sheet. Months with two identities look like fraud.

## When there is no brand

Do not fill the gap with a trend. Take the subject: the material, tools, places, printed papers and words of that
world. A wheel workshop has order tickets and metric sizes; a theater has black, one light and an hour. See
[26-art-direction](26-art-direction.md).

## Whose email is it?

**Of whoever sends it, not of the customer it speaks about.** A tool that writes about a team, an account or an
organization uses **its own** colors, logo and signature; the organization is named in the text. An email that changes
color according to who triggers it stops looking like the product, and is trusted less.

| The reader deals with | Brand of the email |
| --- | --- |
| The product: they have an account in it, although an organization invited them | The product |
| A shop, a clinic, a school that uses a platform to write to its own clients | The shop: next section |

In doubt: who is in the From, and whom would the reader ask for help?

**In commercial emails, first who buys from whom.** Plans, sponsorships and subscriptions are easy to tell backwards.
Confirm what is contracted, with whom and who pays, and speak of what the plan enables in the product.

## Emails sent in somebody else's name

Platforms that send for their customers (shops, booking, invoicing) to people who deal only with that customer: the customer
is the sender the reader knows.
Their name and color go first, yours in the footer. Limit what they can break: check contrast of any color they choose
and pick the text color for them; accept any logo shape in a box with maximum height; give a default that looks good
with nothing filled. [QuickBooks](https://mobbin.com/screens/1e1e7d7e-71a6-4569-8ae2-815eee18367c) and
[Stripe](https://mobbin.com/screens/98e7b2a6-6183-40ce-9e69-80aba20c56d4) show previews of this problem.
