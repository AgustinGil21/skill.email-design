// Behavior of the tools: each rule has a case that must be caught and one that must not.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { contrast, parseColor } from '../contrast.mjs';
import { lint } from '../email-lint.mjs';
import { weigh } from '../email-size.mjs';
import { DATA, featuresUsed, find, report, support } from '../client-support.mjs';
import { toPlainText } from '../plain-text.mjs';
import { localImages } from '../lib/local-images.mjs';
import { VARIANTS, invert, simulate } from '../simulate.mjs';
import { checkMessage, parseMessage } from '../eml-check.mjs';
import { isEmailTemplate, scan } from '../email-scan.mjs';
import { findSlop, loadLexicon } from '../slop.mjs';
import { buttonsOf, checkEmail, checkSheet, readValues } from '../brand-check.mjs';
import { imageName } from '../shots.mjs';
import { groups, sheetHtml } from '../contact-sheet.mjs';
import { deadLinks, personalPaths } from '../repo-check.mjs';
import { checkFreshness, readStamp } from '../freshness.mjs';
import { isHidden, parse, parseStyle, textOf, walk } from '../lib/html.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SKILL = join(HERE, '..', '..');
const EMAILS = join(SKILL, 'templates', 'emails');
const COMPONENTS = join(SKILL, 'templates', 'components');
const FIXTURES = join(SKILL, '..', '..', 'evals', 'fixtures');
const read = (...parts) => readFileSync(join(...parts), 'utf8');
const rules = (html, options) => new Set(lint(html, options).map((f) => f.rule));
const fragment = (html) => rules(html, { fragment: true });
const templates = readdirSync(EMAILS).filter((f) => f.endsWith('.html'));

test('html parser: styles, hidden elements and Outlook conditionals', () => {
  assert.equal(parseStyle('color:#fff; background-image:url("a;b.png")').color, '#fff');
  const { root, comments, errors } = parse('<div style="display:none">x</div><!--[if mso]><table><![endif]--><p>Hola<br>mundo</p>');
  const nodes = [...walk(root)];
  assert.ok(isHidden(nodes.find((n) => n.name === 'div')));
  assert.match(textOf(nodes.find((n) => n.name === 'p')), /Hola\s*mundo/);
  assert.equal(comments.filter((c) => c.mso).length, 1);
  assert.equal(errors.length, 0, 'markup inside a conditional is not document markup');
  assert.ok(parse('<table><tr><td></table>').errors.length > 0);
});

test('contrast: known ratios, transparency and invalid colors', () => {
  assert.equal(contrast('#000000', '#ffffff').ratio, 21);
  assert.equal(contrast('#ffffff', '#ffffff').ratio, 1);
  assert.equal(contrast('#777777', '#ffffff').normalTextAA, false);
  assert.equal(contrast('#767676', '#ffffff').normalTextAA, true);
  assert.ok(contrast('rgba(0,0,0,0.5)', '#ffffff').ratio < 21);
  assert.throws(() => parseColor('not-a-color'));
});

test('every template and component passes its own lint', () => {
  for (const file of templates) assert.deepEqual(lint(read(EMAILS, file), { final: true }).filter((f) => f.level !== 'info'), [], file);
  for (const file of readdirSync(COMPONENTS).filter((f) => f.endsWith('.html'))) {
    assert.deepEqual(lint(read(COMPONENTS, file), { fragment: file !== 'skeleton.html' }).filter((f) => f.level === 'error'), [], file);
  }
});

test('lint catches a web page sent as an email', () => {
  const found = rules(read(FIXTURES, 'outlook-newsletter', 'newsletter.html'));
  for (const rule of ['structural-css', 'no-tables', 'not-inlined', 'web-font-mso', 'lang', 'title', 'charset', 'viewport', 'body-lang', 'img-alt', 'img-width']) assert.ok(found.has(rule), rule);
});

test('lint: flex inside a media query is an improvement, not the layout', () => {
  const page = (css) => `<style>${css}</style>`;
  assert.ok(fragment(page('.a{display:flex}')).has('structural-css'));
  assert.ok(!fragment(page('@media (min-width:600px){.a{display:flex}}')).has('structural-css'));
});

