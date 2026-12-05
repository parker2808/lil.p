# Production guide

## Production

Live hosting is **Vercel (web) + Render (API) + TiDB Cloud (MySQL) + Cloudinary (media)**. First-time provisioning, every env var, and the admin bootstrap are in [docs/DEPLOY.md](./DEPLOY.md) ([Tiếng Việt](./DEPLOY.vi.md)). Rollback and secret rotation: [docs/runbooks/deploy.md](./runbooks/deploy.md), [docs/runbooks/secrets.md](./runbooks/secrets.md).

The forward-only policy-approved Stage A → D2 sequence uses the [release-owner probe and drain checklist](./runbooks/deploy.md#stage-a--d2-page-write-rollout-release-owner-only) and its [curl-only ingress/instance evidence sheet](./runbooks/stage-a-drain-curl.md). Policy approval is not separate production authorization for #210 deploy/probes, #199 migration or D2-aware reopen and verification. `scripts/probe-stage-a-d2.mjs` checks public health and unauthenticated page-write freeze across direct Render and Vercel ingress; neither probe can certify old-instance drain or migration by itself. Run mutation probes only after separate authorization and after the Stage A freeze is live; the merge chain and coordinator verify each stage before proceeding.

The D2-aware API retains Stage A's page-write 503 response until startup verifies the applied `Page.draftTree` migration and both physical page columns before listening. With `CMS_PAGE_WRITE_FREEZE` unset (or any value other than `1`), writes open automatically after that check; `CMS_PAGE_WRITE_FREEZE=1` explicitly keeps them frozen. A failed check remains frozen. The pre-D2 Stage A API always freezes production writes. **Do not deploy D2 until the release owner has proved the Stage A freeze and complete old-instance/in-flight-request drain**: no Render env change is needed or assumed for reopening, and an automatic deployment can reopen writes immediately after the check. No Vercel env change opens API writes.

The [stacked D2 safety matrix](./specs/2026-11-15-cms-d2-safety-matrix.md) pairs disposable-MySQL rejection/no-write and missing-SEO snapshot-hash checks with a forward-only release protocol. Its old-client pointer-clobber reproduction is a **known unsafe** writer, not a passing rollback test. J09/V18 cannot pass on CI alone; the release owner must prove the live Stage A freeze and drain before D2 migration.
Oversized JSON builder requests return a redacted `413 VALIDATION_FAILED` response with a `body` field error and request ID; this does not change the existing upload-size response.

### How a change reaches production

1. Open a PR (or push) to `main`. CI runs format, lint, typecheck, tests, content checks, build, and API e2e.
   On a PR without `ready-e2e`, API/web E2E is skipped. Adding that label later starts E2E-only CI without cancelling the original code-check run; further code pushes still cancel stale code-check runs. Unrelated labels do not rerun expensive checks.
   E2E build, shard and merged-report artifact names and provenance JSON record both the PR head SHA and the tested checkout SHA (the synthetic merge SHA on PR runs); the merged report verifies all eight shard manifests. Match both SHAs before attributing screenshots to a head. Every `apps/web/e2e/**/*.spec.ts` must appear exactly once in `apps/web/e2e/shards.ts`; the unit test rejects missing, stale and duplicate entries. [Shard throughput measurements](./specs/2026-11-16-ci-web-e2e-throughput.md) explain the eight-runner layout.
2. Vercel and Render auto-deploy `main`.
3. On boot, the API image runs `prisma migrate deploy` — it applies committed migrations only, never creates new ones, never resets data.

Nothing else is run by hand on a normal deploy.

### Which branches Vercel deploys

Only `main` (production) and `hotfix/*` branches deploy on Vercel; every other branch, including stacked feature PRs, skips the build. Name a branch `hotfix/<topic>` when you need a Vercel preview for a fix. The rule lives in `scripts/vercel-ignore-build.sh`, wired as `ignoreCommand` in `vercel.json`. `hotfix/*` deploys are currently off (`HOTFIX_DEPLOYS_ENABLED=0` in that script, so only `main` deploys); set it to `1` to turn them back on.

### Rules for production

- Env vars and secrets are set **only** in the Vercel and Render dashboards. Never copy them into the repo `.env` or commit them. Never reuse local secrets in production.
- Never run `pnpm db:migrate`, `pnpm db:reset`, or `pnpm db:seed` with `DATABASE_URL` pointing at TiDB. `migrate dev` / `reset` can drop data, and the seed overwrites content rows.
- New migrations are created locally (see [Changing the database schema](./development.md#changing-the-database-schema)) and reach production through `main`.
- `infra/mysql/init/` and `docker-compose.yml` are local-only; production never uses them.
- Before pushing: `pnpm check:all` (format and lint overlap, capped at two processes; then typecheck, test, content, deps, build; prints only failures, `--e2e` adds E2E). CI uses `pnpm check:all --static` for the same format, lint, typecheck, content and dependency gates. The pre-push hook runs `typecheck`.

## Production-like stack on your machine

Optional. `compose.prod.yml` runs the real production images (MySQL + API + Next + Caddy + daily backups) so you can test a release locally. Only Caddy is published: open [http://localhost](http://localhost), not `:3000`. It reads the same root `.env` (`MYSQL_*`, `JWT_*`); set `WEB_ORIGIN_PROD` / `NEXT_PUBLIC_SITE_URL_PROD` if you serve it on a different origin.

```bash
pnpm prod:up                 # build images and start (API runs migrate deploy on boot)
pnpm prod:seed               # one-off: SEED_PROFILE=baseline, node dist/seed.js
pnpm prod:backup             # one-shot mysqldump + uploads tarball
scripts/backup/restore.sh    # load the newest dump into MYSQL_DATABASE (fresh DB)
pnpm prod:down               # stop; named volumes keep the data
```

Images are multi-stage, run as a non-root user with a read-only root filesystem. Caddy adds HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options: SAMEORIGIN`. Next sets a per-request CSP nonce in `proxy.ts` for `/admin` and draft mode. Restore: [docs/runbooks/restore.md](./runbooks/restore.md).
