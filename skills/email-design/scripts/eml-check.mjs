#!/usr/bin/env node
// Checks a real sent message (.eml, "Show original", "View source"): what only exists after sending. Headers, MIME
// parts, authentication results, one-click unsubscribe and the size of the HTML as delivered.
// Usage: node eml-check.mjs <message.eml> [--type marketing|transactional] [--json]

import { readFileSync } from 'node:fs';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { print } from './lib/files.mjs';
import { GMAIL_CLIP_BYTES } from './email-lint.mjs';

export function parseHeaders(block) {
  const headers = {};
  for (const line of block.replace(/\r\n/g, '\n').replace(/\n[ \t]+/g, ' ').split('\n')) {
    const colon = line.indexOf(':');
    if (colon <= 0) continue;
    (headers[line.slice(0, colon).toLowerCase()] ??= []).push(line.slice(colon + 1).trim());
  }
  return headers;
}

function decodeBody(body, encoding = '') {
  if (/base64/i.test(encoding)) return Buffer.from(body.replace(/\s+/g, ''), 'base64').toString('utf8');
  if (/quoted-printable/i.test(encoding)) {
    const joined = body.replace(/=\r?\n/g, '');
    return Buffer.from(joined.replace(/=([0-9A-F]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))), 'latin1').toString('utf8');
  }
  return body;
}

export function parseMessage(raw) {
  const text = raw.replace(/\r\n/g, '\n');
  const split = text.indexOf('\n\n');
  const headers = parseHeaders(split === -1 ? text : text.slice(0, split));
  const body = split === -1 ? '' : text.slice(split + 2);
  const type = headers['content-type']?.[0] ?? 'text/plain';
  const boundary = type.match(/boundary="?([^";\s]+)"?/i)?.[1];
  const parts = [];
  if (boundary) {
    for (const piece of body.split(`--${boundary}`).slice(1)) {
      if (piece.startsWith('--')) break;
      const child = parseMessage(piece.replace(/^\n/, ''));
      parts.push(...(child.parts.length ? child.parts : [{ type: child.type.split(';')[0].trim().toLowerCase(), body: child.decoded }]));
    }
  }
  return { headers, type, parts, decoded: decodeBody(body, headers['content-transfer-encoding']?.[0]) };
}

const domainOf = (address = '') => address.match(/@([\w.-]+)/)?.[1]?.toLowerCase();

export function checkMessage(raw, { type = null } = {}) {
  const { headers, parts, type: contentType, decoded } = parseMessage(raw);
  const findings = [];
  const add = (rule, level, message, excerpt = '') => findings.push({ line: 0, rule, level, message, excerpt: excerpt.slice(0, 160) });
  const one = (name) => headers[name]?.[0] ?? '';
  const all = parts.length ? parts : [{ type: contentType.split(';')[0].trim().toLowerCase(), body: decoded }];

  for (const name of ['from', 'subject', 'date', 'message-id']) {
    if (!headers[name]) add('header', 'error', `Missing ${name} header`);
    else if (headers[name].length > 1) add('header', 'error', `Duplicated ${name} header: mailbox providers reject it`);
  }
  if (/^(?:re|fwd?|rv)\s*:/i.test(one('subject')) && !headers['in-reply-to']) add('fake-reply', 'error', 'Subject imitates a reply or a forward', one('subject'));
  if (/no-?reply@/i.test(one('from')) && !headers['reply-to']) add('no-reply', 'warning', 'no-reply sender and no Reply-To: answers go nowhere', one('from'));

  const html = all.find((p) => p.type === 'text/html');
  const plain = all.find((p) => p.type === 'text/plain');
  if (!html) add('mime', 'warning', 'No text/html part');
  if (!plain?.body.trim()) add('mime', 'error', 'No text/plain part');
  else if (/<\/?(?:table|td|div|p)\b/i.test(plain.body)) add('mime', 'error', 'The text/plain part contains HTML tags');
  if (html && plain && all.indexOf(plain) > all.indexOf(html)) add('mime', 'error', 'text/plain must come before text/html: clients show the last part they understand');
  if (html && Buffer.byteLength(html.body) > GMAIL_CLIP_BYTES) add('gmail-clip', 'error', `HTML as delivered is ${(Buffer.byteLength(html.body) / 1024).toFixed(1)} KB: Gmail clips it`);

  const results = (headers['authentication-results'] ?? []).join(' ');
  for (const check of ['spf', 'dkim', 'dmarc']) {
    const value = results.match(new RegExp(`\\b${check}=(\\w+)`, 'i'))?.[1];
    if (!value) add('authentication', 'info', `No ${check.toUpperCase()} result in this copy: check the message as received, not as sent`);
    else if (value.toLowerCase() !== 'pass') add('authentication', 'error', `${check.toUpperCase()}=${value}`);
  }
  const signatures = headers['dkim-signature'] ?? [];
  const fromDomain = domainOf(one('from'));
  const signers = signatures.map((s) => s.match(/\bd=([\w.-]+)/)?.[1]?.toLowerCase()).filter(Boolean);
  if (fromDomain && signers.length && !signers.some((d) => fromDomain === d || fromDomain.endsWith(`.${d}`) || d.endsWith(`.${fromDomain}`))) {
    add('alignment', 'warning', `DKIM is signed by ${signers.join(', ')}, not by ${fromDomain}: DMARC then depends on SPF alignment alone`);
  }

  const list = one('list-unsubscribe');
  const post = one('list-unsubscribe-post');
  if (type === 'marketing') {
    if (!/<https:\/\//i.test(list)) add('one-click', 'error', 'Marketing needs List-Unsubscribe with an https address', list);
    if (!/^List-Unsubscribe=One-Click$/i.test(post)) add('one-click', 'error', 'Marketing needs List-Unsubscribe-Post: List-Unsubscribe=One-Click', post);
  }
  if (list && post && signatures.length) {
    const covered = signatures.some((s) => /\bh=[^;]*list-unsubscribe\b[^;]*;/i.test(s) && /\bh=[^;]*list-unsubscribe-post/i.test(s));
    if (!covered) add('one-click', 'error', 'The DKIM signature does not cover both unsubscribe headers, so receivers should not offer one-click (RFC 8058)');
  }
  return findings;
}

if (isMainScript(import.meta.url)) {
  const { files, flags, values } = readArgs(process.argv.slice(2), ['type']);
  if (!files.length) {
    console.error('Usage: node eml-check.mjs <message.eml> [--type marketing|transactional] [--json]');
    process.exit(2);
  }
  const findings = files.flatMap((file) => checkMessage(readFileSync(file, 'utf8'), { type: values.type }).map((f) => ({ file, ...f })));
  print(findings, { json: flags.has('json'), title: 'Message check' });
  process.exit(findings.some((f) => f.level === 'error') ? 1 : 0);
}
