# Verification code and address confirmation

**The reader's question**: "What is the number?" They are in another window, with a form waiting. The number has to be
found at once. That does not oblige the email to be bare.

## Decide first

| Alternative | Good when | Costs |
| --- | --- | --- |
| **Code** | They ask on one device and read on another; the app and the browser do not share a session | Must be typed; can be dictated to a fraudster |
| **Link** | Same device; confirming an address | Scanners open it; may open another browser, without the session |
| **Both** | You do not know where they read | A little more text. Code first, link after |

Six digits are enough with few attempts and a short life. If security depends on this, offer passkeys and leave the
email for recovery.

## What it has to say

Content, not sections. Points 4 and 5 are often a few words, and can be on the object, in the chat or beside the code.

1. Sender, small.
2. One line: what the code is for ("To sign in to Larkfield").
3. **The code**, 32 to 48 px, monospaced, selectable, without spaces in the source.
4. How long it lasts, with the hour if short.
5. What to do if they did not ask for it, and that nobody will ask them for it.

Without a promotion or a shop menu. With real logo, support and legal identity, and networks if the brand wants them:
an incomplete code email looks false ([the-complete-email](../27-the-complete-email.md)).

## How much character

Ask. Both are right:

| | When | Example |
| --- | --- | --- |
| **Bare** | Bank, tool that is used ten times a day | `templates/emails/verification-code.html` |
| **An object that holds the code** | Brand with a world of its own: a coffee cup whose sleeve carries the code, a boarding pass, a coat-check ticket, a key tag | [26-art-direction](../26-art-direction.md), "An object made of slices" |

A heading for "never share it" and another for "was it not you?" are the mold of this kind. Most of the time one
sentence does both.

In both, the code is live text, one second away, and above the fold on a phone.

## States and data

- **They ask for another**: only the last one works. Same subject makes Gmail group them and the old one may be read:
  put the code or the hour in the subject.
- **Expired or used**: the page explains and sends another.
- **Address without an account**: same screen for everybody; no email, or one saying that there is no account.
- **Does not arrive**: the waiting screen names the address, lets them change it, shows the sender to look for and
  offers another way.
- **Confirming an address nobody asked for**: "If you do nothing, we will delete the request".

## Copy

- Subject: "482913 is your Larkfield code". If the code cannot be seen on a locked screen: "Your code to sign in".
- [A real list of codes](https://mobbin.com/screens/cd8eeeff-06ec-4160-b823-5a7991a68210) shows the difference:
  Spotify starts the subject with the number and Copy.ai puts code and limit in the preview; "Your verification code
  is ready" obliges people to open.
- Preheader: "Valid for ten minutes. We never ask for it by phone."
- Not "Verify your account to unlock all the benefits".

## Accessibility

The code as text, in a paragraph. If a screen reader says "four hundred and eighty-two thousand…", the visible
tracking does not help: test, and do not insert spaces that break copying.

## Frequent mistakes

- A code in an image, or one box per digit: cannot be copied.
- Letters and digits together ([Attio](https://mobbin.com/screens/fa524f92-c28d-421d-b09f-c460e1b1f505)): O and 0 are
  confused. Twenty characters ([Kraken](https://mobbin.com/screens/386a5dfe-b921-42e0-9f26-308a83da6eb0)): only
  copying works, and the email may be on another device.
- "123 456" with a space: some forms reject it. The form must accept it anyway.
- Without what for, somebody who gives the code to a fraudster has no warning.
- Hero illustration of an envelope or a padlock, and the code below the first screen.
- Only the number and three grey lines, from a brand that is anything but grey.

## The waiting screen

It is half of the experience. Compare [Wise](https://mobbin.com/screens/2aed58f4-e3e7-42c0-a059-ec931a5e1a20),
[Navan](https://mobbin.com/screens/1a9d5216-952d-4eb0-9ca6-ec4b5fed2bb9),
[Revolut](https://mobbin.com/screens/8a6dc10c-4efc-470c-afc3-1714a0bcf3d4),
[Slack](https://mobbin.com/screens/e26248bb-a084-4345-bde8-65dbfbb3b442) and
[Proton](https://mobbin.com/screens/2d92005e-c9d4-4403-826e-e63c0b1f7220): look at whether they show the address, how
to change it, and what they offer when the message does not come.

It needs: the complete address and "Change" beside it
([Klook](https://mobbin.com/screens/115632c3-9f91-4c7b-ad52-f2ec93ddf2a8)), validity
([sweetgreen](https://mobbin.com/screens/d94cc630-510f-4e22-89d8-740f849826a9)), when to send again with a short
count, spam hint, another way ([Amazon](https://mobbin.com/screens/3e17a161-92e5-48d2-8245-3856c1659cc7)). Naming the
**exact subject** to look for, as [Customer.io](https://mobbin.com/screens/b02d60c4-1f83-4422-ae5c-cf56136893a3) does,
helps more than "check your spam". More in [authentication-and-codes](../cases/authentication-and-codes.md).

Emails seen: [IKEA](https://emaillove.com/email-inspiration-from-ikea) (the code is seen first), [Apple](https://emaillove.com/email-inspiration-from-apple) (why it arrives and what happens if you ignore it),
[Amazon](https://emaillove.com/email-inspiration-from-amazon-2) (what it will never ask for), [Claude](https://emaillove.com/email-inspiration-from-anthropic-3) (a link; it does not say how long it lasts).

## How to know

Time from request to code entered (median and worst 5%), requests for a second code, tickets "it does not arrive".
