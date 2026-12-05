# Development guide

## Environments

There are three ways to run this repo. Each has its own setup — do not mix the steps.

|                 | [Local development](./development.md#local-development) | [Production-like (local)](./production.md#production-like-stack-on-your-machine) | [Production](./production.md#production) |
| --------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------- |
| Purpose         | Day-to-day coding                                       | Test the Docker images before deploy                                             | The live site                            |
| Web             | `pnpm dev` → http://localhost:3000                      | Docker + Caddy → http://localhost                                                | Vercel (`sin1`)                          |
| API             | `pnpm dev` → http://127.0.0.1:4000                      | Docker (behind Caddy)                                                            | Render (Docker, `render.yaml`)           |
| Database        | Docker MySQL 8.4 (`docker-compose.yml`)                 | Docker MySQL 8.4 (`compose.prod.yml`)                                            | TiDB Cloud Serverless                    |
| Media           | In-memory fallback (Cloudinary keys optional)           | Cloudinary                                                                       | Cloudinary                               |
| Config lives in | Root `.env` (from `.env.example`)                       | Root `.env`                                                                      | Vercel + Render dashboards only          |
| Migrations      | `pnpm db:migrate` (creates + applies)                   | Applied on API boot (`migrate deploy`)                                           | Applied on API boot (`migrate deploy`)   |

The root `.env` is for your machine only. Production secrets never go in `.env` or in git.

## Local development

### Prerequisites

- Node 22 (`.nvmrc`; `nvm use`)
- pnpm via [corepack](https://nodejs.org/api/corepack.html) (`corepack enable`) so it matches `packageManager` in `package.json`
- Docker Desktop (running)
- git

### First-time setup

Run these in order from the repo root. Every step is needed once per fresh clone.

1. **Install dependencies** (also installs the Husky git hooks and generates the Prisma client):

   ```bash
   nvm use && corepack enable
   pnpm install
   ```

2. **Create `.env`** and fill the values the API refuses to boot without:

   ```bash
   cp .env.example .env
   ```

   | Key                                                     | Local value                                                                                  |
   | ------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
   | `MYSQL_USER` / `MYSQL_PASSWORD` / `MYSQL_ROOT_PASSWORD` | Anything. Keep `DATABASE_URL` / `DATABASE_URL_TEST` in sync with the same user and password. |
   | `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET`              | Two **different** values, 32+ chars: `openssl rand -base64 48`                               |
   | `ADMIN_EMAIL` / `ADMIN_NAME` / `ADMIN_PASSWORD`         | Your local admin login. The seed creates this user only when all three are set.              |

   Leave `CLOUDINARY_*`, `REVALIDATE_SECRET`, and `ANALYTICS_SALT_SECRET` blank unless you need them — the API falls back to in-memory media and skips revalidate and analytics.

   > **Decide `MYSQL_*` before step 3.** MySQL creates the user and grants only the first time the Docker volume is created. If you change `MYSQL_USER` or a password later, reset the volume: `docker compose down -v && pnpm db:up` (this deletes local data).

3. **Start MySQL + Adminer** and wait until `db` is `healthy`:

   ```bash
   pnpm db:up
   docker compose ps
   ```

4. **Build the shared contracts** (and their pinned dependencies, including the vendored `@parker2808/cms-core` tarball). The API, the seed, and the web app import `packages/contracts/dist/`, which is not in git:

   ```bash
   pnpm --filter "@portfolio/contracts..." build
   ```

5. **Create the tables and the admin user.** `db:migrate` applies every migration, including `20261027150000_portfolio_content`, which loads the real portfolio content (the same data production has):

   ```bash
   pnpm db:migrate
   pnpm db:seed:admin
   ```

   Want placeholder demo data instead (published projects, posts, inbox messages)? Run `pnpm db:seed` after `db:migrate`. It replaces the portfolio content with demo rows — see [Local data: real content vs demo](./development.md#local-data-real-content-vs-demo).

6. **Start web + API:**

   ```bash
   pnpm dev
   ```

| URL                                                                    | What                                                                            |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [http://localhost:3000](http://localhost:3000)                         | Public site                                                                     |
| [http://localhost:3000/admin/login](http://localhost:3000/admin/login) | Admin (sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`)                           |
| [http://127.0.0.1:4000/api/health](http://127.0.0.1:4000/api/health)   | API health — expect `{"status":"ok","db":"ok"}`                                 |
| [http://localhost:8080](http://localhost:8080)                         | Adminer — system **MySQL**, server **`db`**, user/password/database from `.env` |

In Adminer the server is `db` (the Compose service name), not `localhost` — Adminer runs inside Docker too.

### Daily workflow

```bash
pnpm db:up        # if Docker was stopped
pnpm dev
pnpm db:down      # when done; data stays in the `db-data` volume
```

After `git pull`, run `pnpm install`, `pnpm --filter "@portfolio/contracts..." build`, and `pnpm db:migrate` if dependencies, contracts, or migrations changed.

### Changing the database schema

1. Edit `apps/api/prisma/schema.prisma`.
2. `pnpm db:migrate --name short_description` — writes a new folder in `apps/api/prisma/migrations/` and applies it locally.
3. Commit the migration folder together with the schema. Never edit a migration that is already on `main`; production applies them in order.

### Local data: real content vs demo

| You want                                                       | Run                                   |
| -------------------------------------------------------------- | ------------------------------------- |
| Real portfolio content, exactly as production (projects DRAFT) | `pnpm db:reset && pnpm db:seed:admin` |
| Demo placeholders (`SEED_PROFILE=demo`)                        | `pnpm db:reset && pnpm db:seed`       |
| Only (re)create the admin login, content untouched             | `pnpm db:seed:admin`                  |

- `pnpm db:reset` drops the local database and re-applies every migration (content included). Prisma 7 does **not** seed on reset. When an AI agent runs it, Prisma asks for your explicit confirmation first.
- Do not re-run the content migration SQL by hand on top of demo data (`prisma db execute --file …portfolio_content/migration.sql`). Demo rows reuse the same slugs with different ids, so the upserts update the wrong rows and fail with `project_domainId_fkey`. Use `pnpm db:reset` instead.
- `pnpm db:seed` profiles (PLAN D13): `demo` (default) or `baseline` (`SEED_PROFILE=baseline`). `demo` rewrites most content tables but upserts some by slug, so it can leave real and demo rows mixed; `baseline` wipes content and reloads the portfolio JSON. Seed contact fields are `<email>` / `<phone>`.

### Troubleshooting

- **`db` container exits on `pnpm db:up`, or `pnpm db:migrate` fails with P3014** (cannot create the shadow database): the volume was created with different `MYSQL_*` values than `.env` now has. Run `docker compose down -v && pnpm db:up`, then redo steps 5–6.
- **`Cannot find module '@portfolio/contracts'`** (seed or API) or **`Could not find a declaration file for module '@portfolio/contracts'`**: run step 4, then restart `pnpm dev`.
- **API exits with an env validation error**: `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` are missing, shorter than 32 chars, or equal.
- **http://localhost:3000 does not load, only Nest logs appear**: `pnpm dev` was run inside `apps/api`, which starts the API alone. Run it from the repo root (`cd` to `lil.p/`) so web, API, and contracts start together.
- **Port 3306 already in use**: another MySQL is running on your machine. Stop it, or the container cannot bind.
- **Cannot sign in to `/admin`**: set all three `ADMIN_*` keys and run `pnpm db:seed:admin`.
- **`Cannot add or update a child row … project_domainId_fkey`** when loading content: demo and real content are mixed. Run `pnpm db:reset && pnpm db:seed:admin`.

## What is in git

Commit source, config, and migrations. Everything a tool can regenerate, and every secret, is ignored (see `.gitignore`):

| Ignored                                                                             | Recreated by                                                    |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `.env`, `.env.*` (except `.env.example`)                                            | You, from `.env.example` (local) or the dashboards (production) |
| `node_modules/`                                                                     | `pnpm install`                                                  |
| `packages/contracts/dist/`, `apps/*/dist/`                                          | `pnpm --filter "@portfolio/contracts..." build`, `pnpm build`   |
| `apps/api/src/generated/` (Prisma client)                                           | `pnpm install` (postinstall) or `pnpm typecheck`                |
| `apps/web/next-env.d.ts`, `.next/`                                                  | `pnpm dev`, `pnpm build`, or `pnpm typecheck` (`next typegen`)  |
| `coverage/`, `test-results/`, `playwright-report/`, `storybook-static/`, `uploads/` | Test, Storybook, and runtime output                             |
| `.vercel/`, `.DS_Store`, `*.log`                                                    | Local tooling                                                   |

When you add a new secret, add the key with a placeholder to `.env.example` and the real value to the dashboards.

## Agent rules

The task-scoped [full decision authority rule](../AGENTS.md#full-decision-authority) applies only when Parker assigns it and keeps all existing review, privacy, CI, and deployment gates in force.

Claude Code starts with [CLAUDE.md](../CLAUDE.md); [setup details](./claude-setup.md) explain the repository permissions (feature-branch pushes allowed; `main`, force pushes and production deploys denied) and the local gate. Agent work runs 24/7 under the existing safeguards.

## Git hooks

`pnpm install` sets up [Husky](https://typicode.github.io/husky/) (v9):

- **pre-commit** — formats and lint-fixes only the files you staged
- **commit-msg** — messages must look like `chore: add hooks` or `feat(web): …` (same as PR titles)
- **pre-push** — runs `pnpm typecheck`

Beginner walkthrough: [STRUCTURE.md § Git hooks](../STRUCTURE.md#git-hooks-husky).

## Background notes

Written for a first pass at backend. Glossary: spec [§1.6](./design/portfolio-design-system.md#s-1-6).

1. **Image vs container.** `mysql:8.4` is the packaged program; `docker compose up` starts a running copy of it. Tags are pinned so everyone runs the same version.
2. **Port mapping.** `127.0.0.1:3306:3306` means "port 3306 on my laptop, reachable only from my laptop, goes to port 3306 in the container". Binding to `127.0.0.1` keeps the DB off your Wi-Fi network.
3. **Volume.** `db-data` is a folder Docker keeps outside the container. `docker compose down` keeps it; `docker compose down -v` deletes it (a full reset).
4. **Init scripts.** Files in `infra/mysql/init/` run **only when the volume is first created**. `01-dev-grants.sh` lets `MYSQL_USER` create and drop databases, which Prisma's shadow database needs for `migrate dev`. That is why changing `MYSQL_*` later needs `down -v`.
5. **Healthcheck.** Compose pings MySQL until it answers; `docker compose ps` shows `healthy` when it does.
6. **ORM.** Prisma turns `schema.prisma` into SQL tables and a typed client: `prisma.profile.findUnique({ where: { id: 1 } })` instead of SQL.
7. **`migrate dev` vs `migrate deploy`.** `dev` (local) diffs the schema, writes a new migration, and may reset the DB. `deploy` (production) only applies committed migrations and never resets data.
8. **Seed.** `upsert` on unique keys makes the local seed safe to run twice. Profiles: `demo` (dev/CI) and `baseline` (production first boot).
9. **Multi-stage builds.** One stage installs and builds; the final stage copies only what runs, so images stay small.
10. **Service names as hostnames.** Inside compose, the web reaches the API at `http://api:4000`; only Caddy is exposed.
11. **Read-only root + backups.** Containers write only to volumes and `tmpfs`. `backup` runs `mysqldump | gzip` daily and keeps 7 days. A backup only counts after `scripts/backup/restore.sh` has loaded it into an empty database.
