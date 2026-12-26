# Accessibility

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: support data and the law.

The Email Markup Consortium tested 376,348 emails in 2026: 99.88% had serious or critical problems and 8 passed. The
failures are few and repeated, which means most are fixed once, in the template.

| Problem | Share of emails | Fix |
| --- | --- | --- |
| No text direction where the client keeps it | 97.41% | `dir` on a wrapper inside `<body>` |
| No language where the client keeps it | 95.66% | `lang` on the same wrapper |
| Layout tables announced as data | 83.78% | `role="presentation"` on each one |
| No `h1` | 74.23% | One real heading with the news |
| Links without text | 71.23% | Words in the link, or alt on the linked image |
| Low contrast | 58.48% | 4.5:1, including the footer |
| Images without alt | 47.88% | `alt`, even if empty |
| No title | 45.21% | `<title>` |

## Requirements for this skill

1. **Structure**: one `h1`, `h2` for sections, real lists, real data tables with `scope`. Reading order equals code
   order.
2. **Language and direction** on `<html>` and on the wrapper; `lang` on any phrase in another language.
3. **Text**: 16 px body, nothing under 12; line height 1.4 or more; left-aligned (or start-aligned in right-to-left);
   no justified text.
4. **Contrast** 4.5:1 for text, 3:1 for large text and essential shapes, in light and in every dark version.
5. **Never color alone**: links underlined, states in words.
6. **Targets** 44 px high for the main action and well apart from others. WCAG 2.2 AA asks for at least 24 by 24 px.
7. **Links** that make sense when read in a list. Not five "Read more".
8. **Zoom** to 200% without losing content or scrolling sideways: another reason for px widths only on the Outlook
   table.
9. **Motion**: nothing flashes; animations stop within five seconds.
10. **Hidden things hidden for everybody**: the filler of the preheader with `aria-hidden="true"`.
11. **Plain text part** that is a version, not a leftover ([20-testing](20-testing-and-verification.md)).

## ARIA with care

`role="presentation"`, `role="article"`, `aria-label` on the wrapper and `aria-hidden` cover nearly every need. Yahoo
removes `aria-label`, and Gmail `aria-labelledby`, so no essential meaning can depend on them. Text that exists only
for screen readers is unreliable in email: write visible words that work for all.

## Cognitive load

Plain words, short sentences, one request, dates with the weekday, amounts with the currency. Say what happens if they
do nothing. Do not make people calculate a deadline ("within 48 hours") when you can write it ("before Friday 15
January at 18:00").

## How to test

1. `node scripts/email-lint.mjs email.html`: finds missing attributes, not bad ones.
2. Read only the headings, then only the links, then the plain text part. Do they tell the story?
3. VoiceOver in Apple Mail (Mac and iPhone); NVDA with Outlook or Gmail on the web; TalkBack with Gmail on Android.
4. 200% zoom, images off, and dark mode.

Say which of these were done. An automatic check alone is not an accessibility review.

## The law

- **European Accessibility Act**, applied since 28 June 2025 to, among others, consumer e-commerce services. The text
  does not name email. Legal analyses consulted tie the duty to the service; emails that are part of buying
  (confirmations, codes, access) are the clearest case, and purely promotional ones are argued about. Treat WCAG 2.2
  AA as the target and ask counsel for the country.
- **United States**: the Department of Justice and courts apply the ADA to digital services; federal agencies follow
  Section 508.
- Other countries have their own rules. Name the risk; do not give a legal opinion.

Sources: [EMC report 2026](https://emailmarkup.org/en/reports/accessibility/2026/), [WCAG
2.2](https://www.w3.org/TR/WCAG22/), [Freshfields on the
EAA](https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/inclusivity-by-design-the-european-accessibility-act-as-a-new-imperative-for-e-102lu76),
[eworx on newsletters](https://www.eworx.at/marketing-suite/en/resources/blog/artikel/accessibility-in-newsletters).
