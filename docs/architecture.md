# Architecture and runtime

## Stack

| Layer     | What runs                                                                                                                                                                 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monorepo  | pnpm 10, Node 22, TypeScript 5.9, zod 4 contracts in `packages/contracts`                                                                                                 |
| Web       | Next.js 16.4 (App Router, `proxy.ts`), React 19.3, next-intl 4 (`/en`, `/vi`), TanStack Query 5, shadcn UI in `packages/ui`                                               |
| API       | NestJS 11, Prisma 7 with the `@prisma/adapter-mariadb` driver adapter (one shared pool), JWT in httpOnly cookies                                                          |
| Database  | MySQL 8.4 in Docker locally, TiDB Cloud Serverless in production                                                                                                          |
| Hosting   | Vercel for web (functions pinned to `sin1` Singapore in `vercel.json`, next to the API and DB), Render free for the API (Singapore), Cloudinary for media. All free tiers |
| Keep-warm | A cron-job.org job pings `GET /api/health` (`SELECT 1`) every 10 minutes so the Render free instance does not spin down; `ApiWarmup` also pings it on page load           |

Vercel's repository-owned build command builds the CMS-core dependency before
contracts' declaration output and then the web app. The `vercel-build` CI job
reproduces that command without prebuilt core artifacts.

The opt-in CMS tree publish validator requires exactly one effective H1 at each
mobile, tablet and desktop breakpoint; draft validation permits incomplete headings.
The standalone fixture's default homepage action points to `/en/components`;
sampled EN/VI pages resolve their own locale-prefixed component links.

[CMS D3 shared SSR renderer](./specs/2026-11-11-cms-d3-shared-ssr-renderer.md) adds opt-in `renderTree` to the core's server-only React entry. Breakpoint-specific row spans and one semantic heading per node are covered by a required browser matrix; heading levels must stay stable across breakpoints at publish/SSR, while drafts may vary. Host `components.heading` overrides return a typed failure. Existing routes remain legacy until D2 authorizes tree dispatch and publish validation; D6 owns route parity.

**D2 forward-only rollout (policy approved 2026-11-15 08:54 ICT; operational gate pending):** the additive `Page.draftTree` migration does not fence a pre-D2 API writer. Never redeploy a pre-D2 API after that migration. The `main` API deployment runs migrations at startup, so pause page/version writes, drain every old API instance before migration and verify only D2-aware instances serve before resuming writes or activating drafts. If this no-overlap gate cannot be demonstrated, do not merge/deploy D2. On failure, keep writes paused and roll forward with a D2-aware fix; do not roll back the API. See the [D2 rollback-reader gate](./specs/2026-11-11-cms-d2-persistence.md#rollback-reader-gate) and [deployment runbook](./DEPLOY_AND_CI_RERUN.md#7-rollback). No TiDB database fence is claimed.

Legacy publish, SEO and block edits now claim the observed builder revision and legacy mode in the same transaction as their writes; a competing tree activation yields a 409 instead of an overwritten pointer or stale legacy edit. Builder restore also claims its observed tree revision. Disposable-MySQL API E2E interleaves activation after legacy publish, SEO, each block mutation and delete reads, and a concurrent save after the builder restore read; each conflict reports the winning revision and rolls back the losing writes. These CAS transactions use read committed so a post-CAS reread sees the winner. This protects D2-aware instances only; the forward-only deployment drain above is still required.

### Public site

The contact form keeps text entered before hydration, synchronizes it when interactive and sends one client request; its server action remains available without JavaScript. See the [contact hydration spec](./specs/2026-11-11-contact-hydration-readiness.md).

The EN/VI home, projects, notes, about, and contact routes share the round 3 public shell and index styling. They continue to read CMS content through the public API; project and note filters stay in the URL across reloads, and the contact form keeps its server submission. `/[locale]/craft` is a localized, static interaction study linked from the public header. Its presentation and the index styles are scoped to public routes, so project and note details and admin screens keep their own layouts. See the [R3-05 spec](./specs/2026-11-03-r3-05-public-shell-indexes.md) for the route, accessibility, and capture checks.

The contact page, public CTA, and search palette use the contact email configured in site settings. Copy email reports success or failure in the selected language and keeps a direct email link available. See the [R3-06 spec](./specs/2026-11-03-r3-06-copy-email.md).

Project and note detail pages keep their CMS content and draft preview paths. Their loading states now follow the final route layout, and localized error and missing-page screens provide recovery actions. See the [R3-07 spec](./specs/2026-11-03-r3-07-public-details-states.md).

### Brand assets

The public header and footer and the admin login and shell use the shared `lil.parker` `BrandMark` from `packages/ui`. Its icon has one vector source: `packages/ui/src/components/BrandMark/brand-icon.svg`. To refresh the web app's `icon.svg` and `apple-icon.png` after changing that source, run `bash ../scripts/generate-brand-icons.sh` from the repo root (requires ImageMagick's `magick` command) and commit both generated files. Light and dark orange/green brand colors are defined in `packages/ui/src/styles/globals.css` and scoped to the redesigned surfaces in `packages/ui/src/styles/redesign.css`.

### Caching and rendering

- Public pages under `/[locale]` are static and use ISR. Home, about, contact, project and note detail pages, RSS, OG images and the sitemap are prerendered at build when the API answers, otherwise on first visit.
- Public API reads (`apiServer` without `withAuth`) never read cookies or headers. They use `fetch` with `next: { revalidate: 3600, tags }`, and every one carries the shared `public` tag.
- Admin saves expire the cache right away. Successful admin mutations that change live content call the `revalidatePublicContent` server action (admins only, `updateTag('public')`); draft-only and non-public ones opt out with `meta.publicCache`. The API still posts per-entity tags to `/api/revalidate` for the content it publishes.
- `/notes` and `/projects` filter and paginate by query string, so they render per request, but their API reads still come from the data cache. `/admin` is always dynamic.
- The live admin shell uses role-filtered navigation and a server role check on `/admin/audit`. Its dashboard shows only cards the signed-in role can use; the topbar exposes an EN/VI selector and a theme control, with both actions in the mobile account menu. See [R3-08](./specs/2026-11-03-r3-08-admin-shell-insights.md) for the route and state checks.
- Admin collection lists retain their API-backed filters and actions. Education uses compact mobile cards with reorder controls; media tiles use a responsive, padded preview grid; inbox detail keeps an inline back link and the list shows its message count. The [R3-09 spec](./specs/2026-11-03-r3-09-admin-collections.md) records the collection capture and browser checks.
- Admin page publishing maps the API's `PAGE_BODY_REQUIRED`/`body` error to a linked message in the admin UI language, independent of the page language. Standalone experience editing uses `/admin/experience/new` and `/admin/experience/[id]`, with explicit save, validation, and deletion confirmation; the older About URLs redirect there. See the [R3-10 spec](./specs/2026-11-03-r3-10-admin-editors-settings.md) and the verification entry in [PROJECT_CONTEXT.md §9](../PROJECT_CONTEXT.md#9-changelog).
- If the API is down at build time, the build still succeeds: nothing is prerendered and ISR fills the pages on first visit.
- CSP: `/admin` and draft-mode requests (the site-wide `__prerender_bypass` cookie) get a per-request nonce with `'strict-dynamic'`. Public pages share cached HTML, so they use `script-src 'self' 'unsafe-inline'` with every other directive unchanged (see `csp.util.ts`).
- Development public routes allow React's diagnostic `eval()` under CSP; production and nonce-protected routes do not.

