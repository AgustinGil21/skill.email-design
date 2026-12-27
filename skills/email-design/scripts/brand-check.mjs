#!/usr/bin/env node
// The gate before designing, and the coherence of a family. It reads a brand sheet (templates/email-brand.md, filled
// in) and says what is still missing: facts without a source, a reader nobody described, questions never asked,
// preferences decided in silence, no references. With emails, it compares each one with the values of the sheet: colors, fonts, width, headings, buttons,
// logo and fixed texts. It sees values, not whether the family looks good: that needs eyes.
// Usage: node brand-check.mjs <EMAIL-BRAND.md> [emails or folders] [--json]   (exit 1 when there are errors)

import { readFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { collect, lineOf, print } from './lib/files.mjs';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { parse, walk, textOf } from './lib/html.mjs';

// Section, minimum rows of its table, and what to do when it falls short.
const SECTIONS = [
  ['Evidence', 6, 'look at the product, the website, the emails already sent and what the sender publishes about its brand'],
  ['Reader', 5, 'say who receives it, where they read, what they know, what they fear and in which words they speak'],
  ['Questions', 2, 'ask the person at least two things that change the design, or write the assumption and why nobody could answer'],
  ['Preferences', 5, 'consult alignment, buttons, place of the logo, tone and form of address, or write what was assumed and why'],
  ['References', 3, 'search and open at least three: this sender, the same situation, another sector'],
  ['Constant', 5, 'decide what every email of this sender repeats'],
  ['Free', 2, 'decide what each email may change'],
  ['Family', 1, 'list the emails of this sender, starting with this one'],
];
const PLACEHOLDER = /^(?:[-–—?.…]*|tbd|todo|n\/?a|unknown|pending|\[(?!data:)[^\]]*\])$/i;
const GAP = /\[data:[^\]]*\]/i;
const TRACEABLE = /https?:\/\/|\.[a-z0-9]{2,5}\b|\b(?:person|session|chat|persona|conversación)\b|\[data:/i;
const HEX = /#[0-9a-f]{6}\b/gi;

export function section(markdown, title) {
  const match = new RegExp(`^## ${title}\\b.*$`, 'm').exec(markdown);
  if (!match) return null;
  const start = match.index + match[0].length;
  const next = markdown.slice(start).search(/^## /m);
  return { index: match.index, start, text: next === -1 ? markdown.slice(start) : markdown.slice(start, start + next) };
}

export function rows(text) {
  const out = [];
  let offset = 0;
  let body = false;
  for (const line of text.split('\n')) {
    if (/^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/.test(line)) body = true;
    else if (!/^\s*\|/.test(line)) body = false;
    else if (body) out.push({ index: offset, cells: line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim()) });
    offset += line.length + 1;
  }
  return out;
}

export function readValues(markdown) {
  const block = markdown.match(/```json\s*\n([\s\S]*?)\n```/);
  if (!block) return { error: 'There is no ```json block with the values that every email shares' };
  try {
    return { values: JSON.parse(block[1]), index: block.index };
  } catch (error) {
    return { error: `The json block cannot be read: ${error.message}`, index: block.index };
  }
}

export function checkSheet(markdown) {
  const findings = [];
  const add = (index, level, rule, message, excerpt) => findings.push({ line: lineOf(markdown, index), level, rule, message, excerpt });
  for (const [title, minimum, how] of SECTIONS) {
    const part = section(markdown, title);
    if (!part) {
      add(0, 'error', 'section-missing', `"## ${title}" is missing: ${how}`);
      continue;
    }
    const table = rows(part.text);
    const filled = table.filter((r) => r.cells.length > 1 && r.cells.every((c) => !PLACEHOLDER.test(c)));
    for (const r of table) if (!filled.includes(r)) add(part.start + r.index, 'error', 'cell-empty', `${title}: a cell is empty or still a placeholder. Find it, ask it, or write [data: what is missing]`, r.cells.join(' | '));
    if (filled.length < minimum) add(part.index, 'error', 'section-thin', `${title} has ${filled.length} complete row(s) and needs ${minimum}: ${how}`);
    for (const r of filled) if (r.cells.some((c) => GAP.test(c))) add(part.start + r.index, 'warning', 'gap', `${title}: declared as missing. Tell the person in the report`, r.cells.join(' | '));
    if (title === 'Evidence' || title === 'References') {
      const column = title === 'Evidence' ? 2 : 0;
      for (const r of filled) if (!TRACEABLE.test(r.cells[column] ?? '')) add(part.start + r.index, 'error', 'source-missing', `${title}: say where it was seen, with an address, a file or "the person, in this session"`, r.cells.join(' | '));
    }
    if (title === 'Evidence') {
      const sources = new Set(filled.map((r) => (r.cells[2] ?? '').toLowerCase()));
      if (filled.length >= minimum && sources.size < 3) add(part.index, 'error', 'one-source', `All the evidence comes from ${sources.size} source(s): contrast it with others`);
    }
  }
  const { values, error, index = 0 } = readValues(markdown);
  if (error) add(index, 'error', 'values', error);
  else {
    if (!Object.keys(values.colors ?? {}).length) add(index, 'error', 'values', 'colors: roles with their light and dark values, for example "ink": ["#1a1a1a", "#f2f2f2"]');
    if (!values.fonts?.length) add(index, 'error', 'values', 'fonts: the first family of each stack that is allowed');
    if (!values.logo?.alt) add(index, 'error', 'values', 'logo.alt: the text that identifies the logo in every email');
    if (!values.fixed?.length) add(index, 'warning', 'values', 'fixed: the texts that are always the same, such as the legal identity');
  }
  return findings;
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const distance = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
const family = (stack) => stack.split(',')[0].replace(/!important/i, '').replace(/['"]/g, '').trim().toLowerCase();
const flat = (text) => text.replace(/[\s\u00a0\u200c]+/g, ' ').trim().toLowerCase();
const numbers = (value) => [value ?? []].flat().map((v) => parseInt(v, 10));
const background = (node) => (node.style['background-color'] ?? node.style.background ?? node.attrs.bgcolor ?? '').match(/#[0-9a-f]{6}\b/i)?.[0].toLowerCase();

// A link drawn as a button: a block with padding and a background, its own or that of its cell.
export function buttonsOf(nodes) {
  return nodes.filter((n) => n.name === 'a' && /block/.test(n.style.display ?? '') && (background(n) || (n.parent?.name === 'td' && background(n.parent) && /\d/.test(n.style.padding ?? '')))).map((n) => {
    const box = background(n) ? n : n.parent;
    return { index: n.index, background: background(box), radius: parseInt(box.style['border-radius'] ?? '0', 10) || 0, text: textOf(n).trim() };
  });
}

export function checkEmail(html, values, { file = '' } = {}) {
  const findings = [];
  const add = (index, level, rule, message, excerpt) => findings.push({ line: lineOf(html, index), level, rule, message, excerpt });
  const nodes = [...walk(parse(html).root)];

  const shared = new Map(Object.entries(values.colors ?? {}).flatMap(([role, list]) => [list].flat().filter(Boolean).map((c) => [c.toLowerCase(), role])));
  const own = new Set(Object.entries(values.scenes ?? {}).filter(([name]) => name === basename(file) || name === basename(dirname(file))).flatMap(([, list]) => list.map((c) => c.toLowerCase())));
  const seen = new Set();
  for (const m of html.matchAll(HEX)) {
    const color = m[0].toLowerCase();
    if (html[m.index - 1] === '&' || seen.has(color)) continue;
    seen.add(color);
    if (shared.has(color) || own.has(color)) continue;
    const [near, role] = [...shared].sort((a, b) => distance(color, a[0]) - distance(color, b[0]))[0] ?? [];
    if (near && distance(color, near) < 24) add(m.index, 'error', 'color-drift', `${color} is almost "${role}" (${near}): use the value of the sheet`);
    else add(m.index, 'warning', 'color-new', `${color} is not in the sheet: use a role, or write it in "scenes" for this email and say why`);
  }

  const fonts = new Set((values.fonts ?? []).map((f) => f.toLowerCase()));
  const strange = new Set();
  for (const n of nodes) {
    const font = n.style?.['font-family'] && family(n.style['font-family']);
    if (!font || fonts.has(font) || strange.has(font)) continue;
    strange.add(font);
    add(n.index, 'error', 'font', `"${font}" is not one of the fonts of this sender (${[...fonts].join(', ')})`);
  }

  const alt = flat(values.logo?.alt ?? '');
  const logo = nodes.find((n) => n.name === 'img' && alt && flat(n.attrs.alt ?? '') === alt);
  if (alt && !logo) add(0, 'error', 'logo', `No image with alt="${values.logo.alt}": the logo of the sender is missing or is named in another way`);
  if (logo && values.logo.width && !numbers(values.logo.width).includes(parseInt(logo.attrs.width, 10))) add(logo.index, 'warning', 'logo-size', `The logo is ${logo.attrs.width} wide; the sheet says ${[values.logo.width].flat().join(' or ')}`);

  const text = flat(nodes.filter((n) => n.name === '#text').map(textOf).join(' '));
  for (const fixed of values.fixed ?? []) if (!text.includes(flat(fixed))) add(0, 'error', 'fixed-text', `The text that all share is missing: "${fixed}"`);

  if (values.width) {
    const widths = nodes.map((n) => parseInt(n.style?.['max-width'] ?? '', 10)).filter(Number.isFinite);
    if (widths.length && Math.max(...widths) !== values.width) add(0, 'warning', 'width', `The sheet is ${Math.max(...widths)} px wide; the family uses ${values.width}`);
  }
  if (values.headings?.length) for (const n of nodes.filter((x) => x.name === 'h1')) {
    const size = parseInt(n.style['font-size'] ?? '', 10);
    if (Number.isFinite(size) && !values.headings.includes(size)) add(n.index, 'warning', 'heading-size', `The h1 is ${size} px; the family uses ${values.headings.join(' or ')}`);
  }
  if (values.buttons?.length) for (const b of buttonsOf(nodes)) {
    if (!values.buttons.some((v) => v.background.toLowerCase() === b.background && (v.radius ?? 0) === b.radius)) add(b.index, 'error', 'button', `A button with ${b.background} and radius ${b.radius} is not one of this sender: ${values.buttons.map((v) => `${v.background}, radius ${v.radius ?? 0}`).join(' · ')}`, b.text);
  }
  return findings;
}

if (isMainScript(import.meta.url)) {
  const { files: [sheet, ...emails], flags } = readArgs(process.argv.slice(2));
  if (!sheet) {
    console.error('Usage: node brand-check.mjs <EMAIL-BRAND.md> [emails or folders] [--json]');
    process.exit(2);
  }
  let markdown;
  try {
    markdown = readFileSync(sheet, 'utf8');
  } catch {
    console.error(`There is no brand sheet at ${sheet}. Follow workflows/brand.md before designing.`);
    process.exit(1);
  }
  const findings = checkSheet(markdown).map((f) => ({ file: sheet, ...f }));
  const { values } = readValues(markdown);
  if (values) for (const file of collect(emails, new Set(['.html', '.htm']))) findings.push(...checkEmail(readFileSync(file, 'utf8'), values, { file }).map((f) => ({ file, ...f })));
  print(findings, { json: flags.has('json'), title: 'Brand' });
  process.exitCode = findings.some((f) => f.level === 'error') ? 1 : 0;
}
