# Invitations

**The reader's question**: "Who invites me, to what, and is it real?" Often they do not know the product.

## Decide first

- **The person is the news**, not your brand: "Marta Rinaldi invited you to Harbour Lane".
- **The look is that of the product**, although an organization invites: it is named in the text, without its colors
  ([22-brand](../22-brand-in-email.md), "Whose email is it?").
- **What will happen on accepting**: account creation, visibility for others, cost. Say it before the click.
- **Message from the inviter**: allowed, short, quoted and escaped. It is a door for spam: limit and moderate.

## Anatomy

1. Who, to what.
2. What it is, in one line, for whoever does not know it.
3. What role and what it permits: "You can edit plans; you will not see billing".
4. "Accept the invitation".
5. With which address it works, until when.
6. How to ignore it or decline it, and how to stop receiving them.

Example: `templates/emails/team-invite.html`.

## The landing page

It is where invitations fail. Cases:

| Case | Good solution |
| --- | --- |
| Signed in with another account | Say with which, offer change: [Asana](https://mobbin.com/screens/45822a5a-03de-4294-9a4d-4030072fba41), [hilos](https://mobbin.com/screens/509e8fe1-9d4e-4e84-a8a8-f83cf2478348) |
| Already signed in correctly | "Continue as…": [Vercel](https://mobbin.com/screens/b1694ff0-61f0-4395-bd9a-afaadad03541) |
| Wants to decline | Same level: [PlanetScale](https://mobbin.com/screens/a40a607c-05dc-4b2a-a05d-a455ef343d92) shows who invites and lets them refuse |
| Cancelled or expired | "Ask Marta for another", with a button that asks for it |
| Already accepted | Enter |

Do not take the chance to obtain consent for marketing with a box already ticked, as in [Revolut
Business](https://mobbin.com/screens/1adfedc9-aab7-4259-9dd4-e99472614fa2).

Do not lose the context at sign-in: [Retool](https://mobbin.com/screens/81434227-c536-402a-b0cd-e684a2f3c95d) repeats
who invites and to which address; [Slack](https://mobbin.com/screens/d6387b62-7064-440a-8f14-3b87661c1347) also shows
who has joined, and spoils it with a box for advertising already ticked.
[Midday](https://mobbin.com/screens/f738f969-f191-47de-85d4-d3493118ea47) shows a generic sign-in.

## Event invitations

Date, hour with zone, place, who else, cost, until when to answer; attached calendar only after saying yes. Yes and no
with the same weight ([Homerun](https://mobbin.com/screens/fc544332-4b39-4467-a673-7726bbc4a1a6)).

## Reminders

One, a few days later, if it is still open, and say that it is the last. Whoever invited can resend or cancel from the
product ([User Interviews](https://mobbin.com/screens/c4bd4a59-0d4e-4447-a526-9705bda0c52d)).

## Copy

- Subject: "Marta invited you to Harbour Lane on Ostra". Sender: "Marta Rinaldi via Ostra", if policy permits it,
  never the exact address of Marta.
- Not "You've been invited to collaborate!".

For events: [Notion](https://emaillove.com/notion-team-email-design) (hour, session, who speaks, and how to follow it from
home), [Stripe](https://emaillove.com/email-inspiration-from-stripe-9) (date and place as in a program), [University of
Michigan](https://emaillove.com/email-inspiration-from-umsi-master-of-applied-data-science) (one hour before, with the link written out).

## Frequent mistakes

- Without the inviter's address: with common names, nobody knows who it is.
- Paragraph of marketing before the button.
- Assume gender: "Marta wants to see **her** plans". Write around it.

## How to know

Accepted in 7 days, wrong-account errors, complaints as spam (high: somebody abuses).
