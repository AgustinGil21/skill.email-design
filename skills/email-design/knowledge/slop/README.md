# Slop catalog for emails: what to avoid, item by item

The mandatory list of autopilot choices that make an email look generated, sound like nobody, or treat the reader as a
target. `scripts/slop.mjs` finds a few text patterns; the rest needs reading and judgment.

## The rule

1. **Read the core list before making, and the file of each area before finishing.**
2. **Every item is banned by default.** Keeping one needs a reason tied to evidence: the brand's real identity, an
   explicit request, a client limitation, a requirement. "It looks modern" and "everybody does it" are not reasons.
   **Hard bans** are stricter.
3. **Replace, do not only remove.** Take the replacement from the sender's world and the reader's question.
4. **Report**: files used, what was fixed, what was kept and why.

| You are making or reviewing | Read |
| --- | --- |
| Anything | The core list below |
| Layout, color, type, images | [01-visual](01-visual.md) |
| Subject, body, button, footer | [02-copy](02-copy.md) |
| HTML you deliver | [03-code](03-code.md) |
| Marketing, sequences, consent, unsubscribing | [04-inbox-and-dark-patterns](04-inbox-and-dark-patterns.md) |

## The core list (read every time)

Three or more of these and the email is not designed yet.

1. White rounded card with a shadow on `#f4f4f4`, logo centered on top, everything centered below.
2. A purple, indigo or blue-to-pink gradient in the header or the button.
3. A decorative 3D or flat illustration of an envelope, rocket, padlock or people waving.
4. "Welcome aboard! 🎉", "We're thrilled", "We hope this email finds you well".
5. Three columns with icon, two-word title and a vague sentence.
6. Emoji as bullets, as icons or in the subject to attract attention.
7. A small label in spaced capitals above each heading ("WHAT'S NEW").
8. "Click here", "Learn more", "Get started", "Submit".
9. Two or more buttons of equal weight.
10. Subject that hides the news: "Important update", "You won't believe…".
11. False urgency, counters, "Last chance" three times in a month.
12. Invented proof: "Trusted by 10,000+ teams", round figures, quotes from "Sarah K."
13. Beige paper, thin serif and terracotta on anything that wants to look "crafted".
14. A row of social icons of networks the brand does not use, or without real links.
15. Grey 10 px footer with the unsubscribe link camouflaged.
16. First name inserted three times.
17. A promotional banner in a receipt or security message.
18. The whole email as one image.
19. "Hi {{first_name}}," left as it is, or "Hi ,".
20. Lines, boxes and tints around each paragraph because there was space.
21. "It's not just X, it's Y"; three adjectives in a row; a dash in each sentence.
22. A `noreply` sender that signs "with love, the team".
23. **Your own mold**: the sections, order, axis and ending of the last email you made, with other colors and logo.
24. A clever top and a generic bottom: the idea ends at the first fold and the rest is headings with paragraphs.
25. The same warning said three times in different places.
26. Play where the reader wants certainty: a pun on an invoice, an illustrated object on a bank notice.

The list describes habits, not sins. What the person asks for, or what the brand really is, wins: do it well and say
it in the report.

## Hard bans (only an explicit request in this conversation unlocks them)

| Banned | Why | Do instead |
| --- | --- | --- |
| **A colored stripe on one side of a card, notice, row or cell** (`border-left`, `border-right`, a narrow colored cell) | The most repeated mark of generated design; it says nothing, and as color alone it does not reach everybody. Tables make it easy, and that is why it appears so often | Begin with the word that matters ("Nothing changes before 1 February"), tint on all sides, or nothing |
| **Fake `Re:`, `Fwd:`, fake personal notes or fake system alerts** | Deceives. Forbidden by Google's rules and by several laws | Say what it is |
| **Invented facts**: reviews, figures, scarcity, deadlines that restart | Harms the reader and exposes the sender | `[data: …]` until it exists |
| **Hidden or obstructed way out** | Illegal in many places, and complaints cost more | Visible link, one step |

A colored band across the full width, a quotation rule in long text and a timeline are not side stripes.

## Your own patterns

A catalog only knows the habits of others. Yours appear when the emails are side by side.

1. Write the skeleton of this email in one line, without brand or colors: "colored field with object · heading and
   paragraph · question and paragraph · dark band with logo, icons, links, address".
2. Do the same with the last three you made for other senders: the ones in this conversation, `demos/`, the previews
   of the project. Open the images, not the memory.
3. **Two or more rows in common, in the same order: redesign those rows** from the idea of this email. Changing color,
   type or alignment does not count.
4. Compare also the sentences: same formula of headline ("Name, your X is ready"), same question, same joke in two
   halves, same sample name and hour.

It does not apply inside one brand, where repeating the constants is a system (`knowledge/22-brand-in-email.md`,
"Coherence"), nor to what conventions ask for: subject with the
code, visible unsubscribing, legal identity. What changes there is the form.

## Final pass

- [ ] Logo covered: could it be from another company?
- [ ] Every figure, name, quote and date is real or marked `[data: …]`
- [ ] Every color, size and image was decided, and I can say why
- [ ] Every sentence would be said to a person in front of me
- [ ] Declining, leaving and complaining are as easy as accepting
- [ ] Next to my last emails for other senders, the skeleton is different from top to bottom
- [ ] Next to the other emails of this sender, it is the same family and another email
- [ ] No hard ban
