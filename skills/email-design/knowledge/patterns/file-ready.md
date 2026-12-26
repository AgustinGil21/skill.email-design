# Files, exports and downloads that are ready

**The reader's question**: "Where is it, and until when?" They asked minutes or days ago and went to do something
else.

## Decide first

- **Does it need an email?** If it takes seconds, no.
  [Dribbble](https://mobbin.com/screens/7bff1d18-df5e-40f5-9f97-b95c19f8e60b) also offers it on the page: the email is
  a second way, not the only one.
- **Link or attachment?** Link, with sign-in if the content is private. An attachment is copied, forwarded and kept
  for ever.
- **To whom?** To whoever asked. If the export has data of a whole team, tell those responsible too.

## Anatomy

1. "Your export of December invoices is ready".
2. What it contains, format, size, date of the data. And **what it does not**:
   [Slack](https://mobbin.com/screens/85dd544d-465c-4062-9048-ae3111f7daea) says it before starting.
3. "Download the file".
4. Until when, with day and hour. [Airbnb](https://mobbin.com/screens/9529d42d-355f-41bf-bd8d-01efeae9d99c) says how
   long it takes, how long the link lasts and how to cancel.
5. Who asked for it and when. "Not you? Tell us": an export is a way to steal data.

Example: `templates/emails/file-ready.html`.

## On the page

Who made it, when, one button ([Basecamp](https://mobbin.com/screens/c334a050-aa15-48d4-8381-9f2f2dddadc5)). If it
expired: what happened and "Prepare it again".

## States

| Case | What they receive |
| --- | --- |
| It takes more than promised | An email at the hour promised, with the new one |
| Failed | What failed, whether part is usable, and "Try again". [Teachable](https://mobbin.com/screens/9a24e8fe-6a5c-4b58-83b1-f810c028f35b) warns before starting that a large file may fail |
| Empty | "There were no invoices in December", without a file |
| Very large | Parts, numbered, with the size of each |
| Export of all their data | They have rights and there are legal terms: check them |

## Copy

- Subject: "Your December invoices, ready to download (CSV, 4 MB)".
- Not "Your file is ready!", which in the list looks like a virus.

## Frequent mistakes

- Public link without expiry, or one that works for anybody.
- A name of file that says nothing (`export_7f3a.zip`), or that says too much about a person.
- Click tracking over a private link.
- "Soon" as the only limit.

## How to know

Files downloaded, links opened when expired, exports asked again within an hour, reports of "it was not me".
