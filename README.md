# Email design skill

Senior email design and development for any AI agent (Claude Code, Codex, Cursor and others), any product and any
language. Before drawing it researches the brand, understands the reader, looks for references and asks; it writes down
what makes that sender recognizable, so that all its emails look like one family. It says the news first, gives the email a look that belongs to its sender, builds it
with tables and inline CSS so that it holds in Gmail, Apple Mail, classic Outlook, Outlook.com, Yahoo and Samsung,
looks at the result in simulated clients, refines it with specialist agents, and says what nobody has checked yet.

It follows the structure of its sister, [skill.design](https://github.com/AgustinGil21/skill.design): cards and
workflows first, knowledge only when a decision needs it.

## What's inside

```
skill.email-design/
├── skills/email-design/      The skill (the folder agents load)
│   ├── SKILL.md              Entry point: rules, router by task, knowledge map
│   ├── cards/                One page per mode: create, review, debug, code, copy
│   ├── workflows/            start, brand, create, directions, redesign, review, debug, refine, write, sequence, system,
│   │                         reference, preflight
│   ├── knowledge/            28 foundations, clients, patterns for 28 kinds of email, slop catalog, cases, sources
│   ├── templates/
│   │   ├── emails/           21 complete emails, HTML and plain text
│   │   ├── components/       15 blocks, with why they are built that way and what they cost
│   │   └── *.md              Brand sheet, brief, context, directions, review report, test matrix, sequence plan, system
│   ├── scripts/              Dependency-free tools (Node ≥ 18) and their tests
│   ├── WRITING-GUIDE.md      How the knowledge is written
│   └── RESEARCH-GUIDE.md     How to research and keep it current
├── agents/                   17 specialists for Claude Code; role instructions for the others
├── demos/                    Emails for real brands made with the skill, as design studies
├── evals/                    Scenarios, rubric, fixtures and generated cases
├── .claude-plugin/  .codex-plugin/  .agents/plugins/     Plugin manifests
├── AGENTS.md / CLAUDE.md     Entry point for agents without skills
├── CONTRIBUTING.md           How to improve the skill, and what is pending
└── install.sh / install.ps1  Install from a clone
```

## Install

Choose **one** way per agent: installing the same skill twice makes it load twice.

### Claude Code (plugin, updates itself)

```
/plugin marketplace add AgustinGil21/skill.email-design
/plugin install email-design@skill-email-design
```

Turn on updates once: `/plugin` → **Marketplaces** → `skill-email-design` → **Enable auto-update**. Without it, run
`/plugin marketplace update skill-email-design`. The skill shows up as `/email-design:email-design` and the agents as
`email-design:email-art-director`, `email-design:email-builder` and so on.

### Codex (plugin)

```bash
codex plugin marketplace add AgustinGil21/skill.email-design
codex plugin add email-design@skill-email-design
```

To update: `codex plugin marketplace upgrade skill-email-design`. Codex has no subagent files; the skill and `AGENTS.md`
describe each agent's role so Codex can follow them itself.

### From a clone (any agent, or to edit the skill)

```bash
git clone https://github.com/AgustinGil21/skill.email-design.git ~/skills/email-design
cd ~/skills/email-design
./install.sh            # ./install.sh --remove to uninstall
```

It links the skill into `~/.claude/skills/email-design` and `~/.agents/skills/email-design`, and the agents into
`~/.claude/agents/`. On Windows: `powershell -ExecutionPolicy Bypass -File .\install.ps1`.

### Agents without skills support

```
For any work on emails, follow the skill at ~/skills/email-design/skills/email-design/SKILL.md (use the path where you cloned it)
```

## Use

- "Look at the emails this project sends and tell me what you would fix first."
- "Design the order confirmation. The brand is in `src/styles`."
- "Do all our emails look like the same brand?"
- "This newsletter looks broken in Outlook: here is the .eml."
- "Give me three directions for the launch campaign, with subject lines."
- "Plan the emails for failed payments."
- "Can I send this? Check it."

Tools, from `skills/email-design/`:

```bash
node scripts/brand-check.mjs EMAIL-BRAND.md emails/
node scripts/email-lint.mjs email.html --type transactional
node scripts/simulate.mjs email.html --shots --out email-previews
node scripts/client-support.mjs css-border-radius
node scripts/eml-check.mjs message.eml --type marketing
```

`--shots` needs Google Chrome or Chromium installed. Only `update-support-data.mjs` uses the network.

## Limits, said clearly

- The simulations remove or recolor what each client is known to remove or recolor. They do not replace a test in
  Outlook, Gmail or a rendering service.
- The skill does not send emails and does not give legal advice.
- Client support comes from a snapshot of [Can I email](https://www.caniemail.com/) (MIT license), some of whose tests
  are years old.
- Real products in `knowledge/cases/` were seen on Mobbin and belong to their owners: they are linked, not copied.

## Maintain

- **To improve it, start at [CONTRIBUTING.md](CONTRIBUTING.md)**, person or agent: rules, steps by kind of change, checks,
  how to commit, and what is pending.
- Links, paths and eval cases: `node skills/email-design/scripts/repo-check.mjs`.
- Tests, from `skills/email-design/`: `node --test scripts/tests/*.test.mjs`.
- Every few months: `node scripts/freshness.mjs` and `node scripts/update-support-data.mjs`.
- After editing `evals/scenarios.md` or a fixture: `node evals/build-cases.mjs`. How to run them:
  [evals/README.md](evals/README.md).
- Research with `RESEARCH-GUIDE.md`, write with `WRITING-GUIDE.md`, add new files to `SKILL.md` and
  `knowledge/README.md`.

## License

MIT. See [LICENSE](LICENSE).
