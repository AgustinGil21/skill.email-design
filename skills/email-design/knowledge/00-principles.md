# Principles of email design

An email is a document that a stranger's software opens, edits and draws, in a place where it competes with other
people's messages, read in seconds by somebody who was doing something else. Every rule in this skill comes from one
of these ten principles. When two collide, the order below says which gives way: the lower one. They serve what the
person wants to achieve: within them there are many good emails, and which one is their decision.

1. **It must arrive, and it must be wanted.** The best layout in a spam folder is not a design. Consent,
   authentication and a recognizable sender come before pixels ([16-deliverability](16-deliverability.md),
   [17-law-and-consent](17-law-and-consent.md)).
2. **It must be safe to act on.** People are taught to distrust emails. A message that looks or behaves like phishing
   teaches them the wrong lesson, or gets deleted ([18-security-and-links](18-security-and-links.md)).
3. **One message, one reason, one next step.** If the news cannot be said in one sentence, it is two emails or none.
4. **The news comes first, everywhere.** In the subject, in the preheader, in the first heading, in the plain text
   part. Many readers will only see one of those four.
5. **It reads in the worst client.** Images off, styles stripped, Word drawing it, colors inverted, 200% zoom, a
   screen reader. The message survives all of them; the polish may not.
6. **Robust base, richer where possible.** Tables, attributes and inline CSS carry the meaning; rounded corners, web
   fonts and media queries improve it. Nothing essential depends on the second group
   ([01-how-email-renders](01-how-email-renders.md)).
7. **It looks like someone.** A person should recognize the sender with the logo covered: type, color, space and voice
   are enough ([26-art-direction](26-art-direction.md)).
8. **Real data decides the layout.** Design with the longest name, the empty field, the twenty-item order and the
   German version, not with the sample ([14-personalization-and-data](14-personalization-and-data.md)).
9. **Leaving is as easy as joining.** The way out is visible, works in one step and is respected at once.
10. **Say what was checked.** A simulated client is not a client. Name what was seen, where, and what nobody has seen
    ([20-testing-and-verification](20-testing-and-verification.md)).

## Conflicts that come up often

| Conflict | Resolution |
| --- | --- |
| Brand wants a custom typeface; classic Outlook and Gmail will not load it | Choose a fallback that keeps the character, set it explicitly for Outlook, and test the design in the fallback first. An image of the headline costs principle 5 |
| Marketing wants a banner in a receipt | The receipt loses its clarity and may become commercial in law. Put it below the proof of purchase, small, or send it separately |
| The designer wants a picture as the hero; many readers see a blank box | Live text says the news; the picture supports it and has alt text that says what it shows |
| Everyone wants their link in the newsletter | Rank by what the reader gains. What does not fit goes in the next one |
| Dark mode breaks a brand color | Protect legibility first, recognition second, the exact hex last |
| The legal team wants the terms on top | Keep what the law requires to be prominent; the rest goes under the action, in plain words |

## The three-second test

Look at the message as it appears in a phone list, then at the first screen after opening. In three seconds each, a
person who knows the sender must be able to say: who it is from, what happened, and what they have to do, including
"nothing". If they cannot, fix the words before the layout.
