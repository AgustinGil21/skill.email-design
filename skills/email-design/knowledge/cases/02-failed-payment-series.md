# Case 2: six alarms reduced to three useful emails

*Fictional. One of the emails is `templates/emails/payment-failed.html`.*

**Context.** Fieldnote, a subscription for field research. When a charge failed, it sent six emails in ten days: "⚠️
Action required", "Second notice", "FINAL WARNING"…

**Reframed.** The cards that fail are of three kinds: temporary (the retry solves it), expired (the person has to
act), and people who want to leave. The same alarm for all did nothing for the first, was vague for the second and
annoyed the third.

**Constraints.** The processor retries on days 4 and 8. The product keeps data for 90 days. Law on notices by country,
to confirm with counsel.

| Alternative | For | Against |
| --- | --- | --- |
| Notify at each attempt | Simple | Noise; what repeats is not read |
| Silence until the last | Calm | Little time to act |
| **Three emails, each with a new fact** | Clear | Requires checking the state on sending |

**Decision**

| Day | Fact | Tone |
| --- | --- | --- |
| 0 | It failed, how much, which card, when we try again, nothing changes yet | Calm |
| 8 | The second attempt failed. On 1 February the workspace becomes read-only | Direct |
| Day of the change | It is read-only. What is kept and until when; how to return | Clear, without reproach |

Exits: it is paid, it is cancelled, somebody writes to support. While the series is active, no marketing.

**Copy.** "Your bank declined the charge of €24.00 on the card ending 8802. It does not tell us why." No red, no
emoji; the amount is large.

**Edge case.** In a team, the email goes to whoever pays and to who administers. The others see it in the product,
without the amount.

**Measure.** Payments updated by the person, separate from those recovered by the retry; complaints; people who return
after the change. Limit: if complaints rise, review the second one.

**Not known.** Whether a notice before expiry would avoid the first. It would be the next test.
