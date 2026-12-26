# Verification code and address confirmation

**The reader's question**: "What is the number?" They are in another window, with a form waiting. Every second and
every ornament is a cost.

## Decide first

| Alternative | Good when | Costs |
| --- | --- | --- |
| **Code** | They ask on one device and read on another; the app and the browser do not share a session | Must be typed; can be dictated to a fraudster |
| **Link** | Same device; confirming an address | Scanners open it; may open another browser, without the session |
| **Both** | You do not know where they read | A little more text. Code first, link after |

Six digits are enough with few attempts and a short life. If security depends on this, offer passkeys and leave the
email for recovery.

## Anatomy

1. Sender, small.
2. One line: what the code is for ("To sign in to Larkfield").
3. **The code**, 32 to 48 px, monospaced, selectable, without spaces in the source.
4. How long it lasts, with the hour if short.
5. What to do if they did not ask for it, and that nobody will ask them for it.

No button, menu, promotion or social links. Example: `templates/emails/verification-code.html`.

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
- Preheader: "Valid for ten minutes. We never ask for it by phone."
- Not "Verify your account to unlock all the benefits".

## Accessibility

The code as text, in a paragraph. If a screen reader says "four hundred and eighty-two thousand…", the visible
tracking does not help: test, and do not insert spaces that break copying.

## Frequent mistakes

- A code in an image, or one box per digit: cannot be copied.
- "123 456" with a space: some forms reject it. The form must accept it anyway.
- Without what for, somebody who gives the code to a fraudster has no warning.
- Hero illustration of an envelope, and the code below the first screen.

## The waiting screen

It is half of the experience. Compare [Wise](https://mobbin.com/screens/2aed58f4-e3e7-42c0-a059-ec931a5e1a20),
[Navan](https://mobbin.com/screens/1a9d5216-952d-4eb0-9ca6-ec4b5fed2bb9),
[Revolut](https://mobbin.com/screens/8a6dc10c-4efc-470c-afc3-1714a0bcf3d4),
[Slack](https://mobbin.com/screens/e26248bb-a084-4345-bde8-65dbfbb3b442) and
[Proton](https://mobbin.com/screens/2d92005e-c9d4-4403-826e-e63c0b1f7220): look at whether they show the address, how
to change it, and what they offer when the message does not come.

## How to know

Time from request to code entered (median and worst 5%), requests for a second code, tickets "it does not arrive".
