#!/usr/bin/env node
// Writes variants of an email that imitate what clients do to it, so the damage is visible before a real test:
//   outlook-word   conditionals for Outlook applied, and the CSS that Word ignores removed
//   no-styles      every <style> removed: Gmail app with a non-Google account, forwards, clipped view, printing
//   images-off     images blocked
//   dark-partial   light surfaces darkened, dark ones kept (Outlook.com and its apps, Gmail on Android)
//   dark-full      every color inverted by lightness (Gmail on iOS, classic Outlook)
// These are approximations made in a browser. They find mistakes; they never prove that a client is fine.
// Usage: node simulate.mjs <email.html> [--out email-previews] [--only outlook-word,dark-full] [--shots]
//   --shots  also captures every variant, wide and narrow, with the installed Chrome (see shots.mjs)

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { tokenize, parseStyle } from './lib/html.mjs';
import { localImages } from './lib/local-images.mjs';
import { parseColor } from './contrast.mjs';

const serialize = (style) => Object.entries(style).map(([k, v]) => `${k}:${v}`).join(';');

// Rewrites every opening tag; the callback edits { name, attrs, style } and may return false to drop the tag.
function rewrite(html, edit) {
  let out = '';
  for (const t of tokenize(html)) {
    const source = html.slice(t.index, t.end);
    if (t.type !== 'open' || (!t.attrs.style && !t.attrs.bgcolor && !['img', 'body', 'td', 'a', 'table'].includes(t.name))) {
      out += source;
      continue;
    }
    const node = { name: t.name, attrs: { ...t.attrs }, style: parseStyle(t.attrs.style) };
    if (edit(node) === false) continue;
    const css = serialize(node.style);
    if (css) node.attrs.style = css;
    else delete node.attrs.style;
    const attrs = Object.entries(node.attrs).map(([k, v]) => ` ${k}="${String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`).join('');
    out += `<${t.name}${attrs}${t.selfClosing ? ' /' : ''}>`;
  }
  return out;
}

// Removes a top-level at-rule with nested braces.
function dropAtRule(css, pattern) {
  let out = '';
  let rest = css;
  for (;;) {
    const m = pattern.exec(rest);
    if (!m) return out + rest;
    out += rest.slice(0, m.index);
    let depth = 0;
    let i = rest.indexOf('{', m.index);
    if (i === -1) return out;
    do {
      if (rest[i] === '{') depth++;
      if (rest[i] === '}') depth--;
      i++;
    } while (depth > 0 && i < rest.length);
    rest = rest.slice(i);
  }
}

const editStyles = (html, edit) => html.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, a, css, b) => `${a}${edit(css)}${b}`);

export function noStyles(html) {
  return html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<link[^>]*>/gi, '');
}

export function imagesOff(html) {
  return rewrite(html, ({ name, attrs, style }) => {
    if (name === 'img') attrs.src = 'about:blank#blocked';
    delete style['background-image'];
    if (/url\(/.test(style.background ?? '')) style.background = style.background.replace(/url\([^)]*\)/g, '').trim();
    delete attrs.background;
  });
}

const WORD_IGNORES = ['border-radius', 'box-shadow', 'text-shadow', 'opacity', 'background-image', 'float', 'position', 'transform', 'min-width', 'min-height', 'max-height', 'object-fit', 'overflow', 'animation', 'transition', 'filter'];

