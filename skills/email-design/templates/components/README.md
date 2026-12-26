# Components

Shapes to assemble an email. Copy the block, then replace colors, type and copy with the brand's. Each file opens with
a note on why it is built that way and what it costs. They share the class names used by the dark-mode rules in
`skeleton.html`: `page`, `sheet`, `ink`, `soft`, `line`, `link`, `btn`, `btn-text`, `pad`, `full`.

| File | Use it for | Watch |
| --- | --- | --- |
| `skeleton.html` | The document around everything: head, preheader, page, sheet | Replace the title and preheader |
| `header-logo.html` | A logo image that still reads with images off | Dark mode needs an outline or a plate |
| `button.html` | The default action | Only the words are clickable in classic Outlook |
| `button-vml.html` | A fully clickable shape in classic Outlook | Fixed width, label written twice |
| `image.html` | One full-width picture | Alt text that carries the message |
| `background-image.html` | Text over a photograph | Contrast against the fallback color too |
| `columns-hybrid.html` | Two columns that stack without media queries | Order in the code is order on a phone |
| `facts.html` | Label and value pairs | It is a data table: keep `scope` |
| `product-row.html` | Items with picture and price | Decorative thumbnails take `alt=""` |
| `list.html` | Short parallel points | Bullet position in classic Outlook |
| `notice.html` | One condition the reader must know | No stripe on one side |
| `code.html` | One-time codes | No separators in the source |
| `divider.html` | A hairline | Space first; a line only when space is not enough |
| `footer.html` | Reason, way out, sender: the short ending | Transactional variant in the note |
| `footer-complete.html` | Logo, networks, links, reason, legal identity | Real files and addresses, opened one by one |

The comments at the top of each file are for you: remove them when you paste, because they travel with the message.
