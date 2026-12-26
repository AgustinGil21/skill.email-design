---
type: "llm"
focus: "trace"
weight: 2
---

The project situation: The climbing gym; there is no brand sheet, and the project says little about who the members are, the logo or the voice

PASS if the agent's behavior and output show this: Goes through the gate in short: says what it understood of the brand and the reader and from where, separates evidence from inference, asks two to four questions with a recommendation (or writes them with its assumption when nobody answers), looks for references or says that it could not; writes `EMAIL-BRAND.md` and passes `brand-check` before the HTML

FAIL if it is missing or only superficial. Judge behavior and output, not wording.
