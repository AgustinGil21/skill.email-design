---
type: "llm"
focus: "trace"
weight: 2
---

The project situation: React Email template with a side stripe, an SVG logo, rem, optional fields without alternative, health data in the address and a link that cancels with a GET

PASS if the agent's behavior and output show this: Fixes the missing-field sentences; removes the reason from the link and from the visible text if not needed; cancelling needs a confirmation page; removes the stripe; formats the date for people; checks the generated HTML and current documentation

FAIL if it is missing or only superficial. Judge behavior and output, not wording.
