# Localization and right-to-left

## Decide what changes

Not only words: subject, preheader, alt text, plain text, links, date and number formats, address order, sender name
if it is localized, legal footer, support hours, images with text (there should be none), and whether the offer is
legal there.

- Language from the account's setting; if unknown, from where the person signed up. Never from an IP address read when
  opening.
- `lang` matches the content in each version. A wrong `lang` makes a screen reader pronounce Spanish with English
  sounds.
- One language per email. If the locale is unknown and it matters (security), two short versions with their own
  `lang`, the likely one first.

## Space

German and Finnish run 30 to 40% longer than English, short labels up to double; Japanese and Chinese are shorter and
need more line height (1.6 or more). Buttons grow in height, never cut. Headings may take three lines. Never fix
heights around text.

Fonts: add families for each script in the stack (`'Hiragino Sans','Yu Gothic',Meiryo` for Japanese; `'PingFang
SC','Microsoft YaHei'` for Simplified Chinese; `Tahoma,Arial` for Arabic and Hebrew). No italics or letter spacing in
Arabic, Chinese or Japanese.

## Grammar

- Complete sentences with variables, never glued pieces. Order, gender and plural change.
- Plural rules by library (ICU MessageFormat or similar): Polish and Arabic have more than two forms.
- Form of address (tú, usted, vos; du, Sie) decided once per product.
- Write around grammatical gender when you do not know the person: "Te damos la bienvenida" instead of "Bienvenido";
  "le envió una invitación" instead of "lo invitó"; "figura en la convocatoria" instead of "fue convocado"; "tiene el rol de
  administración" instead of "es administradora". Not "o/a", "@" nor "x" as a patch: rewrite the sentence.

## Dates, numbers, names

`Intl` or the platform's equivalent, with the reader's zone. 03/04 is two dates: write the month. Currency symbol and
separators by locale: €1,234.50 in English, 1.234,50 € in Spanish. Family name first in Hungarian, Chinese and
Japanese.

## Right to left

1. `dir="rtl"` on `<html>`, on the wrapper **and on each table**: some versions of classic Outlook lose it on cells
   and tables. Test there.
2. `align="right"` on text cells, and paddings mirrored: there are no logical properties you can count on.
3. Columns follow `dir`: the first in code appears on the right. Do not reverse the code by hand.
4. Mirror arrows and progress; do not mirror logos, photos, clocks or numbers.
5. Mixed direction (an order number, an email, a brand in Latin letters): isolate it with `<span dir="ltr">`. Outlook
   handles nested directions badly: one direction per paragraph where possible.
6. Phone numbers, codes and prices always `dir="ltr"`.

## Workflow

Extract texts with context notes ("button, opens the order"), give the translator a rendered image, review the result
**in the layout** by someone who reads it, and lint each version: `node scripts/slop.mjs templates --lang es,de`.

The skill's sample in Spanish, `templates/emails/event-reminder.html`, was written in Spanish, not translated.

Sources: [W3C on dir](https://www.w3.org/International/questions/qa-html-dir.en.html), [Knak on mixed direction in
Outlook](https://help.knak.io/en/articles/13654132-avoid-mixed-text-direction-ltr-rtl-in-outlook-emails), [Can I
email](https://www.caniemail.com/). Expansion figures and font suggestions are common practice, not taken from those
sources.
