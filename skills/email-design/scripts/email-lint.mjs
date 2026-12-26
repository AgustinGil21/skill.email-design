#!/usr/bin/env node
// Static checks for a finished HTML email: structure, inline CSS, client traps, weight, accessibility, links and
// content that must never reach a recipient. It reads the HTML that will be sent, not MJML or JSX sources.
// Usage: node email-lint.mjs <files or folders> [--type marketing|transactional] [--final] [--fragment] [--json]
//   --type marketing  also requires an unsubscribe link and a postal address hint
//   --final           treats unresolved merge tags and [data: …] markers as errors (use it on a rendered sample)
//   --fragment        skips document-level checks (for components)
// Exit code 1 when there are errors. Warnings never fail the run: read them and decide.

import { readFileSync } from 'node:fs';
import { collect, lineOf, print } from './lib/files.mjs';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { parse, walk, textOf, isHidden } from './lib/html.mjs';
import { contrast, parseColor } from './contrast.mjs';

export const GMAIL_CLIP_BYTES = 102 * 1024;
export const GMAIL_STYLE_CHARS = 16384;

const GENERIC_LINK = /^(click here|here|read more|learn more|more|link|this link|submit|clic aqu[ií]|aqu[ií]|leer m[aá]s|ver m[aá]s|saber m[aá]s|clique aqui|saiba mais|cliquez ici|en savoir plus|hier klicken|mehr)$/i;
const UNSUBSCRIBE = /unsubscribe|opt[- ]?out|darse de baja|dar de baja|cancelar (?:la )?suscripci[oó]n|desuscrib|descadastr|cancelar inscri|d[eé]sabonn|desinscri|abmelden|abbestellen|disiscriv/i;
const MERGE = /\{\{[^}]*\}\}|\{%[^%]*%\}|<%[^%]*%>|\*\|[^|]+\|\*|%%[^%\s]+%%|\$\{[^}]+\}/g;
const PLACEHOLDER = /\[(?:data:[^\]]*|(?:your|company|customer|first|last|course|product|insert)[^\]]{0,40})\]|lorem ipsum|\bundefined\b|\bNaN\b|\[object Object\]/gi;

// Properties that carry layout in a browser and vanish in Word or Gmail. Decorative ones (radius, shadow) are fine.
const STRUCTURAL = [
  [/^(?:flex|inline-flex|grid|inline-grid)$/, 'display', 'Use table cells or inline-block columns: classic Outlook ignores flex and grid, and Gmail drops most of their companions'],
  [/^(?:absolute|fixed|relative|sticky)$/, 'position', 'Gmail and classic Outlook remove position: build the overlap with a background image or VML, or drop it'],
  [/./, 'float', 'Classic Outlook ignores float: use align="left" on a table or separate cells'],
  [/./, 'transform', 'Gmail and classic Outlook remove transform'],
];

const px = (value) => (/^-?[\d.]+px$/.test(value ?? '') ? parseFloat(value) : null);

