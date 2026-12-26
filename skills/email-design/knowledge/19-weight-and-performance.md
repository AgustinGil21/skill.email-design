# Weight and performance

> Verified: 2026-12-26 · Review by: 2027-12-31 · Time-sensitive: Gmail's clipping limit.

## The 102 KB cut

Gmail hides whatever comes after about 102 KB of HTML and shows a link to the whole message. What is lost is at the
end: the footer, the way out, the legal identity and the pixel that counts openings. The clipped view and the full
view also lose `<style>`. Images do not count; the HTML does.

What is measured is the **received** source: with tracking links (often 150 to 300 characters each), the pixel, the
ESP's footer and the encoding of characters. Google does not document the number; it comes from years of tests by the
industry. Leave room:

| HTML of your build | Reading |
| --- | --- |
| Under 60 KB | Good. The skill's examples are 8 to 14 KB |
| 60 to 80 KB | Acceptable for a newsletter; check the received one |
| Over 80 KB | Cut content or markup before sending |

`node scripts/email-size.mjs email.html --overhead 25` estimates with an allowance for the ESP.

## Where weight comes from

1. **Visual builders** that nest six tables per block. One clean table per row weighs a tenth.
2. **Fonts and styles repeated** in every cell. A shorter stack helps; removing inline styles does not (they are the
   design).
3. **Too much content**, the usual real cause.
4. Hidden versions for phone and computer: double the content, double the weight.
5. Comments, indentation, unused CSS. Minify at the end, keeping conditional comments and lines under 998 characters.

## Lines

SMTP does not admit lines over 998 characters. Minified HTML in one line, sent without encoding, is cut by some
servers at arbitrary points, and a `!` or a space appears in the middle of a tag or a link. Send as quoted-printable,
and break lines in the build. [This change in an open-source shop](https://github.com/antiwork/gumroad/pull/9108)
fixes that failure.

## Images

Under 200 KB each, 800 KB in total, dimensions in the markup, at most a couple of animations and under 1 MB. See
[09-images](09-images.md).

## Speed that is noticed

The code, the reset link and the receipt must arrive in seconds: it is the most important performance of a
transactional email, and it depends on a separate queue, not on HTML. Measure from the event to the acceptance by the
provider, and alert on the slowest 1%.

Sources: [Email Tool Tester on clipping](https://www.emailtooltester.com/en/blog/gmail-clipping/), [Gmail CSS
support](https://developers.google.com/workspace/gmail/design/css). The thresholds of the table are this skill's
recommendation.
