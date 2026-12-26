# Demos

Open the hub, grouped by brand, with desktop, phone, light, dark and plain text views:

```bash
python3 -m http.server 4173 --bind 127.0.0.1 --directory demos
```

Then go to <http://127.0.0.1:4173/>. Opened as a file it also works, without the dark view.

Emails made with this skill for real brands, to see how far it goes with an open request. They are in Spanish from
Argentina, with sample data.

| Demo | Idea | Subject | Preheader |
| --- | --- | --- | --- |
| [Aerolíneas Argentinas, cancelled flight](aerolineas-cancelled-flight/email.html) | What happens from now until they arrive: today, tonight, tomorrow; the colors are the hours of the day | Tu vuelo a Bariloche está cancelado: salís mañana 7:15 | Ya tenés asiento. La cena, el hotel y los traslados corren por nuestra cuenta. |
| [Amazon, account created](amazon-account-created/email.html) | Opening the account is opening a box: the sheet with the data comes out, and the label says what is left to fill in | Ya tenés cuenta en Amazon | Guardá una dirección y tu primera compra va a ser más rápida. |
| [Amazon, arriving today](amazon-arriving-today/email.html) | The day is a strip of cardboard and the tape marks when they come. Same brand as the previous one, another design | Tu pedido llega hoy, entre las 14 y las 18 | Es el paquete 1 de 2. Si no hay nadie, queda con el encargado. |
| [BBVA, invoice](bbva-invoice/email.html) | Sober: the invoice answers why it went up, and has no links or attachments because its readers receive false emails | Tu factura de diciembre ya está paga | Se debitó de tu cuenta terminada en 4471. Subió respecto de noviembre: te contamos por qué. |
| [Starbucks, sign-in code](starbucks-sign-in-code/email.html) | The email is the cup: the code on the sleeve, the data in the boxes a barista fills in | 482913 es tu código de Starbucks | Vence a las 10:42 y sirve una sola vez. No lo compartas con nadie. |
| [WhatsApp, sign-in code](whatsapp-sign-in-code/email.html) | "This message is not forwarded": a chat with the code, and the scam to recognize, with its answer | 730416 es tu código de WhatsApp | Vence a las 21:24 y sirve una sola vez. No se lo pases a nadie. |

- Brand sheets, one per sender, in `email-brands/`: [Amazon](email-brands/amazon.md), written after its two emails, with what
  could not be confirmed. The others were made before the skill required a sheet and do not have one. Check a family:
  `node ../skills/email-design/scripts/brand-check.mjs email-brands/amazon.md amazon-account-created amazon-arriving-today`
- **Design studies, without any relation with the brands.** Names and logos belong to their owners. Do not send them to
  other people: they would look like real messages.
- Images are local files. To send yourself a test, upload them and put their `https://` addresses in `src`.
- Seen only in a browser and in the simulations of `scripts/simulate.mjs`, not in real clients.
- Adding a demo: first the sheet of the brand (`workflows/brand.md`), then a folder `<brand>-<type>/` with `email.html`, `email.txt` and `img/`, a row here, and an entry under its
  brand in `index.html`.
- Aerolíneas Argentinas: flights, times, booking, desk and hotel procedure are samples. Free change and refund follow
  from the offer in the email, not from a confirmed policy; the refund button goes to "Mi reserva". Rights read in
  Decree 809/2024 in December 2026: have them reviewed.
- Amazon, arriving today: hours, products, address and leaving it with the caretaker are samples; both links go to the
  list of orders.
- Amazon: the passkey link goes to the account page.
- BBVA: amounts, invoice number and customer are samples. That the full invoice is in the app is an assumption.
- Starbucks: the registered address is still `[data: …]`, because no current official source was found.
