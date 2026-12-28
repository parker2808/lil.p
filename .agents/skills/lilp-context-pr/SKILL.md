---
name: lilp-context-pr
description: PROJECT_CONTEXT.md sections 7 and 9 update rules, context-check CI, skip-context only with Parker's OK, branch naming, and merge only with Parker's explicit approval naming the PR or an approved master plan.
---

# Context and PR policy

## PROJECT_CONTEXT updates

Every PR that changes files **outside** `docs/` must update `PROJECT_CONTEXT.md` **§7 Open items** and **§9 Changelog** in the same PR.

CI: workflow `context-check` runs `.github/scripts/context-check.sh` on the PR base/head triple-dot diff.

## skip-context

Use the `skip-context` label only with Parker's explicit OK (rare). Docs-only exemptions follow the workflow rules; do not bypass with a label without approval.

## Branch and commits

- Branch: `<type>/<topic>` (e.g. `feat/web`, `docs/readme`).
- Commits: conventional (commitlint / Husky `commit-msg`).

## Merge

Merge to `main` only with Parker's explicit approval naming the PR, or as the repo-owning representative or the T3 lead named in an approved master plan that names this repo, after every gate. A merge that deploys to production also needs Parker's approval of that deploy. Green CI and review gates in [AGENTS.md](../../../AGENTS.md) remain mandatory.

## Checks

Before opening a code PR: `pnpm check:all` (see skill `lilp-check-all`). Report results in the PR body.