export function outlookWord(html) {
  let out = html
    .replace(/<!--\[if !mso[^\]]*\]><!--(?: --)?>[\s\S]*?<!--\s*<!\[endif\]-->/gi, '')
    .replace(/<!--\[if\s+(?!!mso)[^\]]*\]>([\s\S]*?)<!\[endif\]-->/gi, '$1')
    .replace(/<xml>[\s\S]*?<\/xml>/gi, '')
    .replace(/<noscript>\s*<\/noscript>/gi, '');
  out = editStyles(out, (css) => dropAtRule(dropAtRule(css, /@media[^{]*\{/), /@supports[^{]*\{/));
  return rewrite(out, ({ name, style }) => {
    if (/^all$/i.test(style['mso-hide'] ?? '')) style.display = 'none';
    for (const p of WORD_IGNORES) delete style[p];
    if (/gradient\(|url\(/.test(style.background ?? '')) delete style.background;
    if (name !== 'table') delete style['max-width'];
    if (name === 'img') delete style.width;
    if (!['td', 'th', 'table', 'body'].includes(name)) {
      for (const p of Object.keys(style)) if (/^padding/.test(p)) delete style[p];
      if (/^inline-block$/.test(style.display ?? '')) style.display = name === 'a' || name === 'span' ? 'inline' : 'block';
      if (/flex|grid/.test(style.display ?? '')) style.display = 'block';
    }
    if (style['mso-padding-alt']) style.padding = style['mso-padding-alt'];
  });
}

function toHsl({ r, g, b }) {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === R ? ((G - B) / d + 6) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [h * 60, s, l];
}

function toHex([h, s, l]) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h / 60) % 6];
  return `#${[r, g, b].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('')}`;
}

// Flips lightness around the middle, keeping hue. The darkest surface stops at about #1a1a1a, as clients do.
export function invert(color) {
  const [h, s, l] = toHsl(parseColor(color));
  return toHex([h, s, l > 0.5 ? Math.max(0.1, 1 - l) : Math.min(0.92, 1 - l)]);
}

const isLight = (color) => toHsl(parseColor(color))[2] > 0.5;
const COLOR = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi;

export function darken(html, mode) {
  const surface = (c) => (mode === 'full' || isLight(c) ? invert(c) : c);
  const ink = (c) => (mode === 'full' || !isLight(c) ? invert(c) : c);
  const safe = (fn) => (c) => {
    try {
      return fn(c);
    } catch {
      return c;
    }
  };
  const out = editStyles(html, (css) => dropAtRule(css, /@media[^{]*prefers-color-scheme[^{]*\{/).replace(/[^{}]*\[data-ogs[bc]\][^{}]*\{[^{}]*\}/g, ''))
    .replace(/<meta[^>]*name="(?:color-scheme|supported-color-schemes)"[^>]*>/gi, '');
  return rewrite(out, ({ name, attrs, style }) => {
    if (attrs.bgcolor) attrs.bgcolor = safe(surface)(attrs.bgcolor);
    for (const p of ['background-color', 'background']) if (style[p]) style[p] = style[p].replace(COLOR, safe(surface));
    if (style.color) style.color = style.color.replace(COLOR, safe(ink));
    for (const p of Object.keys(style)) if (/^border/.test(p) && !/radius|collapse|spacing/.test(p)) style[p] = style[p].replace(COLOR, safe(surface));
    if (name === 'body') {
      style['background-color'] ??= '#1a1a1a';
      style.color ??= '#ebebeb';
    }
  });
}

export const VARIANTS = {
  original: (html) => html,
  'outlook-word': outlookWord,
  'no-styles': noStyles,
  'images-off': imagesOff,
  'dark-partial': (html) => darken(html, 'partial'),
  'dark-full': (html) => darken(html, 'full'),
};

export function simulate(html, only = Object.keys(VARIANTS)) {
  return only.map((name) => {
    if (!VARIANTS[name]) throw new Error(`Unknown variant "${name}". Use: ${Object.keys(VARIANTS).join(', ')}`);
    return [name, VARIANTS[name](html)];
  });
}

if (isMainScript(import.meta.url)) {
  const { files, flags, values } = readArgs(process.argv.slice(2), ['out', 'only']);
  if (!files.length) {
    console.error('Usage: node simulate.mjs <email.html> [more] [--out email-previews] [--only outlook-word,dark-full] [--shots]');
    process.exit(2);
  }
  const written = [];
  for (const file of files) {
    const dir = join(values.out ?? 'email-previews', basename(file).replace(/\.html?$/i, ''));
    mkdirSync(dir, { recursive: true });
    for (const [name, html] of simulate(localImages(readFileSync(file, 'utf8'), dirname(file)), values.only?.split(','))) {
      const target = join(dir, `${name}.html`);
      writeFileSync(target, html);
      written.push(target);
      console.log(target);
    }
  }
  if (flags.has('shots')) {
    const { shoot } = await import('./shots.mjs');
    // The original is also captured with the system in dark mode, which is what Apple Mail would show.
    // Classic Outlook only exists on a desktop, so its narrow column proves nothing.
    const ok = await shoot(written, {
      darkToo: (f) => /original\.html$/.test(f),
      desktopOnly: (f) => /outlook-word\.html$/.test(f),
    });
    process.exit(ok ? 0 : 1);
  }
}
