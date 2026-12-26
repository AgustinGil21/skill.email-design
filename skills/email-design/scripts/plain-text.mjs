#!/usr/bin/env node
// Writes the text/plain part from the HTML: headings, paragraphs, rows as "label: value", links with their address.
// It is a draft: read it and fix what a person would write differently.
// Usage: node plain-text.mjs <email.html> [--out email.txt] [--width 72]

import { readFileSync, writeFileSync } from 'node:fs';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { parse, isHidden, decode, textOf } from './lib/html.mjs';

const BLOCK = new Set(['p', 'div', 'table', 'tr', 'h1', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote', 'hr', 'section', 'pre']);
const squash = (text) => text.replace(/[\u200c\u200d\u034f\ufeff\u00ad]/g, '').replace(/\s+/g, ' ');

function wrap(line, width) {
  if (line.length <= width) return line;
  const out = [];
  let current = '';
  for (const word of line.split(' ')) {
    if (current && `${current} ${word}`.length > width) {
      out.push(current);
      current = word;
    } else current = current ? `${current} ${word}` : word;
  }
  return [...out, current].join('\n');
}

export function toPlainText(html, width = 72) {
  const { root } = parse(html);
  const body = (function find(n) {
    if (n.name === 'body') return n;
    for (const c of n.children ?? []) {
      const hit = find(c);
      if (hit) return hit;
    }
    return null;
  })(root) ?? root;

  let out = '';
  let cellStart = -1;
  const CELL = ['td', 'th'];
  const cells = (row) => row.children.filter((c) => CELL.includes(c.name));
  const inside = (node, test) => {
    for (let n = node.parent; n; n = n.parent) if (test(n)) return n;
    return null;
  };
  const br = (n = 1) => {
    if (out.length === cellStart) return;
    const have = out.match(/\n*$/)[0].length;
    if (out) out += '\n'.repeat(Math.max(0, n - have));
  };
  const visit = (node, list) => {
    if (node.name === '#text') {
      if (node.raw) return;
      const text = squash(decode(node.text));
      out += /[\n ]$/.test(out) || !out ? text.trimStart() : text;
      return;
    }
    if (isHidden(node) || ['style', 'title', 'head'].includes(node.name)) return;
    if (node.attrs['aria-hidden'] === 'true') return;
    if (node.name === 'br') {
      if (inside(node, (n) => /^h[1-4]$/.test(n.name))) return void (out = `${out.trimEnd()} `);
      const cell = inside(node, (n) => CELL.includes(n.name));
      if (cell && cells(cell.parent).length > 1) return void (out = `${out.trimEnd()}, `);
      return void br(1);
    }
    if (node.name === 'hr') {
      br(2);
      out += '-'.repeat(24);
      return void br(2);
    }
    if (node.name === 'img') {
      if (node.attrs.alt) out += node.attrs.alt;
      return;
    }
    if (node.name === 'a') {
      const start = out.length;
      node.children.forEach((c) => visit(c, list));
      const label = out.slice(start).trim();
      const href = node.attrs.href ?? '';
      if (/^(?:https?:|\{\{)/.test(href) && label !== href && label.replace(/^https?:\/\//, '') !== href.replace(/^https?:\/\//, '')) {
        const alone = squash(textOf(node.parent)).trim() === squash(textOf(node)).trim();
        out = alone ? `${out.trimEnd()}: ${href}` : `${out.trimEnd()} (${href})`;
      }
      return;
    }
    if (CELL.includes(node.name) && cells(node.parent).indexOf(node) > 0 && out && !/\n$/.test(out)) {
      const header = cells(node.parent).every((c) => c.name === 'th');
      out = out.trimEnd() + (header ? ' / ' : /\d$/.test(out.trimEnd()) || cells(node.parent).length > 2 ? '  ' : ': ');
      cellStart = out.length;
    }
    const heading = /^h[1-4]$/.test(node.name);
    const roomy = heading || ['p', 'ul', 'ol', 'blockquote', 'table'].includes(node.name);
    if (BLOCK.has(node.name)) br(roomy ? 2 : 1);
    if (node.name === 'li') out += list?.ordered ? `${++list.n}. ` : '- ';
    const inner = ['ul', 'ol'].includes(node.name) ? { ordered: node.name === 'ol', n: 0 } : list;
    const start = out.length;
    node.children.forEach((c) => visit(c, inner));
    if (node.name === 'h1') out = out.slice(0, start) + out.slice(start).trim().toUpperCase();
    if (BLOCK.has(node.name)) br(roomy ? 2 : 1);
  };
  visit(body);
  return `${out.split('\n').map((l) => wrap(l.trim(), width)).join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}

if (isMainScript(import.meta.url)) {
  const { files, values } = readArgs(process.argv.slice(2), ['out', 'width']);
  if (files.length !== 1) {
    console.error('Usage: node plain-text.mjs <email.html> [--out email.txt] [--width 72]');
    process.exit(2);
  }
  const text = toPlainText(readFileSync(files[0], 'utf8'), Number(values.width ?? 72));
  if (values.out) writeFileSync(values.out, text);
  else process.stdout.write(text);
}
