---
name: lilp-prisma-local
description: Local MySQL 8.4 and disposable DB workflow for Prisma migrations and seeds in apps/api; never TiDB or production DATABASE_URL. Instruction-only—do not run prod commands.
---

# Prisma (local only)

## Database

- **Local:** MySQL 8.4 via `docker-compose.yml` (`pnpm db:up`).
- **Production:** TiDB Cloud — never point `DATABASE_URL` at it for `migrate dev`, `reset`, or `seed`.

Schema: `apps/api/prisma/schema.prisma`. Migrations: `apps/api/prisma/migrations/` (commit new folders; never edit migrations already on `main`).

## Commands (local)

```bash
pnpm db:migrate              # create + apply (dev)
pnpm db:reset                # drop + re-apply all migrations (destructive; confirm)
pnpm db:seed | pnpm db:seed:admin
```

Details: [docs/development.md](../../../docs/development.md#changing-the-database-schema).

## Seeds

`apps/api/prisma/seed/` — use disposable DB for verification gates. See development guide for `demo` vs `baseline` profiles.

## Related core skills

Load `db-migration-safety` and `prisma-best-practices` for migration discipline and schema review. This skill does not run commands against production.
