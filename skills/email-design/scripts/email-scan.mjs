#!/usr/bin/env node
// Evidence about a project's email: where templates live, what builds and sends them, languages, brand values and the
// merge syntax in use. It reports facts with their file; drawing conclusions is the reader's job.
// Usage: node email-scan.mjs <project> [--json]

import { readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { collect } from './lib/files.mjs';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';

const BUILDERS = { mjml: 'MJML', 'react-email': 'React Email', '@react-email/components': 'React Email', '@react-email/render': 'React Email', '@maizzle/framework': 'Maizzle', '@maizzle/cli': 'Maizzle', handlebars: 'Handlebars', juice: 'Juice (CSS inliner)', 'email-templates': 'email-templates', 'vue-email': 'Vue Email', 'svelte-email': 'Svelte Email', 'jsx-email': 'JSX email', liquidjs: 'Liquid', nunjucks: 'Nunjucks' };
const SENDERS = { nodemailer: 'Nodemailer (SMTP)', resend: 'Resend', '@sendgrid/mail': 'SendGrid', postmark: 'Postmark', 'mailgun.js': 'Mailgun', '@aws-sdk/client-ses': 'Amazon SES', '@aws-sdk/client-sesv2': 'Amazon SES', '@mailchimp/mailchimp_transactional': 'Mailchimp Transactional', 'customerio-node': 'Customer.io', loops: 'Loops', '@getbrevo/brevo': 'Brevo', 'klaviyo-api': 'Klaviyo', plunk: 'Plunk' };
const OTHER = [['Gemfile', /action_?mailer|rails|premailer/i, 'Rails (Action Mailer)'], ['composer.json', /laravel\/framework|symfony\/mailer|twig/i, 'PHP (Laravel or Symfony mail)'], ['requirements.txt', /django|flask-mail|jinja|premailer/i, 'Python (Django, Flask or Jinja)'], ['pyproject.toml', /django|flask-mail|jinja|premailer/i, 'Python (Django, Flask or Jinja)'], ['go.mod', /gomail|hermes/i, 'Go mail library']];
const SYNTAX = [['Handlebars or Liquid', /\{\{\s*[\w.#/]+[^}]*\}\}/], ['Liquid or Jinja tags', /\{%[^%]+%\}/], ['ERB or EJS', /<%[=\-]?[^%]+%>/], ['Mailchimp', /\*\|[^|]+\|\*/], ['Template literals or JSX', /\$\{[^}]+\}/]];

export function isEmailTemplate(path, text) {
  if (/\.(?:mjml|eml)$/i.test(path)) return true;
  if (/@react-email|from ['"]react-email['"]|vue-email|jsx-email/.test(text)) return true;
  if (/\.(?:html?|hbs|handlebars|liquid|erb|ejs|njk|twig|php|jinja2?|vue|astro)$/i.test(path)) {
    return /\[if (?:gte )?mso/i.test(text) || (/(?:^|[/\\])(?:e-?mails?|mailers?|newsletters?|notifications)[/\\]/i.test(path) && /<table|<body|<mj-/i.test(text));
  }
  return false;
}

export function scan(project) {
  const extensions = new Set(['.html', '.htm', '.mjml', '.hbs', '.handlebars', '.liquid', '.erb', '.ejs', '.njk', '.twig', '.php', '.jinja', '.jinja2', '.vue', '.astro', '.tsx', '.jsx', '.js', '.ts', '.mjs', '.eml', '.css', '.scss', '.json']);
  const result = { builders: [], senders: [], templates: [], senders_in_code: [], colors: {}, fonts: {}, locales: [], syntax: [], images: [], docs: [] };
  const manifests = collect([project], new Set(['.json'])).filter((f) => /package\.json$/.test(f));
  for (const file of manifests) {
    let pkg;
    try {
      pkg = JSON.parse(readFileSync(file, 'utf8'));
    } catch {
      continue;
    }
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    for (const [name, label] of Object.entries(BUILDERS)) if (deps[name]) result.builders.push(`${label} ${deps[name]}`);
    for (const [name, label] of Object.entries(SENDERS)) if (deps[name]) result.senders.push(`${label} ${deps[name]}`);
  }
  for (const [file, pattern, label] of OTHER) {
    const path = join(project, file);
    if (existsSync(path) && pattern.test(readFileSync(path, 'utf8'))) result.builders.push(label);
  }
  for (const name of ['EMAIL-BRAND.md', 'EMAIL-CONTEXT.md', 'DESIGN-CONTEXT.md', 'DESIGN.md', 'PRODUCT.md', 'README.md']) if (existsSync(join(project, name))) result.docs.push(name);

  const count = (bag, key) => (bag[key] = (bag[key] ?? 0) + 1);
  const syntax = new Set();
  const locales = new Set();
  const images = new Set();
  for (const file of collect([project], extensions)) {
    const text = readFileSync(file, 'utf8');
    if (text.length > 600_000) continue;
    const path = relative(project, file);
    const locale = path.match(/(?:locales?|i18n|lang|messages|translations)[/\\]([a-z]{2}(?:[-_][A-Za-z]{2,4})?)(?:[/\\.])/);
    if (locale) locales.add(locale[1]);
    for (const m of text.matchAll(/\bfrom:\s*['"`]([^'"`]*@[^'"`]+)['"`]/g)) result.senders_in_code.push(`${m[1]} (${path})`);
    if (/tokens|theme|tailwind|variables|brand/i.test(path)) for (const m of text.matchAll(/#[0-9a-f]{6}\b/gi)) count(result.colors, m[0].toLowerCase());
    if (!isEmailTemplate(path, text)) continue;
    result.templates.push({ path, kb: Number((Buffer.byteLength(text) / 1024).toFixed(1)) });
    for (const m of text.matchAll(/#[0-9a-f]{6}\b/gi)) count(result.colors, m[0].toLowerCase());
    for (const m of text.matchAll(/font-family:\s*([^;"}]+)/gi)) count(result.fonts, m[1].trim());
    for (const m of text.matchAll(/src="(https?:\/\/[^"]+)"/g)) images.add(new URL(m[1].replace(/\{\{.*?\}\}/g, 'x')).host);
    for (const [name, pattern] of SYNTAX) if (pattern.test(text)) syntax.add(name);
  }
  const top = (bag, n) => Object.entries(bag).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} ×${v}`);
  return { ...result, builders: [...new Set(result.builders)], senders: [...new Set(result.senders)], senders_in_code: [...new Set(result.senders_in_code)], colors: top(result.colors, 12), fonts: top(result.fonts, 6), locales: [...locales], syntax: [...syntax], images: [...images] };
}

if (isMainScript(import.meta.url)) {
  const { files, flags } = readArgs(process.argv.slice(2));
  if (files.length !== 1) {
    console.error('Usage: node email-scan.mjs <project> [--json]');
    process.exit(2);
  }
  const r = scan(files[0]);
  if (flags.has('json')) console.log(JSON.stringify(r, null, 2));
  else {
    const show = (label, list) => console.log(`${label}: ${list.length ? list.join(' · ') : 'none found'}`);
    show('Context files', r.docs);
    show('Built with', r.builders);
    show('Sent with', r.senders);
    show('Senders in code', r.senders_in_code);
    show('Locales', r.locales);
    show('Merge syntax', r.syntax);
    show('Colors', r.colors);
    show('Fonts', r.fonts);
    show('Image hosts', r.images);
    console.log(`Templates: ${r.templates.length}`);
    for (const t of r.templates) console.log(`  ${t.path}  ${t.kb} KB`);
  }
}
