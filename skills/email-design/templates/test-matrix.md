# Test matrix: [email]

Replace the default rows with the clients in your own data. Every row needs a result, or "not tested" and why.

| Client | Version | Light | Dark | Images off | 320 to 375 px | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Apple Mail, iPhone | | | | | | |
| Apple Mail, Mac | | | | | n/a | |
| Gmail, web | | | | | n/a | |
| Gmail, Android | | | | | | |
| Gmail, iPhone | | | | | | |
| Gmail app with a non-Google account | | | | | | |
| Outlook classic, Windows, 100% | | | | | n/a | |
| Outlook classic, Windows, 125% or 150% | | | | | n/a | |
| Outlook new, Windows | | | | | n/a | |
| Outlook.com | | | | | n/a | |
| Outlook, iPhone or Android | | | | | | |
| Yahoo Mail, web and app | | | | | | |
| Samsung Email | | | | | | |

## Data cases

| Case | Expected | Result |
| --- | --- | --- |
| Longest name, longest product, highest amount | Nothing breaks or wraps badly | |
| Missing first name and other optional fields | The sentence still reads well | |
| One item, and twenty items | | |
| Every locale | Order, numbers, dates, direction | |

## Around the message

- [ ] From, subject and preheader on a phone list
- [ ] Plain text part read from start to end
- [ ] Every link opened from the received email, including tracking redirects
- [ ] Unsubscribe from the client button and from the footer
- [ ] Size as received, with ESP additions
- [ ] Forwarded once and replied to once from Outlook
- [ ] Read with a screen reader
