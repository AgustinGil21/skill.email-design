# HTML structure: tables that hold

> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: client support for tags and attributes.

Start from `templates/components/skeleton.html`. This file explains each part, so you can change it without breaking
it.

## The document

```html
<!DOCTYPE html>
<html lang="en" dir="ltr" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
```

| In the head | Why |
| --- | --- |
| `charset` first | Accents and currency symbols |
| `viewport` | Real width on phones |
| `format-detection`, `x-apple-disable-message-reformatting` | Fewer automatic links and no automatic scaling in Apple Mail |
| `color-scheme` and `supported-color-schemes` | Tells Apple Mail the email handles dark mode ([08-dark-mode](08-dark-mode.md)) |
| `title` | Read by screen readers and shown in browser tabs; 45% of emails in the 2026 study have none |
| `<!--[if mso]>` with `PixelsPerInch 96` | Stops classic Outlook from resizing images on scaled screens |
| Separate `<style>` blocks | Gmail drops a whole block when it finds something it cannot parse; keep base, dark, Outlook.com and Apple rules apart |

## The body

Clients replace `<html>` and `<body>` with their own, so anything you put there may be lost. Repeat the essentials on
a wrapper that survives: `lang`, `dir`, background, and `role="article"` with a label.

```html
<body class="body page" bgcolor="#ffffff" style="margin:0;padding:0;width:100%;background-color:#ffffff;">
<div class="page" role="article" aria-roledescription="email" aria-label="Order HC-20418 confirmed" lang="en" dir="ltr" style="background-color:#ffffff;">
```

Then, always in this order: **preheader → full-width page table → fixed-width Outlook table → fluid sheet → rows**.

```html
<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#eef0f3">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <!--[if mso]><table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0" width="600"><tr><td><![endif]-->
      <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#ffffff" style="max-width:600px;margin:0 auto;">
        <tr><td style="padding:32px;">…</td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td>
  </tr>
</table>
```

- The **ghost table** gives Word a width it understands; every other client gets `max-width`. Outlook does accept
  `max-width` on a table in some versions, but not consistently enough to rely on.
- `width="100%"` with a CSS `max-width`, rather than `width="600"` on the visible table, also avoids a reported
  Samsung Email behavior where a wide attribute makes the whole message zoom out (one vendor's claim, not confirmed).

## Table rules

1. **Layout tables**: `role="presentation"`, `border="0" cellpadding="0" cellspacing="0"`. Without the role, a screen
   reader announces rows and columns that mean nothing.
2. **Data tables** (order lines, facts, times): no role, real `<th>` with `scope`. The difference is whether a cell
   means something because of its row or column.
3. **Space lives in cells**: `padding` on `<td>`, or `margin` on text. Padding on `p`, `div` and headings is ignored
   by Word.
4. In Word, all cells of a row share the largest vertical padding. Give side-by-side cells the same top and bottom.
5. **One cell, one background.** Put `bgcolor` and `background-color` together: the attribute survives where the style
   does not.
6. **Widths**: attribute for Word, style for the rest. Percentages work on cells; percentage width on an image in Word
   is calculated from the file, not the cell.
7. **Do not nest deeper than you need.** Past about five or six levels, debugging and weight suffer, and some
   converters misbehave.
8. `align` and `valign` on cells, always written: inherited alignment differs between clients.
9. Left-to-right order in code is reading order for screen readers, phones and the plain text part.
10. Close every tag. Browsers forgive; Word and sanitizers do not. A ghost table opened in one conditional must close
    in another.

## Text elements

- Real `h1` (one), `h2`, `p`, with **every** margin written inline: defaults differ. Semantic tags such as `header`,
  `main`, `section` and `article` are removed by several clients: use a `div` or a table with a role.
- `<br>` for lines that belong together (an address). Never for space between paragraphs.
- Lists: a real `<ul>` or `<ol>`. Word ignores padding on the list and `list-style-position`, so put the space on each
  `li`. If the bullet position in classic Outlook matters more than semantics, a two-column table with `role="list"`
  is the fallback.
- `<u>` is reserved: Gmail targeting relies on a `<u>` that Gmail itself inserts.

## Hidden preheader

```html
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">
  Arrives Thursday 14 January.<span aria-hidden="true">&#847;&zwnj;&nbsp;…</span>
</div>
```

The invisible characters push the first line of the body out of the preview. They must not be read aloud, hence
`aria-hidden`. In some new Outlook builds a hidden `div` reappears when the message is forwarded; hiding a table is
the reported workaround.

## Conditional comments

| Syntax | Read by |
| --- | --- |
| `<!--[if mso]>…<![endif]-->` | Classic Outlook for Windows |
| `<!--[if gte mso 16]>…<![endif]-->` | Outlook 2016 and later classic builds |
| `<!--[if !mso]><!-->…<!--<![endif]-->` | Everyone else |

Check that your build does not remove or reformat them: HTML minifiers and "comment strippers" do, and the email then
breaks only in Outlook. When someone replies or forwards from Outlook, both branches can become visible; keep the
duplicated content short.

## When people forward and reply

Quoted emails lose `<style>`, move sideways and get a new background. In a [reply to an Artsy email in Apple
Mail](https://mobbin.com/screens/3d5927f2-dac4-44d5-b51d-a701a7e574bb) the quoted copy slides out of the screen. You
cannot control it, but you can make it hold: inline everything that matters, one column, colors on cells, no essential
text in a branch that a client may drop. For messages made to be forwarded (tickets, invoices), attach or link the
document.

Sources: [Can I email](https://www.caniemail.com/), [EMC accessibility report
2026](https://emailmarkup.org/en/reports/accessibility/2026/),
[email-bugs](https://github.com/hteumeuleu/email-bugs/issues), [Litmus on
lists](https://www.litmus.com/blog/the-ultimate-guide-to-bulleted-lists-in-html-email), [Customer.io on
forwarding](https://customer.io/learn/message-composing/forwarded-emails-breaking), [Dark Mode Checker on
Samsung](https://darkmodechecker.org/).
