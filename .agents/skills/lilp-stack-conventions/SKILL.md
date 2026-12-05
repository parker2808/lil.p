---
name: lilp-stack-conventions
description: Where lil.p stack pieces live (Next 16, React 19, Nest 11, Prisma 7, zod contracts, Tailwind 4 UI) and which core best-practice skill to load. Verify versions in package.json files.
---

# Stack conventions

Confirm versions in `package.json` files before citing numbers (do not guess).

| Area                | Location                                                                 | Typical core skill                                |
| ------------------- | ------------------------------------------------------------------------ | ------------------------------------------------- |
| Public/admin web    | `apps/web` — Next **16.x**, React **19.x**, App Router, `proxy.ts`       | `react-next-conventions`, `nextjs-best-practices` |
| API                 | `apps/api` — Nest **11.x**, Prisma **7.x**                               | `nestjs-best-practices`, `prisma-best-practices`  |
| HTTP contracts      | `packages/contracts` — Zod **4.x**                                       | (contracts in repo; validate with tests)          |
| UI / Tailwind       | `packages/ui` — shadcn, Tailwind **4**                                   | `shadcn-tailwind-conventions`                     |
| CMS core (vendored) | `vendor/cms-core/parker2808-cms-core-0.1.0.tgz` (`@parker2808/cms-core`) | vendor README; gates live in private core repo    |

## Monorepo commands

```bash
pnpm install --frozen-lockfile
pnpm --filter "@portfolio/contracts..." build   # before API/web when dist missing
pnpm dev                                        # root: web + api + watch
```

## Security / API review

For auth, headers, or new endpoints, load `web-api-security-review`.

## Docs map

- Agent rules: [AGENTS.md](../../../AGENTS.md)
- Local setup: [docs/development.md](../../../docs/development.md)
- Architecture: [docs/architecture.md](../../../docs/architecture.md)
