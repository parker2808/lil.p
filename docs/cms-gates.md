# CMS gates and integration status

Goal B was **dropped 5 Dec 2026**; see [docs/plans/cms-admin-separation.md](./plans/cms-admin-separation.md). **Still dropped:** a separate CMS API, a separate admin site, a new TiDB database, and Page migration. Content, `apps/web/app/admin`, API modules, and lil.p's database stay here. `@parker2808/cms-core` is the package only: UI primitives, tree/renderer/editor logic, contracts, and `theme.css`. The admin/editor site stays in lil.p at `apps/web/app/admin`. lil.p inherits that UI via `vendor/cms-core/parker2808-cms-core-0.1.0.tgz` (v0.1.0) with local style overrides—not a second CMS API, admin host, or database.

Web E2E CI distributes registered specs over eight free runners with isolated databases, preserving the required aggregate, visual/AA/WCAG gates and build provenance; see the [throughput measurements](./specs/2026-11-16-ci-web-e2e-throughput.md). The integrated D6 spec registry and pins are included in this eight-shard assignment.

The [V13 route/state capture inventory](./specs/2026-11-16-cms-d6-v13-route-matrix.md) covers EN/VI public/preview and all five built-in admin page editors with localized metadata, plus builder and missing states; separate historical/invalid-preview and empty/error/conflict suites complete the pre-deploy evidence map. Exact-head CI and independent image review are required before V13 signoff; production parity and manual screen-reader inspection remain separate gates. The [V13 D6 metadata/preview fix](./specs/2026-11-16-cms-d6-v13-metadata.md)
derives missing tree SEO from the visible bilingual H1 on public and draft routes,
and displays localized recovery help instead of raw invalid-block diagnostics.
Real EN/VI browser evidence runs in the existing metadata shard; full V13 signoff
still requires combined-head route/state review.
Its F4 integration fixture uses only the disposable Playwright database to check
real invalid draft previews against the unchanged published snapshot.

The [D6 neutral host gallery](./specs/2026-11-16-cms-d6-neutral-gallery.md)
maps rendered site colors to core tokens only inside the neutral CMS host and
checks a painted hero accent and brand-different screenshots in CI. The
existing lil.p host palette stays unchanged; gallery evidence alone does not
close V03/V05/V14 or prove a separate neutral SSR tenant.
Historical CMS previews (`?v=N`) now read the same version for the rendered
tree and EN/VI SEO title/description. Public routes ignore `?v=` and retain
their current published content and metadata; this is a scoped V13 regression
gate, not full localization acceptance.

The public header keeps compact search and an accessible navigation sheet through
1024px; full navigation starts at 1280px to leave room for EN/VI labels and
theme/language controls. The [responsive header gate](./specs/2026-11-16-cms-d6-header-responsive.md)
checks visible 44px controls, keyboard order and viewport bounds in both themes.

The [D6 SSR/i18n gate](./specs/2026-11-15-cms-d6-ssr-i18n-gate.md)
selects the configured site host's brand before rendering custom tree HTML;
other tenant hosts keep neutral core tokens. Custom tree HTML is request-scoped
(tagged API reads remain cacheable). It also checks nested no-script SSR, VI
contact defaults and translated Properties labels; this does not by itself close
the full V03/V14 visual matrix.
The [V06 all-20 responsive gate](./specs/2026-11-16-cms-d6-v06-all20-overrides.md) separately tests no-script EN/VI historical preview and current public layout/host overrides at 390/768/1440. Raw reviews exposed horizontal overflow at `b2f91937` and unreadable narrow-column text at `3f014d63`; the gate checks viewport bounds, full-width nested headings and vertically stacked process steps. The `f93b0ac` review also found narrow stat labels and a clipped featured description at EN 768px; nested stats now follow column width and featured text wraps, with computed reading assertions. CI `43787871304` exposed a test counting hidden SSR variants; the gate now requires exactly one laid-out stat/card variant without loosening visible-track or reading limits. Exact-new-head CI and independent capture review remain required before V06 signoff.
The real-host no-script sample also checks OS-driven dark first paint and
separately authored VI tree copy on both neutral and branded tenants; it does
so at 390/768/1440, asserting a painted CTA difference across actual tenant
hosts and exact public/preview CTA parity. It does not certify all-20 dark
neutral SSR or fully localized site content. A scoped
no-script OS-dark shell rule keeps the public header/footer dark alongside the
CMS tree and pairs the preview banner with a dark warning surface; CI checks
its computed text/background contrast at 4.5:1 and attaches raw captures on
both real tenant hosts.
The footer assertion preserves its existing 93% background/7% green blend
rather than expecting the unmixed card color.

The [D6 parity matrix](./specs/2026-11-15-cms-d6-parity-matrix.md) adds
lossless nested-tree migration fixtures, real-API legacy/tree snapshot and route
checks, and EN/VI preview/public SSR, hydration and screenshot pairs at
390/768/1440. Tree publishing in the builder UI remains disabled; API publish
and the separate legacy UI publish/version/restore journey are not proof of a
tree UI publish/restore flow or of production rollout readiness.
The four-group, five-shard all-20 published-host matrix now attempts EN/VI, light/dark,
390/768/1440 and both neutral-core and explicit lil.p tokens, with paired
public/preview screenshots and WCAG axe per tuple. The visual matrix selects
neutral on the hydrated host DOM; the separate SSR gate selects the real
neutral host before first paint. Exact-head CI
and independent visual review remain required before V03/V14 can pass.
The matrix gives the CV host a disposable EN/VI resume and captures its visible
localized link and component (not the previously empty host context). Education writes invalidate
the public read cache before returning so published and preview hosts see the
same collection. Captures exclude fixed site chrome, not block content.
The notes browser host retains lazy client loading with a data-backed SSR
fallback (localized note links or empty text), rather than the textless
client-chunk skeleton; dark host cards use an AA-contrast subtle text token
for both neutral and branded captures. #217 head `d4d098aa` passed five-shard
CI and the public-bundle budget; the new combined head still needs exact-head
checks and independent visual review before V03/V14 can pass.
Async host block wrappers and props are resolved before tree rendering, but
React may stream nested content after the initial HTML chunk. The combined
gate checks nested no-JavaScript text on the real neutral and branded hosts;
its exact-head CI and visual review remain pending.
The all-20 no-script public/version-preview gate removes the public route-group
loading fallback that hid custom-page content behind React insertion scripts;
home retains its skeleton in a dedicated route group, and route-level loading
states remain. Its visible nested-text EN/VI three-width public-v2/historical-v1
base-props captures and no-overflow
assertions complement explicit heading/paragraph breakpoint-override tests, not
all-20 responsive override or human visual approval.
The [V17–V22 focused evidence gates](./specs/2026-11-15-cms-v17-v22-evidence-gates.md)
add legacy/tree route and missing-SEO snapshot checks, nested-field core
preservation, and an offline deployed-public-asset parity verifier. They do not
authorize deployment or close the V18 live drain and V19 CDN parity gates.

