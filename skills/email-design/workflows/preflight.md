# Workflow: before sending

For an email that is already designed and refined. It does not send: it prepares and says if it can be sent.

## 1. The final version

Built with the production process, with real data of a test account. Not the source.

```
node scripts/email-lint.mjs dist/email.html --type marketing --final
node scripts/email-size.mjs dist/email.html --overhead 25
```

## 2. A real message

The person sends it to an account of theirs from the ESP (or gives permission to do it, for that send and that
address). Save it as `.eml`:

```
node scripts/eml-check.mjs message.eml --type marketing
```

It reviews From, Subject, parts, `List-Unsubscribe`, `List-Unsubscribe-Post`, signature that covers them,
authentication results, long lines and weight.

## 3. Matrix

`templates/test-matrix.md` with the clients in your data. At least: one iPhone, Gmail on the web and phone, one
Outlook if there are companies, dark mode in two.

## 4. Links

From the received email: destination, content equal to the promise, signed out, on a phone, expired. Unsubscribe from
the button and from the footer, and check that it was recorded.

## 5. Audience and law

- Who receives it, why they may, who is excluded (unsubscribed, recent purchase, open complaint).
- Number of recipients compared with what was expected. A figure ten times higher is a stop signal.
- Identity, address, way out, conditions (`knowledge/17-law-and-consent.md`).
- Hour and zone. Nothing else scheduled that collides.

## 6. Verdict

| | |
| --- | --- |
| **Can be sent** | All proved |
| **Can be sent with risk** | What is missing, what may happen, who decides |
| **Do not send** | Blocker and its fix |

## 7. Send, and look

First a small part. Look at bounces, complaints and replies for an hour. If there is an error: stop, assess whether a
correction helps more than it bothers. A correction only if the mistake harms (wrong date, broken link, wrong person);
for a spelling mistake, no.

**The skill does not press the button** without explicit permission for that audience.
