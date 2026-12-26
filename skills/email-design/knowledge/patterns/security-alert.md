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