The [builder version actions](./specs/2026-11-15-cms-builder-version-actions.md)
use D2's revision-checked publish and restore endpoints in the gated builder:
publish requires a fully acknowledged server draft, history lists immutable
versions, and restoring one requires confirmation before replacing the draft.
Uncertain writes or CAS conflicts keep local content and block further version
changes until review; restoration never automatically republishes. This is a
feature-branch UI gate, not authorization for the D2 production migration.

The D6 host-registry integration is staged on a scratch branch: all 20 registered
component types must pass real authenticated draft activation, save, read and
publish, then EN/VI version preview and public SSR. This is route evidence, not
all-20 editor-origin parity until its exact-head five-shard CI passes. Visual/a11y
approval and permission to deploy D2 remain separate gates. The editor-origin suite
searches Vietnamese host tile labels, edits valid bilingual Properties, and opens
the real EN/VI Next draft route before publish. The follow-up checks each host
against its independently resolved EN/VI props and verifies a historical preview
after republishing. Dynamic hosts compare stable props and API data rather than
transient HTML; data-dependent/empty-default hosts do not prove nonblank semantic
text solely through this suite.
The [D6 tree parity gate](./specs/2026-11-15-cms-d6-v04-v06-v09-v10-gate.md) adds serialized legacy/override assertions and paired EN/VI public/preview captures at three widths; visual review and the integrated UI restore path remain open.
The [D6 UI restore gate](./specs/2026-11-15-cms-d6-v09-v10-ui-restore.md) exercises real UI publish → edit → 409 conflict → reload → restore → republish. A follow-up stages localized EN/VI page-header content and six additional VI dark captures alongside the 12 light captures; fresh exact-head CI and independent V09 visual review remain required. Broader V09/V10 signoff and deployed parity are not claimed.
The D6 builder canvas browser gate now selects a real editable heading instead of the obsolete study-only Properties ID; five-shard exact-head CI remains required, and this test-only correction does not integrate the separate D5 runtime or close V10.
The [D5 V02 keyboard gate](./specs/2026-11-15-cms-d5-live-journeys.md) tests EN/VI invalid Page-root drops with live announcements, restored focus and unchanged saved revisions; successful tree publication remains an integrated D6 gate.

The [D5 live journey spec](./specs/2026-11-15-cms-d5-live-journeys.md) registers CI-sharded browser tests against the real D2 draft API for composition, keyboard navigation, reload, responsive properties and conflict/offline recovery. V07 verifies a stale publish revision after a real intervening draft write. The exact-head design artifact spans EN/VI, light/dark, neutral/lil.p and mobile/tablet/desktop empty/error/focus/saved/saving/conflict states; the [V15 follow-up](./specs/2026-11-15-cms-d5-v15-target-focus.md) audits the full admin-builder chrome for 44px targets, focus, overflow, axe and computed focus-ring/background contrast ≥3:1. The [V16 automated subset](./specs/2026-11-15-cms-d5-v16-automated-a11y.md) checks EN/VI builder announcements and full-page axe; V16 still requires manual VoiceOver/NVDA and public/preview reading-order review. Incomplete publication is rejected; successful publish/public SSR parity and combined D6 verification remain separate gates.

The stacked [D5 all-block Properties spec](./specs/2026-11-15-cms-d5-all-block-properties.md) registers all 20 host block contracts in the gated builder. Its EN/VI editor derives nested/localized, numeric, array, optional-group and responsive controls from the host schemas; invalid partial edits remain local across node, breakpoint and sheet changes. Blurring a text field separates its next undo step, and clearing a responsive override discards the invalid local value and error for that property. This is draft-only: D2's API currently rejects host types without a registry, so D6's live-API all-20 release gate and approval remain blocked.
Public primary buttons switch foreground and background atomically on a theme
change, while retaining their hover transform. The EN/VI browser gate samples
contrast during both theme changes before its final-state axe check; its 4.5:1
WCAG AA threshold and light/dark route captures remain unchanged.

The [D2 V11/V12 safety gate](./specs/2026-11-15-cms-d2-v11-v12-gate.md) extends real-DB negative tree and capability checks. Pre-deploy V12 log tests also cover failed revalidation without logging page keys or upstream errors; they do not replace the deferred, authorized read-only production log audit after deploy. Final integrated D6 publication remains a separate gate.
The shared MarkdownEditor group regression waits for all three independently debounced previews before asserting their exact callback count; this stabilizes the unit gate without changing editor behavior or visual evidence.

