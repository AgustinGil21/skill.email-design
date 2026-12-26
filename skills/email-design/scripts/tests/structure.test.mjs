// Checks that the skill and the repository around it are healthy: valid frontmatter, every cited path exists,
// names, installers and plugin manifests for Claude Code and Codex.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// ROOT is the skill folder (skills/email-design); REPO is the repository that ships it as a plugin.
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const REPO = join(ROOT, '..', '..');
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const readRepo = (path) => readFileSync(join(REPO, path), 'utf8');

test('SKILL.md has frontmatter with name and description', () => {
  const text = read('SKILL.md');
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(fm, 'missing frontmatter');
  assert.match(fm[1], /^name: email-design$/m);
  const description = fm[1].match(/^description: (.+)$/m);
  assert.ok(description && description[1].length > 50 && description[1].length <= 1026);
  assert.ok(text.split('\n').length < 500, 'SKILL.md must stay short');
});

test('agents have valid frontmatter and are listed in SKILL.md', () => {
  const skill = read('SKILL.md');
  for (const file of readdirSync(join(REPO, 'agents'))) {
    const fm = readRepo(`agents/${file}`).match(/^---\n([\s\S]*?)\n---/);
    assert.ok(fm, `${file} without frontmatter`);
    assert.match(fm[1], new RegExp(`^name: ${file.replace(/\.md$/, '')}$`, 'm'), file);
    assert.match(fm[1], /^description: .{30,}$/m, file);
    assert.doesNotMatch(fm[1].match(/^description: (.+)$/m)[1], /: /, `${file}: a colon and a space break YAML`);
    assert.match(fm[1], /^tools: .*\bRead\b/m, file);
    assert.ok(skill.includes(`\`${file.replace(/\.md$/, '')}\``), `${file} is not in SKILL.md`);
  }
});

// Paths cited between backticks that end in .md, .mjs or .html.
function citedPaths(text) {
  return [...text.matchAll(/`([\w./-]+\.(?:md|mjs|html))`/g)].map((m) => m[1]);
}

function resolves(path, from) {
  const candidates = [
    join(ROOT, path),
    join(ROOT, 'knowledge', path),
    join(ROOT, 'knowledge', 'patterns', path),
    join(ROOT, 'knowledge', 'cases', path),
    join(ROOT, 'scripts', path),
    join(ROOT, 'templates', 'components', path),
    join(REPO, path),
    join(ROOT, dirname(from), path),
  ];
  return candidates.some((c) => existsSync(c));
}

// Files that live in the user's project or are written by the scripts, not in the skill.
const PROJECT_FILES = new Set(['EMAIL-BRAND.md', 'EMAIL-CONTEXT.md', 'DESIGN-CONTEXT.md', 'DESIGN.md', 'PRODUCT.md', 'AGENTS.md', 'design-reports/emails-YYYY-MM-DD.md']);

