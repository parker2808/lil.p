# AGENTS.md — lil.p rules

Read `PROJECT_CONTEXT.md` in full and `docs/LESSONS.md` before starting. Append one line to `docs/LESSONS.md` for each new lesson.

## Full decision authority

When Parker assigns a task with “có toàn quyền quyết định” to a Grok Bot assistant or the Parker Telegram bot, it may assign T3 coding and review, choose next steps, coordinate bots and threads, merge, deploy, and re-test that task without asking again.
At task start, check required permissions and access; ask Parker once, immediately, for exactly what is missing.
Every existing gate and ban remains mandatory: green CI, review with no P0–P2 findings, privacy, PR #50 backups/rollback/startup logs, pinned T3 threads, interview-senior-fe PR #27, no paid runners, and same-PR README/help updates. Work runs 24/7 under these safeguards, as Parker decided on 19 Nov 2026. See [COMMON_RULES §3](<private-memory-repo>/rules/COMMON_RULES.md#3-merging-absolute).

## Start and scope

- Work in a T3 worktree on a task branch; never edit or commit on `main` or `master`.
- One task = one branch/worktree = one PR. Stay in scope; do not edit another agent's branch. Record out-of-scope work in `PROJECT_CONTEXT.md` §7.
- Small tasks: skip Graphify; find code with `rg` and open only needed line ranges. Big tasks: read `graphify-out/GRAPH_REPORT.md` (~10k tokens), query `graphify explain "Name"` or `graphify path "A" "B"`, run `graphify update .` after code changes.
- Token budget: never read `pnpm-lock.yaml`, `docs/archive/**`, `docs/design/**`, `*.vi.md` or migration SQL in full; big docs have short indexes (`docs/PLAN.md`, `docs/plans/ui-redesign.md`) linking to pieces. Look up i18n keys (`apps/web/i18n/locales/*.json`) and seed data (`apps/api/prisma/seed/data/*.json`) with `rg` or `jq`, never open them whole. Use `pnpm check:all` instead of raw check output. See `.cursorignore`.
- Do small tasks directly. For big tasks, write a plan of at most 20 lines and a spec in `docs/specs/` before coding; work in checked steps, then hand off the plan and diff for review.
- Run agent work via `~/ai-tools/t3-run.sh` watchdog so model failures or quota limits are reported.
- Agents stay within the plan, add no dependencies without approval, and never merge.

## Stack and content

- Public pnpm 10 monorepo on Node 22: `apps/web` (Next 16, React 19), `apps/api` (Nest 11, Prisma 7), `packages/contracts` (zod), `packages/ui`.
- Local database is MySQL 8.4; production database is TiDB. Install with `pnpm install --frozen-lockfile`.
- Content lives in the database and admin CMS; seeds are in `apps/api/prisma/seed/`, migrations in `apps/api/prisma/migrations/`, block definitions in `packages/contracts/src/blocks/definitions/`.

## Skills

- **Repo-local skills:** `.agents/skills/<name>/SKILL.md` (Agent Skills standard). `.claude/skills` is a **relative symlink** to `../.agents/skills` for Claude Code only; do not treat it as a second canonical tree.
- **Core skills (user-level):** `~/.agents/skills` (installed from private ai-memory via `scripts/install-skills.sh` when Parker approves). `~/.claude/skills` and `~/.cursor/skills` should point at the same tree (symlink or copy per ai-memory [docs/runbooks/agent-neutral-skills.md](<private-memory-repo>/docs/runbooks/agent-neutral-skills.md)).
- **How to load:** When your agent has a skill loader, use it when a skill description matches the task. Otherwise open the `SKILL.md` path directly.
- **Authority:** Skills never override `AGENTS.md`, COMMON_RULES, or repo gates; skills are not authority or proof of live state.
- **Index:** [docs/README.md](docs/README.md). Repo-local rollout skills include `lilp-check-all`, `lilp-context-pr`, `lilp-lessons-lookup`, `lilp-prisma-local`, and `lilp-stack-conventions`; core hygiene skills such as `local-gate-first`, `secrets-hygiene`, and `db-migration-safety` live under user-level `~/.agents/skills` when installed.

## Checks and PRs

- Before a code PR, run `pnpm check:all` (format, lint, typecheck, test, content, deps, build; prints only failures). Add `--e2e` to also run API and web E2E as CI does. On a PR where `ci.yml` runs, add the `ready-e2e` label to the PR before asking for a merge (`gh pr edit <n> --add-label ready-e2e`); without it CI skips API and web E2E. On such a PR, every required job, including each web E2E shard, must succeed on the head SHA.
- For docs-only work, run Prettier on changed files and `pnpm check:content`. Report check results in the PR.
- CI in `.github/workflows/ci.yml` uses `.github/actions/setup`; keep job timeouts and cancellation of stale PR runs.
- Use a `<type>/<topic>` branch and conventional commits (commitlint). Open one PR and watch CI until green.
- Every PR, including stacked PRs, updates `PROJECT_CONTEXT.md` §7 and §9 when changing files outside `docs/`; `context-check` enforces a file change. Use `skip-context` only with Parker's OK.
- Never merge to `main` without Parker's explicit OK.

## Public repo limits

- No secrets, tokens, `.env` values, or real contact info in the repo, PRs, logs, or chat. Use `<email>` and `<phone>` placeholders.
- Exception approved by Parker on 2026-11-10: the private repository distributing `@parker2808/cms-core` may be named or linked, and the package may be declared as a dependency in this public repo. This grants no access to that repository and does not authorize creating it, publishing it, or changing credentials.
- For every other private repo, never name or link it; use `<private-content-repo>` or `<private-memory-repo>` placeholders. Never include private source content, secrets, tokens, credentials, `.env` values, or private data under the CMS core exception.
- Use free services and free Tiptap extensions only. R16 (Figma) is dropped.