The [C1 extraction runbook](./specs/2026-11-11-cms-core-extraction-runbook.md#c1-standalone-document-drafts-not-yet-files-in-an-extracted-repository) includes draft standalone README, unreleased changelog and proprietary LICENSE text. These templates need final-source and rights review; this documentation creates no repository or release.

The same runbook records a local tarball rehearsal: the subpath-only package rejects root imports in ESM and CJS while all six installed subpaths resolve. Recount the pack at the final integrated SHA; distribution and rights authorization remain separate gates.
The same runbook records a local #208 tarball rehearsal: its 26-file pack contains only built `dist/**`, README, LICENSE and package.json. The package remains subpath-only; package-local tests reject the root `"."` specifier for ESM and CJS both in the checkout and from an installed tarball, where all six subpaths resolve. A future C3 consumer switch must pin all four direct dependents (contracts, API, web and the neutral fixture). Recount the pack at the final integrated SHA; final merge, rights and distribution authorization remain separate gates.

The [V17/V21 evidence gate](./specs/2026-11-16-cms-d2-v17-v21-raw-inventory.md#combined-head-evidence-artifacts) emits source-byte and disposable-DB canonical-byte hash manifests from CI unit/API tests, tagged with PR head and tested merge SHA. A combined-head artifact review and authorized production inventory are still separate gates.

The contact form retains name, email, and message typed before hydration, synchronizes them on mount, and sends one client request. The server action remains available without JavaScript; see the [hydration regression spec](./specs/2026-11-11-contact-hydration-readiness.md).

The stacked [CMS U2 site/admin pattern spec](./specs/2026-11-10-cms-u2-site-admin-patterns.md) and [43-route ledger](./audits/2026-11-10-cms-u2-route-pattern-ledger.md) track shared navigation, forms, tables, feedback, loading/error/empty states, 44px target sizes, focus styles and EN/VI light/dark screenshot/a11y reviews. A clean disposable-MySQL run passed all 336 route/theme/viewport captures with no tagged WCAG A/AA or undersized-target findings; eight [privacy-safe reviewed screenshots](./specs/assets/cms-u2/) complement the full local matrices. U2 adds retry to existing admin load errors and icon spacing to status badges while keeping API/database behavior unchanged. [Shared UI](../packages/ui/README.md) documents host-owned controls and table chrome; the EN/VI table shortcut help reflects selection-first archive/delete and active-row fallback.

The [CMS U0 route/control baseline](./audits/2026-11-10-cms-u0-route-control-baseline.md) maps the current public/admin routes, redirect and role boundaries, control ownership, and existing behavior/visual tests before UI standardization. It records uncovered live/visual states separately from executed focused tests; U0 changes no runtime behavior.

After C3, `@parker2808/cms-core` is the pinned `v0.1.0` release tarball under [vendor/cms-core](../vendor/cms-core/README.md); dependency-boundary, theme/tree browser matrices and core unit inventory run in the private `parker2808/cms-core` repository. The [C1 runbook](./specs/2026-11-11-cms-core-extraction-runbook.md) retains the extraction history. The [V17/V21 tracked raw inventory](./specs/2026-11-16-cms-d2-v17-v21-raw-inventory.md) is not a production DB inventory.

### CMS D5 history gate (V07)

The stacked [D5 V07 gate](./specs/2026-11-15-cms-d5-v07-gate.md) verifies recursive duplicate IDs and real-API duplicate/move undo/redo and save/reload. Follow-up tests cover insertion/edit undo-redo, copied-content equality, adapter bounds/history caps, and failed-save retry/rejected-publish preservation; #229 head `b5eeadd6` passed exact-head CI run `43711670856`. The restacked D5 head needs its own CI before integrated evidence is claimed. D2 does not publish tree versions, so V10 version-restore history remains a separate D6 GAP. Duplicate is keyboard-accessible in EN/VI and uses the validated core operation.

The [D5 live-journey spec](./specs/2026-11-15-cms-d5-live-journeys.md#d4-sheet-integration-regression) tracks the shard-5 Properties correction after the study route switched to the real builder host; the EN/VI responsive single-mount and focus gate needs exact-head CI.

### CMS U1 shared controls

The stacked [CMS U1 shared-controls spec](./specs/2026-11-10-cms-u1-shared-controls.md) tracks the shadcn Select/RadioGroup migration, normalized checkbox/switch/menu states, EN/VI field labels, behavior tests, and the comparison against U0. Its review fixes preserve contact fields typed before hydration, keep the optional topic clearable to an empty payload, and test radio Tab/focus without changing selection. SchemaForm's registry coverage runs once per block, making slow editor forms identifiable without raising test timeouts. The existing test-only loading fixture serves a radio variant only with `R3_E2E_STATES=1` and otherwise returns 404. U0 stays the before reference; U1 does not change the API or database.

### CMS U0 pre-change baseline

The [V03/V14 all-20 real-host SSR gate](./specs/2026-11-16-cms-d6-all20-real-host-ssr.md) captures public and version-preview no-JS EN/VI neutral/branded light/dark pages at mobile/tablet/desktop widths, with unwaived axe AA and per-host paired PNGs. This is a draft verification slice, not rollout approval; CI and independent raw-image review are required.

The [route/control baseline](./audits/2026-11-10-cms-u0-route-control-baseline.md) maps public and admin routes, redirects, control owners, and remaining accessibility gaps. On a clean `d0d474b` worktree, the guarded `pnpm check:all --e2e` run passed all nine gates with a disposable MySQL container. The reproducible screenshot test is `apps/web/e2e/u0-capture.spec.ts`: set `U0_CAPTURE_DIR` to a local directory **outside the repo** and `R3_E2E_STATES=1`, then run `env -u DATABASE_URL -u DATABASE_URL_TEST bash scripts/r3-12-e2e-gate.sh u0-capture.spec.ts admin-ia.spec.ts`. It records a JSON manifest and EN/VI, light/dark, 1440/390 screenshots; keep platform-specific pixels out of git (only Linux Chromium pixel baselines belong in the tracked visual snapshots). The manifest and location are documented in the audit. Never point this gate at a persistent database.

The [C1 extraction runbook](./specs/2026-11-11-cms-core-extraction-runbook.md#c1-dry-run-gap-closure--proposed-files-not-applied) now contains standalone tsconfig/ESLint, package scripts, measurement relocation, pack allowlist and proprietary-license **proposals** plus a read-only audit of React/React DOM/Zod peers. The [open-PR stack snapshot](./specs/2026-11-10-cms-stack-integration-plan.md#current-open-pr-merge-snapshot-2026-11-11-0505-ict) pins historical GitHub heads/bases and acceptance SHAs; Parker's later conditional merge approval is recorded in the [merge execution checklist](./specs/2026-11-10-cms-stack-integration-plan.md#merge-execution-checklist-future-authorized-owner-only). These docs do not change the live package.

The [D2 persistence draft](./specs/2026-11-11-cms-d2-persistence-design.md#d1-validation-decisions-blocking-d2-wiring) and [D2–D6 lane briefs](./specs/2026-11-11-cms-builder-d-lane-briefs.md) distinguish autosave-safe structural draft validation from H1/required-content publish validation. They require pre-Zod depth/count/byte bounds, a valid one-column mobile grid and typed HTTP rejection without data loss; the historical D1 #194 findings are tracked in the dated stack snapshot. The [stack plan](./specs/2026-11-10-cms-stack-integration-plan.md#parker-approvals-needed) records Parker's conditional merge approval separately from production DB access, secrets and private repository creation.
The [D5 builder UI spec](./specs/2026-11-11-cms-d5-ui.md) records why its localized status/recovery labels do not display raw English D2 API error messages; future D6 version actions need their own localization review.
The [V13/V05 follow-up](./specs/2026-11-16-cms-d5-v13-v05.md) localizes admin page metadata and field validation without changing API codes, and captures a real persisted D5 editor draft at 768px. V05's same-revision editor→public→preview chain still requires D6 tree publishing; no public-route PASS follows from D5-only captures.

The [CMS core ADR](./specs/2026-11-10-cms-core-adr.md) defines U → B → D → verification → C, the neutral default theme and screenshot-backed design gates. The [D1–D6 builder](./specs/2026-11-10-cms-builder-phase-d-draft.md) and [C1–C3 distribution](./specs/2026-11-10-cms-core-distribution-c-draft.md) handoffs remain draft implementation plans. Parker approved naming or linking the private `@parker2808/cms-core` repository and declaring it as a dependency; see the [narrow public-repo exception](./specs/2026-11-10-agents-private-cms-core-exception.md). Private source and credentials remain excluded from this public repository.

Published CMS tree hosts without an explicit `data-theme` inherit the site root's dark class; a host's explicit theme takes precedence. The [V09/V10 restore gate](./specs/2026-11-15-cms-d6-v09-v10-ui-restore.md) checks public/preview painted content and WCAG AA in both modes; production parity still requires separate evidence.

The [D6 V16 version-action gate](./specs/2026-11-16-cms-d6-v16-version-dialog.md) tests keyboard/ARIA/axe behavior for Publish and the Restore confirmation in EN/VI and light/dark. The modal History sheet and Restore confirmation expose `aria-modal`; Publish currently has no confirmation dialog, and manual screen-reader signoff remains open.

CMS draft handoff update (2026-11-11): B6b #193 `e12774e` exposes the opt-in neutral `@parker2808/cms-core/theme.css` with light/dark `--builder-*` tokens; D1 #194 `5c31773` exposes the typed `./tree` entry (`readTree`, `migrateTree`, `convertLegacySnapshot`) for the D2–D6 draft briefs. The [stack plan](./specs/2026-11-10-cms-stack-integration-plan.md) preserves both manifest/tsup changes; B7 and D1 acceptance remain pending. This docs update neither imports the theme into the live app nor approves the D2 migration.

The [C1 local extraction dry run](./specs/2026-11-11-cms-core-extraction-runbook.md#local-c1-extraction-dry-run-2026-11-11-not-a-release) tested a throwaway history-preserving split of the latest pushed B6 package and an isolated pnpm 10 build, tests, measurement and local tarball consumer. It exposed root tsconfig/ESLint/script dependencies, overbroad pack contents and an empty B6-only engine; the scan found no gitleaks findings but retained author metadata still needs private review. This is **not** permission to create a repo, switch dependencies, publish or deploy.

The [B7 fixture draft](./specs/2026-11-10-cms-core-b7-fixture-draft.md) now requires the **core-owned** B6b neutral theme subpath with light/dark `--builder-*` defaults; lil.p may override tokens only. B5 #190 `71e9ce4` is accepted with strict no-strip snapshot rejections. B6 #191 awaits host-registered portfolio widgets and host-localized EN/VI field labels; B5b #192 still needs its legacy missing-SEO test. B7 is parked at a local prerequisite spec, not a completed app. See the [conditional stack order](./specs/2026-11-10-cms-stack-integration-plan.md) and [D-lane briefs](./specs/2026-11-11-cms-builder-d-lane-briefs.md); no merge or release is authorized.

The [post-D6 verification checklist](./specs/2026-11-10-cms-core-verification-draft.md#post-d6-execution-checklist-future-authorized-threads-only) reserves serialized DB/E2E/visual evidence for a later authorized owner; the D6 manifest must pin the candidate SHA, CI, exact commands, screenshots and V01–V22 sign-off. B6 #191 is accepted at `9e356db`, B5b #192 at `1645a11`; B7 resumed and D1 started early but neither is accepted, while B6b's neutral core theme remains pending. The [draft stack plan](./specs/2026-11-10-cms-stack-integration-plan.md) records these gates and B5b review follow-ups. Neither this draft nor the checklist authorizes a merge or test run.

The [D2 persistence design for Parker's review](./specs/2026-11-11-cms-d2-persistence-design.md) proposes nullable `Page.draftTree` and an atomic draft revision, with no backfill; it specifies legacy-compatible snapshot dispatch, server validation, conflict handling and transaction/rollback boundaries. **DRAFT:** no schema or migration has been changed, and no DDL, builder publication or production action is authorized by this document.

The [CMS core ADR](./specs/2026-11-10-cms-core-adr.md) maps current portfolio blocks and routes to a reusable package boundary. It orders route-complete shadcn/ui standardization (U), in-repo `@parker2808/cms-core` extraction (B), an accessible visual page builder (D), product verification, then private distribution (C). Draft-ahead handoffs cover the parallel [B5 pure engine/ports](./specs/2026-11-10-cms-core-b5-engine-draft.md) and [B6 React extraction](./specs/2026-11-10-cms-core-b6-react-draft.md) after B4, the [B7 standalone neutral fixture](./specs/2026-11-10-cms-core-b7-fixture-draft.md), [D1–D6 builder](./specs/2026-11-10-cms-builder-phase-d-draft.md), [full verification and design-review matrix](./specs/2026-11-10-cms-core-verification-draft.md), and [C1–C3 distribution](./specs/2026-11-10-cms-core-distribution-c-draft.md). The verification matrix includes a path audit against B1–B3; the B5/B6 handoffs now use B4's pushed `./contracts` exports, its still-empty `./engine`/`./react` entries and actual bundle measurements. The [draft stack integration plan](./specs/2026-11-10-cms-stack-integration-plan.md) records merge order, stacked-base retargeting, observed conflicts (including B4's CI workflow overlap with U2) and post-merge gates; it authorizes no merge or release. These drafts remain pending their ADR gates. The core includes a polished default light/dark theme; lil.p supplies orange/green token overrides. Coordinator design review requires screenshots and findings/fixes for core components and assembled pages, not just working drag/drop. These docs do not implement, switch dependencies, create a private repository, migrate, or deploy. The [current changelog](../PROJECT_CONTEXT.md#9-changelog) records the planning change.

The [B5 API handoff](./specs/2026-11-10-cms-core-b5-engine-draft.md#api-module-and-production-packaging-decision-read-only-audit) records the API's CommonJS/Nest build decision: accepted B4 `8c448ea` exposes `./engine.require`; B5 `acfb18c` adds pure engine exports, while #189 `2de602e` supplies the direct API dependency and Docker/CJS packaging smoke. The [B7 fixture](./specs/2026-11-10-cms-core-b7-fixture-draft.md) now pins B5 `acfb18c` legacy `./engine` policies and B6 #191 `7e3b317` callback-based `renderBlocks` from `./react/server` plus client `./react` form/schema/metadata helpers; neutral style and B7 app outputs remain pending. The [draft D1–D6 lane briefs](./specs/2026-11-11-cms-builder-d-lane-briefs.md) reserve disjoint files, acceptance evidence and serialized E2E/DB gates for up to four implementation threads **after B7**. The [draft extraction runbook](./specs/2026-11-11-cms-core-extraction-runbook.md) compares history-preserving filtered extraction, registry/Git/tarball distribution and credential-free rollback, all pending later authorization. The stack plan covers #189, sibling lockfile/export-test integration and B4–U2 CI resolution. These are design checks, not a deployed change.

The B5 #190 review blocks landing until future-version and unknown block fields cannot be silently stripped. Its follow-on B5b Nest wiring must preserve the legacy read path for older snapshots missing SEO fields. The [B7 fixture draft](./specs/2026-11-10-cms-core-b7-fixture-draft.md), [verification matrix](./specs/2026-11-10-cms-core-verification-draft.md) and [D-lane briefs](./specs/2026-11-11-cms-builder-d-lane-briefs.md) now require typed rejection or lossless preservation of those fixtures, never a successful lossy read. B5b remains in progress; this documentation does not claim either fix is complete.

The [bottom-stack readiness review](./specs/2026-11-10-cms-stack-integration-plan.md#bottom-stack-readiness-at-main-d0d474b-2026-11-10) records the current heads, CI, main mergeability and first-merge sequence for #171/#172/#175/#176/#173/#174. #173's localized labels are already in U1; #174's duplicate guard must survive B2/B4; #184 now has stacked-base context-check proof. This is a docs-only review, not merge authorization.

The [reconciled Phase D draft](./specs/2026-11-10-cms-builder-phase-d-draft.md) uses U3's approved **static** design reference (#178) and B4's actual generic contracts (#185). Tree slots, responsive properties, server rendering and D4/D5 interactions are future work: B4's registry does not implement them, and U3's sample does not save or publish. D1 still waits for B7 and phase authorization; no builder behavior or migration is shipped by these docs.

Portfolio monorepo: Next.js public site + admin (`apps/web`), NestJS API (`apps/api`), design system (`packages/ui`), and shared zod contracts (`packages/contracts`).

The [pre-D2 Stage A page-write freeze](./specs/2026-11-15-cms-pre-d2-write-freeze.md)
is a separate, production-default API guard; it does not ship D2 storage or
authorize a deploy. Release owners must verify every old writer has drained
before the later D2 migration, and keep the freeze until D2-aware unfreeze.
The API test boots the production `AppModule` with stubbed services to catch a
missing middleware registration. Its cold module bootstrap is a separate setup
step; the 503 HTTP assertion retains the normal per-test timeout. This is not
proof of live Render drain.

The Round 3 integration branch contains the verified PR #169 head and all eleven earlier Round 3 branch tips. It is a review PR to `main`; the stacked PRs remain open. See the [integration handoff](./specs/2026-11-03-r3-stack-integration.md) and [Round 3 audit](./specs/2026-11-03-r3-12-real-flow-audit.md) for scope and checks.

Layout and naming: [STRUCTURE.md](../STRUCTURE.md). Build plan: [docs/PLAN.md](./PLAN.md).

The [D5 draft](./specs/2026-11-11-cms-d5-properties-history-autosave.md) specifies responsive properties, undo/redo and conflict-safe revision autosave against the pending D4 callback and D2 API. The [D6 evidence manifest template](./specs/2026-11-11-cms-d6-evidence-manifest-template.md) keeps the mouse/keyboard journey, EN/VI visual matrix, accessibility, SSR parity, goldens and bundle gates explicitly blocked until a later authorized run. Neither document authorizes DDL, implementation or merge.

The [D2 persistence checklist](./specs/2026-11-11-cms-d2-persistence-design.md#d2-implementation-checklist-handoff-no-migration-authored-here) pins additive schema, Nest revision-checked API, proposed thin web boundary and disposable-MySQL-only migration evidence. The [stack merge execution checklist](./specs/2026-11-10-cms-stack-integration-plan.md#merge-execution-checklist-future-authorized-owner-only) requires individual approval and green checks on each final head; D2's migration merges only after full candidate verification because a `main` deploy runs migrations. Neither document authorizes a merge or deployment.

The [C1 extraction readiness refresh](./specs/2026-11-11-cms-core-extraction-runbook.md#c1-readiness-refresh-at-d-base-3bbd1b2-2026-11-11-local-only) isolates the D-base package in a disposable local copy: standalone unit/build/types/lint and tarball exports pass after package-local config and measurement adjustments. The pack excludes host assets; the root `.` export is absent and its need remains undecided. Final D2–D6 history, browser theme and hosted distribution remain unverified. Parker approved a future private, `UNLICENSED` repository only after verification and merges; none has been created.

The later #208 C1 tarball rehearsal checks the neutral fixture's client/server directives against the installed `./react` export, so the same assertions work for workspace and packed consumers. This is not final-main extraction or hosted-distribution approval.

### Custom page creation API

Duplicating a page block respects the block type's `maxPerPage` limit, just like adding a new block. When the limit is reached, `POST /api/admin/pages/:key/blocks/:id/duplicate` returns `409 BLOCK_LIMIT` and leaves the page unchanged. See the [duplicate-limit spec](./specs/2026-11-10-pages-duplicate-limit.md) and the [current changelog](../PROJECT_CONTEXT.md#9-changelog).

Admins can create a draft with `POST /api/admin/pages`. The JSON body requires `title` (1–120 characters after trimming), `key` (a lowercase, one-segment slug of 1–64 characters), `locale` (`en` or `vi`), and `template` (`starter` or `empty`). A successful request returns `201` with the editable admin page; `GET /api/admin/pages/:key` reads it back. Built-in page keys and public route names are reserved, and a taken key returns `409` with `PAGE_KEY_TAKEN`.

In the admin, open `/admin/pages` and use **Add page** in the header or empty state. The dialog suggests an editable slug from the title, validates each field, and keeps the form open if creation fails. After a successful create it opens the new editor. The Pages editor back link returns to the index. See the [R3-04 UI spec](./specs/2026-11-03-r3-04-page-create-ui.md).

`starter` adds a localized page heading and blank prose; `empty` starts without blocks. Both stay drafts until published. Custom pages need a visible first H1 and substantive visible prose in the page locale before publishing; missing prose returns `PAGE_BODY_REQUIRED` on the `body` field. Published custom pages render at `/en/{key}` and `/vi/{key}`, appear in the sitemap, and use the same CMS block rendering and cache invalidation as built-in pages. Drafts stay private but are available through authorized preview and saved versions. See the [R3-02](./specs/2026-11-03-r3-02-page-create-api.md) and [R3-03](./specs/2026-11-03-r3-03-custom-public-pages.md) specs for coverage.

A published custom page with only a Vietnamese SEO title serves that title and `lang: vi` in both language routes and saved-version previews, matching its draft preview; built-in and bilingual page fallback stays unchanged. See the [locale SEO spec](./specs/2026-11-10-custom-page-locale-seo.md).

The [CMS B1 golden HTTP suite](./specs/2026-11-10-cms-b1-golden-http.md) freezes API status/shape/error and role/EN–VI behavior across pages, blocks, versions, preview, custom pages, site settings, media and auth using a clean disposable MySQL seed. It checks EN/VI published preview/public block parity, observable draft restore/discard against the version snapshot, unchanged public content, and the missing-version 404. Its VI-only custom SEO baseline now expects the corrected fallback; other golden contracts remain unchanged. B1 changes no production API; the later B2 sequencing amendment below supersedes B1's original gate for backend B2–B5 only. Run it with `pnpm --filter @portfolio/api exec vitest run --config vitest.e2e.config.ts test/cms-golden.e2e-spec.ts` only against disposable MySQL.

[CMS B2 page allowance](./specs/2026-11-10-cms-b2-page-allowance.md) reads built-in page keys and the explicit custom-page flag from each block definition in one shared predicate for Nest validation and the EN/VI admin Add Block dialog. Only page-header, prose and cta-band allow custom pages; existing HTTP contracts and errors remain unchanged. Per Parker's 2026-11-10 sequencing amendment, backend B2–B5 may proceed alongside U. U2/U3 are accepted on separate unmerged branches; React extraction B6 follows B4 approval and builder D follows B7. B4 now provides `createRegistry` with duplicate-type rejection.

[CMS B3 package scaffold](./specs/2026-11-10-cms-b3-package-skeleton.md), accepted at `814afcf`, added independently built `./contracts`, `./engine`, and `./react` exports with coordinator-approved browser budgets (combined contracts+engine ≤60 KiB gzip; React ≤35 KiB gzip). Those gates now live with the private package release; lil.p consumes the pinned tarball in `vendor/cms-core/`. There is no `/help` route; admin table help lives in the Shortcuts dialog.

[CMS B4 contracts and registry](./specs/2026-11-10-cms-b4-contracts-registry.md) moves generic locale/page/block/snapshot contracts, `defineBlock`, duplicate-rejecting `createRegistry` and page allowance into `./contracts`, with all 20 definitions and their copy still [host-owned](../packages/contracts/README.md). Every core subpath supports ESM and CJS; React 19, React DOM 19 and Zod 4 remain declared, externalized peers. Browser gzip measures 864 bytes contracts+engine against 60 KiB and 34 bytes React against 35 KiB. Existing API contracts, locale behavior and the admin table Shortcuts dialog stay unchanged; B6 follows B4 approval, D follows B7.

[CMS B6 React extraction](./specs/2026-11-11-cms-core-b6-react.md) adds a server-safe `./react/server` subpath for public block dispatch and a separate client-marked `./react` subpath for schema fields and host-supplied widget controls. The web adapter retains its 20 portfolio components, section wrappers, error boundaries, TanStack form, EN/VI copy and theme styling. It registers portfolio widget mappings and provides required translated field labels; core has neither portfolio widget names nor an English label fallback. The public renderer does not import the inspector or widget code; no builder, storage, API contract or page content changes in B6. Both React entry sizes share the original 35 KiB gzip cap. The web Docker build copies the core manifest before frozen install and builds the contracts dependency closure before Next.
[CMS D1 versioned tree](./specs/2026-11-11-cms-d1-versioned-tree.md) adds a pure `./tree` ESM/CJS/types subpath for bounded, strictly validated page→section→row/grid/column→component documents. `readTree` accepts structurally valid incomplete drafts, including empty pages; `validateTreeForPublish` requires exactly one H1 at each breakpoint even on otherwise empty pages, plus registered required content before publishing. It exports v0→v1 migration, breakpoint prop resolution, starter schemas and an opt-in lossless legacy snapshot converter. D1 changes no API, page data, migrations, EN/VI UI or B1 goldens; its bundle counts toward the unchanged 60 KiB contracts+engine+tree cap.

[CMS B6b neutral theme](./specs/2026-11-11-cms-b6b-core-theme.md) adds opt-in `@parker2808/cms-core/theme.css`: scoped light/dark tokens and reusable surface/control states, including success/warning/danger/info feedback borders, with token-only host overrides. The required Chromium gate checks 224 computed WCAG AA pairs at desktop/mobile widths in both themes; it fails if Chromium is unavailable. The portfolio does not import this CSS, so existing visuals, API and B1 goldens remain unchanged. CSS gzip is measured separately from JS budgets.

The [V19 public-bundle guard](./specs/2026-11-15-cms-public-bundle-guard.md) checks production public-route chunk manifests, including the published-tree catch-all, for builder/editor bytes and caps their unique JS chunks at 100 KiB gzip in the CI build job. Its exact-head route/chunk graph and published-tree gzip total are attached as a CI artifact; the unrelated browser-only loading fixture remains excluded.

[CMS B7 neutral fixture](./specs/2026-11-11-cms-core-b7-fixture.md) adds an independent React/Vite consumer in [`examples/cms-core-fixture`](../examples/cms-core-fixture/README.md). It exercises EN/VI public and in-memory editor flows, legacy/unknown snapshots and the core-owned light/dark theme with token-only host overrides. Its Playwright route/contrast and visual matrix runs under the shared E2E lock; it does not save to production or alter the portfolio API, UI or B1 goldens.
[D integration base](./specs/2026-11-11-cms-d-integration-base.md) records the reviewed B7 fixture and opt-in D1 tree together for downstream D work. It changes no production API, page data or B1 golden contract.

On the combined B5/B6 tree, both the API engine and web React adapters consume their own direct CMS-core dependencies. The merged ESM/CJS bundle gate measures 2,433/61,440 B for contracts+engine and 1,621/35,840 B for the two React entries; the B1 golden HTTP contracts are unchanged.
[CMS B5 pure engine](./specs/2026-11-11-cms-b5-pure-engine.md), accepted at `71e9ce4`, introduced host-injected page policy, stable block ordering, strict snapshot/version checks and typed host ports in `./engine`. The [B5 snapshot review](./specs/2026-11-11-cms-b5-snapshot-review.md) rejects unsupported root versions and unknown fields before Zod can strip them; older/current block versions remain readable. B5 alone left the Nest adapter unwired pending a direct API dependency. [B5b Nest wiring](./specs/2026-11-11-cms-b5b-nest-engine-wiring.md) integrates those helpers through host-owned exception and snapshot adapters after the accepted #189 packaging prerequisite, retaining legacy missing-SEO compatibility for preview and restore. The restacked core measures 2,433/61,440 B gzip contracts+engine and 34/35,840 B React. Existing API/EN–VI HTTP behavior and B1 goldens remain unchanged; unsafe restore refuses to delete blocks. B6 owns React separately and D waits for B7.

B5b's restore reader fills **absent** legacy SEO keys but rejects an explicitly present `seo: null` as `400 INVALID_BLOCKS` before deleting blocks or writing audit. The published historical read/EN–VI preview path remains unchanged; see the P2 follow-up in the [B5b spec](./specs/2026-11-11-cms-b5b-nest-engine-wiring.md).

The B5b integration retains #189's production API dependency and Docker CJS
smoke, adding compiled page-adapter assertions without changing HTTP contracts.
[CMS D2 persistence](./specs/2026-11-11-cms-d2-persistence.md) adds nullable `Page.draftTree` storage and decimal-string `draftTreeRevision` CAS for eligible custom-page builder drafts. Authenticated admin draft read/activate/save and revision-aware tree restore reject unknown data instead of stripping it. Legacy pages and public block-list routes retain their existing responses; tree publication remains server-disabled until D3 public SSR parity. The migration and API tests run on disposable local MySQL only; this draft is not permission to deploy database DDL.

D2's legacy restore now takes a revision-and-mode compare-and-swap lock before touching block rows; builder restore rejects snapshots with unparsable blocks, while missing SEO keys remain compatible. Unversioned preview of an active tree draft returns a typed 409 until D3 renders it; concurrent-writer regressions run against disposable MySQL.

[CMS D3 shared SSR renderer](./specs/2026-11-11-cms-d3-shared-ssr-renderer.md) adds an opt-in, server-only tree renderer to `@parker2808/cms-core/react/server`; breakpoint-specific row spans and single semantic headings are covered by a required browser matrix. Host rendering failures have a separate typed result from invalid media content. Legacy lil.p routes remain the default until D2 provides authorized tree snapshot dispatch and publish gating; route parity remains unverified.

Core owns semantic headings in D3: a host `components.heading` override fails with a typed result instead of emitting duplicate responsive H1s.

[CMS D6 guarded route integration](./specs/2026-11-11-cms-d6-route-parity.md) combines D2 and D3: `CMS_TREE_ROUTES=1` enables strict tree snapshot JSON on authenticated preview and public routes, rendered by the same server-only D3 renderer in Next. Opt-in publish uses a version-checked host transaction; the disposable-MySQL API/browser journey covers EN/VI save, publish, preview/public SSR, restore and republish. The V02 browser gate separately tests keyboard-only EN/VI edit, reorder, publish and reload against the saved version and public tree; spoken screen-reader audio remains a manual check. Legacy routes remain unchanged; D5 client autosave and dirty-reload acceptance remain separate gates. The required CI build step checks zero builder/editor bytes in public chunks. The stacked #201 contact hydration fix preserves pre-mount input. This stacked D6 PR must not merge before D2 #199's final gate.

[D5 pure tree logic](./specs/2026-11-11-cms-d5-core-logic.md) adds explicit-registry atomic edits, responsive overrides, bounded history and CAS autosave to `./tree` without shipping its editor UI. D6's release-gate extension checks all 20 host schemas and EN/VI SSR parity using test-local host render mappings; its follow-up injects the host-owned registry into live API draft/publish/snapshot validation and Next SSR with an all-20 browser parity gate. Dirty-reload UI remains blocked. #202 now carries #200 and must wait for both #199 and #200 approvals.

The all-20 D6 live route gate passes on disposable MySQL in both locales; the complete locked `check:all --e2e` passes 13/13 after one unrelated admin-scroll exact-pixel variance on the first run. D4/D5 editor integration and reload safety still require their own release evidence.

The [V09/V10 restored-version browser gate](./specs/2026-11-15-cms-d6-v09-v10-ui-restore.md) adds paired EN/VI light/dark mobile/tablet/desktop public and version-preview captures, content axe results and a keyboard-operated, localized 409/no-write confirmation. CI and independent review must pass before crediting these specific restore tuples; this does not prove the all-20 restore matrix or production parity.

The [partial D6 live-route manifest](./specs/2026-11-14-cms-d6-live-route-evidence.md) separates verified route behavior from blocked editor, visual and migration release gates.

The D6 all-20 browser spec runs last on an existing web E2E shard; adding it does not reshuffle earlier tests or contaminate visual baselines with newly published test pages. A throwaway D4+D5+D6 scratch merge passes non-browser checks (8/8), the all-20 live route case (1/1) and focused editor autosave/reload, navigation-failure guard and restore cases (3/3) on disposable MySQL. Full J01–J09, all-20 editor interaction, visual/a11y and migration release gates remain blocked in the D6 evidence manifest.

[API image CMS-core prerequisite](./specs/2026-11-11-api-docker-cms-core.md): the [API Dockerfile](../apps/api/Dockerfile) installs the core workspace manifest, builds core before contracts/API and checks its CommonJS exports against the pruned production layout. The API declares a direct runtime dependency for B5; Render rebuilds the API image on core source changes. No database or deployment changes are part of this integration.

[D4 canvas and D5 host](./specs/2026-11-11-cms-d5-ui.md) provide an admin-only, `R3_E2E_STATES=1` gated `/admin/builder/[key]` route with slot-validated drag/keyboard composition, Layers and mobile/tablet sheets. The single D5 host mounts typed Properties once in the desktop inspector or compact sheet (≤1100px), edits base/tablet/mobile overrides, and owns atomic undo/redo and draft status. Eligible custom pages can explicitly activate D2 revision-checked tree drafts and autosave; a built-in key stays local-only. Conflict/offline recovery keeps local edits until explicit retry/export/reload. **Tree publishing stays disabled; the legacy editor and public content are unchanged.** With the flag off the route returns not found. Core CSS supplies the neutral theme; lil.p colors override tokens only.
[U3 static builder study](./specs/2026-11-10-cms-u3-builder-design.md) has separate EN/VI noindex, flag-gated routes without API writes or editor behavior. D3's opt-in `./react/server` renderer validates semantic headings and typed failures before future tree-mode public dispatch; the legacy route is still the default.
[D4 canvas and D5 host](./specs/2026-11-11-cms-d5-ui.md) provide an admin-only, `R3_E2E_STATES=1` gated `/admin/builder/[key]` route with slot-validated drag/keyboard composition, Layers and mobile/tablet sheets. The single D5 host mounts typed Properties once in the desktop inspector or compact sheet (≤1100px); an open sheet closes on transition to desktop width with focus restored. It edits base/tablet/mobile overrides and owns atomic undo/redo and draft status. Eligible custom pages can explicitly activate D2 revision-checked tree drafts and autosave; a built-in key stays local-only. Conflict/offline recovery keeps local edits until explicit retry/export/reload. [Automated EN/VI dialog and announcement checks](./specs/2026-11-15-cms-d5-v16-automated-a11y.md) cover keyboard focus boundaries and local draft status, not manual screen-reader signoff. **Tree publishing stays disabled; the legacy editor and public content are unchanged.** With the flag off the route returns not found. Core CSS supplies the neutral theme; lil.p colors override tokens only.
[D5 core logic](./specs/2026-11-11-cms-d5-core-logic.md) adds framework-neutral atomic tree edits, shallow responsive property overrides, bounded undo/redo and revision-checked draft autosave in `./tree`. The separate D5 host adapts D4's validated insert/move/delete/reorder commands into one core history commit and integrates the gated D4 UI with D2 custom-page drafts. Activation preserves edits made while its response is pending; failed remote reads still offer stored recovery without overwriting it. Golden responses and public pages remain unchanged.

[D5 design and accessibility evidence](./specs/2026-11-14-cms-d5-design-evidence.md) records a historical 99-image matrix of EN/VI, light/dark, neutral/lil.p desktop, tablet and mobile captures. The stacked P2 review adds two-row breakpoint labels, empty/invalid-field captures and Playwright report attachments with an exact CI source SHA for fresh review; the checked-in images retain their original source SHA until independently recaptured and reviewed. [Component label follow-up](./specs/2026-11-16-cms-d5-design-labels.md) localizes canvas, Layers and Properties names using existing host metadata. D6 must still verify the complete release journey.
[CMS D2 persistence](./specs/2026-11-11-cms-d2-persistence.md) adds nullable `Page.draftTree` storage and decimal-string `draftTreeRevision` CAS for eligible custom-page builder drafts. Authenticated admin draft read/activate/save and revision-aware tree restore reject unknown data instead of stripping it. Legacy pages and public block-list routes retain their existing responses; tree publication remains server-disabled until D3 public SSR parity. The migration and API tests run on disposable local MySQL only; this draft is not permission to deploy database DDL.

D2's legacy restore now takes a revision-and-mode compare-and-swap lock before touching block rows; builder restore rejects snapshots with unparsable blocks, while missing SEO keys remain compatible. Unversioned preview of an active tree draft returns a typed 409 until D3 renders it; concurrent-writer regressions run against disposable MySQL.
The host passes its component schema registry explicitly. A concurrent restore to legacy mode (`tree: null`) pauses autosave without losing local edits; reloading another builder draft requires explicit discard confirmation. An interrupted save keeps page/user-scoped recovery for explicit restoration after reload; when browser storage rejects recovery, the host warns before leaving and offers local export. The D6 integration gate must exercise all 20 host block definitions.

### Real content seed verification

The [D6 integrated gate plan](./specs/2026-11-15-cms-d6-integrated-gate.md) adds 20 real-API host activation/save/read/publish and bilingual preview/public cycles, plus an editor-origin H1 journey and four CI-sharded editor-origin host journeys (five types each). Each exercises palette insertion, applicable Properties editing, real draft autosave/read, publish and EN/VI preview/public API and SSR parity. Notes/projects browsers have numeric/toggle Properties but no localized fields; every other type exercises EN/VI text. Exact-head CI is required before these become evidence; migration/drain, visual/a11y and release approval remain separate.

The [D6 editor-origin visual matrix](./specs/2026-11-15-cms-d6-editor-visual.md) attaches all 20 builder-origin hosts at EN/VI × light/dark × 390/1440, with screenshot digests and axe findings tied to the exact CI source head. Captures need independent design review; they do not substitute for deployment or full WCAG approval.
The [V05 revision chain](./specs/2026-11-16-cms-d6-v05-revision-chain.md) pairs the focused page-header journey with an all-20 editor-origin draft revision, immutable snapshot, EN/VI light/dark public/version-preview host capture matrix at 390/768/1440. Each host must have viewport-visible nonblank content; the CV uses a disposable bilingual media fixture. Exact-head CI and independent raw-image review, including invalid-property coverage, remain open.

The [D6 published/preview parity matrix](./specs/2026-11-15-cms-d6-parity-matrix.md) pairs all 20 host blocks across EN/VI, light/dark, core/brand and 390/768/1440 with semantic, screenshot and unwaived axe checks. Notes fallback links provide 24px targets, and contact forms must hydrate before capture; exact-head CI and visual review still gate V03/V14 acceptance.

The [D6 J07/V06 no-script gate](./specs/2026-11-16-cms-d6-j07-v06-nojs.md) exercises all 20 published hosts in EN/VI public and authenticated preview with JavaScript disabled at 390/768/1440. It asserts nested text (except the explicitly empty CV), matching host semantics, no horizontal overflow and attaches source-head-linked captures; exact-head CI and independent visual review must pass before J07/V06 signoff.

The [R3-11 spec](./specs/2026-11-03-r3-11-real-content-seed.md) requires private source evidence for every factual claim and project cover. Keep source paths, source text, and contact details out of git and logs. The staged migration check is `env -u DATABASE_URL bash apps/api/prisma/seed/migration-gate.sh`; it creates a random, tmpfs-only MySQL container, compares the five built-in page rows across the old and current migrations, checks page constraints and Prisma schema drift, then removes the container. It refuses to run when `DATABASE_URL` is already set.

The `real` seed profile requires `LILP_PRIVATE_SOURCE_PATH` at runtime. It validates nine owner project records, adds one verified public repository project, and publishes exactly ten projects. Run it only on a newly created disposable local database for verification; the guarded migration gate runs it twice and confirms no duplicate or changed rows. Ten repo covers are mapped by project slug: one public README screenshot and nine clearly illustrative covers. A CMS media cover takes priority when present.

### Round 3 integrated audit

The [R3-12 spec](./specs/2026-11-03-r3-12-real-flow-audit.md) covers the integrated page-creation, public-route and seed stack. Run `env -u DATABASE_URL -u DATABASE_URL_TEST bash scripts/r3-12-e2e-gate.sh` for the full `pnpm check:all --e2e` suite on a random no-volume local MySQL container. Set `API_PORT` and `WEB_PORT` when the default local ports are occupied; the gate builds and tests against those ports and keeps the browser on `localhost` for draft cookies. Set `R3_VISUAL_UPDATE=1` to refresh Linux Chromium screenshots through the same disposable database gate. For the staged schema-only migration check, run `env -u DATABASE_URL LILP_MIGRATION_ONLY=1 bash apps/api/prisma/seed/migration-gate.sh`; it still checks five old rows, constraints and Prisma drift, then destroys the container. `python3 scripts/audit-r3-captures.py` validates Desktop screenshot manifests and their PNGs; `--finalize` writes consolidated manifests and archives unreferenced PNGs outside the capture folders.

The PR #169 CI repair passes all nine local `check:all --e2e` gates on disposable MySQL, 17 focused browser tests, and 14 Linux visual tests. Set `R3_E2E_STATES=1` for the focused `public-details-states.spec.ts` run to refresh controlled loading and error captures. The final manifests contain 264 public and 608 admin route/state tuples, with no missing, stale or orphan PNGs.

### CMS U0 pre-change baseline

The [route/control baseline](./audits/2026-11-10-cms-u0-route-control-baseline.md) maps public and admin routes, redirects, control owners, and remaining accessibility gaps. On a clean `d0d474b` worktree, the guarded `pnpm check:all --e2e` run passed all nine gates with a disposable MySQL container. The reproducible screenshot test is `apps/web/e2e/u0-capture.spec.ts`: set `U0_CAPTURE_DIR` to a local directory **outside the repo** and `R3_E2E_STATES=1`, then run `env -u DATABASE_URL -u DATABASE_URL_TEST bash scripts/r3-12-e2e-gate.sh u0-capture.spec.ts admin-ia.spec.ts`. It records a JSON manifest and EN/VI, light/dark, 1440/390 screenshots; keep platform-specific pixels out of git (only Linux Chromium pixel baselines belong in the tracked visual snapshots). The manifest and location are documented in the audit. Never point this gate at a persistent database.

For tracked visual snapshots, use a fresh disposable demo seed: the visual spec checks canonical About/Notes records before capture, so screenshots taken after other E2E specs create posts or education must not become baselines. The U1 spec records why its four accidental About/Notes snapshots were restored to U0 and how to verify them with Linux Chromium.
