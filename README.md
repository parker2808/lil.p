# lil.p

Public portfolio monorepo: Next.js site and admin (`apps/web`), NestJS API (`apps/api`), shared UI (`packages/ui`), and Zod contracts (`packages/contracts`). Content lives in MySQL locally and TiDB in production, edited through the built-in CMS.

Layout and naming: [STRUCTURE.md](./STRUCTURE.md). Build plan: [docs/PLAN.md](./docs/PLAN.md). Full documentation index: [docs/README.md](./docs/README.md).

Goal B was **dropped 5 Dec 2026**; see [docs/plans/cms-admin-separation.md](./docs/plans/cms-admin-separation.md). **Still dropped:** a separate CMS API, a separate admin site, a new TiDB database, and Page migration. Content, `apps/web/app/admin`, NestJS API modules (pages, auth, media, and the rest), and lil.p's database stay in this repo. [`@parker2808/cms-core`](https://github.com/parker2808/cms-core) is the package only: UI primitives, tree/renderer/editor logic, contracts, and `theme.css`. The admin/editor site stays in lil.p at `apps/web/app/admin`. lil.p inherits that UI from the vendored `vendor/cms-core/parker2808-cms-core-0.1.0.tgz` (v0.1.0) and overrides styles where needed.

## Stack

| Layer    | What runs                                                                                                 |
| -------- | --------------------------------------------------------------------------------------------------------- |
| Monorepo | pnpm 10, Node 22, TypeScript 5.9, Zod 4 contracts in `packages/contracts`                                 |
| Web      | Next.js 16 (App Router), React 19, next-intl (`/en`, `/vi`), TanStack Query 5, shadcn UI in `packages/ui` |
| API      | NestJS 11, Prisma 7 with the MariaDB driver adapter, JWT in httpOnly cookies                              |
| Database | MySQL 8.4 in Docker locally, TiDB Cloud Serverless in production                                          |
| Hosting  | Vercel (web, `sin1`), Render (API), Cloudinary (media); free tiers                                        |

See [docs/architecture.md](./docs/architecture.md) for caching, ISR, CSP, and hosting details.

## Quick start

**Prerequisites:** Node 22 (`.nvmrc`), pnpm via corepack, Docker Desktop, git.

**First time** (from the repo root):

```bash
nvm use && corepack enable
pnpm install
cp .env.example .env   # set MYSQL_* and JWT_* / ADMIN_* (see docs/development.md)
pnpm db:up
pnpm --filter "@portfolio/contracts..." build
pnpm db:migrate
pnpm db:seed:admin
pnpm dev
```

- Site: http://localhost:3000 — Admin: http://localhost:3000/admin/login — API health: http://127.0.0.1:4000/api/health

**Daily:**

```bash
pnpm db:up
pnpm dev
```

After `git pull`, run `pnpm install`, rebuild contracts if needed, and `pnpm db:migrate` when migrations change.

Step-by-step setup, troubleshooting, schema changes, and demo vs real seed: [docs/development.md](./docs/development.md).

## Commands

```bash
pnpm dev                     # web :3000 + api :4000 + contracts watch
pnpm check:all [--e2e]       # all pre-PR checks, failures only
pnpm lint | typecheck | test | build
pnpm format | format:check   # Prettier (format:check also runs in CI)
pnpm check:content           # no CV strings in UI code, no email/phone anywhere
pnpm check:placeholders      # DATABASE_URL: no seed placeholders in live rows (T60)
pnpm check:deps              # no paid Tiptap packages; every @tiptap/* and @dnd-kit/* is MIT

pnpm db:up | db:down | db:logs   # local MySQL :3306 + Adminer :8080 (127.0.0.1)
pnpm db:test:up              # throwaway test MySQL on :3307 (API e2e)
pnpm db:migrate              # local only: create + apply migrations
pnpm db:seed                 # local only: replace content with the demo (or baseline) profile + admin
pnpm db:seed:admin           # local only: create/update the admin from ADMIN_*; content untouched
pnpm db:reset                # local only: drop + re-apply all migrations (no seed)
pnpm db:studio               # Prisma Studio GUI

pnpm prod:up | prod:seed | prod:backup | prod:down   # production-like stack (see docs/production.md)
```

Heavy gates on a shared machine: check load average and serialize E2E under the repo lock pattern documented in [CLAUDE.md](./CLAUDE.md).

## Start here

| Topic                                                  | Document                                       |
| ------------------------------------------------------ | ---------------------------------------------- |
| Local setup, env, database, hooks, troubleshooting     | [docs/development.md](./docs/development.md)   |
| Deploy, production rules, production-like Docker stack | [docs/production.md](./docs/production.md)     |
| Stack, caching, public routes, brand assets            | [docs/architecture.md](./docs/architecture.md) |
| CMS integration gates and open evidence (verbose)      | [docs/cms-gates.md](./docs/cms-gates.md)       |
| Agent rules and PR policy                              | [AGENTS.md](./AGENTS.md)                       |
| Claude Code entry and permissions summary              | [CLAUDE.md](./CLAUDE.md)                       |
| Repo-local agent skills                                | [.agents/skills/](./.agents/skills/)           |
| Living project state                                   | [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md)     |
| Lessons (append-only)                                  | [docs/LESSONS.md](./docs/LESSONS.md)           |

## Agent rules

See [docs/development.md § Agent rules](./docs/development.md#agent-rules), [AGENTS.md](./AGENTS.md), and [CLAUDE.md](./CLAUDE.md).
