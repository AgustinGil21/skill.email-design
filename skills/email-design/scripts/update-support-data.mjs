#!/usr/bin/env node
// Refreshes data/caniemail.json, the compact Can I email snapshot used by client-support.mjs (MIT, see data/README.md).
// Usage: node update-support-data.mjs [--from downloaded.json]

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMainScript } from './lib/main.mjs';

const SOURCE = 'https://www.caniemail.com/api/data.json';

// Keeps the latest tested version of each client: { "gmail.ios": "a 1,2" } where y = yes, a = partial, n = no, u = unknown.
export function compact(source) {
  const features = {};
  for (const item of source.data) {
    const support = {};
    for (const [client, platforms] of Object.entries(item.stats)) {
      for (const [platform, versions] of Object.entries(platforms)) {
        const latest = Object.keys(versions).at(-1);
        if (!latest) continue;
        const [value, ...notes] = versions[latest].split(/\s+/);
        support[`${client}.${platform}`] = [value, notes.map((n) => n.replace('#', '')).join(',')].filter(Boolean).join(' ');
      }
    }
    features[item.slug] = {
      title: item.title,
      category: item.category,
      tested: item.last_test_date,
      support,
      ...(item.notes_by_num ? { notes: item.notes_by_num } : {}),
    };
  }
  return { source: 'https://www.caniemail.com/', license: 'MIT, Copyright (c) 2019 Rémi Parmentier', updated: source.last_update_date, features };
}

if (isMainScript(import.meta.url)) {
  const from = process.argv.indexOf('--from');
  const source = from === -1 ? await (await fetch(SOURCE)).json() : JSON.parse(readFileSync(process.argv[from + 1], 'utf8'));
  const data = compact(source);
  const file = join(dirname(fileURLToPath(import.meta.url)), 'data', 'caniemail.json');
  // One feature per line keeps diffs readable without the size of full pretty-printing.
  const lines = Object.entries(data.features).map(([slug, f]) => `    ${JSON.stringify(slug)}: ${JSON.stringify(f)}`);
  const { features, ...head } = data;
  writeFileSync(file, `${JSON.stringify(head, null, 2).replace(/\n}$/, '')},\n  "features": {\n${lines.join(',\n')}\n  }\n}\n`);
  console.log(`${lines.length} features, source updated ${data.updated}, written to ${file}`);
}
