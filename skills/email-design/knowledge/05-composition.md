# Composition: hierarchy, space and rhythm

An email gets one glance and then, perhaps, a reading. Composition decides what the glance finds.

## The first screen

On a phone, the client's own header takes a third of the screen. Below it, 350 to 450 px are yours. They should
contain, in this order: who (small), the news (large), and either the action or the fact that makes an action
unnecessary. A decorative picture there pushes the news out.

A logo is a signature, not a title, unless it is part of the idea. The client already shows the sender's name and
picture; 24 to 32 px high is enough. In [a Webflow order
email](https://mobbin.com/screens/23187e9f-0f44-4f2c-9908-f73e1fa1dfff) the logo is larger than the message.

## One thing dominates

Choose what the email is about and give it the largest size: a date, an amount, a code, a name, a sentence. The rest
steps back. In [a Chipotle order](https://mobbin.com/screens/f152a315-2b0f-4eec-854e-f421521060e1) the arrival time is
the headline; [Nike Run Club](https://mobbin.com/screens/b689bdd6-045d-4e4d-8785-ef053793b835) shows one number huge
and three small. If everything is bold, colored and boxed, nothing is.

The hero does not need to be the brand's sentence. "Arrives Thursday" beats "Thanks for your order" because it answers
the question the reader had.

## Light

Little text, much air, one action, and no block that repeats the heading. Before adding, remove: if a section can go
without anybody asking for it, it goes. Professional and alive, not a toy: the measure is showing it to a customer or a
boss without explaining anything.

## Objects of the product

An order, a ticket, an event or a plan is copied from how it looks in the product. Open the screen or the component first;
without access, ask for a capture.

- Identifier and state on top, the state with its mark and color.
- Properties in rows of label and value, in the same order. Not colored pills, which break in two lines on a phone.
- Each value with the symbol and color it has there: priority with its icon, exported to PNG and with its word next to it.
- Color only where it matters in the product. If everything has color, the state is lost.
- Only the fields that this email needs; the rest is one click away.

## Three levels, clearly apart

| Level | Typical size | Contains |
| --- | --- | --- |
| News | 28 to 52 px | The h1 or the key fact |
| Reading | 16 to 18 px | Everything needed to understand and act |
| Reference | 13 to 14 px | Numbers, conditions, footer |

Two sizes that differ by 2 px are the same size drawn by mistake. Let size, weight **or** color carry a difference;
using all three on every level is noise.

## Space

Use steps of a multiple of 4 (4, 8, 16, 24, 32, 48, 64). Word converts pixels to points, and multiples of 4 come out
whole, which also avoids hairlines between rows.

- **Close what belongs together, separate what does not**: 4 to 8 px between a label and its value, 16 between
  paragraphs, 32 to 48 between sections. The space above a heading is larger than the space below it.
- Uneven space is deliberate: a large empty field before the headline gives it weight. The same 24 px everywhere looks
  like a form.
- Space before lines, lines before boxes, boxes before backgrounds. Each step adds ink that must be worth it.

**Crowded is not always lack of padding.** If the text is squeezed into part of the width (a column of labels at the
left, a table with one column too many), more air between rows does not solve it. Give the content the whole width,
remove a column, or put the explanation under its fact.

## Dividers and boxes

A hairline separates rows of the same kind. A tint groups something that is not part of the main text. A box with a
border and rounded corners says "object". Never put a box inside a box, and never paint a colored stripe on one side
of a box: it is the most repeated tell of generated design and it is banned in this skill ([slop](slop/README.md)).

## Rhythm in a longer email

Vary the weight of the sections: a large story, then two short ones; a full-width picture, then text. Five identical
modules make the reader skip all five. A [Medium
digest](https://mobbin.com/screens/f448ee2e-187c-4006-a666-2075c37b7dcb) repeats a row, and works because the rows are
the content and the masthead gives them a voice.

## The end

The last screen is reached by the most interested reader. Give it something: the action again if the email is long, a
real signature, an invitation to reply. Then the footer, quiet and readable, not grey on grey at 10 px.

## Self-check

Blur the screenshot until the words disappear. The largest shape should be the news and the most colorful one should
be the action. Then cover the logo: is it still this sender?