test('lint: Gmail rules for <style>', () => {
  for (const css of ['.a:is(.b){color:#000}', '@media (width <= 600px){.a{color:#000}}', '.a{color:rgb(0 0 0 / 50%)}', '@import url(x.css);']) {
    assert.ok(fragment(`<style>${css}</style>`).has('gmail-drops-style'), css);
  }
  assert.ok(fragment('<style>.a{color:#000}} </style>').has('style-syntax'));
  assert.ok(fragment('<style>[data-ogsc] .a{color:#000}@media (max-width:480px){.a{color:#111}}</style>').has('isolate-style'));
  assert.ok(fragment(`<style>${'.a{color:#000000}'.repeat(1200)}</style>`).has('gmail-style-limit'));
  assert.deepEqual([...fragment('<style>@media (max-width:480px){.a{color:#000 !important}}</style>')], []);
});

test('lint: inline traps', () => {
  const cases = [
    ['<div style="position:absolute">a</div>', 'structural-css'],
    ['<p style="padding-top:8px">a</p>', 'padding-box'],
    ['<p style="margin:-4px 0 0 0">a</p>', 'negative-margin'],
    ['<p style="color:var(--ink)">a</p>', 'css-variable'],
    ['<p style="font-size:1rem">a</p>', 'unit'],
    ['<p style="color:rgb(0 0 0)">a</p>', 'color-syntax'],
    ['<p style="font-family:Arial">a</p>', 'font-stack'],
    ['<p style="font-size:10px">a</p>', 'font-size'],
    ['<td style="background-image:url(https://a.example/b.png)">a</td>', 'background-fallback'],
    ['<p style="color:#999999">a</p>', 'contrast'],
    ['<table><tr><td>a</td></tr></table>', 'table-role'],
    ['<img src="data:image/png;base64,x" alt="" width="1">', 'img-src'],
    ['<img src="https://a.example/b.webp" alt="" width="1">', 'img-format'],
    ['<img src="https://a.example/b.png" alt="" width="100%">', 'img-width'],
    ['<a href="https://a.example" style="color:#000">Click here</a>', 'link-text'],
    ['<a href="http://a.example" style="color:#000">Order</a>', 'link-http'],
    ['<a href="https://a.example"></a>', 'link-name'],
    ['<form></form>', 'forbidden-tag'],
    ['<!--[if mso]><table><tr><td><![endif]-->', 'ghost-table'],
  ];
  for (const [html, rule] of cases) assert.ok(fragment(html).has(rule), `${rule}: ${html}`);
});

test('lint: a handwritten stack may end in cursive', () => {
  assert.ok(!fragment(`<p style="font-family:'Bradley Hand',cursive">a</p>`).has('font-stack'));
});

test('previews find the images next to the email, and leave the rest alone', () => {
  assert.match(localImages('<img alt="" src="img/a.png">', '/mail'), /src="file:\/\/\/(?:[A-Z]:\/)?mail\/img\/a\.png"/);
  for (const src of ['https://a.example/b.png', 'cid:logo', 'data:image/png;base64,x', '{{logo}}', 'about:blank#blocked']) {
    assert.equal(localImages(`<img src="${src}">`, '/mail'), `<img src="${src}">`);
  }
});

test('lint: a data table keeps its semantics', () => {
  assert.ok(!fragment('<table border="0" cellpadding="0" cellspacing="0"><tr><th scope="row">Total</th><td>€4.00</td></tr></table>').has('table-role'));
});

test('lint: buttons need their cell painted, or VML', () => {
  assert.ok(!fragment(read(COMPONENTS, 'button.html')).has('button-mso'));
  assert.ok(!fragment(read(COMPONENTS, 'button-vml.html')).has('button-mso'));
  assert.ok(fragment('<a href="https://a.example" style="padding:14px;background-color:#000000;color:#ffffff">Order</a>').has('button-mso'));
});

