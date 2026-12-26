#!/usr/bin/env node
// Weighs an email the way Gmail does: bytes of HTML against the ~102 KB clip, characters of <style> against the
// 16,384 limit, and what a recipient would lose if the message were clipped.
// Usage: node email-size.mjs <files or folders> [--overhead 25] [--json]
//   --overhead  KB the sending platform is expected to add (tracking, rewritten links). Default 25.

import { readFileSync } from 'node:fs';
import { collect } from './lib/files.mjs';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { parse, walk, textOf } from './lib/html.mjs';
import { GMAIL_CLIP_BYTES, GMAIL_STYLE_CHARS } from './email-lint.mjs';

const bytes = (text) => Buffer.byteLength(text);

export function weigh(html, overheadKb = 25) {
  const { root, comments } = parse(html);
  const nodes = [...walk(root)];
  const styleChars = nodes.filter((n) => n.name === 'style').reduce((sum, n) => sum + (n.children[0]?.text.length ?? 0), 0);
  const inline = [...html.matchAll(/\sstyle="[^"]*"/g)].reduce((sum, m) => sum + bytes(m[0]), 0);
  const text = nodes.filter((n) => n.name === '#text' && !n.raw).reduce((sum, n) => sum + bytes(n.text.replace(/\s+/g, ' ')), 0);
  const whitespace = bytes(html) - bytes(html.replace(/>\s+</g, '><').replace(/[ \t]{2,}/g, ' '));
  const total = bytes(html);
  const projected = total + overheadKb * 1024;
  // Everything whose opening tag sits after the clip point is hidden behind "View entire message".
  const lost = projected > GMAIL_CLIP_BYTES
    ? nodes.filter((n) => n.name === 'a' && bytes(html.slice(0, n.index)) + overheadKb * 1024 > GMAIL_CLIP_BYTES).map((n) => textOf(n).trim()).filter(Boolean)
    : [];
  return {
    total, projected, limit: GMAIL_CLIP_BYTES, clipped: projected > GMAIL_CLIP_BYTES, lost,
    styleChars, styleLimit: GMAIL_STYLE_CHARS, styleOver: styleChars > GMAIL_STYLE_CHARS,
    parts: { inlineStyles: inline, comments: comments.reduce((sum, c) => sum + bytes(c.text), 0), visibleText: text, whitespace },
    images: nodes.filter((n) => n.name === 'img').length,
  };
}

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

if (isMainScript(import.meta.url)) {
  const { files, flags, values } = readArgs(process.argv.slice(2), ['overhead']);
  if (!files.length) {
    console.error('Usage: node email-size.mjs <files or folders> [--overhead 25] [--json]');
    process.exit(2);
  }
  const results = collect(files, new Set(['.html', '.htm'])).map((file) => ({ file, ...weigh(readFileSync(file, 'utf8'), Number(values.overhead ?? 25)) }));
  if (flags.has('json')) console.log(JSON.stringify(results, null, 2));
  else {
    for (const r of results) {
      console.log(`${r.file}`);
      console.log(`  HTML ${kb(r.total)}, about ${kb(r.projected)} once sent, limit ${kb(r.limit)}: ${r.clipped ? 'CLIPPED IN GMAIL' : 'fits'}`);
      console.log(`  <style> ${r.styleChars} of ${r.styleLimit} characters${r.styleOver ? ': GMAIL DROPS IT' : ''}`);
      console.log(`  Inline styles ${kb(r.parts.inlineStyles)} · comments ${kb(r.parts.comments)} · text ${kb(r.parts.visibleText)} · removable whitespace ${kb(r.parts.whitespace)} · ${r.images} image(s)`);
      if (r.lost.length) console.log(`  Links hidden by the clip: ${r.lost.join(' · ')}`);
    }
  }
  process.exit(results.some((r) => r.clipped || r.styleOver) ? 1 : 0);
}
