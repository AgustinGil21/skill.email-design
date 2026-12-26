#!/usr/bin/env node
// Puts many images side by side at the same width, with their names, to look at them together: references downloaded
// from a gallery, or the captures of all the emails of one sender. Local images only; drives the installed Chrome.
// Usage: node contact-sheet.mjs <images or folders> [--out contact-sheets] [--per 5] [--width 400] [--height 1500]

import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { collect } from './lib/files.mjs';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { findChrome, run } from './shots.mjs';

const GAP = 10;
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function groups(list, size) {
  return Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size));
}

export function sheetHtml(images, { width, height }) {
  const cells = images.map((file) => `<div style="width:${width}px;height:${height}px;flex:none;overflow:hidden;background:#fff"><p style="margin:0;padding:4px 6px;font:12px Arial;background:#222;color:#fff;white-space:nowrap;overflow:hidden">${escape(basename(file))}</p><img src="${escape(pathToFileURL(resolve(file)).href)}" width="${width}" style="display:block"></div>`);
  return `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#778;display:flex;gap:${GAP}px">${cells.join('')}`;
}

async function capture(chrome, images, target, options, work) {
  const page = join(work, 'sheet.html');
  writeFileSync(page, sheetHtml(images, options));
  rmSync(target, { force: true });
  const width = images.length * (options.width + GAP) - GAP;
  let last = -1;
  await run(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', `--user-data-dir=${join(work, 'profile')}`, `--window-size=${width},${options.height}`, '--virtual-time-budget=4000', `--screenshot=${target}`, pathToFileURL(page).href], () => {
    const size = existsSync(target) ? statSync(target).size : 0;
    const stable = size > 0 && size === last;
    last = size;
    return stable;
  });
}

if (isMainScript(import.meta.url)) {
  const { files, values } = readArgs(process.argv.slice(2), ['out', 'per', 'width', 'height']);
  const images = collect(files, new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']));
  if (!images.length) {
    console.error('Usage: node contact-sheet.mjs <images or folders> [--out contact-sheets] [--per 5] [--width 400] [--height 1500]');
    process.exit(2);
  }
  const chrome = findChrome();
  if (!chrome) {
    console.error('No Chrome, Chromium or Edge found (set CHROME_PATH). Open the images one by one.');
    process.exit(1);
  }
  const options = { width: Number(values.width ?? 400), height: Number(values.height ?? 1500) };
  const out = resolve(values.out ?? 'contact-sheets');
  mkdirSync(out, { recursive: true });
  const work = mkdtempSync(join(tmpdir(), 'contact-sheet-'));
  try {
    for (const [i, group] of groups(images, Number(values.per ?? 5)).entries()) {
      const target = join(out, `sheet-${String(i + 1).padStart(2, '0')}.png`);
      await capture(chrome, group, target, options, work);
      console.log(`✓ ${target}  ${group.map((f) => basename(f)).join(' · ')}`);
    }
  } finally {
    rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}
