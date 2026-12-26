# From symptom to cause

> Verified: 2026-12-26 · Review by: 2027-03-31 · Time-sensitive: open bugs.

Before looking: get the **received source** and compare it with what you built. If they differ, the problem is in the
ESP. Then reduce: remove half of the email until the break is in ten lines.

## Layout

| Symptom | Where | Cause | Fix |
| --- | --- | --- | --- |
| Occupies the whole window | Outlook classic | No ghost table | Table 600 in `[if mso]` |
| Tiny on iPhone | Apple Mail | An element wider than the screen | Find the image, table or long word; `max-width:100%`, `word-break:break-word` on the address |
| Zoomed out on Samsung | Samsung | Possible `width` over 360 | Fluid table |
| Columns do not stack | Gmail, other account | Media query ignored | Hybrid columns |
| Second column falls below on a computer | All | Widths plus spaces do not fit | Recalculate; remove spaces between `div` |
| White lines | Outlook classic; Gmail on iPhone (#131) | Fractions of points or pixels | [Order of fixes](outlook-windows.md) |
| Text cut next to a floating table | Outlook classic (#158) | Table with `align="left"` inside another with color | `align="left"` on the parent, or `mso-text-indent-alt:4px` |
| Background ends early | Outlook classic | VML without height, or too long (#166) | Fixed height; shorter email |
| Space under an image | Webmail | Image as text | `display:block` |

## Styles

| Symptom | Where | Cause | Fix |
| --- | --- | --- | --- |
| Without phone styles or dark mode | Gmail | Block discarded: syntax, selector, size, `unicode-range` (#167) | Divide blocks; validate |
| An element with no style | Gmail | `rgb(0 0 0 / …)` (#160) | Hexadecimal |
| Times New Roman | Outlook classic | Web font first | Font in `[if mso]` |
| Tight letters | Office 365 (#164) | `letter-spacing` | Remove in `mso`, or accept |
| Blue underlined text not requested | Apple, Gmail | Detected data | [10-buttons](../10-buttons-and-links.md) |
| Link without color | Outlook | No `href` or protocol | `https://` |
| Everything loses style after a moment | New Outlook (#148) | Unconfirmed | Inline |

## Color

| Symptom | Where | Cause | Fix |
| --- | --- | --- | --- |
| Dark text on dark | Apple, Outlook.com | Only one of the two changed | Pair text and background |
| Invisible logo | All in dark | Dark transparent PNG | Outline, or plate |
| White square in images | Outlook.com (#162) | Hover | Plate; accept |
| Light design turned dark even with my dark version | Gmail iPhone | Total inversion | `light only`, or accept with tolerant colors |
| Strange greys | Yahoo (#156) | Near-white trick | Normal white |

## Images

| Symptom | Cause | Fix |
| --- | --- | --- |
| Not seen anywhere | Host with authentication, HTTP, blocked to proxies | Public HTTPS |
| Old version | Proxy cache | New file name |
| Enormous in Outlook | No `width` | Attribute |
| Cropped in Outlook | Over 1,728 px | Divide |
| Dark PNG without background on iPhone with Yahoo (#139) | Client | Own background |
| Does not stretch (#163) | Over 65 times its size | Cell with color |

## Sending

| Symptom | Cause | Fix |
| --- | --- | --- |
| Loose `!` or space, broken link | Line over 998 characters | Quoted-printable; line breaks |
| Strange characters | Encoding | UTF-8 in header and meta |
| Clipped | Over 102 KB received | [19-weight](../19-weight-and-performance.md) |
| "The link was already used" | Scanner opened it | GET without effect |
| Hidden text visible on forwarding | New Outlook (#168), conditionals | Hide with a table; short text |
| Preheader followed by strange text | Filler missing or insufficient | Skeleton |
| Collapsed content "…" | Gmail thread | Different subject |
| Arrives without HTML | Parts in the wrong order | Text first, HTML last |
| RTL lost in cells | Outlook classic | `dir` and `align` in each table |

If it is not here: [issues of email-bugs](https://github.com/hteumeuleu/email-bugs/issues), then [Can I
email](https://www.caniemail.com/). Write what you find, with client, version and date, in the project.