test('lint: colored side stripes are errors, borders on all sides are not', () => {
  assert.ok(fragment('<td style="border-left:4px solid #ff0000;padding:16px">a</td>').has('side-stripe'));
  assert.ok(fragment('<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td width="4" bgcolor="#ff0000"></td><td>a</td></tr></table>').has('side-stripe'));
  assert.ok(!fragment('<td style="border:1px solid #dddddd;padding:16px">a</td>').has('side-stripe'));
  const bar = (width) => fragment(`<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td ${width} bgcolor="#ff0000">&nbsp;</td><td>a</td></tr></table>`).has('side-stripe');
  assert.ok(bar('width="1%"'));
  assert.ok(!bar('width="42%"'), 'a bar of a chart is not a stripe');
  assert.ok(!bar(''), 'a cell without a width is not a stripe');
});

test('lint: --final rejects unresolved data, and marketing needs a way out', () => {
  const html = read(EMAILS, 'promotion.html');
  const levels = (text) => lint(text, { final: true }).filter((f) => f.level === 'error').length;
  assert.equal(levels(html), 0);
  assert.ok(levels(html.replace('</h1>', ' {{ first_name }}</h1>')) > 0);
  assert.ok(levels(html.replace('</h1>', ' [data: end date]</h1>')) > 0);
  const noExit = read(EMAILS, 'verification-code.html');
  assert.ok(lint(noExit, { type: 'marketing' }).length > lint(noExit, { type: 'transactional' }).length);
});

test('size: projects what the platform adds and names what gets hidden', () => {
  const small = weigh(read(EMAILS, 'verification-code.html'));
  assert.equal(small.clipped, false);
  const big = weigh(`<body>${'<p>filler text</p>'.repeat(6000)}<a href="https://a.example/u">Unsubscribe</a></body>`);
  assert.equal(big.clipped, true);
  assert.ok(big.lost.includes('Unsubscribe'));
});

test('client support: data, search and report', () => {
  assert.ok(Object.keys(DATA.features).length > 100);
  const flex = support('css-display-flex', ['outlook']);
  assert.equal(flex.rows.find((r) => r.client === 'outlook.windows').value, 'no');
  assert.equal(support('css-does-not-exist'), null);
  assert.ok(find('border-radius').length > 0);
  const html = '<style>@media (prefers-color-scheme:dark){.a{color:#fff}}</style><p style="border-radius:4px">a</p>';
  assert.ok(featuresUsed(html).has('css-at-media-prefers-color-scheme'));
  assert.ok(report(html, ['outlook']).some((r) => r.slug === 'css-border-radius' && r.no.includes('outlook.windows')));
});

test('plain text: headings, links, facts, hidden text and lists', () => {
  const text = toPlainText('<div style="display:none">hidden</div><h1>Arrives <br>Thursday</h1><p>See <a href="https://a.example/o">the order</a> today.</p><table><tr><th>Total</th><td>€4.00</td></tr></table><ul><li>One</li></ul>');
  assert.ok(!text.includes('hidden'));
  assert.match(text, /ARRIVES THURSDAY/i);
  assert.match(text, /the order\s+\(https:\/\/a\.example\/o\)/);
  assert.match(text, /Total: €4\.00/);
  assert.match(text, /- One/);
  assert.ok(!/<\w+/.test(text));
});

