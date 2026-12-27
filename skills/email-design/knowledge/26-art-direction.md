# Art direction for emails

Constraints do not explain why most emails look the same; defaults do. With one column, system type, flat color and
space it is possible to make something nobody confuses. The files in `templates/emails/` try to show it.

## Register: how far to go

Decide it before looking for ideas. It comes from evidence, not from the kind of email nor from what worked last time.

| Look at | Asks for restraint | Allows play |
| --- | --- | --- |
| **How the brand speaks today**: website, app, emails, advertising | Precise, institutional, few adjectives | Jokes, objects of its own, slang |
| **Who reads and how** | Any age, in a hurry, will file or forward it, has been deceived by false emails | Chose the brand, reads for pleasure |
| **The moment** | Money out, health, law, security, bad news | Arrival, launch, celebration |
| **What a misunderstanding costs** | A claim, a missed deadline, a fraud | Nothing serious |

Write one line with the conclusion: "BBVA, adults who fear phishing, money already charged: sober; the idea is to answer
why it went up". If the signs contradict each other, the moment and the cost weigh more than the brand: a funny brand
is also plain when it charges twice by mistake.

**Sober is not generic, and creative is not funny.** In a sober email the idea is in the information: which question is
answered first, which comparison saves a call, what is left out, one typographic decision held to the end. An object,
a pun or an illustration there takes away credibility.

If the last emails went well with a resource (an illustrated object, a scene, a big number), that is the reason to
doubt it in the next one, not to repeat it.

**Propose the register, and consult it.** It is a preference of the person too. An informal app is not proof that its
emails want to be so. Without evidence and without answer: formal and neutral, as serious software or a bank writes.

## Find the idea

1. **Write what the reader feels before and after.** "Is it today?" becomes "It is today, at 20:30".
2. **List ten concrete things of the subject**: objects, papers, signs, units, verbs, sounds. Workshop: truing stand,
   ticket with carbon copy, spoke length. Pool: lane rope, chlorine blue, clock on the wall.
3. **Take one and turn it into structure**, not into an ornament. The ticket gives a column of facts aligned with a
   big number. The lane gives a full field of color and one line. A picture of a bicycle in the corner gives nothing.
4. **State it in one sentence**: "An order ticket from a workshop that knows your bike." Everything that does not help
   that sentence goes.

If the sentence works for any other company ("clean, modern and friendly"), there is no idea yet.

## Materials that survive everywhere

| Material | How to push it |
| --- | --- |
| Scale | A figure at 72 px next to text at 16 px. The jump, not the size, gives character |
| Type | Georgia set well; Verdana small and wide; Arial Black in two words; mono for data |
| Color | One field from edge to edge; a ground that is not white; two inks |
| Space | An empty third before the headline; a narrow column at the left of a wide sheet |
| Lines | Hairlines as in a timetable; a thick rule once |
| Rhythm | A long story, two short ones, a list |
| Words | A headline that no competitor could sign |
| Picture | One, real, full width, or none |

## Families to compare directions

They are points of departure to look for differences, not styles to apply, and the list is not closed: the best answer
may be in none of them.

- **Document**: ticket, invoice, timetable. For information people keep.
- **Letter**: text, narrow, signed. For news from a person.
- **Poster**: three words and a color. For one event or offer.
- **Page**: masthead, columns of a magazine, serif. For reading.
- **Object**: the product and its label. For shops with good photographs.
- **Signal**: a number and nothing else. For codes, amounts, dates.

Two directions are different if they change the structure and what dominates. Same layout with other colors is one
direction. Use `templates/directions.md`.

## An object made of slices

An object can hold live text: a cup, a ticket, a jar, a box, a door.

1. Image on top, **live cell** in the middle, image below. The data goes in the cell, with its real background color.
2. Each image is **transparent** where it touches a color of the email. When a client inverts the cell, no seam shows.
   Curved edge: a thin image with only the shape of the neighbor, over the color of the cell.
3. All to the same width, in a table with `max-width`; images fluid, with `display:block` and `font-size:0` in their
   cells. Look at 320, 375 and 680 px for hairlines between slices.
4. Labels of the real object carry the data: the boxes that a barista ticks can say name, hour and "share with:
   nobody".
5. With images off, the cell alone must still work. The logo inside the object needs its alt.
6. Handwriting with a system stack that ends in `cursive`: it changes with the system, so only for short values.

Draw it for that brand. Do not repeat the same object in another one.

## References, and what to take

- [Nike Run Club](https://mobbin.com/screens/b689bdd6-045d-4e4d-8785-ef053793b835) (an app screen): one giant figure
  and three that support it.
- [A Squarespace template](https://mobbin.com/screens/2377461e-25af-488a-99af-ee2c1c8e8b09): one ground color carries
  the identity.
- [Artsy](https://mobbin.com/screens/173573f7-9203-4ded-bf93-a716b9ee8b94): the work leads and the frame disappears.
- [Medium Daily Digest](https://mobbin.com/screens/f448ee2e-187c-4006-a666-2075c37b7dcb): masthead and rhythm do the
  work.

Take the principle, never the drawing. The whole collection, with what works and what fails, is in
[cases](cases/README.md).

## Test of character

1. Cover the logo. Whose is it?
2. Change the name of the company for a competitor's. Does it still hold? Then it is not specific.
3. Remove the pictures. Is there still an idea?
4. Put it next to three real emails from the sector. Is it the one you would remember, for a good reason?
5. Cover the top half. Does the bottom still belong to this email, or could it close any other?
6. Put it next to your last emails for other senders (`slop/README.md`, "Your own patterns").
7. Look at it in Word's rendering. Is the idea still there, even if the finish is not?

## Restraint by moment

Bad news, security and money that failed ask for calm: there, character is precision and a good sentence. A code, a
receipt or a shipping notice can admit more, if the brand and its readers do ("Register") and the fact is still found
first. How far to go is a question for the person, not a rule.