test('every path cited in SKILL.md, AGENTS.md, workflows, agents and templates exists', () => {
  const PLACEHOLDERS = /NN-name|^email\.html$/;
  // Paths are cited relative to the skill folder, wherever the citing file lives.
  const dirFiles = (base, dir) => readdirSync(join(base, dir)).map((f) => join(base, dir, f));
  const files = [join(ROOT, 'SKILL.md'), join(REPO, 'AGENTS.md'), join(REPO, 'CONTRIBUTING.md'), ...dirFiles(ROOT, 'workflows'), ...dirFiles(ROOT, 'cards'), ...dirFiles(REPO, 'agents'), ...dirFiles(ROOT, 'templates').filter((f) => f.endsWith('.md'))];
  const missing = [];
  for (const absolute of files) {
    const file = absolute.startsWith(ROOT) ? absolute.slice(ROOT.length + 1) : absolute.slice(REPO.length + 1);
    for (const path of citedPaths(readFileSync(absolute, 'utf8'))) {
      if (path.includes('<') || path.startsWith('*') || PROJECT_FILES.has(path) || PLACEHOLDERS.test(path)) continue;
      if (!resolves(path, file)) missing.push(`${file} → ${path}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('file and folder names are lowercase kebab-case ASCII', () => {
  const bad = [];
  const walk = (folder) => {
    for (const entry of readdirSync(join(REPO, folder), { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const path = join(folder, entry.name);
      // Fixtures imitate real projects (App.tsx, package.json), so they follow those projects' conventions.
      if (path === join('evals', 'fixtures')) continue;
      // Eval results are generated and ignored by git.
      if (path === join('evals', 'cases', 'results')) continue;
      const base = entry.name.replace(/\.(md|mjs|js|sh|ps1|yaml|json)$/, '');
      const allowed = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.test)?$/.test(base) || /^[A-Z][A-Z-]*$/.test(base);
      if (!allowed) bad.push(path);
      if (entry.isDirectory()) walk(path);
    }
  };
  walk('.');
  assert.deepEqual(bad, []);
});

test('CLAUDE.md imports AGENTS.md instead of being a symlink', () => {
  assert.equal(readRepo('CLAUDE.md').trim(), '@AGENTS.md');
});

test('both installers install the same skill name, agents and the shared agents skills folder, and can uninstall', () => {
  const sh = readRepo('install.sh');
  const ps = readRepo('install.ps1');
  assert.match(sh, /^NAME="email-design"$/m);
  assert.match(ps, /^\$Name = 'email-design'$/m);
  for (const text of [sh, ps]) {
    assert.match(text, /skills[\\/]email-design/, 'the skill lives in skills/email-design');
    assert.match(text, /\.agents[\\/]skills/, 'Codex and other agents read ~/.agents/skills');
  }
  assert.match(sh, /--remove/);
  assert.match(ps, /\[switch\]\$Remove/);
  assert.match(ps, /-ItemType Junction/);
});

test('the Claude Code plugin and marketplace point to this skill without pinning a version', () => {
  const plugin = JSON.parse(readRepo('.claude-plugin/plugin.json'));
  const marketplace = JSON.parse(readRepo('.claude-plugin/marketplace.json'));
  assert.equal(plugin.name, 'email-design');
  assert.equal(plugin.version, undefined, 'a pinned version stops updates; commits are the version');
  assert.deepEqual(plugin.skills, ['./skills/email-design']);
  assert.ok(existsSync(join(REPO, plugin.skills[0], 'SKILL.md')));
  assert.equal(marketplace.plugins.length, 1);
  assert.equal(marketplace.plugins[0].name, plugin.name);
  assert.equal(marketplace.plugins[0].source, './');
});

test('the Codex plugin and marketplace expose the skill from skills/', () => {
  const plugin = JSON.parse(readRepo('.codex-plugin/plugin.json'));
  const marketplace = JSON.parse(readRepo('.agents/plugins/marketplace.json'));
  assert.equal(plugin.name, 'email-design');
  assert.equal(plugin.version, undefined);
  assert.equal(plugin.skills, './skills/');
  assert.ok(existsSync(join(REPO, 'skills', 'email-design', 'SKILL.md')), 'Codex reads skills/<name>/SKILL.md');
  assert.deepEqual(marketplace.plugins, [{ name: 'email-design', source: { source: 'local', path: './' } }]);
});

test('whoever edits the skill is sent to CONTRIBUTING.md, and it covers the whole process', () => {
  for (const file of ['AGENTS.md', 'README.md']) assert.ok(readRepo(file).includes('(CONTRIBUTING.md)'), file);
  const guide = readRepo('CONTRIBUTING.md');
  for (const part of ['repo-check.mjs', 'build-cases.mjs', 'reference-index.md', 'Without co-author', 'do not run them', 'Push only if']) assert.ok(guide.includes(part), part);
});

test('every mode card is listed in SKILL.md', () => {
  const skill = read('SKILL.md');
  for (const file of readdirSync(join(ROOT, 'cards'))) assert.ok(skill.includes(`cards/${file}`), `cards/${file} is not in SKILL.md`);
});

test('the claude plugin eval cases are generated from scenarios.md and up to date', async () => {
  const { buildAll } = await import(join(REPO, 'evals', 'build-cases.mjs'));
  const stale = [];
  for (const { name, files } of buildAll()) {
    for (const [path, text] of files) {
      const full = join(REPO, 'evals', 'cases', name, path);
      if (!existsSync(full) || readFileSync(full, 'utf8') !== text) stale.push(`${name}/${path}`);
    }
  }
  assert.deepEqual(stale, [], 'run node evals/build-cases.mjs');
  const plugin = JSON.parse(readRepo('.claude-plugin/plugin.json'));
  assert.equal(plugin.experimental?.evals, 'evals/cases');
});

test('internal links between Markdown files exist', () => {
  const missing = [];
  const walk = (folder) => {
    for (const entry of readdirSync(join(REPO, folder), { withFileTypes: true })) {
      if (['.git', 'node_modules', 'cases'].includes(entry.name) && folder !== join('skills', 'email-design', 'knowledge')) continue;
      const path = join(folder, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.md')) {
        for (const m of readRepo(path).matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
          if (/^[a-z]+:/.test(m[1])) continue;
          if (!existsSync(join(REPO, folder, m[1]))) missing.push(`${path} → ${m[1]}`);
        }
      }
    }
  };
  walk('.');
  assert.deepEqual(missing, []);
});

test('the slop catalog is mandatory and complete', () => {
  const catalog = 'knowledge/slop/README.md';
  for (const file of ['SKILL.md', 'cards/create.md', 'workflows/create.md', 'workflows/review.md']) assert.ok(read(file).includes(catalog), `${file} must require ${catalog}`);
  assert.ok(readRepo('AGENTS.md').includes(catalog));
  assert.ok(read('workflows/write.md').includes('knowledge/slop/02-copy.md'));
  for (const file of ['SKILL.md', 'cards/create.md', 'cards/review.md', catalog]) assert.match(read(file), /stripe/i, `${file} must carry the ban on side stripes`);
  const index = read(catalog);
  for (const file of readdirSync(join(ROOT, 'knowledge', 'slop')).filter((f) => f !== 'README.md')) assert.ok(index.includes(`(${file})`), `${file} is not in the catalog index`);
});

test('every knowledge file is reachable from an index', () => {
  const listed = (folder, index) => readdirSync(join(ROOT, folder)).filter((f) => f.endsWith('.md') && f !== 'README.md' && !index.includes(`(${f})`));
  for (const folder of ['knowledge', 'knowledge/patterns', 'knowledge/clients', 'knowledge/cases']) assert.deepEqual(listed(folder, read(`${folder}/README.md`)), [], folder);
  const skill = read('SKILL.md');
  for (const file of readdirSync(join(ROOT, 'knowledge')).filter((f) => /^\d\d-/.test(f))) assert.ok(skill.includes(`knowledge/${file}`), `${file} is not in SKILL.md`);
  for (const file of readdirSync(join(ROOT, 'workflows'))) assert.ok(skill.includes(`workflows/${file}`), `workflows/${file} is not in SKILL.md`);
});

test('refinement is required, bounded, and closes the create workflow', () => {
  const refine = read('workflows/refine.md');
  assert.match(refine, /two rounds/i);
  for (const file of ['SKILL.md', 'cards/create.md', 'cards/code.md', 'workflows/create.md']) assert.ok(read(file).includes('workflows/refine.md'), file);
  for (const m of refine.matchAll(/`(email-[a-z-]+)`/g)) assert.ok(existsSync(join(REPO, 'agents', `${m[1]}.md`)), `${m[1]} does not exist`);
});

test('every complete email has HTML, plain text and a row in the index', () => {
  const folder = join(ROOT, 'templates', 'emails');
  const index = read('templates/emails/README.md');
  const html = readdirSync(folder).filter((f) => f.endsWith('.html'));
  assert.ok(html.length >= 21);
  for (const file of html) {
    const name = file.replace('.html', '');
    assert.ok(existsSync(join(folder, `${name}.txt`)), `${name}.txt is missing`);
    assert.ok(index.includes(`\`${name}\``), `${name} is not in the index`);
  }
  const components = read('templates/components/README.md');
  for (const file of readdirSync(join(ROOT, 'templates', 'components')).filter((f) => f.endsWith('.html'))) assert.ok(components.includes(`\`${file}\``), file);
});

