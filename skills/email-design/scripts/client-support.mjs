#!/usr/bin/env node
// Answers "does this work in …?" from the bundled Can I email snapshot (data/caniemail.json), offline.
// Usage: node client-support.mjs <feature> [--clients gmail,outlook.windows] [--notes]
//        node client-support.mjs --file email.html [--clients …]      what the email uses and where it fails
//        node client-support.mjs --list [word]                       find the name of a feature

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { parse, walk, parseStyle } from './lib/html.mjs';

export const DATA = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'data', 'caniemail.json'), 'utf8'));
export const DEFAULT_CLIENTS = ['gmail', 'apple-mail', 'outlook', 'yahoo', 'samsung-email'];
const WORD = { y: 'yes', a: 'partial', n: 'no', u: 'unknown' };

const matches = (key, clients) => clients.some((c) => key === c || key.startsWith(`${c}.`));

export function support(slug, clients = DEFAULT_CLIENTS) {
  const feature = DATA.features[slug];
  if (!feature) return null;
  const rows = Object.entries(feature.support).filter(([key]) => matches(key, clients)).map(([client, value]) => {
    const [v, notes = ''] = value.split(' ');
    return { client, value: WORD[v] ?? v, notes: notes ? notes.split(',') : [] };
  });
  return { slug, title: feature.title, tested: feature.tested, rows, notes: feature.notes ?? {} };
}

export function find(word = '') {
  const w = word.toLowerCase();
  return Object.entries(DATA.features).filter(([slug, f]) => slug.includes(w) || f.title.toLowerCase().includes(w)).map(([slug, f]) => `${slug}  (${f.title})`);
}

// Features used by an email, mapped to the dataset's names. Values matter for display, so flex and grid are separate.
export function featuresUsed(html) {
  const used = new Map();
  const note = (slug) => DATA.features[slug] && used.set(slug, (used.get(slug) ?? 0) + 1);
  const readDeclarations = (style) => {
    for (const [property, value] of Object.entries(style)) {
      if (property.startsWith('mso-')) continue;
      note(`css-${property}`);
      if (property === 'display') note(`css-display-${value.split(/\s/)[0]}`);
      if (/^(?:padding|margin)-/.test(property)) note(`css-${property.split('-')[0]}`);
      if (/linear-gradient\(/.test(value)) note('css-linear-gradient');
      if (/rgba\(/.test(value)) note('css-rgba');
    }
  };
  for (const n of walk(parse(html).root)) {
    if (n.name[0] === '#') continue;
    note(`html-${n.name}`);
    readDeclarations(n.style);
    if (n.attrs.role) note('html-role');
    if (n.attrs['aria-label']) note('html-aria-label');
    if (n.name === 'style') {
      const css = (n.children[0]?.text ?? '').replace(/\/\*[\s\S]*?\*\//g, '');
      if (/@media[^{]*width/.test(css)) note('css-at-media');
      if (/prefers-color-scheme/.test(css)) note('css-at-media-prefers-color-scheme');
      if (/@font-face/.test(css)) note('css-at-font-face');
      if (/:hover/.test(css)) note('css-pseudo-class-hover');
      for (const m of css.matchAll(/\{([^{}]*)\}/g)) readDeclarations(parseStyle(m[1]));
    }
    if (n.name === 'img') {
      const ext = (n.attrs.src ?? '').split('?')[0].match(/\.(webp|avif|gif|svg)$/i)?.[1]?.toLowerCase();
      if (ext) note(`image-${ext}`);
    }
  }
  return used;
}

export function report(html, clients = DEFAULT_CLIENTS) {
  const out = [];
  for (const [slug, count] of featuresUsed(html)) {
    const { title, rows, notes } = support(slug, clients);
    const no = rows.filter((r) => r.value === 'no').map((r) => r.client);
    const partial = rows.filter((r) => r.value === 'partial');
    if (no.length || partial.length) out.push({ slug, title, count, no, partial: partial.map((r) => r.client), notes: [...new Set(partial.flatMap((r) => r.notes))].map((n) => notes[n]).filter(Boolean) });
  }
  return out.sort((a, b) => b.no.length - a.no.length || a.slug.localeCompare(b.slug));
}

if (isMainScript(import.meta.url)) {
  const { files, flags, values } = readArgs(process.argv.slice(2), ['clients', 'file']);
  const clients = values.clients?.split(',') ?? DEFAULT_CLIENTS;
  console.log(`Can I email data updated ${DATA.updated.slice(0, 10)}. Clients: ${clients.join(', ')}\n`);
  if (flags.has('list')) {
    console.log(find(files[0]).join('\n') || 'No feature with that name');
  } else if (values.file) {
    for (const r of report(readFileSync(values.file, 'utf8'), clients)) {
      console.log(`${r.title} (${r.slug}, used ${r.count}×)`);
      if (r.no.length) console.log(`  no:      ${r.no.join(', ')}`);
      if (r.partial.length) console.log(`  partial: ${r.partial.join(', ')}`);
      if (flags.has('notes')) for (const n of r.notes) console.log(`  - ${n}`);
    }
    console.log('\nA "no" is only a problem when the email depends on it: check what remains without it (simulate.mjs).');
  } else if (files.length) {
    let unknown = false;
    for (const name of files) {
      const r = support(name, clients);
      if (!r) {
        unknown = true;
        console.log(`Unknown feature "${name}". Similar:\n  ${find(name.replace(/^(?:css|html)-/, '').split('-')[0]).slice(0, 8).join('\n  ')}`);
        continue;
      }
      console.log(`${r.title} (${name}), tested ${r.tested}`);
      for (const row of r.rows) console.log(`  ${row.client.padEnd(28)} ${row.value}${row.notes.length ? `  [${row.notes.join(', ')}]` : ''}`);
      for (const [n, text] of Object.entries(r.notes)) console.log(`  [${n}] ${text}`);
    }
    if (unknown) process.exit(1);
  } else {
    console.error('Usage: node client-support.mjs <feature> | --file email.html | --list [word]  [--clients gmail,outlook.windows] [--notes]');
    process.exit(2);
  }
}
