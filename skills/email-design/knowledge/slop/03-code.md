# Code slop

| Tell | Why it is wrong | Do instead |
| --- | --- | --- |
| Web page with `div`, flex and grid "converted" to email | Falls apart in classic Outlook | Tables from the skeleton |
| Tables with everything in 600 px fixed | Phones scroll sideways or zoom out | Fluid table, fixed one only for Outlook |
| `<style>` with everything and nothing inline | Bare in Gmail with other accounts, and when forwarded | Inline the design; `<style>` improves it |
| Classes without the inline value | Same | Both |
| CSS copied from a framework (`--tw-…`, `rem`, `rgb(0 0 0 / 5%)`) | Gmail drops attributes; Word understands none | px and hex, checked output |
| Fourteen nested tables per block | Weight, bugs, impossible to maintain | One per row |
| `<br><br><br>` as space | Uncontrollable | Padding of a cell |
| Spacer images | Blocked, stretched | Cell with height |
| Missing `role="presentation"` | Screen reader reads coordinates | Add to each layout table |
| `role="presentation"` on the table of the order | Loses headers | Real `th` with `scope` |
| `alt` missing, or `alt="image"` | Reads the file name | Describe, or empty |
| `href="#"`, `http://`, localhost, preview domain | Reaches the customer | Lint with `--final` |
| Hacks copied without knowing what for: `ExternalClass`, `#outlook a`, `.ReadMsgBody` | For clients that no longer exist | Only what you can explain |
| `<!--[if mso]>` without closing, or removed by a minifier | Broken only in Outlook | Check the output, not the source |
| VML button everywhere "just in case" | Double text, accessibility | Cell with padding by default |
| `<center>`, `<font>`, XHTML doctype by custom | Antique, no benefit | Attributes that are needed, HTML5 |
| JavaScript, `<form>`, `<iframe>` | Removed, or marked as dangerous | Link to a page |
| Comments explaining each block in what is sent | Weight and internal details to the reader | In the source, not in the output |
| Dark mode as `filter: invert(1)` | Not supported, images in negative | Roles |
| One template with 40 conditionals | Impossible to test | Separate templates, shared components |
| User data without escaping | Injection | Automatic escaping |
| Plain text generated and never read | Illegible | Review it |
