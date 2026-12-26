# Tooling: how emails are built and sent

> Verified: 2026-12-26 · Review by: 2027-03-31 · Time-sensitive: versions and defaults of frameworks and platforms.

Read each tool's current documentation before writing code with it: defaults change between versions. What follows
orients the choice.

## Choosing

| Option | Good for | Costs |
| --- | --- | --- |
| **Hand-written tables** (this skill's components) | Few emails, full control, any backend | Discipline needed for repetition |
| **MJML** | Teams that want correct markup without knowing it | Heavier output, its look by default, custom layouts are harder |
| **React Email** | Projects in React and TypeScript, with typed data | Output depends on its components: inspect what it generates |
| **Maizzle** | Full control of the markup with Tailwind and a build | More setup; version 6 changed its base (Vue and Vite) |
| **Editor of the ESP** | Marketing without developers | Heavy HTML, hard to version, limited accessibility |

**Recommendation**: keep what the project already uses if it produces good HTML. From zero: React Email if the product
is in React; MJML if several people without experience will edit; by hand if there are fewer than about ten emails.
The person decides.

The visual rules of this skill apply to the **generated** HTML. Always lint that one.

## Notes per tool

**MJML 5** · `mj-include` is ignored unless allowed (`ignoreIncludes: false`, or `--config.allowIncludes true` in the
CLI); no minification or beautifying by default; validation `strict` in CI; `mjml2html` is asynchronous. `mj-raw` for
what it does not cover, `mj-attributes` and `mj-class` for roles. Add `lang`, `dir`, title and preview.

**React Email** · Components are imported from `react-email`; `render()` is asynchronous and `render(…, { plainText:
true })` gives a draft of the text part. With Tailwind, `pixelBasedPreset` avoids `rem`. Check that its `Button` and
`Container` do in classic Outlook what you expect.

**Maizzle 6** · `maizzle.config.ts` with `defineConfig`; inlining, purge and formatting come enabled; protect with
`purge.safelist` the selectors `data-ogsc`, `data-ogsb`, `x-apple-data-detectors` and `u + .body`. The
`usePlaintext()` helper generates the text part.

**Template languages** (Liquid, Handlebars, Jinja, Blade, ERB) · Automatic escaping on; defaults written; conditionals
that do not cut a `<!--[if mso]>` in half.

## Structure in a project

```
emails/
  tokens          roles for light and dark, type, spacing
  components/     header, button, facts, footer…
  templates/      one per email, with its subject and preheader together with the body
  fixtures/       typical, minimum, maximum, per locale
```

Subject, preheader and text part belong to the template: reviewed and versioned with it. A route or script renders
each email with each fixture for local preview.

## ESP: what to check when receiving

Rewrites links? Adds a pixel, a footer, an unsubscribe? Inlines again, minifies, removes comments? Allows custom
headers and two parts? Encoding? How does it resolve an empty variable? Each answer changes what is delivered. Send
one to yourself and compare the source.

## Quality in CI

1. Build all emails with all fixtures.
2. `node scripts/email-lint.mjs dist --final`, `email-size.mjs`, `slop.mjs`: fail on errors.
3. Screenshots and comparison, reviewed by a person.
4. A send to a test inbox before publishing; never to real addresses from a development environment: use a capture
   server or an allow-list.

Sources read through Context7 in December 2026: [MJML](https://documentation.mjml.io/), [React
Email](https://react.email/docs), [Maizzle](https://maizzle.com/docs).
