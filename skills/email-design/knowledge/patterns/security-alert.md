# Security alerts

**The reader's question**: "Was it me?" and "What do I do now?" The large majority was them: calm first.

## Decide first

- **Does it deserve an email?** Each false alarm teaches people to ignore the true one. New device, change of
  password, of address, of payment data, creation of a key: yes. Each sign-in: no.
- **Severity**: informative ("new sign-in"), needs an answer ("confirm it was you"), already acted ("we closed your
  sessions"). Do not use the same tone.
- **Who**: when the address changes, both; in a team, the person and perhaps who administers it.

## Anatomy

1. The fact, in the heading: "New sign-in to your account".
2. Facts as a table: when (with zone), device, approximate place.
3. **"If it was you, there is nothing to do."**
4. If not: one action, the most useful ("Secure your account"), and the way without a link: "open the app, Security".
5. What you will never ask.

Example: `templates/emails/security-alert.html`.

## Data

- Place by IP is imprecise: write "approximate", and do not put a map.
- Readable device: "Firefox on Windows", not the complete user agent.
- The hour in the person's zone, with the zone.
- Do not reveal data in the notice: last characters, not the complete number.

## When the address itself changes

Three messages: to the new address, a confirmation (code or link); to the **old one**, a notice with how to stop it,
without showing the new one in full; and nothing changes until it is confirmed.
[Skillshare](https://mobbin.com/screens/a8a23064-653e-42d1-9024-58e2eef97899) confirms from the current address and
explains what to do without access to it; [AWS](https://mobbin.com/screens/36aad6be-2e2a-4e92-a8c5-5f4f23824d6f) shows
both addresses on the screen; [Kraken](https://mobbin.com/screens/386a5dfe-b921-42e0-9f26-308a83da6eb0) asks for a
code from each. For a new device, [Kraken](https://mobbin.com/screens/a78ed891-ceb0-488e-8757-acc103c5d9b5) says
afterwards where to see the list.

## Copy

- Subject: "New sign-in from Leeds". Not "⚠️ URGENT: suspicious activity".
- Without "If this wasn't you, act immediately!!!". Say the action.

## Frequent mistakes

- Red all over, padlock, exclamation: identical to phishing.
- Button "It was me" that does nothing when pressed.
- `GET` link that closes sessions: a scanner would press it.
- No way to act if the person no longer has access.
- Marketing in the footer.

## How to know

Real compromises reported from the email, false alarms, time until the account is secured, and phishing imitations
that copy it: the more plain and consistent yours is, the easier to tell them apart.
