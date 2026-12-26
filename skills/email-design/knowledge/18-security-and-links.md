# Security, trust and links

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: scanner behavior, sign-in standards.

The reader of a security email has two questions: *is this real?* and *am I in danger?* Design answers both before
asking for a click.

## Not looking like phishing

| Phishing does | So your email |
| --- | --- |
| Alarms and hurries | States facts, with time and place, in a normal tone |
| Hides the destination | Links to its own domain, and names it |
| Asks for data | Never asks for passwords, codes or full card numbers by email, and says so where it helps |
| Is vague | Names the account, the device, the last four digits |
| Has only one way out, the button | Offers the other: "or open the app and go to Security" |

Several companies tell people how to recognize their messages:
[Contra](https://mobbin.com/screens/2145b44e-5342-4ac0-8458-b62eb58bd666) names its official domain. A page on your
site listing your sending domains helps support as well.

## Links that act

1. **A `GET` never changes state.** Scanners such as Microsoft Safe Links open addresses before or while the person
   clicks. The link opens a page; a button on it sends a `POST`. This holds for confirming an address, accepting an
   invitation, unsubscribing and signing in.
2. **One use, short life, server-side.** Tokens long and random, invalid after use and when a newer one is issued. Say
   the expiry as an hour when the window is short.
3. **An expired link is a normal case.** Its page says what happened and offers a new one with a single action.
4. **Works on another device.** People ask on a computer and open the email on a phone. A code beside the link solves
   it.
5. No secret or personal data in the address. Referrers and logs keep it. The landing page of a token must not load
   third-party scripts.
6. **Tracking off for sensitive links.** The redirect of an ESP changes the visible domain, breaks app links, and
   leaves the token with a third party.

## One-time codes

- Six digits, large, selectable, without separators. In the first line, so that it appears in the notification if that
  is acceptable.
- The validity and one warning: "We will never ask you for it by phone or chat."
- No button: the person is already in another window waiting to type it.
- Autofill from Mail works in Apple's systems, but the format that binds a code to a domain is documented for SMS
  only. Do not promise it.
- Emailed codes can be phished in real time. For accounts with value, passkeys are the real answer; the email then
  only informs.

## What not to reveal

- "Reset your password" for an address without an account: answer the same on screen, and send (or not) an email that
  says that no account exists.
- Security messages go to the old **and** the new address when the email changes, without showing the new one in full.
- Do not include the message of an unknown person as if it were yours; do not turn it into a link.

## Attachments

Avoid them. If the document must go: PDF with a clear name (`halden-invoice-HC-20418.pdf`), mentioned in the text, no
password in the same email.

## Forgery

DMARC with an enforced policy (quarantine or reject) prevents others from sending as your exact domain; monitoring
alone does not. Lookalike domains remain. It also opens the way to BIMI.

Sources: [Microsoft on Safe Links](https://learn.microsoft.com/en-us/defender-office-365/safe-links-about), [Apple on
one-time codes](https://developer.apple.com/documentation/security/one-time-codes.md), [FIDO Alliance on
phishing](https://fidoalliance.org/wp-content/uploads/2025/03/Passkeys-The-Journey-to-Prevent-Phishing-Pt1.pdf).
