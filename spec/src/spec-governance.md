# Specification Governance

Catalog acceptance verifies the size and digest of each staged logo variant against its image reference.

When skill packaging changes metadata synchronization, update the release runtime binding and verify both the npm tarball and the signed archive.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json` (devDependencies) | `@lapis-notes/api` | `^0.6.14` | `0.6.14` |
| `package.json` (devDependencies) | `@lapis-notes/file-explorer` | `^0.2.8` | `0.2.8` |
| `package.json` (devDependencies) | `@lapis-notes/language-service` | `^0.1.6` | `0.1.6` |
| `package.json` (devDependencies) | `@lapis-notes/ui` | `^0.2.8` | `0.2.8` |
| `package.json` (devDependencies) | `@lapis-notes/workspace` | `^0.4.10` | `0.4.10` |
| `package.json` (devDependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `package.json` (devDependencies) | `@lapismd/mira` | `~0.2.0` | `0.2.0` |
| `package.json` (devDependencies) | `@lapismd/mira-editor` | `~0.0.5` | `0.0.5` |
| `package.json` (devDependencies) | `@lapismd/mira-plugin-ai` | `~0.0.4` | `0.0.4` |
| `package.json` (devDependencies) | `@lapismd/mira-plugin-mermaid` | `~0.0.5` | `0.0.5` |
| `package.json` (devDependencies) | `@lapismd/spec-validator` | `^0.2.1` | `0.2.1` |
| `package.json` (devDependencies) | `@lapismd/storybook-addon-visual-delta` | `0.1.5` | `0.1.5` |
| `packages/bases/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `packages/bases/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/bookmarks/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `packages/bookmarks/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/canvas/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `packages/canvas/package.json` (dependencies) | `@lapismd/mira` | `~0.2.0` | `0.2.0` |
| `packages/canvas/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.4 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/csv/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `packages/csv/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/csv/package.json` (peerDependencies) | `@lapis-notes/ui` | `^0.1.4 \|\| ^0.2.0` | Peer support |
| `packages/docx/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/graph/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `packages/graph/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/history/package.json` (dependencies) | `@lapismd/design-core` | `^0.7.4 \|\| ^0.9.0 \|\| ^0.10.0 \|\| ^0.12.0 \|\| ^0.13.0` | `0.13.8` |
| `packages/history/package.json` (devDependencies) | `@lapismd/jj-history` | `0.1.0` | `0.1.0` |
| `packages/history/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/history/package.json` (peerDependencies) | `@lapismd/jj-history` | `^0.1.0` | Peer support |
| `packages/markdown-lint/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/markdown-lint/package.json` (peerDependencies) | `@lapis-notes/language-service` | `^0.1.2` | Peer support |
| `packages/markdown/package.json` (dependencies) | `@lapismd/design-core` | `^0.7.4 \|\| ^0.8.0 \|\| ^0.9.0 \|\| ^0.10.0 \|\| ^0.12.0 \|\| ^0.13.0` | `0.13.8` |
| `packages/markdown/package.json` (dependencies) | `@lapismd/mira` | `~0.2.0` | `0.2.0` |
| `packages/markdown/package.json` (dependencies) | `@lapismd/mira-editor` | `~0.0.5` | `0.0.5` |
| `packages/markdown/package.json` (dependencies) | `@lapismd/mira-plugin-ai` | `~0.0.4` | `0.0.4` |
| `packages/markdown/package.json` (dependencies) | `@lapismd/mira-plugin-mermaid` | `~0.0.5` | `0.0.5` |
| `packages/markdown/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/markdown/package.json` (peerDependencies) | `@lapis-notes/ui` | `^0.1.4 \|\| ^0.2.0` | Peer support |
| `packages/pdf/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/search/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `packages/search/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/slides/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/source-editor/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `packages/source-editor/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/spellcheck/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/transcripts/package.json` (dependencies) | `@lapismd/design-core` | `^0.13.8` | `0.13.8` |
| `packages/transcripts/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |
| `packages/wordcount/package.json` (peerDependencies) | `@lapis-notes/api` | `^0.2.0 \|\| ^0.4.0 \|\| ^0.6.0` | Peer support |

Manifest, peer and integrity facts SHA256: `65765116c3a38c447819c9726803ec1b25cf615b635cac68c2cdf4fb1d04187b`.

<!-- dependency-intake:framework-registry:end -->

## Bounded first-party workspace intake

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                     |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LP-SPEC-062 | First-party dependency intake MUST retain the reviewed active-manifest/registry-owner map, independently verify compatible patch facts and lock/manifest/canonical closure in ordinary checks outside bot exemptions, and reject unsupported migrations, stale policy, same-version integrity mutation, unrelated source changes and unapproved release intent. |
| LP-SPEC-063 | Normal and canonical checks MUST reject restoration of retired live-Deno Sync review drivers, native command entrypoints, Deno Desktop bridge selection or current package/catalog guidance for the retired host. The parked engine's Node/Deno portability evidence, browser review and future Rust/Tauri contracts MUST remain intact.                        |
| LP-SPEC-064 | An exceptional first-party metadata or edge transition MUST be admitted only by an immutable, one-use source receipt that binds the exact base revision, unchanged policy, before/after manifests and lockfile, canonical document digests and complete changed-path set. Ordinary dependency patches MUST continue to reject such metadata or edge changes.    |
| LP-SPEC-065 | Pull-request dependency intake MUST compare the complete candidate with the immutable `pull_request.base.sha` from the event payload. A VCS-parent fallback MAY be used only outside pull-request event context, and a missing or malformed source revision MUST fail closed.                                                                                   |

The source profile excludes parked Community/Sync and retired shared AI products.
Existing App ownership, public host contracts, audits, signed image reuse,
package/archive/signature qualification and release authority remain binding.
The normal check and aggregate specification lane execute the independent
source check; version preparation executes it before any writer authority.
Protected release qualification MUST retain source ancestry so the same
dependency-intake check can compare the selected source with its parent before
any package publication, release asset, or registry dispatch.
The separate coordinator activation and actual durable settlement/replay remain
required. This source preparation enables no repository writer by itself.

LN-HIST-021 qualification includes passive native status without transfer
scheduling, exact recovery identities, stale/late response fencing and teardown.
Retain the missing-observer and rejected-selection baselines. Failed selection
must reach a transient notice without an unhandled promise. The application
coverage inventory includes the complete native sync shell family; all stories
remain visual-pending and native transport evidence remains separate.

LN-HIST-020 qualification separates pending-target progress, safe recovery reads and late-disposal fencing from live native publication. Preserve exact before/after failures, original mutation errors and single-execution assertions. Source/controller and catalog passes cannot qualify host credential or network acceptance.

Story composition inventory follows the current Jujutsu working-copy file list,
including new stories in non-colocated workspaces. Git-only checkouts retain
their Git inventory. A failed Jujutsu inventory MUST fail the check instead of
silently selecting a stale Git index. This preserves LP-SPEC-054 classification
and production-shell checks for the LN-HIST-020 remote UI review slice.

The Hono override floor is 4.13.16. Root and parked Sync audits must reject
the 4.13.13/4.13.14 MCP-SDK resolutions and pass after lockfile alignment;
no CVE ignore is added.

Parked Sync's independently audited registry graph includes Hono Node adapter
2.1.6. Source qualification retains its existing private/skipped status and
does not add a vulnerability exception or release authorization.

Design Core 0.12.4 lockfile qualification includes History and Markdown's
compatible union ranges. The exact History source check must reject mixed
0.12.3/0.12.4 settings types before the fix and pass after registry alignment;
normal functional and accessibility gates remain required for dependency PRs.

Canvas contrast qualification measures browser-computed colours in both modes and removes card accessibility exclusions. Source Mira regressions are repaired upstream before registry consumption. Numeric contrast, interaction/axe, packed consumer acceptance and visual review remain distinct evidence (LN-CANVAS-040/041).

LN-CANVAS-048 qualifies navigation separately from geometry edits: camera commands preserve exact stored bytes, respect focused form/editor input and own help focus/protection. Read-only help omits editable-card instructions.

LN-CANVAS-046/047 distinguish pure endpoint retention, keyboard form and follow interactions from native pointer gestures. The static CI lane runs Playwright drag and cancellation cases after building Storybook; synthetic pointer events alone do not qualify these workflows.

Canvas background qualification separates resource-lease lifecycle tests from real protected dialogs, image decoding, persistence and note-embed acceptance (LN-CANVAS-044/045). Stories remain visual-pending.

LN-CANVAS-042 separates pure layout evidence from real selection-toolbar persistence and undo/redo. Imported dimensions remain authoritative except when an explicit equal-size command changes that dimension. Stories stay visual-pending and no baseline is replaced.

Canvas live-embed evidence separates source subscription ownership, public content resolution, bounded recursion and responsive camera behavior. LN-CANVAS-014 stays in progress until shared colour presentation is qualified; lifecycle completion does not approve visual baselines or publication.

Canvas authoring/history distinguishes creation and drop-receiver evidence from real File Explorer drag-source adoption. LN-CANVAS-012 stays in progress until the owning drag source is qualified; LN-CANVAS-032 through LN-CANVAS-035 govern the implemented receiver, history and clipboard surface.

Canvas writer lifecycle LN-CANVAS-011 is source-qualified by LN-CANVAS-024 through LN-CANVAS-031. Pending-buffer, guarded rename and retained teardown tests use real public App/Mira integration. Optional conditional capability and installed native Desktop release limitations remain explicit in the owning chapter.

Canvas conditional-persistence qualification (LN-CANVAS-027/028) is supplemented by the embedded-buffer and rename evidence under LN-CANVAS-029/030/031. Public API peer floors and release intent MUST track the contracts actually consumed; producer tests do not imply native host release acceptance.

Canvas save-queue qualification distinguishes delivered board mutations from pending embedded text buffers and native admission. LN-CANVAS-024/025/026 have focused transition and retry evidence; LN-CANVAS-029/030/031 supply the separate virtual-editor and rename qualification.

The Canvas alignment sequence distinguishes implemented file-safety contracts from planned authoring, history, embed, theme and parity work. Verification MUST retain that distinction and record focused regressions before widening to source, artifact and consumer gates.

Bases embed acceptance covers both rendered content and resource disposal,
then remounts populated views for review. Markdown, Board and Activity entries
remain classified integrations using the real App and public renderer; shared
list-wrapping, toolbar and error regressions retain their owning Bases contract
and full interaction/accessibility gates (LN-BASE-008/011/043, LP-SPEC-054).

<!-- dependency-automation-policy -->

The canonical intake guard correctly rejects a first-party proposal when pnpm
also refreshes an unrelated direct importer. CodeMirror Lint 6.9.8 and
React/React DOM 19.3.1 are therefore qualified in a separate lock-only source
change, leaving the subsequent API, UI, Workspace and Design Core receipt
bounded to its admitted packages and release intent (LP-SPEC-024).

The Core 0.12.3 Bases prerequisite retains explicit source, verified-archive and registry-only evidence for the repeated-embed landmark and ID contract. Its dependency intake updates the mapped distribution and native-boundary chapters; it adds no spec-first exemption and does not authorize a plugin release.

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

Static registry dispatch under LP-SPEC-016 derives its source coordinates from
the verified published archive and resolved tag, including retained assets from
an earlier approved release. Signature, checksum and coordinate rejection tests
qualify that boundary before dispatch; registry verification and human review
remain independent of sender evidence. The installed Deno-free spec-validator
0.2.0 is the current published release; Node 24 qualifies QMD search and doctor.
Release bundling inlines `@lapis-notes/markdown` instead of admitting it as a host module. Plugins declare the editor and renderer host modules that inlined Markdown leaves external.

# Specification Governance

The approved Bases/History release removes their prior versioning hold under LP-SPEC-016. Exact eligibility and explicit-hold regressions qualify the release script; audit, full CI, signed archives, provenance and consumer gates remain required before claiming a release.

The root intake uses verified API 0.2.3 and Workspace 0.3.1 through normal
ranges; the independent Sync root also takes API 0.2.3. Both roots now require
the verified Core 0.7.4 release and explicitly retain the canonical Bits patch.
Source checks, versioned artifacts, actual plugin publication and final consumer
qualification remain separate gates; eligibility alone cannot establish them.

LN-HIST-018 retains separate regressions for explicit native selection,
passive observation, saved-state projection and lost acknowledgement. Its
public package, runtime archive and hosted consumer evidence remain distinct.

The 2026-10-27 editor-chrome slice qualifies LN-MD-127 with focused Source,
Live Preview and dark-mode stories against verified API/Mira archives. Shared
story-host vault-change startup and teardown are included in those targets.
The user explicitly defers full suites and wider consumer acceptance to a
separate stage; the slice record retains exact before/after counts without
claiming repository-wide or release qualification.

The native Markdown editing-intent scenario is classified as a public
FileEmbed component review under LP-SPEC-054/055. Its real App, Mira writer and
labelled shared fixture controls preserve the distinction between source
interaction evidence and later application/native acceptance.

Search settings recovery maps its private configuration observer, plugin/panel
lifecycle and production-shell scenario to LN-SRCH-006/011/016. Evidence retains
the original stale-control failure, strict-check correction and every source and
consumer cohort separately. The mapped chapter updates, new story parity entry,
public package qualification and existing audit/release findings remain explicit;
functional success does not approve visual baselines or publication.

Bases LN-BASE-032 and LN-BASE-033 govern explicit purpose names across the full
filter, grouping, sort, summary and data-driven settings Select surface. Exact
and complete catalog counts, public-archive provenance and the inherited Zod
advisory are recorded in `spec/records/2026-10-25-bases-filter-names.md`.
The advisory requires fresh acceptance for this patch before commit.

Isolated catalog checkouts may select `LAPIS_PLUGINS_BROWSER_TEST_PORT` to
retain a strict browser API listener without occupying another checkout's port.
Invalid ports fail before startup; interaction assertions and shard coverage
remain unchanged under LP-SPEC-053.

LP-SPEC-053 portable Docker workers have no Deno runtime prerequisite. Image
builds reject an unexpected Deno executable; non-Deno tool probes still fail
closed. The parked Sync browser review retains its future contracts, but the
unsupported live-Deno review driver and native command entrypoints stay
retired.

LP-SPEC-053 defaults local portable validation to isolated Docker workers;
hosted CI explicitly uses its provisioned native runtime. The repository-owned
composition plugin enforces LP-SPEC-054 and LP-SPEC-055 beside existing Docs,
App-ownership, public-boundary, accessibility and release checks.

The isolated catalog qualification records the user's 2026-10-25 acceptance of
the released API's existing Zod 3 advisory for this infrastructure change only.
Normal audit-first commands and release qualification remain blocked. The
approved Transcripts Markdown peer/development correction preserves LP-SPEC-011;
temporary source-archive acceptance and the released Design Core teardown
blocker remain explicit in the [qualification record](../records/2026-10-25-catalog-validation.md).

The isolated Desktop shared-screen intake accepts portable Mira compatibility
ranges. Existing audit findings are recorded separately with the user
acceptance in `spec/records/2026-10-23-desktop-mira-compatibility.md`; no release
or audit exemption is granted.

The Search query-settlement repair maps to the Search chapter and verification
record. Source, shared catalog and consumer acceptance remain separate gates;
its pending-query scenario does not waive lifecycle failures or authorize visual
baseline changes.

Shared disposable panel fixtures seed app, types, workspace and bookmark state
under the API's `.lapis` directory. Their explicit configuration path and default
workspace loader must select the same state; expected panel counts, placement
assertions, timeouts and accessibility gates remain unchanged (LP-SPEC-006).
`Assets/map.png` is a complete image, and the fixture vault leases it as a
fetchable resource URL.

Source Editor, Markdown and Graph also accept Design Core 0.5.1 through portable
semver ranges. The 0.4 registry graph remains valid; current-source Desktop
acceptance uses verified 0.5.1 public archives without changing release gates.

Search accepts Design Core 0.4 and 0.5 through portable semver ranges; its
locked 0.4 graph and source/package ownership remain unchanged. Local 0.5
consumer acceptance is recorded in `spec/records/2026-10-19-search-empty-results.md`.

The standalone Bases accessibility patch preserves all normal CI and release
gates. Its workflow story verifies the named property search and visible
controlled list; source IDs remain unique across component instances and typed
view options. Notes acceptance must consume the released package fix rather
than a source alias, patched dependency or suppressed accessibility check.

The Design Core 0.4.0 consumer refresh updates declared npm ranges and both
registry lockfiles. Package and cold catalog checks qualify public exports,
prepared CSS and bundled fonts; existing visual baselines and private Sync
activation remain separate review gates.

The consumer repair retains all visibility, geometry, pointer-hit and axe
assertions. Cold focused stories qualify overlay readiness, tool-summary
selectors and Bases picker accessibility; full suites remain required in CI
under the user's local memory-pressure constraint.

Private Sync sign-in acceptance records its isolated browser review against a
loopback account server separately from Storybook fixtures. A host dependency
compatibility repair keeps the frozen registry graph and startup evidence
explicit; it does not waive normal CI, packaging or publication gates.

Bases query-controls acceptance keeps the results menu visible for axe, covering
its limit label and input. A reproduced contrast failure is fixed in the owning
component; the accessibility threshold and visual baselines are unchanged.

Clean CI catalog acceptance includes the parked Sync package's frozen registry
install, with local hooks bypassed. Its dependency lock does not activate the
package for installation or publication. The parked-plugin workflow regression
covers this setup and its separate dependency audit.

Dependency-graph repair consumes the upstream UI 0.1.3 release before
reconciling compatible API, CodeMirror and Lezer resolutions. Qualification
retains the exact Graph/AI type checks and Bases Editable Cells highlighting
assertion; casts, aliases and relaxed assertions do not qualify the graph.
AI, Bases and History mobile shell stories qualify the published count-bearing
dock label by opening and closing the actual workspace tab chooser.

Registry dependency acceptance bypasses pre-existing local pnpm hooks with
`--ignore-pnpmfile`; the committed lockfile omits the pnpmfile checksum. The
private Sync review record includes its separate registry install command and
the released Design Core floor before controlled header integration.

The registry metadata audit enforces the manifest-owned SHA-256 Gravatar for
`dev@lapis.md` under LP-SPEC-041, including image size and initials fallback.

Lapis Sync maps `packages/sync` to `plugins/sync/index.md`. Its direct package
checks and explicit shared-catalog stories remain separate from installation
and release selection. The retained source inventory records the Apache-2.0
correction in the owning Nostr Sync repository before extraction.

Dependency-image automation follows LP-SPEC-051: one serialized main-only
producer delegates staging, signed input provenance and immutable promotion to
the shared Lapis CI action. Active consumers verify the current context through
one read-only reusable resolver and retain unconditional frozen installs.
Workflow regressions prohibit digest-pin writes and PR creation. Legacy pin
helpers remain for rollback and the excluded deferred release route; superseded
bot review cleanup follows qualified source and consumer acceptance.

The verified shared CI image refresh maps its base pin, dependency-only build
context and generated dependency digest to this chapter and Distribution.
GitHub CLI comes from the upstream image. Skips drifted assets; later ones continue. A main push skips an empty version
pull request and does not publish.

The LP-SPEC-016 version-PR authentication boundary uses the existing scoped
dependency App after the public-package eligibility check. Workflow regression
coverage retains read-only default authority, ephemeral checkout credentials,
the original version command and ordinary CI. Publication approval remains in
the separate release workflow.

The same LP-SPEC-016 boundary consumes source-owned qualification JSON and the
pinned shared Lapis CI guard only when the existing eligibility check is true.
Integration regressions bind current recipe/config hashes and guard-before-App
ordering. Green source CI alone is not portability proof: the historical genuine
Node24/no-Deno whole-recipe receipt and unchanged current runtime closure are
recorded separately, without replacing any functional or publication gate.

Shared Storybook diagnostics now cover formatted Svelte warnings, diagnostic URLs
and Error objects, and retain caught teardown failures for after-story and final
cleanup checks. Dependency-originated diagnostics remain fatal under LP-SPEC-034.

Release version preparation updates each active plugin's mapped chapter and
the shared framework floor catalog. Generated manifests and documentation must
agree with the selected independent Changesets versions; parked packages must
remain excluded.

The final version batch records AI 0.1.5, History 0.1.4 and Markdown 0.1.6 in
their manifests, generated documentation and authentic Changesets changelogs.
The committed lockfile retains the qualified dependency graph and advances AI's
local Markdown development edge through the ^0.2.0 peer. Checks follow the Markdown build. CI owns the complete
verification lanes for this candidate; publication remains separately approved.

Checkpoint repairs require owning API regressions and plugin regressions for
both invalidation and warm reuse. Release intent must name the affected plugin
and retain prerequisite API version qualification. Static publication and the
deferred relay route keep independent gates. Reruns skip published npm versions.

Dependency acceptance now uses published Design Core `0.3.1` and Mira `0.0.3` through portable npm ranges. Source ownership and public contracts remain
unchanged; local overrides for these released packages are retired.
Shared specification tooling resolves `@lapismd/spec-validator@0.2.0` from npm.

Shared UI dependency refreshes advance portable package ranges and the committed
lockfile together without adding checkout-specific package paths.
The Sync Settings layout regression is qualified against released Design Core
0.3.4 rather than a consumer CSS override or local source remap.

## Requirements

| ID          | Requirement                                                                                                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LP-SPEC-001 | `spec/src` MUST remain the canonical specification for this repository and MUST build with mdBook.                                                                                                                              |
| LP-SPEC-002 | Protected package, Storybook, release, validation, and CI changes MUST update an owning canonical chapter and exactly its verification row in the same Jujutsu change, including scheduled Registry-head renewal tooling.       |
| LP-SPEC-003 | Every normative requirement ID MUST be unique and MUST have exactly one verification row with concrete evidence.                                                                                                                |
| LP-SPEC-004 | Plugin behavior and plugin-owned Storybook verification MUST live in this repository. Framework profiles, installation UI, host persistence, Safe Mode, Workspace Trust, and signature policy MUST remain owned by Lapis Notes. |
| LP-SPEC-005 | File Explorer MUST remain framework-owned in `lapis-notes`; this repository MUST NOT publish or specify it as one of the extracted plugins.                                                                                     |
| LP-SPEC-006 | The repository MUST use one root Storybook that discovers package-owned stories and applies one addon, theme, accessibility, visual-validation, and dependency-optimization policy. It MUST NOT create a Storybook per package. |
| LP-SPEC-007 | Tracked agent guidance MUST require explicit or context-owned App access, reject `globalThis.app`, preserve unrelated work, and commit verified slices with Jujutsu.                                                            |

The specification-first map assigns each `packages/<name>` tree to its matching
`spec/src/plugins/<name>` chapter. Markdown panel and story changes additionally
map to the owning Markdown panel chapter. Shared build, release, Storybook,
workflow, and repository files map to [Distribution and releases](distribution.md)
and this chapter. Release-security tests cover the tokenless npm workflow,
approved-release environment, and immutable-version patch rollback policy.
Package-boundary verification also rejects bundled Lapis host packages and
requires every externalized Lapis or approved singleton editor runtime module to resolve through a declared
peer supplied by the consuming application.
CSV's markup editor and search modules are declared peers on that same list.
Shared release tooling MUST scan all emitted JavaScript runtime chunks for
browser bare imports. Only declared Lapis, approved CodeMirror/Lezer and versioned Svelte renderer host modules may remain external;
Compiler-emitted Svelte imports bind the locked renderer ABI through host-owned
import maps. Other non-host imports stay bundled or relative.
Release compiler reproducibility is protected by LP-SPEC-047. The builder reads
the root frozen lockfile and MUST reject installed Svelte drift before writing
plugin output.
Package registry metadata is protected by the same mapped spec-first rule. Each
source file maps to its owning plugin chapter, while shared schema, audit, and
dispatch tooling map to Distribution and this governance chapter.
Shared registry showcase and capture tooling MUST use the root Storybook, fixed
viewports, package-owned source stories, and deterministic comparison without
creating or approving Visual Delta baselines.
The shared panel demo may merge caller configuration into its app seed before
plugins load, and that seed remains a Storybook fixture.
Tracked registry-media guidance and the canonical registry-media chapter MUST
stay aligned on story naming, capture density, authored data, generation
commands, source-specific diagnostic isolation, production-compatible browser
shims, final-state assertions, and baseline policy.
They also stay aligned on required banner and selective distinct Overview
roles, two-theme capture, exact half-area diagonal composition, Word Count
full-shell framing, and the four-output media contract.
The shared Storybook host installs published Mira 0.1.4 so Design Core 0.7.4
and the 0.0.3 editor plugins resolve one Mira line. Deep Mira modules stay in
the Vite prebundle, which converts their CommonJS dependencies before the
preview loads them.
The Transcripts Reading preview is visual-pending under
`Plugins/Transcripts/Panels/Reading`. It MUST show the scrollable sample in
all six governed workspace placements, with slightly larger circular speaker avatars in
distinct colours, a compact theme-surface footer, and one source icon that opens the Markdown editor.
`Plugins/Transcripts/Registry Screenshots` is in the registry-media inventory.
Its shell presets the open note in the workspace seed, so the first frame is
that page.
The PDF viewing preview is visual-pending under `Plugins/PDF/Panels/Viewing`.
It MUST show the seeded PDF in all six governed placements, and Middle (Top
Tabs) MUST also show that PDF inside a note embed. Registry media selection
includes `Plugins/PDF/Registry Screenshots`. Stories stay `visual-pending` and MUST
NOT create Visual Delta baselines.
The Canvas preview is visual-pending under `Plugins/Canvas/Panels`.
It MUST show the legacy feature board in all six governed placements, and Middle
(Top Tabs) MUST also show that canvas inside a note embed. `Plugins/Canvas/Features`
MUST isolate each node kind, a heading section, labeled connectors, and the note
embed. Registry media selection includes `Plugins/Canvas/Registry Screenshots`.
Stories stay `visual-pending` and MUST NOT create Visual Delta baselines.
The CSV table preview is visual-pending under `Plugins/CSV/Panels/Table`.
It MUST show the seeded CSV in all six governed placements, and Middle (Top
Tabs) MUST also show that CSV inside a note embed. Registry media selection
includes `Plugins/CSV/Registry Screenshots`. Stories stay `visual-pending` and MUST
NOT create Visual Delta baselines.
Shared full-shell framing changes MUST preserve the complete 3:2 source capture
and prove both horizontal edges remain in the composed output. Every composed
frame MUST preserve the shared dark right-edge gutter; subject-focused presets
retain their explicitly bounded crop.
Registry platform generation and dedicated Overview-content auditing are
protected by LP-SPEC-032 and LP-SPEC-033. Shared manifest normalization,
release compatibility, package-file, and registry metadata checks map to
Distribution and this governance chapter; each package-owned Overview remains
mapped to its owning plugin chapter.
Worker packaging changes require focused package checks plus a packed consumer
development startup that exercises Vite dependency discovery.
Release builds MUST keep emitted worker and asset URLs relative so a consuming
host can mount each verified plugin beneath its own fingerprinted URL.
Cross-plugin public imports retain runtime peer ownership while a matching
semver development edge makes Turbo build the provider's package exports before
a clean consumer check.
Shared real-App Storybook helpers retain a bounded readiness wait so concurrent
catalog startup does not turn healthy plugin initialization into a timing-only
failure while real boot errors still fail closed.
The shared catalog entry for OpenCode harness selection maps to the owning AI
plugin requirement and its browser interaction evidence.
Shared Storybook test setup also fails closed on Svelte `derived_inert`
diagnostics. The classifier is deliberately narrow so unrelated warnings keep
their existing behavior while destroyed-effect reads cannot leave an
interaction run falsely green.
Until the affected Bits UI releases provide equivalent lifecycle cleanup, the
root dependency graph applies reviewed pnpm patches to every resolved version.
Release verification inventories the versions actually resolved in the frozen
lockfile and checks their patch mappings, hashes, Link Preview selection-timer
cleanup and the Slider destroyed-state document-handler guards, so a dependency
refresh cannot silently restore destroyed-effect reads.
Older versions also require Scroll Area resize-timer cancellation; 2.19.5 uses
the upstream synchronous resize path. The renderer attaches pointer listeners
one microtask late, so a Slider destroyed in the same tick it mounted leaks its
document listeners past effect teardown; the tracked 2.19.5 patch keeps every
leaked document pointer handler inert once its owning effect is destroyed
(LP-SPEC-058). The user approved the scoped 2.19.5
lifecycle-patch exception while an upstream fixed release remains unavailable.
The October 31 authorization extends this to the composed registry 2.20.2
patch, retaining those lifecycle repairs and adding the same-container
FocusScope guard from owner commit 692fbdf5 (upstream Bits UI #2264). Keep one
explicit root mapping for each resolved version and verify its frozen hash.
Consumers must register their own patch; package-local pnpm settings do not
propagate through npm. Remove hunks only after released upstream equivalence
and fresh unpatched lifecycle/focus qualification, retaining fatal diagnostics.
Mira 0.0.4 supplies pending-overlay registration and focus teardown through its
published Bits UI 2.19.5 dependency. The consumer floor and frozen lockfile must
retain that provider; unused older patch declarations are retired without
altering the fatal diagnostic guard or the resolved-version patch inventory.
Shared catalog font readiness must request actual font faces within a fixed
timeout and retain download, missing-face and token failures. Focused tests
cover late face registration and fallback-only availability; a shared readiness
change requires the complete four-shard interaction/accessibility lane.
CI image and remote-cache changes are protected by LP-SPEC-036. The checked-in
image manifest, dependency-only context generator, Dockerfile, publication
workflow, shared-action adapters, retained rollback pin updater, remote-cache
configuration, and their focused tests map to Distribution and this governance
chapter. Local credentials remain in the ignored root `.env`; the tracked
`.env.example` documents names only.
Turbo orchestration, bounded artifact workers, already-built packing, and the
local container runner are protected by LP-SPEC-037. Their shared concurrency
and container helpers require focused scheduling, failure-cancellation,
ordering, cache-forwarding, and secretless-fallback tests before the complete
package and release lanes run.
The CI fan-out and stable aggregation gate are protected by LP-SPEC-038. The
workflow, pinned setup composite, Turbo cache summary reporter, and workflow
source tests map to Distribution and this chapter. The prerequisite checks every declared framework range and AI Controller on npm.
Pull requests changing only non-executable, regular Markdown files beneath
`spec/src/` or `spec/records/` use a specification-only lane. Classification
compares the complete PR diff from its single merge base, with renames disabled
so both sides of moves are checked. Empty, malformed, ambiguous or unavailable
comparisons, executable files, symlinks, other spec files and mixed changes
retain full validation. Pushes, manual runs and reusable release calls retain
full validation. The fast lane uses the pinned toolchain and frozen graph and
runs the existing `pnpm spec:check` (validation, mdBook, and spec-first)
and `pnpm check:app-ownership`, without package builds or publication prerequisites.
Validate requires successful classification and image resolution. It accepts
the fast route only when specification checks succeed and every full lane is
skipped; otherwise every full lane must succeed. Unexpected skips, cancellations
and failures remain blocking; publication variables cannot turn missing
acceptance into a successful aggregate. Executable regressions cover both routes
and their failure states. Community is not a CI prerequisite. Dependency auditing is
protected by LP-SPEC-048: root `check`, `ci:release`, and the quality job run
`pnpm audit` against the committed lockfile, and only recorded
`auditConfig.ignoreCves` entries may suppress recorded unpatched advisories. Functional Storybook and
axe failures remain blocking in their own lane; visual baselines do not become
a deployment gate. The local suite uses eight browser shards. Story files use git ls-files. Sync tests are skipped. Container setup marks
the checked-out workspace as a trusted Git directory before specification
tools inspect tracked files; this trust is scoped to the exact workspace path.
The reusable validation, production-candidate handoff, and downloaded-artifact
reverification boundary are protected by LP-SPEC-039. Publication workflow
tests must prove the protected job consumes the validated candidate without
rebuilding payloads and retains the explicit plugin and replacement inputs.
Release dependency resolution is protected by LP-SPEC-024: the tracked root
lockfile and frozen workflow installs are part of the reviewed release source,
not runner-local state. A plugin-specific runtime dependency must map to the package behavior it
enables and to the bundling rule that keeps it out of the host import allowlist.
Manual publication controls, bounded GitHub-asset replacement, and workflow
runtime and mdBook provisioning are protected by LP-SPEC-025 through
LP-SPEC-027. Their tests
must cover all thirteen boolean inputs, explicit-selection parsing, registry
replacement refusal, npm immutability, and Node 24 action/build configuration.
Both ordinary CI and approved publication provision the pinned mdBook release
before invoking their canonical specification gates.
The approved publication workflow mints its narrowly scoped registry token from
the GitHub App client ID and private key, avoiding the deprecated numeric App ID
input while keeping missing credentials fail closed before publication.
Generated-output cleanup is protected by LP-SPEC-028 and focused filesystem
tests that distinguish full preparation from a single-plugin rebuild.
Changesets owns package changelogs under LP-SPEC-029; documentation sync tests
must prove candidate preparation preserves existing release history.
Oversized Changesets sections use a validated
`releases[version].changelog` override rather than truncation; Canvas 0.3.0
records that override under LP-SPEC-021.
Applying and deleting a consumed Changeset maps the resulting version metadata
to Distribution, this governance chapter, and every selected plugin chapter so
release-only changes cannot bypass the same specification review as behavior.
When a consumer Storybook scenario exposes an extracted-plugin defect, the
behavioral correction and its canonical requirement remain plugin-owned while
the consumer interaction remains valid cross-repository acceptance evidence.
The repository-local Storybook Docs audit enforces the shared full-workspace
framing required by LP-SPEC-044 across every governed plugin family.
The canonical Storybook catalog validator enforces the public Show Code
boundary required by LP-SPEC-045. The repository-local Docs audit additionally
enforces the component identity, explanatory copy, and public Properties
contract required by LP-SPEC-046 because those semantics are repository-owned.

The AI Controller migration covers AI's execution facade, domain tool endpoints and
deferred context preparation. Shared Storybook preview publishes a controller
connection bridge only when a URL and token are configured; default
stories stay Fake. The shared Storybook build uses Community's public
Turso helper in both graphs; full static-build and interaction
acceptance accompanies that configuration change.

Pull-request CI runs four parallel interaction shards. Each quarter is two browser eighths with a 2 GiB shared-memory mount. Files stay sequential inside a browser, and every story and accessibility assertion remains selected.

Deferred publication retains the release and renewal workflows in source.
The workflow regression test MUST verify explicit activation on every job,
including selection, validation and image resolution. The operator state and
resumption requirements are recorded in `RELEASING.md`; disabling publication
does not change package versions, relax release checks, or block independently
published canonical specification sites.

The browser archive producer fixes the production environment constant at build
time. Emitted dependencies must not require a host-installed Node process shim.

Static release qualification consumes API-owned schema/build exports and excludes
the retained deferred Nostr test lane under LP-SPEC-049.

Shared AI source retirement maps to LP-SPEC-061 and retains LP-SPEC-060's
publication tombstone. The old LN-AI requirements are historical provenance,
not current package coverage. Surviving panel families keep their exact plays,
App ownership, shell paint, teardown and interaction/accessibility gates.

History toolbar acceptance checks the actual Desktop shell geometry and a
narrow pane produced through the workspace renderer's sidebar sizing contract.
It verifies centered actions between timestamps and stats, then centered wrapping
below them, and restores the layout after testing. Changed visuals remain
`visual-pending` until human review.

The registry-acceptance fixture maps to Distribution and the static candidate
security gates. Exact frozen source candidates supply signed runtime artifacts
for Web acceptance without replacing committed npm ranges.

Production release retention maps the explicit public candidate file globs and empty-upload gate to Distribution and its verification evidence. Private signing keys remain temporary CI inputs outside the retained release directory.

The private `pnpm dev:sync` review host uses built plugin entrypoints and
released host packages with persistent browser storage. Its loopback-only
control-plane proxy supports connection acceptance without activating Sync
publication, enrollment or content transfer (LN-SYNC-042).

The static catalog build has a bounded 6144 MiB Node heap. The default 4 GiB
heap exhausts while compiling the complete catalog with private Sync enabled;
the build budget does not alter interaction, accessibility or artifact gates.

The catalog validates shared repository-history public exports with recorded
source and consumer evidence. Optional migration peers are provided explicitly
through ignored local archive overlays; committed package ranges and registry
lockfiles retain portable dependency coordinates. Audit remediation changes
patched tool versions without adding advisory suppressions.

The optional History replacement observer remains governed by LN-HIST-015
and its single verification row. Source, archive and consuming-host evidence
remain distinct; it grants no exception to qualification, source ownership or
visual-baseline approval.

The plugin interaction runner owns IPv4 loopback port 63422 with strict port
selection. Notes uses 63421 and Desktop retains its separate catalog port.
Concurrent browser APIs cannot share IPv4/IPv6 listeners behind `localhost`
because module and RPC requests may otherwise reach another repository.

Native first-party algorithms are mapped to the dedicated native-services
chapter and native-verification table. Cargo source, retained renderer fixture
and consuming Notes lifetime evidence remain distinct. Native-only intake does
not qualify npm publication, host adoption, or unrelated pending plugin work.
The ordinary verification generator leaves the `LN-NATIVE` namespace with its
dedicated table, preserving evidence and avoiding duplicate requirement rows.

The current CSV metadata synchronization follows LP-SPEC-002 and keeps the
separate native-services and distribution gates alongside its plugin chapter.
The Markdown image URL lease follows the same split: the plugin chapter owns
the vault hook, and this governance chapter does not gain a new gate. The
vendored DOCX editor follows that same split and does not add a governance gate.
The DOCX PDF export polyfill follows that same split and does not add a
governance gate.

## Candidate dependency audit

<a id="lp-spec-057"></a>

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LP-SPEC-057 | Archive-backed validation MUST audit the resolved installed candidate graph with the ordinary pnpm advisory policy. It MUST preserve that lockfile before restoring portable source metadata. Registry validation without candidate archives MUST audit the tracked graph. A candidate audit MUST NOT add advisory ignores or silently substitute the old registry dependency graph. |

Private Docker validation may select `sshMultiplexing: false` for a direct SSH
connection. Agent authentication, literal arguments, endpoint validation,
resource bounds and Docker-only qualification remain unchanged.

An absolute private `sshControlPath` may reuse an already authenticated owned
connection. This changes connection reuse only, retaining the same endpoint,
agent credentials, source qualification and Docker-only runtime boundaries.

## Source-bound tooling fixtures

LP-SPEC-049 release regressions compare complete active package/runtime
coordinates against independently read manifests instead of a fixed count.
Private and non-plugin fixtures remain excluded, and malformed manifests fail.
LP-SPEC-053 snapshot fixtures explicitly select a base from their own temporary
repository in a child environment; an outer validation revision must not leak
into that repository. Complete source, ancestry, deletion and dirty-file checks
remain enforced. These fixture repairs change no production source exporter.

Dependency-lock repair uses ordinary registry semver manifests with the local
pnpm hook disabled. Existing Bits UI and text-layout patches share the workspace
patch authority; tests keep both the lifecycle/hash and portable-lock guards.
A generated lock or a temporary archive graph is not release qualification.

CSV Registry Screenshots are application stories under LP-SPEC-054. Their
registry demo reaches the existing real WorkspaceShell through PanelDemo, so
the classification inventory MUST include that family alongside the CSV panel.
This inventory repair changes no story assertions, product code or baselines.

Graph settings acceptance distinguishes coalescing from lifecycle admission.
A source close-drain regression must prove the pending debounce remains owned;
recovery must refresh mounted views without another write. Full session gates
remain due after M7 implementation.

Search notice-ownership qualification exercises the real Notice boundary with
another compatibility host active. The original store-only view-state
query-persistence qualification is superseded by the landed live query/scope
snapshot design (LN-SRCH-006), and the renumbered LN-SRCH-054 requirement
avoids the independently assigned LN-SRCH-051/052 identifiers; the rework
record documents both decisions.

Notebook canvas dependency-only intake uses the standing specification-first and narrowly verified UI review sequence; the complete package/release lanes remain deferred until integrated UI approval.

After the recorded UI and release approval, the Core 0.9 registry compatibility
slice MUST retain exact-head CI, canonical mapping, registry-only lockfile and
owner release evidence. Earlier archive qualification MUST NOT substitute for
the final released package graph or waive any publication gate.

The refreshed cohort's History settings-page type failure MUST be repaired in
History's portable dependency metadata and proved by the exact strict check.
The repair MUST NOT cast away controller identity or weaken the shared CI lane.

The LP-SPEC-016 operator preflight is a read-only npm configuration audit, not proof of OIDC activation. Package Settings status and a successful trusted publish remain necessary. Recovery preserves original release coordinates and immutable publications, and retains candidate artifacts by run attempt. Authentication diagnostics expose only npm error codes, never command details or credentials.

The document release recovery prepares DOCX 0.2.1, PDF 0.2.1 and Slides 0.1.2 through Changesets and the existing LP-SPEC-016 qualification gates. Their earlier npm versions and signed GitHub assets remain immutable; native service revisions and host-profile adoption retain their separate owning-consumer gates.

DOCX npm qualification bundles its browser-only WordCanvas graph and assets into the tarball. LP-SPEC-011 now checks the packed inventory for every literal relative JavaScript import, so checkout-only vendor files cannot qualify a portable package. Native service source pins and installation admission retain their existing ownership.

The Bases kanban slice records its behavior in LN-BASE-034 with updated
LN-BASE-005, LN-BASE-011 and LN-BASE-014 rows and matching verification status
in the same change. Its governed story is registered in the checked-in
workspace catalog; name or tag discovery MUST NOT substitute for the catalog
id.

The Bases Kanban role, task and arbitrary Markdown catalog scenarios share LN-BASE-034 ownership. The reference fixture records provenance and fixed dates; supported behavior is asserted through the public view surface.

Archive-backed remote validation retains the complete workspace dependency overrides when adding candidate archives, including existing security pins. Its isolated audit reads the candidate lockfile together with the unchanged repository audit policy (LP-SPEC-057).

After checking the imported snapshot and its parents, the remote worker creates
an empty child working copy. Release preparation therefore retains its clean
working-copy requirement and resolves the checked snapshot's committed source;
later source edits must still fail admission.
The remote worker supplies a default Node child-process heap budget of half
the container memory, capped at the existing 6 GiB hosted-CI budget; the
validation receipt records that budget alongside the container resource limits.

The complete Kanban and Activity integration carries one Bases minor Changeset
and a Markdown patch Changeset entry. Release notes must describe the final
property-grid and inline-detail contracts rather than an earlier board draft.
The final Bases and catalog integration requires registry Design Core `^0.12.1`;
qualification MUST record an empty candidate-archive inventory and a frozen
registry install before its review branch is pushed.
The same integration includes a History compatibility patch admitting Core 0.12
for its host-registered settings page; the strict component type check and
History package acceptance MUST pass before the combined review branch is pushed.

Hosted toolchain failures retain the original HTTP status and run identity in
verification evidence. The bounded official-API download fallback is covered by
transport, coordinate and checksum rejection tests; it MUST NOT waive a pinned
version, hash, executable-member check or blocking CI lane (LP-SPEC-003).

Bases view polish retains a separate dependent change from the Kanban intake.
Regression evidence distinguishes the completed Kanban head from subsequent
List, Card, fallback and registry-media changes. Media regeneration does not
approve or replace Visual Delta baselines.

LN-HIST-019 records the passive History feedback regression at its owning helper and keeps source checks, rebuilt package consumer acceptance and published-image acceptance distinct. Temporary consumer tarball overrides are isolated validation inputs and are not committed dependency protocols or release evidence.

The History patch Changeset records the merged Repository status and Settings search behavior. The tests in its owning History chapter remain the source qualification for this release.

## Compatibility audit evidence

LN-BASE-045 governs the documentation-derived Bases audit. Its generated reports
MUST keep known gaps distinct from accepted baseline outcomes. Updating an audit
baseline MUST retain reviewed expected results and stable feature identities;
manual acceptance remains required for unexecuted browser and host behavior.

LN-BASE-003/004 regressions cover previously discarded filters and premature candidate limits. Compatibility report baselines may advance only after exact expected results pass; unresolved or deliberate differences remain explicit.

LN-BASE-046 query checks retain every earlier passing conformance probe. New expected outcomes are reviewed alongside exact regression and invalid-formula recovery evidence.

Under LN-BASE-045/047, intentional/deferred audit labels MUST retain source evidence and rationale. They MUST NOT remove Obsidian expectations or reclassify failing probes as passing.

LN-BASE-048 retains original failing expectations and adds callback scope evidence; explicit audit updates must preserve every previously passing probe.

LN-BASE-049 shares strict syntax parsing between execution and editor drafts without requiring formula definitions during syntax validation. Audit results retain original date-arithmetic gaps.

Canvas touch gestures and explicit selection remain plugin-owned under LN-CANVAS-051/052; native acceptance must drive real touch input.

Canvas web cards own HTTP(S) admission and explicit sandboxed previews under LN-CANVAS-054/055; remote frame loading must not mutate vault content.
LN-CANVAS-056/057 govern text-card conversion through public owning-App contracts, lossless card replacement, retained-note undo and stale asynchronous completion. Functional, accessibility, installed runtime and visual evidence remain separate.
LN-CANVAS-058/059 separate PNG geometry/quality tests, accessible options, actual native downloads and private snapshot/resource disposal. Functional image validation does not approve a visual baseline or a plugin release.

The Bases dependency intake retains the fail-closed emitted host-import audit.
Metadata synchronization records its versioned Svelte store dependency and does
not broaden the approved host-module allowlist.

The combined maintenance intake consumes released Core 0.13.2, Mira 0.2.0
and matching 0.0.4 editor extensions. History and Markdown retain their
public Core compatibility unions while their lockfile entries match the root
provider. The full PR range requires each affected package chapter; a bot
exemption cannot replace canonical main-branch evidence.

The API 0.6 host intake retains the existing 0.2/0.4 peer lines and Canvas's
0.2.4 editing-session floor. Root qualification uses registry API 0.6.0,
File Explorer 0.2.8, Language Service 0.1.6, Workspace 0.4.3, UI 0.1.10,
Core 0.13.2 and Mira 0.2. [Release intake](../records/2026-11-14-skills-api06-release-intake.md)
separates published exports, signed skill assets and consumer rollout. No parked
package activation, native ownership change or publication bypass is introduced.

Under LN-BASE-045, release versioning MAY refresh only observed package and
dependency version provenance in compatibility reports. It MUST run every
existing behavioral baseline assertion and reject changes to source hashes,
observations, reviewed upstream identity, feature coverage or other report
content before writing. It MUST NOT update the accepted compatibility baseline.
Ordinary audit invocation MUST continue to reject stale reports.

Canvas review retains real WorkspaceShell composition and visual-pending tags. Shared tooltip descriptions, collapsed controls and measured colour matrices supplement the released accessibility stories without exclusions or baseline replacement.

The plugin skill packaging regression checks authored assets against npm exports and the signed release file list. Skill changes retain separate source qualification and consumer adoption evidence; source checks do not authorize publication.

[Skill archive evidence](../records/2026-11-14-plugin-skill-archives.md) retains signed-file inclusion, public npm parity and the failed prerequisite attempts.

History remotes service qualification distinguishes public presentation-contract
checks from native Core/Protocol, transport and host acceptance. Presentation
unit tests cannot qualify credential custody or remote publication.

Under LP-SPEC-010, compatible internal peer updates MUST preserve the declared
independent bump; out-of-range peers MUST retain major-version escalation. The
frozen Changesets 2 CLI uses its range-aware peer option, guarded by a real CLI
regression for both cases. [Peer release qualification](../records/2026-11-14-skill-release-peer-versioning.md)
records the Markdown 0.3 peer intake without native or publisher-authority changes.

The API 0.6.2 intake retires the temporary History catalog archive. Hosted
multiple-head recovery failures remain recorded, with unchanged assertions
rerun against the published source fix rather than a catalog workaround.

The UI 0.2 cohort is qualified through the shared catalog and public registry
packages. Peer-range regressions cover AI, CSV and Markdown, while release
records distinguish the cancelled pre-publication candidate from its replacement.

Under LP-SPEC-002, the History source/review guard record retains each narrow
failure, the reactive-wait correction, complete package checks and separate
Storybook/packaging gates. Its new story remains visual-pending. Session-only
review dismissal, native-source parsing and capability withdrawal must not be
reported as live credential or host adoption qualification.

LN-HIST-021 adds classified application stories using the actual enabled
RepositoryPlugin and public WorkspaceShell. Its shared bootstrap accepts optional
host services and saved presentation data while retaining existing defaults.
LP-SPEC-054 checks the real render path. Complete interaction/axe and artifact
qualification remain required; these fixture proofs cannot advance cold native
host or publication gates. The minor Changeset records production composition
adoption separately from the completed LN-HIST-020 preview.

Skill-reference qualification checks authored frontmatter/relative links, examples through actual Lapis parsers, recursive npm/archive parity and signed inclusion. Formatters must preserve whitespace-sensitive Markdown examples. The reference correction changes no product interaction or accessibility behavior.
[Qualification evidence](../records/2026-11-15-lapis-skill-references.md) retains source checks separately from consumer delivery.

LP-SPEC-036 verifier qualification MUST exercise the pinned GitHub CLI against
an actual signed index and independently reconstructed source inputs. A passing
mocked bridge cannot establish CLI compatibility. Hosted promotion and warm
consumer acceptance remain distinct from successful staging verification.

Remote-action tab-order qualification retains the first three failing browser
cases, then proves one enabled tab stop per action in both native-remotes log
headers and legacy backup controls. Full interaction/axe, root package gates and
consumer acceptance remain required; visual baselines stay pending.

LP-SPEC-059 maps the source-owned dependency completion callback to the reviewed
coordinator merge `e3c91cb3bc19f19299842054a9309b0ca44da5b6`. The caller
requests only contents/Actions/PR reads and binds only the existing named
`LAPIS_DEPENDENCY_APP_PRIVATE_KEY`; `LAPIS_DEPENDENCY_APP_CLIENT_ID` remains a
required public repository variable. It runs no local steps or candidate data.
The runtime audit checks this exact delegated runner separately while retaining
explicit native selection for every local validation workflow. Hosted current
CI and a genuine wake-up remain separate acceptance after source adoption.

The November16 pilot intake uses registry API0.6.7, UI0.2.2, Workspace0.4.7,
Core0.13.4, repaired Mira Editor/Mermaid0.0.5 and Deno-free validator0.2.1.
[Its source record](../records/2026-11-16-first-party-pilot-intake.md) separates
normal package ranges, the ten independent runtime patch intents and a
provenance-only Bases audit refresh. Native services, signing authority and
held hosts are unchanged; publication still needs its existing exact-source gates.

Registry-fixture tooling selects patched i18next `^26.3.4` as a direct private
development dependency. LP-SPEC-057 keeps the installed graph audit unchanged.
Published API 0.6.14 supplies the qualified compatible peer contract. The private
root consumes that registry release, resolving the temporary current-API warning.
The parked historical API line retains its documented private warning. No plugin package range, runtime source, audit
ignore, publication or registry dispatch is changed by this tooling refresh.

The separate parked Sync lockfile also supplies patched i18next explicitly.
CI keeps its independent `pnpm --dir packages/sync audit --ignore-workspace`
gate. No audit exception or peer-validation setting changes; legacy API peer
warnings remain visible in this private, excluded validation graph.

API 0.6.14's new localization peer metadata enters through a reviewed,
source-bound transition. Its receipt binds the immutable base, unchanged policy,
exact manifest/lock/workspace bytes, canonical slots and complete path set.
Ordinary intake continues rejecting other metadata and source-scope changes.

The registry fixture dependency graph applies patched cross-spawn 7.1 and ws
8.23 security ranges without bypassing LP-SPEC-057's audit. Frozen installs and
the normal archive/build checks remain required before consuming a new pin.

Registry media qualification uses the shared browser-measured Inter compositor
and the generated-card Storybook preview described in [Registry Media](registry-media.md).
Its image audit is separate from native service and platform acceptance.

The tracked audit graph resolves the patched minimatch 11.0.10. Audit policy
and the existing advisory decisions remain in force.

Ordinary dependency-intake validation MUST require source-policy coverage for
every external first-party dependency in each active lock importer. Internal
repository-owned packages remain separate. Selected registry normalization
MUST preserve metadata for other versions with the same package name.
