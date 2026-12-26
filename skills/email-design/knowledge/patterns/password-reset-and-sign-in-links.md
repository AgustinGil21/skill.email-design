# Password reset and sign-in links

**The reader's question**: "How do I get back in?" and, if they did not ask for it, "Is somebody trying to get in?"

## Decide first

- **Link or code**: see [verification-code](verification-code.md). For a reset, a link to a page; a code when they may
  read on another device.
- **How long**: 15 to 60 minutes for a reset; less for signing in. Write the time.
- **What happens with other sessions** after the change: decide it and say it.

## Anatomy

1. News: "Choose a new password".
2. For which account (the address or name), so that people with several know.
3. Button, with the same verb as the page.
4. Until when, and that it works once.
5. "Not you? Nothing has changed, and you can ignore this email." With a way to report if it happens repeatedly.
6. The address in full, for those who do not trust the button. Only if it is short and readable.

Example: `templates/emails/password-reset.html`.

## Technical

- `GET` opens the page; the token is consumed when the form is sent. Scanners of corporate mail open links
  ([18-security](../18-security-and-links.md)).
- Without click tracking.
- Asking again invalidates the previous one. In the thread people open the old one: its page must offer a new one.
- Another email **after** the change: "Your password was changed", to the same address, with what to do if it was not
  them.

## States

| Case | What they receive |
| --- | --- |
| Address without an account | Same message on screen. Optional email: "Somebody tried to reset a password with this address, and there is no account" |
| Account that enters with Google or Apple | "Your account signs in with Google", with that button |
| Suspended account | The reason and who to talk to; do not send a useless link |
| Several requests in a row | A limit, and a normal message, not an alarm |

## Copy

- Subject: "Reset your Ostra password". Not "Oops, forgot something?".
- Without blame, without jokes; whoever is locked out is in a hurry.

## Frequent mistakes

- "This link will expire in 24 hours" while the system says 1.
- The security text in grey at 11 px: it is the most important text for somebody who did not ask.
- Two buttons: "Reset" and "Visit our website".
- Link shortened or with a domain from the ESP: looks like phishing.

## How to know

Percentage that finishes, time to finish, links opened when expired, tickets.
