# Goal B: independent CMS admin — pointer

> **Status: DROPPED (5 Dec 2026).** Parker dropped Goal B: a **separate CMS API**, a **separate admin site**, a **new TiDB database**, and **Page migration**. Content, admin (`apps/web/app/admin`), API modules, and the database remain in lil.p. [`@parker2808/cms-core`](https://github.com/parker2808/cms-core) is the package only: UI primitives, tree/renderer/editor logic, contracts, and `theme.css`. The admin/editor site stays in lil.p at `apps/web/app/admin`. lil.p inherits that UI from the vendored `vendor/cms-core/parker2808-cms-core-0.1.0.tgz` (C3, v0.1.0) and overrides styles where needed. Goal B removal in cms-core is on main at `1b47cfe` via PR [#24](https://github.com/parker2808/cms-core/pull/24) and [#25](https://github.com/parker2808/cms-core/pull/25); the superseded plan is preserved under cms-core `docs/archive/`.

## Historical (2026-11-16 pointer)

Parker's 2026-11-16 Goal B asked for a separate CMS admin site **and its own new database**, not an admin UI that still writes to lil.p's database. The implementation plan was proposed in the private [`parker2808/cms-core` PR #2](https://github.com/parker2808/cms-core/pull/2) (**historical only**). It proposed an independent CMS API, admin web app, new TiDB Starter instance, reviewed read-only export/import, published-only lil.p consumer with cache invalidation, and staged retirement of old CMS writes. The C3 vendored tarball consumer switch was always a distinct gate from that proposal.

That follow-up is **not** planned or authorized in lil.p. No database, service, secret, export, migration, deploy, public-read switch or production write was ever performed for Goal B from this pointer.
