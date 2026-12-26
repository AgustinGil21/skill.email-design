# Writing guide for the knowledge base

For people and agents that extend this skill. The whole process is in `CONTRIBUTING.md`, at the root of the repository. Research first with [RESEARCH-GUIDE.md](RESEARCH-GUIDE.md).

## The goal

To teach **how an email designer decides**: what question the reader has, which alternatives exist, what each one
costs, in which client it breaks, and how to know. Whoever reads a file and then faces a case it does not mention must
be able to reason. A list of tricks without causes is not enough.

## Rules

1. **English, about any language.** Copy is explained by its function; English is an example. Cover what changes with
   language: length, plural, gender, form of address, direction, dates, money.
2. **Say who does it.** Not "emails do not support flex", but "classic Outlook for Windows ignores it". With version
   if known.
3. **Separate**: requirement (law, standard, rule of a provider), documented behavior, common practice, and
   recommendation of this skill. Each one sounds different.
4. **Sources.** Technical claims with a link to what was read. What was only seen in a summary, or in one vendor, is
   said there and in `knowledge/sources.md`. No invented figures, studies or addresses.
5. **References**: a Mobbin link exactly as the search returned it, with the name of the product and what is seen. An
   editor preview is not a received email.
6. **Absolute only when it is**: each "never" is a requirement or a hard ban. The rest has its exception.
7. **Realistic fictional content**: names of people from several places, believable amounts, `.example` domains. No
   Acme, John Doe or lorem ipsum.
8. **No emojis**, except when quoting what is avoided.
9. **Short.** If a table says it, no paragraph. No introduction that announces the content.
10. No instructions to deceive, to hide the way out or to avoid filters.

## Shape

**Patterns** (`knowledge/patterns/`): the reader's question · decide first, with alternatives and costs · anatomy in
order · states and data · copy, with good and bad examples · frequent mistakes · how to know if it works. A real
reference when there is one.

**Foundations** (`knowledge/NN-name.md`): what it decides · how it works · options with costs · code only if it is
tested · checks · sources.

**Clients** (`knowledge/clients/`): what it is · what it does not do and the substitute · symptoms and cause ·
sources. With date.

**Slop** (`knowledge/slop/`): table of tell, why, what to do instead. Nothing enters because it is out of fashion, but
because it harms the reader or says nothing.

**Cards**: sequence, non-negotiables, when to open what, report. One page.

**Workflows**: numbered steps, commands that work, when to stop.

**Agents** (`agents/`): frontmatter with `name`, `description` (with "Use when" or "Use for", without colon followed
by space) and `tools`; role, where the skill is, context, what to read, method, return, limits.

**Brand sheets** (`templates/email-brand.md`): each finding with an address or a file; inferred is said.

**Scripts**: Node ≥ 18, without dependencies, exported functions and a `main`; each rule with a message that says what
to do; a test for each behavior.

## Freshness

If a file depends on clients, laws, versions or rules of providers, the second line carries:

`> Verified: YYYY-MM-DD · Review by: YYYY-MM-DD · Time-sensitive: <what>.`

Update the date only after having opened the sources again.

## Format

Lines up to about 120 characters except tables. Names in lowercase with hyphens. A new file is added to
`knowledge/README.md` or the index of its folder, and to `SKILL.md` if it is a foundation. Paths between backticks are
relative to the skill's folder.

## Before finishing

- [ ] Could somebody decide a different case with this?
- [ ] Does each alternative have its cost?
- [ ] Is each claim documented, or marked as practice or recommendation?
- [ ] Does it contradict another file? (`grep` for the term)
- [ ] Is it in the index?
- [ ] Is there an example that breaks a rule of the skill?
