# Case 3: "it looks broken in Outlook", without having Outlook

*Fictional: a composite of common breaks.*

**Request.** "Customers say that the newsletter looks horrible in Outlook. Fix it."

**First: which one.** Classic for Windows (Word), new, web or phone are different problems. A screenshot was asked
for: menu ribbon on top, Times New Roman, everything the width of the window. Classic.

**Second: which source.** The `.eml` received was asked for, not the template. Comparing them showed that the sending
platform had minified the HTML and **removed the conditional comments**. The template was fine.

| Symptom in the screenshot | Hypothesis | Evidence |
| --- | --- | --- |
| The complete width | Ghost table missing | It was in the template, not in the received one |
| Times New Roman | The font rule inside `[if mso]` missing | Same |
| Button without background | Color only on the link | Yes, in the template: a real mistake |
| Hairlines | Line heights of 23 and 25 px | Yes |

**Options.** Rewrite the template (would not solve the cause); disable minifying in the platform; move Outlook's
essentials to attributes that survive (`width`, `bgcolor`, `align`).

**Decision.** The second and the third: disable it, and also give the button's cell its `bgcolor` and use multiples of
4. That way, if somebody enables it again, it degrades with dignity.

**Verification.** `simulate --only outlook-word` to see that the structure holds. A person on the team with Outlook
opened the sending test at 100% and 125% and returned two screenshots. The report says exactly that: checked on that
version, not on others.

**Prevention.** A check of the received `.eml` was added to the sending list, and lint on the output instead of on the
source.

**Lesson.** Compare received with built before touching anything.