test('every template ships with a readable text part', () => {
  for (const file of templates) {
    const text = read(EMAILS, file.replace('.html', '.txt'));
    assert.ok(text.trim().length > 100, file);
    assert.ok(!/<\/?(?:table|td|p|div)\b|\{\{|&nbsp;/.test(text), file);
  }
});

test('simulations: six variants that remove what each client removes', () => {
  assert.equal(Object.keys(VARIANTS).length, 6);
  const html = '<style>.a{color:red}</style><p style="border-radius:8px;color:#111111;background-color:#ffffff">a</p><img src="https://a.example/b.png" alt="Bridge" width="10">';
  const out = Object.fromEntries(simulate(html));
  assert.equal(out.original, html);
  assert.ok(!out['no-styles'].includes('.a{color:red}'));
  assert.ok(!/border-radius:\s*8px/.test(out['outlook-word']));
  assert.ok(!/src="https:\/\/a\.example\/b\.png"/.test(out['images-off']));
  assert.ok(!out['dark-full'].includes('background-color:#ffffff'));
  assert.throws(() => simulate(html, ['lotus-notes']));
  assert.notEqual(invert('#ffffff'), '#ffffff');
});

const message = (headers, parts) => [...headers, 'MIME-Version: 1.0', 'Content-Type: multipart/alternative; boundary="b"', '', ...parts.flatMap(([type, body]) => ['--b', `Content-Type: ${type}; charset=utf-8`, '', body]), '--b--', ''].join('\n');
const BASE = ['From: Halden <news@halden.example>', 'Date: Mon, 11 Jan 2027 10:00:00 +0000', 'Message-ID: <1@halden.example>'];
const PARTS = [['text/plain', 'Hello'], ['text/html', '<p>Hello</p>']];
const messageRules = (raw, options) => new Set(checkMessage(raw, options).filter((f) => f.level === 'error').map((f) => f.rule));

test('received message: parts, order and fake replies', () => {
  assert.equal(parseMessage(message([...BASE, 'Subject: Hi'], PARTS)).parts.length, 2);
  assert.equal(messageRules(message([...BASE, 'Subject: Hi'], PARTS)).size, 0);
  assert.ok(messageRules(message([...BASE, 'Subject: Hi'], [...PARTS].reverse())).has('mime'));
  assert.ok(messageRules(message([...BASE, 'Subject: Re: your books'], PARTS)).has('fake-reply'));
  assert.ok(messageRules(message([...BASE.slice(1), 'Subject: Hi'], PARTS)).has('header'));
});

test('received message: one-click unsubscribe of RFC 8058', () => {
  const list = ['Subject: Offer', 'List-Unsubscribe: <https://halden.example/u/x>', 'List-Unsubscribe-Post: List-Unsubscribe=One-Click'];
  const sign = (h) => `DKIM-Signature: v=1; d=halden.example; h=${h}; b=abc`;
  const marketing = { type: 'marketing' };
  assert.ok(messageRules(message([...BASE, 'Subject: Offer'], PARTS), marketing).has('one-click'));
  assert.ok(!messageRules(message([...BASE, ...list, sign('from:list-unsubscribe:list-unsubscribe-post')], PARTS), marketing).has('one-click'));
  assert.ok(messageRules(message([...BASE, ...list, sign('from:subject')], PARTS), marketing).has('one-click'));
});

test('scan: recognizes templates and frameworks', () => {
  assert.ok(isEmailTemplate('a/b.mjml', ''));
  assert.ok(isEmailTemplate('src/reminder.tsx', "import { Text } from 'react-email'"));
  assert.ok(isEmailTemplate('emails/a.html', '<table></table>'));
  assert.ok(!isEmailTemplate('public/index.html', '<body></body>'));
  const project = mkdtempSync(join(tmpdir(), 'email-scan-'));
  try {
    mkdirSync(join(project, 'emails'));
    writeFileSync(join(project, 'package.json'), JSON.stringify({ dependencies: { mjml: '5.0.0', resend: '6.0.0' } }));
    writeFileSync(join(project, 'emails', 'a.mjml'), '<mjml></mjml>');
    const result = scan(project);
    assert.equal(result.templates.length, 1);
    assert.match(result.builders.join(), /MJML/);
    assert.match(result.senders.join(), /Resend/);
  } finally {
    rmSync(project, { recursive: true });
  }
});

test('slop: phrases by language, emoji, fake replies and stripes, without touching clean copy', async () => {
  const en = await loadLexicon(['en']);
  const es = await loadLexicon(['es']);
  const found = (text, lexicon, path) => new Set(findSlop(text, lexicon, { path }).map((f) => f.rule));
  assert.ok(found("We're thrilled to announce our seamless app", en).has('phrase'));
  assert.ok(found('Hi 🎉', en).has('emoji'));
  assert.ok(found('subject: "Re: your order"', en).has('fake-reply'));
  assert.ok(found("style={{ borderLeft: '4px solid #2aa198' }}", en, 'a.tsx').has('side-stripe'));
  assert.ok(found('<td style="border-left: 4px solid #2aa198">a</td>', en, 'a.html').has('side-stripe'));
  assert.ok(!found('<div style="width:0;border-top:14px solid #ffffff;border-left:14px solid transparent"></div>', en, 'a.html').has('side-stripe'), 'the tail of a bubble is not a stripe');
  assert.equal(found('Your order arrives on Thursday 14 January.', en).size, 0);
  assert.equal(found('Tu pedido llega el jueves 14 de enero.', es).size, 0);
  for (const file of templates) assert.deepEqual(findSlop(read(EMAILS, file), file === 'event-reminder.html' ? es : en, { path: file }), [], file);
});

test('slop: supposed gender, filler and narrated buttons, without flagging the rewritten sentence', async () => {
  const lexicon = await loadLexicon(['es', 'en']);
  const hits = (text) => findSlop(text, lexicon, { path: 'a.txt' }).length;
  for (const text of ['Bienvenido a Ostra', 'Usted fue invitada al equipo', 'La clave se cambió exitosamente', 'Haga clic en el botón de abajo', 'Your password was changed successfully', 'Click the button below']) assert.equal(hits(text), 1, text);
  for (const text of ['Le damos la bienvenida a Ostra', 'Un mail de bienvenida', 'Marta le envió una invitación', 'La clave se cambió', 'Your password was changed']) assert.equal(hits(text), 0, text);
});

test('freshness: valid, malformed and expired stamps', () => {
  const stamp = '> Verified: 2026-12-26 · Review by: 2027-06-30 · Time-sensitive: rules.';
  assert.deepEqual(readStamp(stamp), { verified: '2026-12-26', reviewBy: '2027-06-30', what: 'rules.' });
  assert.equal(checkFreshness([['a.md', stamp]], '2027-01-01').length, 0);
  assert.equal(checkFreshness([['a.md', stamp]], '2027-07-01')[0].rule, 'stale');
  assert.equal(checkFreshness([['a.md', '> Verified: yesterday']], '2027-01-01')[0].rule, 'stamp-format');
});

test('brand sheet: a complete one opens the gate and the empty template does not', () => {
  const sheet = read(FIXTURES, 'gym-family', 'EMAIL-BRAND.md');
  const errors = (text) => checkSheet(text).filter((f) => f.level === 'error').map((f) => f.rule);
  assert.deepEqual(checkSheet(sheet), []);
  const template = new Set(errors(read(SKILL, 'templates', 'email-brand.md')));
  for (const rule of ['cell-empty', 'section-thin', 'values']) assert.ok(template.has(rule), rule);
  assert.ok(errors(sheet.replace(/^## Reader$/m, '## Audience')).includes('section-missing'));
  assert.ok(errors(sheet.replace('| logo.png | High |', '| I remember it | High |')).includes('source-missing'));
  assert.ok(errors(sheet.replace(/^\| Buttons \|.*\n/m, '')).includes('section-thin'), 'preferences are consulted, not decided in silence');
  assert.ok(errors(sheet.replace(/^\| How far with the tape.*\n/m, '')).includes('section-thin'));
  assert.ok(errors(sheet.replace('"width": 560,', '"width": 560,,')).includes('values'));
  const gap = checkSheet(sheet.replace('Name with a pebble', '[data: logo file] Name with a pebble'));
  assert.deepEqual(gap.map((f) => [f.level, f.rule]), [['warning', 'gap']]);
});

test('brand sheet: evidence from a single source is not research', () => {
  const sheet = read(FIXTURES, 'gym-family', 'EMAIL-BRAND.md');
  const { start, end } = { start: sheet.indexOf('## Evidence'), end: sheet.indexOf('## Reader') };
  const single = sheet.slice(start, end).replace(/^(\|[^|]+\|[^|]+\|)[^|]+(\| High \|)$/gm, '$1 `README.md` $2');
  assert.ok(checkSheet(sheet.slice(0, start) + single + sheet.slice(end)).some((f) => f.rule === 'one-source'));
});

test('brand family: emails that follow the sheet pass, and each stray is named', () => {
  const { values } = readValues(read(FIXTURES, 'gym-family', 'EMAIL-BRAND.md'));
  const session = read(FIXTURES, 'gym-family', 'emails', 'first-session.html');
  const found = (html, options, v = values) => checkEmail(html, v, options).map((f) => f.rule);
  assert.deepEqual(found(session), []);
  assert.deepEqual(found(read(FIXTURES, 'gym-family', 'emails', 'payment-received.html')), []);
  assert.deepEqual(found(session.replaceAll('#22302a', '#22302b')), ['color-drift']);
  assert.deepEqual(found(session.replaceAll('#e0b23a', '#ff00ff')), ['color-new']);
  assert.deepEqual(found(session.replaceAll('#e0b23a', '#ff00ff'), { file: 'emails/first-session.html' }, { ...values, scenes: { 'first-session.html': ['#FF00FF'] } }), []);
  assert.deepEqual(found(session.replace('font-family:Verdana', 'font-family:Georgia')), ['font']);
  assert.deepEqual(found(session.replace('border-radius:0', 'border-radius:8px')), ['button']);
  assert.deepEqual(found(session.replace('alt="Canto Rodado"', 'alt="Logo"')), ['logo']);
  assert.deepEqual(found(session.replace('Calle de la Teja 14', 'Bilbao')), ['fixed-text']);
  assert.deepEqual(found(session.replace('max-width:560px', 'max-width:640px')), ['width']);
  assert.deepEqual(found(session.replace('font-size:32px', 'font-size:40px')), ['heading-size']);
});

test('brand family: a button is a block link with a background, its own or that of its cell', () => {
  const buttons = (html) => buttonsOf([...walk(parse(html).root)]).map(({ background, radius, text }) => [background, radius, text]);
  assert.deepEqual(buttons('<td bgcolor="#112233" style="border-radius:4px"><a style="display:block;padding:12px">Pay</a></td>'), [['#112233', 4, 'Pay']]);
  assert.deepEqual(buttons('<td><a style="display:inline-block;background-color:#112233;border-radius:26px">Pay</a></td>'), [['#112233', 26, 'Pay']]);
  assert.deepEqual(buttons('<td bgcolor="#112233"><a style="color:#ffffff">Terms</a></td>'), []);
});

test('shots: files with the same name in different folders do not overwrite each other', () => {
  const files = ['demos/welcome/email.html', 'demos/invoice/email.html', 'demos/other.html'];
  assert.deepEqual(files.map((f) => imageName(f, files)), ['welcome-email', 'invoice-email', 'other']);
});

test('contact sheet: groups in order, with names that cannot break the page', () => {
  assert.deepEqual(groups([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  const html = sheetHtml(['/tmp/a<b>.png'], { width: 300, height: 900 });
  assert.match(html, /a&lt;b&gt;\.png/);
  assert.match(html, /width:300px;height:900px/);
});

test('repository check: dead links and paths, names of other projects, and personal paths', () => {
  const none = () => false;
  assert.deepEqual(deadLinks('a.md', '[x](gone.md) and `scripts/gone.mjs`', none).map((f) => f.rule), ['link', 'path']);
  assert.deepEqual(deadLinks('a.md', '[x](https://example.com) `EMAIL-BRAND.md` `knowledge/NN-name.md`\n```\n[x](gone.md)\n```', none), []);
  assert.equal(personalPaths(['', 'Users', 'somebody', 'file'].join('/')).length, 1);
  assert.equal(personalPaths('~/skills/email-design').length, 0);
});

test('command line: exit codes and usage', () => {
  const run = (...args) => {
    try {
      return { code: 0, out: execFileSync(process.execPath, args, { encoding: 'utf8', stdio: 'pipe' }) };
    } catch (error) {
      return { code: error.status, out: `${error.stdout}${error.stderr}` };
    }
  };
  const script = (name) => join(HERE, '..', name);
  assert.equal(run(script('email-lint.mjs'), join(EMAILS, 'promotion.html')).code, 0);
  assert.equal(run(script('email-lint.mjs'), join(FIXTURES, 'outlook-newsletter', 'newsletter.html')).code, 1);
  assert.equal(run(script('eml-check.mjs'), join(FIXTURES, 'campaign-eml', 'campaign.eml'), '--type', 'marketing').code, 1);
  assert.equal(run(script('eml-check.mjs')).code, 2);
  assert.equal(run(script('brand-check.mjs')).code, 2);
  assert.equal(run(script('brand-check.mjs'), join(FIXTURES, 'climbing-gym', 'EMAIL-BRAND.md')).code, 1);
  assert.equal(run(script('brand-check.mjs'), join(FIXTURES, 'gym-family', 'EMAIL-BRAND.md'), join(FIXTURES, 'gym-family', 'emails')).code, 0);
  assert.match(run(script('contrast.mjs'), '#000000', '#ffffff').out, /21/);
});
