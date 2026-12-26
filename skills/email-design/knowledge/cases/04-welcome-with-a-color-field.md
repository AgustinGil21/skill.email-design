# Case 4: a color field that has to survive inversion

*Fictional. The result is `templates/emails/welcome.html`.*

**Context.** Mornington Swim, a pool with small groups at dawn. "A cheerful welcome, with our blue."

**The idea.** List of the subject's things: lanes, clock, chlorine, cold at seven, towel. What the person feels: "And
if I do not dare to go?". The sentence: *the pool seen from the edge, before entering*. Structure: the entire email is
one field of deep teal, with one line of large text that opens it.

**Directions compared**

| | A. Field of color | B. Photograph of the pool | C. Letter from the coach |
| --- | --- | --- | --- |
| Three seconds | Day, hour, lane | "A pool" | Requires reading |
| Without images | Same | Empty | Same |
| Classic Outlook | Same, flat | Without text over the photo | Same |
| Inverted in Gmail on iPhone | **Becomes light** | Photo same, text uncertain | Correct |

**Decision: A**, with the voice of C in the text.

**The problem.** White text on teal, inverted, becomes dark text on light teal. The identity gets lost, but does the
message? In the simulation it was read well, because each cell has its background and each text its color. Two options
remained: `light only`, which stops the inversion there, or accept it. It was accepted: a person with a dark phone at
six in the morning thanks it, and legibility does not suffer.

**In clients that ask for the dark version**, the field stays teal, a little darker, since it already is a dark
design.

**What was discarded.** Icons for "what to bring": three hours with a sentence each. "Welcome to the family". A second
button to the app.

**Copy.** "Tuesday, 7:15. Lane 3 is yours." "Lockers take a pound. You get it back."

**Risk pending.** The real inversion of Gmail was not seen. The report asks for a test on an iPhone before activating
it.