test('Mobbin references are complete screen links', () => {
  const bad = [];
  const walk = (folder) => {
    for (const entry of readdirSync(join(ROOT, folder), { withFileTypes: true })) {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.md')) {
        for (const m of read(path).matchAll(/mobbin\.com\/screens\/([^)\s]*)/g)) if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(m[1])) bad.push(`${path} → ${m[1]}`);
      }
    }
  };
  walk('knowledge');
  assert.deepEqual(bad, []);
});

test('knowledge that depends on clients, laws or providers carries a valid freshness stamp', async () => {
  const { readStamp } = await import(join(ROOT, 'scripts', 'freshness.mjs'));
  const files = ['01-how-email-renders', '02-html-structure', '03-inline-css', '08-dark-mode', '11-accessibility', '12-inbox-presence', '16-deliverability', '17-law-and-consent', '18-security-and-links', '24-tooling', 'sources'].map((f) => `knowledge/${f}.md`);
  const clients = readdirSync(join(ROOT, 'knowledge', 'clients')).map((f) => `knowledge/clients/${f}`);
  assert.deepEqual([...files, ...clients].filter((path) => !readStamp(read(path))), []);
});

test('the Codex eval runner reads generated cases and builds judge prompts', async () => {
  const { readCase, judgePrompt } = await import(join(REPO, 'evals', 'run-codex.mjs'));
  const cases = join(REPO, 'evals', 'cases');
  const c = readCase(join(cases, readdirSync(cases).find((d) => d.startsWith('s09-'))));
  assert.equal(c.scenario, 9);
  const llm = c.graders.filter((g) => g.type === 'llm');
  assert.equal(llm.length, 2);
  assert.match(judgePrompt(llm[0], c.prompt, 'answer', []), /PASS or FAIL/);
});
