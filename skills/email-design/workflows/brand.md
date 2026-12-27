# Workflow: know the sender (the gate)

**Required before the first design of any sender.** Without it, no HTML, no directions, no "quick version". What comes
out is a brand sheet: `EMAIL-BRAND.md`, from `templates/email-brand.md`. The next emails of that sender start from it,
and that is how they look like one family.

## Does it apply?

| Situation | What to do |
| --- | --- |
| First email of this sender, also as a demo, a test or a famous brand "everybody knows" | The whole workflow |
| There is a sheet | Read it, read the family, run `scripts/brand-check.mjs`. Research and ask only what this email adds: its reader, its moment, its limits |
| There is a sheet, older than a year, or the product looks different today | Check the evidence again, and say what changed |
| There are emails or a system, without a sheet | Write it from them (step 5 first), then complete it |
| A bug, a question, a review, one line of text | It does not apply. In a review, use the sheet if it exists |

What you remember about a brand is a hypothesis. Brands change their logo, color and voice, and memory does not say
when. Look at it today.

## 1. The brand

Look for each row, and write **where you saw it**. Follow the order: the first sources weigh more.

| Look for | Where |
| --- | --- |
| What it sells, to whom, what makes it different | Project, home page, "about", pages of plans |
| Color with its role, type, shapes, pictures | Screens and CSS of the product today; brand or press page |
| Logo: file, versions, clear space, what is forbidden | Project; brand or press page. Never redrawn |
| The objects its emails will show (order, ticket, event, plan) as they look in the product: fields, order, states, icons, colors | Screens and components of the product |
| Who sends, who pays and for what | Plans, terms, From of its emails |
| Voice, with two or three real sentences | Interface, help pages, emails, notices of errors. Not only advertising |
| Emails it already sends | The person's inbox; project; galleries (`workflows/reference.md`), by **brand** |
| How its readers check that an email is really theirs | Its help and security pages. It changes links, sender and warnings |
| Legal name, address, country, terms | Footer of the site, legal pages, its emails |
| What changed lately | News of a redesign, a new name, a merger, an incident |

With a network: at least the site of the brand, one page where it explains itself, and one outside. A summary of a
search result is not a source: open the page, or write that it was only a summary. If a page refuses, use another one;
do not go around the block. Two sources that contradict each other are both written: the newest from the
brand itself wins, and if that is not clear, it is a question.

Without a network or without a public brand (a shop that opens next month): the project and the person are the sources.
Then the questions of step 3 weigh more, not less.

## 2. The reader

An audience is not "users, 25 to 45". Answer with evidence, and mark what is inferred:

- **Who** receives this email exactly, and who else reads it (a parent, an accountant, whoever it is forwarded to).
- **What just happened** to them, and what they were doing.
- **Where** they read: phone in the street, Outlook at work, a shared computer.
- **What they know**: words they use and words of the company they do not understand.
- **What they fear** or distrust: fraud, a charge, losing a turn, being sold something.
- **What a mistake costs** them.
- **Language, country, form of address, age range**, and what follows from it: size, contrast, humor.

Where: reviews in app stores and maps, forums, comments, help pages (they answer the real questions), support tickets
and texts if the project has them, tests and data of the product. Read the complaints: they say what the email has to
answer. Copy ideas, never personal data.

## 3. Ask

**Always at least one round before designing for a new sender**, and wait for the answer. Begin with what you found, so
that the person corrects instead of explaining from zero:

> This is what I understood: [brand, in two lines] · [reader, in two lines] · [register, with its reason]. I could not
> confirm: [what]. Before drawing, I need:

Two to four questions, each one with options, its consequence and your recommendation. Choose the ones whose answer
would change the design. Do not ask what is in front of you, nor "do you like it modern?".

| If you do not know | Ask |
| --- | --- |
| Which moment or which reader matters most | "Who is this for first: whoever just signed up, or whoever comes back?" |
| How far the brand goes | "They are funny in the app and plain in the receipts. Which one is this email?" |
| What is fixed | "What do all your emails have to share, and what can change?" |
| Material | "Do you have the logo as a file, the font, earlier emails?" |
| What they like, and what they cannot stand | "Show me one email you would sign, and one you hate" |
| What is true | Hours, prices, conditions, who answers |

### Preferences: consult them, do not decide them in silence

Alignment and tone are taste as much as craft: there is no right answer for everybody. Unless the sheet, the emails of
the sender or the person already say it, include them in the round, **together in one question**, with your
recommendation and its reason:

| Preference | Options, and what each one gives |
| --- | --- |
| **Alignment** | Everything to the left: calm, good with data and lists · Centered in short emails with one action and no data, to the left in the rest: each kind has its shape · Centered |
| **Buttons** | On the axis of the text · Always centered, full width on phones: found in the same place in every email |
| **Logo** | Top left, also when the body is centered: recognized at a glance · Centered · On the object of the idea |
| **Tone** | Formal and neutral, as a bank or serious software · Close and plain · With the personality of the brand, humor included |
| **Form of address and region** | usted, tú, vos; neutral, or of one country |

An informal app does not prove that its emails want to be informal: ask. The answer goes to "Preferences" in the sheet and
holds for all the emails of that sender, so it is asked **once**. If nobody answers, write what you assumed: alignment
by content, and a formal, neutral tone when there is no evidence of another.

What is not a preference: a long paragraph is not centered (each line starts in another place), and what is chosen is
the same in the whole family.

- Everything seems decided: confirm the reading and ask the two things with most risk. One short message.
- **"Surprise me"** gives freedom over the look. It does not say who reads, what is true, nor what cannot change.
- They answer half: use it, and ask again only for what blocks. If they say not to ask, do not insist: assume, and
  write it.
- **Nobody can answer** (automatic run): write the questions, what you assumed and what would change with another
  answer. It goes in the sheet and at the top of the report.

## 4. References

At least three **opened** in this session, with what they teach: one of this same sender or, if there is none, of its
closest world; one of the same situation; one of another sector. How to search: `workflows/reference.md`.

## 5. Decide what is constant

This is what makes a family (`knowledge/22-brand-in-email.md`, "Coherence"):

- **Constant**: the preferences of step 3, logo with its place and size, roles of color, type and its scale, button, voice and form of address,
  ending with its legal identity, one or two gestures.
- **Free**: the idea, the structure, the picture, how loud it is.

With earlier emails: put them side by side, and write what they already repeat. If they contradict each other, choose
with the person which one is right. Do not add a third way.

## 6. Write the sheet and close the gate

Fill in `templates/email-brand.md` and save it as `EMAIL-BRAND.md` next to the emails; with several senders,
`email-brands/<brand>.md`. It is part of the delivery, like the text version. Without personal data or keys.

```
node scripts/brand-check.mjs EMAIL-BRAND.md
```

- **Errors: the gate is closed.** Go back to the step that is missing. Do not fill a cell to pass: the script does not
  know if it is true, and the person will.
- What cannot be found is written `[data: …]`: it passes, with a warning, and is told to the person.

Only then: `workflows/create.md` or `workflows/directions.md`.

## 7. After each email

```
node scripts/brand-check.mjs EMAIL-BRAND.md <folder of the emails of this sender>
```

Look at the last three together, as images at the same size (`scripts/contact-sheet.mjs`). Add the email to "Family", with its idea in one sentence.
What the person corrected and will be valid next time goes to "Constant" with its reason. If a value has to change,
it changes in the sheet and in all the emails, or it does not change.
