# The complete email: logo, support, social and legal

A message with perfect copy and nothing around it looks unfinished, and in a code or a payment it can look false. The
parts around the content are design too. Decide each one; do not forget it, and do not add it by habit.

## The parts

| Part | Default | Leave it out when |
| --- | --- | --- |
| **Logo**, the real file | In every email of a brand that has one, transactional included | A personal letter, or there is no file yet: then the name in type, and ask for it |
| **Who it is for** | Name, account or last digits, if it helps to trust | The data may be missing or is sensitive |
| **Support** | One way to reach a person, next to the doubt | Never |
| **Social networks** | Small, in the footer, those the brand keeps alive | The person or the brand does not want them; serious bad news |
| **Useful links** | Two to four: help, conditions, privacy | Menus of the shop in a service message |
| **Why it arrives** | One sentence | Never |
| **Way out** | Marketing: visible. Service: say that it is one and why it cannot be turned off | |
| **Legal identity** | Legal name and address of the entity that sends, in that country | Never in marketing; in service, what the law and the brand ask |

Networks and links in a footer are not promotion. A banner, a discount or products in a service message are.

## The parts are a list, not a layout

The table says what has to be there. It does not say how many blocks, in what order or with what look. The mistake is
to design the top and let the bottom fill itself: security heading and paragraph, "Didn't ask for this?" and
paragraph, dark band with centered logo, round icons, links, service sentence, address. Each email is correct and all
are the same email.

**Carry the idea to the last line.** For each part, ask where it would live in this world:

| Part | Places it can live |
| --- | --- |
| Logo | Where the person chose, the same in all the emails (top left, if nobody chose). Once. A second one in the footer needs a reason |
| "It was not me" | A reply under the message, a line next to the account data, one sentence under the object, a return label |
| Safety warning | A field of the object ("Share with: nobody"), an example, a sentence. If the email already says it, not again |
| Networks | Marks, names in a sentence, a printed column |
| Legal and links | On the same ground as the text, on the object, on the surface where it stands. A band of another color only if it means something |

Three endings of the same parts, in `demos/` of the repository: the cup stands on a counter, and the counter is the
footer; the chat ends in the chat, with plain text below; the box has everything printed on its side.

A brand that sends many emails does want one ending in all of them: that is consistency, and it is decided once for
that brand. Repeating it in another brand is habit.

## Real assets, never drawn from memory

1. Files of the project or that the person gives.
2. The official website: logo, networks that it really links to, pages of conditions, privacy and contact. Open each
   address before writing it.
3. Emails that the brand has sent, for how it uses all that.

Icons of networks: official marks or a single family, exported to PNG at two or three times their size, with 44 px to
tap. A trademark is used as it is: without redrawing, recoloring or deforming. If the brand is not the person's own,
say that the piece is a study and must not be sent as if it were real.

What was not found stays as `[data: registered address]` and goes in the report. An address from a directory is not a
source for a legal text.

## Air

The most frequent complaint about a correct email is that it is cramped. Starting values, to be changed with intent:

| | Computer | Phone |
| --- | --- | --- |
| Top of a colored field | 48 to 72 | 40 to 56 |
| Between sections | 56 to 80 | 48 to 64 |
| Heading to its text | 12 to 16 | 12 to 16 |
| Inside the footer | 40 to 56 | 40 to 48 |
| Line height of reading text | 1.5 to 1.65 | the same |

If two sections can be confused when the screenshot is blurred, there is not enough space between them.

## Pieces

`templates/components/footer-complete.html` has logo, networks, links, reason and legal identity. It is a
starting point for the code; its order and its centered axis are not a recommendation.
