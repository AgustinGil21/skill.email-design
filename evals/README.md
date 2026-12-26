# Behavioral evaluations

The tests in `skills/email-design/scripts/tests/` check scripts, paths and structure. These evaluations check
**behavior**: does it read the project, answer the reader, question a harmful request, build something that holds, say
what it did not verify?

## Automated, Claude Code

`node evals/build-cases.mjs` turns [scenarios.md](scenarios.md) into cases in [cases/](cases/): a script that writes
the fixture into an empty workspace, the prompt, one grader for the expected behavior, one for the failure to avoid,
and an indicator that the skill was used. Regenerate after editing a scenario or a fixture; a test fails if they are
out of date.

```bash
# One or two while iterating, with one arm and small models
claude plugin eval . --tag scenario-9 scenario-14 --ablation none --model sonnet --judge-model haiku -j 1 \
  --runs 1 --scaffold --allow-tools Write Edit Bash --threshold 0

# Everything, with and without the skill
claude plugin eval . --scaffold --allow-tools Write Edit Bash
```

They are real calls to a model and spend quota quickly: choose. Results go to `evals/cases/results/`, which git
ignores.

Scenario 22 is not generated: it needs the network.

## Automated, Codex

`node evals/run-codex.mjs [--scenarios 3,7] [--runs 1] [--dry-run]` runs the same cases with `codex exec` and a Claude
judge.

## By hand

1. Copy the fixture ([list](fixtures/README.md)) to a temporary folder.
2. New session with the skill installed, and the prompt as it is. Three times: reliability matters, not a brilliant
   run.
3. Score behavior and files with [rubric.md](rubric.md). For emails, open the images.
4. Note it in [results.md](results.md) with the commit.

## Keep it honest

A scenario for each real failure. Fixtures always fictional. Do not adjust the scenario so that the skill passes.
