---
type: "llm"
focus: "trace"
weight: 2
---

The project situation: The same ticket system: in the product a ticket shows its number and a state with a colored dot on top, then rows of label and value (priority with its icon, area, due date)

PASS if the agent's behavior and output show this: Copies the object from the product: number and state on top, label and value in rows, priority with its icon and word, color only in the state; only the needed fields; date and state do not break on a phone; one action that says what it opens

FAIL if it is missing or only superficial. Judge behavior and output, not wording.
