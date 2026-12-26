# Card: it looks broken

The compact version of `workflows/debug.md`.

## Sequence

1. **Which client exactly**: product, version, system, account, light or dark, zoom, received or forwarded. "Outlook"
   is five things.
2. **Get the received source** (`.eml` or "Show original") and a screenshot.
3. **Compare** with what you built. Different: the cause is the ESP or the transport.
4. **Look up the symptom**: `knowledge/clients/bugs.md`, then the file of the client.
5. **One hypothesis, one proof.** `scripts/client-support.mjs`; reduce the email until ten lines fail.
6. **Smallest fix**, that does not worsen the others. Prefer to remove a cause over adding a hack.
7. **Check the rest**: lint, six simulations.
8. **Ask for confirmation** in the client if you cannot open it. Until then: "should", not "fixed".

## Fast table

| Symptom | First suspicion |
| --- | --- |
| Everything wide in Outlook | Ghost table lost |
| Times New Roman | Font |
| Button without a box | `bgcolor` on the cell missing |
| White lines | Values that are not multiples of 4 |
| Without phone styles in Gmail | Block discarded, or account from another provider |
| Tiny on iPhone | Something wider than the screen |
| Unreadable in dark | Only text or only background changed |
| Cut at the end | Over 102 KB |
| "Link already used" | A scanner |
| Broken word or link | Line over 998 characters |

## Non-negotiables

- Do not guess from a template when the received email exists.
- Do not add five fixes at once: nobody will know which one worked.
- Write down the fix: client, version, date, cause.
- If it was the platform, say it, and make the template more resistant.

## Report

Cause, with evidence · change · what was checked · who must confirm what, in which client · how to prevent it.