function solidColor(node) {
  const { style, attrs } = node;
  const raw = style['background-color'] ?? (/^(#|rgb)/i.test(style.background ?? '') ? style.background.match(/^(#[0-9a-f]{3,8}|rgba?\([^)]*\))/i)?.[0] : undefined) ?? attrs.bgcolor;
  if (!raw || raw === 'transparent') return null;
  try {
    parseColor(raw);
    return raw;
  } catch {
    return null;
  }
}

function inherited(node, property) {
  for (let n = node; n; n = n.parent) if (n.style?.[property]) return n.style[property];
  return null;
}

function backgroundOf(node) {
  for (let n = node; n; n = n.parent) {
    if (n.style?.['background-image'] || /url\(/.test(n.style?.background ?? '') || n.attrs?.background) return { image: true };
    const color = n.attrs && solidColor(n);
    if (color) return { color };
  }
  return { color: '#ffffff' };
}

function checkStyleBlock(css, add, index) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const opens = (clean.match(/\{/g) ?? []).length;
  if (opens !== (clean.match(/\}/g) ?? []).length) add(index, 'style-syntax', 'error', 'Unbalanced braces: Gmail discards the whole <style> block on a syntax error');
  const killers = [
    [/@import/i, '@import'],
    [/:(?:is|where)\(|:not\([^)]*,/i, ':is(), :where() or :not() with a list'],
    [/@media[^{]*[<>]=?/i, 'media range syntax: write (max-width:600px)'],
    [/\b(?:oklch|oklab|lch|lab|color-mix)\(/i, 'modern color functions'],
    [/\brgba?\(\s*\d+\s+\d+/i, 'rgb() with spaces: use commas'],
  ];
  for (const [pattern, what] of killers) if (pattern.test(clean)) add(index, 'gmail-drops-style', 'error', `Gmail discards this whole block because of ${what}`);
  const risky = /@font-face/i.test(clean) || /\[(?!class~=)[^\]]+\]/.test(clean);
  const hasLayout = /@media[^{]*max-width/i.test(clean);
  if (risky && hasLayout) add(index, 'isolate-style', 'warning', 'Keep @font-face and attribute selectors in their own <style> block, apart from the mobile rules');
}

// Rules that apply to everybody: what is left after removing media queries and other nested at-rules.
const baseRules = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@(?:media|supports)[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/gi, '');

export function lint(html, { type = null, final = false, fragment = false } = {}) {
  const findings = [];
  const add = (index, rule, level, message, excerpt = '') => findings.push({ index, rule, level, message, excerpt: excerpt.replace(/\s+/g, ' ').trim().slice(0, 140) });
  const { root, errors, comments, doctype } = parse(html);
  const nodes = [...walk(root)];
  const elements = nodes.filter((n) => n.name[0] !== '#');
  const byName = (name) => elements.filter((n) => n.name === name);
  const first = (name) => elements.find((n) => n.name === name);
  const open = (n) => html.slice(n.index, n.openEnd ?? n.end);

  for (const e of errors) add(e.index, 'unbalanced', 'error', `${e.message}: each client repairs broken markup its own way`);
  for (const c of comments) if (!c.closed) add(c.index, 'comment-open', 'error', 'Comment never closed');

  // Outlook conditionals must open and close the same tables they wrap.
  const opened = comments.filter((c) => c.mso).map((c) => c.text).join('');
  for (const tag of ['table', 'tr', 'td']) {
    const o = (opened.match(new RegExp(`<${tag}[\\s>]`, 'gi')) ?? []).length;
    const c = (opened.match(new RegExp(`</${tag}>`, 'gi')) ?? []).length;
    if (o !== c) add(0, 'ghost-table', 'error', `Outlook conditionals open ${o} <${tag}> and close ${c}`);
  }
  const notMso = comments.filter((c) => /^<!--\[if !mso[^\]]*\]><!-->$/i.test(c.text) || /^<!--\[if !mso[^\]]*\]><!-- -->$/i.test(c.text)).length;
  const endNotMso = comments.filter((c) => /^<!--\s*<!\[endif\]-->$/i.test(c.text)).length;
  if (notMso !== endNotMso) add(0, 'ghost-table', 'error', `${notMso} "if !mso" openings and ${endNotMso} closings`);

  // Document
  const lang = first('html')?.attrs.lang;
  if (!fragment) {
    if (!/^<!doctype html/i.test(doctype ?? '')) add(0, 'doctype', 'error', 'Start with <!doctype html>');
    if (!lang) add(0, 'lang', 'error', '<html> needs lang');
    const bodyChildren = first('body')?.children.filter((n) => n.name[0] !== '#') ?? [];
    if (!bodyChildren.some((n) => n.attrs.lang && n.attrs.dir)) add(first('body')?.index ?? 0, 'body-lang', 'error', 'Put lang and dir on the wrapper inside <body>: many clients strip <html> and <body>');
    if (!textOf(first('title') ?? { children: [] }) && !(first('title')?.children[0]?.text ?? '').trim()) add(0, 'title', 'error', '<title> is missing or empty');
    const metas = byName('meta');
    if (!metas.some((m) => m.attrs.charset)) add(0, 'charset', 'error', 'Missing <meta charset="utf-8">');
    if (!metas.some((m) => m.attrs.name === 'viewport')) add(0, 'viewport', 'error', 'Missing viewport meta');
    if (!metas.some((m) => m.attrs.name === 'color-scheme')) add(0, 'color-scheme', 'warning', 'No color-scheme meta: decide between "light dark" (with dark styles) and "light only"');
    if (!/PixelsPerInch/.test(html)) add(0, 'mso-dpi', 'warning', 'No PixelsPerInch setting: classic Outlook scales images badly on high-DPI screens');
    const preheader = elements.find((n) => isHidden(n) && textOf(n).trim().length > 10);
    if (!preheader) add(first('body')?.index ?? 0, 'preheader', 'warning', 'No preheader: the inbox shows the first text it finds');
    const headings = byName('h1');
    if (headings.length !== 1) add(headings[1]?.index ?? 0, 'h1', 'warning', `${headings.length} <h1>: use one that says what the email is about`);
  }

  // Weight
  const bytes = Buffer.byteLength(html);
  if (bytes > GMAIL_CLIP_BYTES) add(0, 'gmail-clip', 'error', `${(bytes / 1024).toFixed(1)} KB: Gmail clips around 102 KB and hides what follows, unsubscribe included`);
  else if (bytes > 80 * 1024) add(0, 'gmail-clip', 'warning', `${(bytes / 1024).toFixed(1)} KB before the sending platform adds tracking: aim below 80 KB`);
  const styles = byName('style');
  const styleChars = styles.reduce((sum, s) => sum + (s.children[0]?.text.length ?? 0), 0);
  if (styleChars > GMAIL_STYLE_CHARS) add(styles[0].index, 'gmail-style-limit', 'error', `${styleChars} characters of <style>: Gmail keeps 16,384 in total and discards the rest`);
  for (const s of styles) {
    checkStyleBlock(s.children[0]?.text ?? '', add, s.index);
    const structural = baseRules(s.children[0]?.text ?? '').match(/display\s*:\s*(?:inline-)?(?:flex|grid)|position\s*:\s*(?:absolute|relative|fixed|sticky)|float\s*:\s*(?:left|right)/i);
    if (structural) add(s.index, 'structural-css', 'error', `The layout depends on ${structural[0]} in <style>: classic Outlook ignores it. Use tables`);
    for (let p = s.parent; p; p = p.parent) if (p.name === 'body') add(s.index, 'style-in-body', 'error', 'Gmail removes <style> inside <body>');
  }

  if (!fragment) {
    if (!byName('table').length) add(first('body')?.index ?? 0, 'no-tables', 'error', 'No tables: classic Outlook needs them for widths, backgrounds and columns');
    const bare = nodes.find((n) => n.name === '#text' && !n.raw && !isHidden(n) && textOf(n).trim() && !['title', 'style'].includes(n.parent.name) && !inherited(n.parent, 'font-family'));
    if (bare) add(bare.index, 'not-inlined', 'error', 'Text without an inline font-family: without <style> (Gmail with other accounts, forwards) it falls back to Times', textOf(bare));
    if (/@font-face/i.test(html) && !/mso-(?:generic-font-family|font-alt)/i.test(html) && !/\[if (?:gte )?mso[^\]]*\][\s\S]*?font-family[\s\S]*?<!\[endif\]/i.test(html)) add(0, 'web-font-mso', 'warning', 'Web font without a fallback for Word: classic Outlook may draw Times New Roman');
  }

  // Forbidden elements
  for (const n of elements) {
    if (['script', 'iframe', 'object', 'embed', 'form', 'input', 'select', 'textarea', 'canvas'].includes(n.name)) add(n.index, 'forbidden-tag', 'error', `<${n.name}> is removed or flagged by mail clients`, open(n));
    if (n.name === 'link' && /stylesheet/i.test(n.attrs.rel ?? '')) add(n.index, 'external-css', 'warning', 'External stylesheets do not load in Gmail or Outlook: inline what matters', open(n));
    if (n.name === 'svg') add(n.index, 'inline-svg', 'error', 'Inline SVG is removed by Gmail and classic Outlook: use PNG', open(n));
    if (n.name === 'picture' || n.attrs.srcset) add(n.index, 'picture', 'warning', 'Gmail ignores <picture> and srcset: the plain <img> must be right on its own', open(n));
    if (n.name === 'video' && !n.children.some((c) => c.name === 'img' || c.name === 'a')) add(n.index, 'video-fallback', 'error', 'Video needs an image and link fallback', open(n));
  }

  // Tables
  for (const t of byName('table')) {
    const isData = [...walk(t)].some((n) => n.name === 'th') || t.attrs.role === 'table';
    if (!isData && !['presentation', 'none'].includes(t.attrs.role)) add(t.index, 'table-role', 'error', 'Layout table without role="presentation"', open(t));
    if (t.attrs.cellpadding === undefined || t.attrs.cellspacing === undefined || t.attrs.border === undefined) add(t.index, 'table-reset', 'warning', 'Set cellpadding="0" cellspacing="0" border="0"', open(t));
    if (t.style['max-width'] && !/\[if mso/.test(html.slice(Math.max(0, t.index - 400), t.index))) {
      add(t.index, 'max-width-mso', 'warning', 'max-width without a fixed-width Outlook wrapper: classic Outlook may stretch it', open(t));
    }
  }

  // Elements with inline styles
  for (const n of elements) {
    const s = n.style;
    for (const [value, property, why] of STRUCTURAL) if (s[property] && s[property] !== 'none' && s[property] !== 'static' && value.test(s[property])) add(n.index, 'structural-css', 'error', `${property}: ${s[property]}. ${why}`, open(n));
    if (n.name === 'a' && ['padding', 'padding-top', 'padding-left'].some((side) => /[1-9]/.test(s[side] ?? '')) && solidColor(n)) {
      const cell = [n.parent, n.parent?.parent].find((x) => x?.name === 'td');
      const drawn = /<!--\[if mso\]>(?:(?!<!\[endif\])[\s\S])*v:roundrect/i.test(html.slice(Math.max(0, n.index - 1500), n.index));
      if (!drawn && !(cell && solidColor(cell) && cell.style['mso-padding-alt'])) add(n.index, 'button-mso', 'warning', 'Button drawn only on the link: classic Outlook shows bare text. Put bgcolor and mso-padding-alt on its cell, or use VML', open(n));
    }
    const padding = ['padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left'].some((side) => /[1-9]/.test(s[side] ?? ''));
    if (padding && ['div', 'p', 'span', 'section', 'h1', 'h2', 'h3', 'h4'].includes(n.name) && !isHidden(n)) add(n.index, 'padding-box', 'warning', `Padding on <${n.name}>: classic Outlook only respects it on table cells; use margin on text or padding on the cell`, open(n));
    if (/-\d/.test(s.margin ?? '')) add(n.index, 'negative-margin', 'warning', 'Gmail removes negative margins', open(n));
    const background = `${s['background-image'] ?? ''} ${s.background ?? ''}`;
    if (/url\(/.test(background) && !solidColor(n) && !n.attrs.bgcolor) add(n.index, 'background-fallback', 'error', 'Background image without a background color: text on it disappears when images are off', open(n));
    if (/gradient\(/.test(background) && !solidColor(n)) add(n.index, 'background-fallback', 'error', 'Gradient without a background color fallback', open(n));
    for (const [property, value] of Object.entries(s)) {
      if (/\bvar\(/.test(value)) add(n.index, 'css-variable', 'error', `${property} uses var(): Gmail and Outlook drop it`, open(n));
      if (/\d(?:rem|vw|vh|ch)\b/.test(value)) add(n.index, 'unit', 'warning', `${property}: ${value}. Use px or %: rem and viewport units fail in Outlook and Yahoo`, open(n));
      if (/\brgba?\(\s*\d+\s+\d+|oklch\(|color-mix\(/.test(value)) add(n.index, 'color-syntax', 'error', `${property}: ${value}. Gmail drops the whole style attribute`, open(n));
    }
    const side = ['border-left', 'border-right'].filter((p) => px((s[p] ?? '').split(/\s+/)[0]) >= 2 && !/^0|none|transparent/.test(s[p]));
    const boxed = solidColor(n) || s.border || s['border-radius'] || s.padding;
    if (side.length === 1 && boxed) add(n.index, 'side-stripe', 'error', 'Colored stripe on one side of a block: a hard ban of this skill', open(n));
    const width = n.attrs.width ?? s.width ?? '';
    const narrow = /%$/.test(width) ? parseFloat(width) <= 1 : parseFloat(width) <= 6;
    if (n.name === 'td' && narrow && solidColor(n) && !textOf(n).trim()) {
      const siblings = n.parent.children.filter((c) => c.name === 'td');
      if (siblings.length > 1 && (siblings[0] === n || siblings.at(-1) === n)) add(n.index, 'side-stripe', 'error', 'A narrow colored cell drawn as a side stripe: a hard ban of this skill', open(n));
    }
    if (/^expression|javascript:/i.test(n.attrs.href ?? '') || Object.keys(n.attrs).some((a) => /^on[a-z]+$/.test(a))) add(n.index, 'script', 'error', 'Scripts and event handlers never run in email', open(n));
  }

  // Images
  for (const img of byName('img')) {
    const { attrs, style } = img;
    if (attrs.alt === undefined) add(img.index, 'img-alt', 'error', 'Image without alt (use alt="" when it is decorative)', open(img));
    if (!/^(?:https:\/\/|cid:|\{\{|\{%|%%|\*\|)/.test(attrs.src ?? '')) add(img.index, 'img-src', 'error', 'Use an absolute https:// address (Gmail blocks data: URIs; relative paths have no base)', open(img));
    if (/\.svg(?:$|\?)/i.test(attrs.src ?? '')) add(img.index, 'img-format', 'warning', 'SVG support is uneven: ship PNG', open(img));
    if (/\.(?:webp|avif)(?:$|\?)/i.test(attrs.src ?? '')) add(img.index, 'img-format', 'error', 'WebP and AVIF do not render in classic Outlook: ship JPG or PNG', open(img));
    if (!attrs.width) add(img.index, 'img-width', 'error', 'Image without a width attribute: classic Outlook uses the file size', open(img));
    else if (!/^\d+$/.test(attrs.width)) add(img.index, 'img-width', 'error', 'The width attribute takes whole pixels: Outlook reads a percentage from the file, not the column', open(img));
    if (!/block|inline-block|none/.test(style.display ?? '')) add(img.index, 'img-display', 'warning', 'Add display:block to avoid the gap under images', open(img));
  }

  // Links
  let unsubscribe = false;
  for (const a of byName('a')) {
    const label = (textOf(a) || a.attrs['aria-label'] || a.attrs.title || '').replace(/[\u200c\u034f\s]+/g, ' ').trim();
    const href = (a.attrs.href ?? '').trim();
    if (UNSUBSCRIBE.test(`${label} ${href}`)) unsubscribe = true;
    if (!href || href === '#') add(a.index, 'link-href', final ? 'error' : 'warning', 'Link without a destination', open(a));
    else if (/^http:\/\//.test(href)) add(a.index, 'link-http', 'error', 'Use https:', open(a));
    else if (!/^(?:https:|mailto:|tel:|sms:|#|\{\{|\{%|%%|\*\||<%)/.test(href)) add(a.index, 'link-href', 'error', 'Links need an absolute address', open(a));
    if (!label) add(a.index, 'link-name', 'error', 'Link without a name: add text or alt on its image', open(a));
    else if (GENERIC_LINK.test(label.replace(/[→»›>.!]+$/, '').trim())) add(a.index, 'link-text', 'warning', `"${label}" says nothing out of context: name the destination or the result`, open(a));
    if (!a.style.color && textOf(a).trim() && !a.children.some((c) => c.name === 'img')) add(a.index, 'link-color', 'warning', 'Link without inline color: clients paint it their own blue', open(a));
  }

  // Text: size, contrast, line height, font stack
  const seen = new Set();
  for (const t of nodes) {
    if (t.name !== '#text' || t.raw || isHidden(t)) continue;
    if (!textOf(t).replace(/[\s\u00a0\u200c\u034f\u200d\ufeff]+/g, '')) continue;
    if (['title', 'style'].includes(t.parent.name)) continue;
    const size = px(inherited(t.parent, 'font-size'));
    const sizeKey = `s${t.parent.index}`;
    if (size !== null && size < 12 && size > 1 && !seen.has(sizeKey)) {
      seen.add(sizeKey);
      add(t.parent.index, 'font-size', 'error', `${size}px text: 14px is the floor for body copy, 12px for legal lines`, textOf(t));
    }
    const color = inherited(t.parent, 'color') ?? '#000000';
    const back = backgroundOf(t.parent);
    const key = `${color}|${back.color}`;
    if (back.color && !seen.has(key)) {
      try {
        const { ratio } = contrast(color, back.color);
        const large = size >= 24 || (size >= 18.66 && /^(?:bold|[7-9]00)$/.test(inherited(t.parent, 'font-weight') ?? ''));
        if (ratio < (large ? 3 : 4.5)) {
          seen.add(key);
          add(t.parent.index, 'contrast', 'error', `${ratio}:1 for ${color} on ${back.color}`, textOf(t));
        }
      } catch {
        seen.add(key);
      }
    }
  }
  for (const n of elements) {
    const family = n.style['font-family'];
    if (family && !/(?:sans-serif|serif|monospace|cursive)\s*$/.test(family)) add(n.index, 'font-stack', 'warning', 'Font stack without a generic family at the end', family);
    if (px(n.style['line-height']) && !n.style['mso-line-height-rule'] && inherited(n, 'mso-line-height-rule') !== 'exactly') add(n.index, 'mso-line-height', 'info', 'Pixel line-height: add mso-line-height-rule:exactly before it for classic Outlook', open(n));
  }

  // Content
  const visible = nodes.filter((n) => n.name === '#text' && !n.raw);
  for (const t of visible) {
    for (const m of t.text.matchAll(PLACEHOLDER)) add(t.index + m.index, 'placeholder', final ? 'error' : 'warning', `Unresolved content: ${m[0]}`, t.text);
    if (final) for (const m of t.text.matchAll(MERGE)) add(t.index + m.index, 'merge-tag', 'error', `Merge tag reached the output: ${m[0]}`, t.text);
  }
  if (type === 'marketing' && !unsubscribe) add(html.length - 1, 'unsubscribe', 'error', 'Marketing email without a visible unsubscribe link');

  return findings.map((f) => ({ ...f, line: lineOf(html, f.index) })).sort((a, b) => a.line - b.line);
}

if (isMainScript(import.meta.url)) {
  const { files, flags, values } = readArgs(process.argv.slice(2), ['type']);
  if (files.length === 0) {
    console.error('Usage: node email-lint.mjs <files or folders> [--type marketing|transactional] [--final] [--fragment] [--json]');
    process.exit(2);
  }
  const findings = [];
  for (const file of collect(files, new Set(['.html', '.htm']))) {
    findings.push(...lint(readFileSync(file, 'utf8'), { type: values.type, final: flags.has('final'), fragment: flags.has('fragment') }).map((f) => ({ file, ...f })));
  }
  print(findings, { json: flags.has('json'), title: 'Email lint' });
  process.exit(findings.some((f) => f.level === 'error') ? 1 : 0);
}
