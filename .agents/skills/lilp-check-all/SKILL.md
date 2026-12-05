---
name: lilp-check-all
description: Run lil.p pre-PR checks via pnpm check:all and --e2e, docs-only Prettier plus check:content, and serialize heavy E2E under the lilp lock when load is high. Use before opening or refreshing a PR.
---

# lil.p local gate

## Full gate

From the repo root:

```bash
pnpm check:all
pnpm check:all --e2e   # adds API and web E2E like CI
```

`scripts/check-all.mjs` runs format, lint, typecheck, test, content, deps, and build (failures only). Do not paste full raw output into chat; report pass/fail and failing step names.

## Docs-only path

When the diff is documentation (and other content-only paths CI treats as docs):

```bash
npx prettier --check <changed files>
pnpm check:content
```

## Heavy / shared machine

Before a long E2E or full `--e2e` run, check load:

```bash
sysctl -n vm.loadavg
```

Run at most one heavy gate at a time under the repo lock pattern documented in [CLAUDE.md](../../../CLAUDE.md) (`lockf` on the lilp E2E lock file plus the command). Do not start a second E2E while another holds the lock.

## When to load other skills

- Secrets or env in diffs: `secrets-hygiene`
- Schema or migration work: `db-migration-safety` and `prisma-best-practices`
- UI screenshots for review: `ui-before-after-evidence`
