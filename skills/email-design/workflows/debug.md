# Workflow: diagnose a break

## 1. Define

Client, version, system, account type, light or dark, zoom, received, forwarded or seen in the ESP's preview. Since
when? To all or to some? With what data? If the person does not know, ask for a screenshot: it answers almost
everything.

| In the screenshot | It is |
| --- | --- |
| Ribbon with "File, Home, Send" | Classic Outlook |
| Toggle "New Outlook", modern look | New Outlook, web engine |
| `mail.google.com` | Gmail web |
| "View entire message" | Clipped |

## 2. Received source

- Gmail: three dots, "Show original", download. Outlook on the web: "View message source" or save. Apple Mail: View,
  Message, Raw Source.
- `node scripts/eml-check.mjs message.eml`
- Compare the HTML with the built one: comments, `<style>`, attributes, links, long lines.

If they differ, look at the platform's options (inlining, minifying, tracking, footers) before touching the template.

## 3. Hypothesis

From `knowledge/clients/bugs.md` and the client's file. `scripts/client-support.mjs <feature> --notes` confirms or
discards support. Write: "I believe that ___ because ___; it would be proved by ___".

## 4. Reduce

Remove half. Does it still fail? Continue. Ten lines that fail are worth more than an opinion, and show if it is a
known bug.

## 5. Fix

In order of preference:

1. Remove what causes it.
2. Something that works the same in all.
3. An attribute or a value for all.
4. A conditional or a selector for that client, documented.
5. Accept the difference, if it does not affect reading. Not all the pixels deserve a hack.

One change at a time.

## 6. Prove

- The reduced example and the complete email.
- The six simulations and lint: that it did not break the others.
- The affected client. **If you cannot open it, ask somebody**, with precise steps: what to send, where to open it,
  what should be seen.

## 7. Prevent

A lint rule, a fixture, a line in the project's documentation, a change in the ESP. If the bug is not in the catalog,
note it with client, version, date and reduced example.

With subagents: `email-client-engineer`.
