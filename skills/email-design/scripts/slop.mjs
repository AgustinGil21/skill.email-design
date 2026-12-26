#!/usr/bin/env node
// Flags generic email: hollow phrases per language, false urgency, fake replies, emoji used as decoration, purple
// gradients, gradient text, colored side stripes and centered walls of text. A backstop, not a judge: the catalog in
// knowledge/slop/ is the real list. Reads .html, .txt, .mjml, .jsx, .tsx, .md, .json.
// Usage: node slop.mjs <files or folders> [--lang en,es] [--json]

import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collect, lineOf, print } from './lib/files.mjs';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { parse, walk, textOf } from './lib/html.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));

export async function loadLexicon(languages) {
  const names = languages ?? readdirSync(join(HERE, 'lexicon')).filter((f) => f.endsWith('.mjs')).map((f) => f.slice(0, -4));
  const lists = await Promise.all(names.map((n) => import(`./lexicon/${n}.mjs`)));
  return lists.flatMap((l) => l.default).map(([source, why]) => [new RegExp(`(?<![\\p{L}\\d])(?:${source})(?![\\p{L}\\d])`, 'giu'), why]);
}

const VISUAL = [
  [/linear-gradient\([^)]*(?:#(?:6366f1|8b5cf6|7c3aed|a855f7|4f46e5|667eea|764ba2|9333ea)|purple|violet|indigo)[^)]*/gi, 'purple-gradient', 'Purple to blue gradient: the default look of generated design'],
  [/-webkit-background-clip:\s*text|background-clip:\s*text/gi, 'gradient-text', 'Gradient text: invisible in clients that drop the gradient, generic in the rest'],
  [/border(?:Left|Right|InlineStart)['"]?\s*:\s*['"`](?:[2-9]|1\d)px\s+solid/g, 'side-stripe', 'Colored stripe on one side of a block: a hard ban'],
  [/border-(?:left|right|inline-start):\s*(?:[2-9]|1\d)px\s+solid(?!\s+transparent)/gi, 'side-stripe', 'Colored stripe on one side of a block: a hard ban'],
];
const EMOJI = /\p{Extended_Pictographic}(?!\uFE0E)/gu;
const NOT_EMOJI = new Set(['©', '®', '™', '↔', '↩', '↪', '▶', '◀', '✔', '☎', '✉']);

export function findSlop(text, lexicon, { path = '' } = {}) {
  const findings = [];
  const add = (index, rule, message, excerpt) => findings.push({ line: lineOf(text, index), rule, level: 'warning', message, excerpt: String(excerpt).replace(/\s+/g, ' ').trim().slice(0, 120) });
  const isHtml = /\.(?:html?|mjml)$/i.test(path) || /^\s*<!doctype/i.test(text);
  const nodes = isHtml ? [...walk(parse(text).root)] : [];
  const spans = isHtml ? nodes.filter((n) => n.name === '#text' && (!n.raw || n.parent.name === 'title')).map((n) => [n.index, n.text]) : [[0, text]];
  for (const [offset, copy] of spans) {
    for (const [pattern, why] of lexicon) for (const m of copy.matchAll(pattern)) add(offset + m.index, 'phrase', why, m[0]);
    const emoji = [...copy.matchAll(EMOJI)].filter((m) => !NOT_EMOJI.has(m[0]));
    if (emoji.length) add(offset + emoji[0].index, 'emoji', 'Emoji as decoration or icon: say it with words unless the brand really writes this way', copy.trim());
    for (const m of copy.matchAll(/!{2,}|\b(?!FAQ|HTML|HTTPS|USD|EUR|ARS|GMT|UTC)[A-ZÁÉÍÓÚÑ]{4,}(?:\s+[A-ZÁÉÍÓÚÑ]{4,}){2,}/g)) add(offset + m.index, 'shouting', 'Shouting: one plain sentence is read more', m[0]);
  }
  for (const m of text.matchAll(/(?:subject|asunto|assunto|objet|betreff)["']?\s*[:=]\s*["']?\s*(?:re|fwd?|rv)\s*:/gi)) add(m.index, 'fake-reply', 'Subject imitates a reply or a forward', m[0]);
  for (const [pattern, rule, message] of VISUAL) for (const m of text.matchAll(pattern)) add(m.index, rule, message, m[0]);
  for (const n of nodes) {
    if (n.name === 'p' && /center/.test(n.style['text-align'] ?? n.attrs.align ?? '') && textOf(n).trim().length > 180) add(n.index, 'centered-text', 'Long centered paragraph: align it to the start', textOf(n));
  }
  return findings;
}

if (isMainScript(import.meta.url)) {
  const { files, flags, values } = readArgs(process.argv.slice(2), ['lang']);
  if (!files.length) {
    console.error('Usage: node slop.mjs <files or folders> [--lang en,es] [--json]');
    process.exit(2);
  }
  const lexicon = await loadLexicon(values.lang?.split(','));
  const found = collect(files, new Set(['.html', '.htm', '.txt', '.mjml', '.jsx', '.tsx', '.md', '.json'])).flatMap((file) => findSlop(readFileSync(file, 'utf8'), lexicon, { path: file }).map((f) => ({ file, ...f })));
  print(found, { json: flags.has('json'), title: 'Slop' });
  process.exit(found.length ? 1 : 0);
}
