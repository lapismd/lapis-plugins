# Distribution and Releases

Release preparation stages declared skill directories into the signed payload and publishes matching skill files in the npm package.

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

Shared AI publication, source and catalog are retired. Consumer/probe removal
and native/data acceptance remain pending; Tauri-owned AI and App Profile native
chat remain active in their owning hosts.

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LP-SPEC-060 | Shared `@lapis-notes/ai` MUST be excluded from both manual release workflows, generated release plans and metadata dispatch. Direct selection and stale plans containing its package, plugin or release-tag coordinates MUST fail before any publication or dispatch, including mixed plans. Retained source during consumer removal MUST NOT confer release eligibility. Historical artifacts MUST remain immutable. |

The LN-HIST-021 native synchronization extension is an optional public host port
with an independent History minor release intent. Existing hosts retain their
current contract. Production sync and conflict components are reused through a
presentation interface, with no bundled native engine. Registry artifacts and
application intake still require their own source and consumer qualification.

LN-HIST-020 includes a patch to the public remote presentation controller: selected-target progress and status-only recovery after failed responses. Signed archives, npm publication and host adoption remain separate gates; this patch introduces no runtime registration or native transfer authority.

LN-HIST-020 adds unregistered repository remote review components and a
memory-backed shared catalog. The preview Changeset describes package contents
only; it does not authorize publication or qualify live host remote transport.

The Hono security override now selects 4.13.16 or later so MCP-SDK audit
findings fail closed without advisory exceptions (LP-SPEC-017, LP-SPEC-048).
Publication remains a separate approval gate.

Canvas 0.3.0 publishes a bounded `releases["0.3.0"].changelog` override because
its Changesets section exceeds the 4000-character registry note limit.
Conversion still fails without truncation (LP-SPEC-021).

The Design Core 0.12.4 intake resolves History and Markdown's existing compatible
union ranges to the same 0.12.4 package identity as settings registrations.
The lockfile retains other dependency versions and the separate legacy 0.9
consumer line; it does not replace registry packages with local paths.

Canvas contrast candidates share computed card presentation between views and embeds, preserve JSON colours and require the qualified Mira controlled-preview fix (LN-CANVAS-040/041). Temporary packed acceptance changes no source dependency protocol; registry intake and runtime qualification remain separate gates.

Canvas view/embed navigation shares bundled controls and public XYFlow camera APIs without new host dependencies. Camera commands retain document bytes and runtime publication stays separate (LN-CANVAS-048).

Canvas connector artifacts retain endpoint identity and imported extension fields through reconnection (LN-CANVAS-046/047). Native pointer acceptance runs against the built public Storybook bundle in the static CI lane.

Canvas group backgrounds use public vault resource leases and preserve stored image paths and sizing fields. No new runtime host external or publication route is introduced (LN-CANVAS-044/045).

Canvas selection-layout artifacts add thirteen geometry commands without changing entity identities, extensions or host dependency protocols (LN-CANVAS-042). Group descendants translate with their selected root and runtime release remains separately qualified.

Canvas live embed artifacts retain public controlled-preview inputs and bundle their registered file-content renderer. Mounted surfaces lease XYFlow foundation CSS; no publication, host profile or dependency protocol changes (LN-CANVAS-036 through LN-CANVAS-039).

Canvas authoring/history patch artifacts retain document extensions, remapped selection clipboard and pending text snapshots (LN-CANVAS-032 through LN-CANVAS-035). No host dependency, static profile or publication authority changes; File Explorer drag-source adoption remains separately qualified.

Canvas pending text buffers share the parent file writer and require durable JSON acknowledgement (LN-CANVAS-029/030/031). Patch intent includes the producer/source lifecycle contract; installed native Desktop release qualification and publication remain separate.

Canvas App-owned persistence requires API ^0.2.4 and retains normal registry semver dependencies. Its patch artifact qualification covers LN-CANVAS-027/028; publication remains a separate approval gate.

Canvas save-queue patch artifacts retain destination-bound serialization and explicit retry (LN-CANVAS-024/025/026). Installed native Desktop release qualification remains separate; patch release intent is not publication approval.

Canvas file-safety patch artifacts MUST retain the JSON Canvas round-trip and endpoint-default contracts (LN-CANVAS-005/006/007). Npm and runtime archives qualify the same source; patch release intent does not authorize publication.

Bases file and fenced Markdown embeds retain a bounded read-only query toolbar
and disposable Shadcn Alert errors. Governed Board and Activity embed stories
exercise two simultaneous instances; plugin media is regenerated from the
updated record layout, with no change to independent archive identity or
publication gates (LN-BASE-008/011, LP-SPEC-054).

<!-- dependency-automation-policy -->

The current canonical dependency recovery keeps unrelated direct resolutions
outside its first-party receipt. A separately reviewed lock-only prerequisite
advances CodeMirror Lint to 6.9.8 and React/React DOM to 19.3.1 within the
existing source-owned ranges before API, UI, Workspace and Design Core are
reconciled. It changes no manifest, package version, public plugin contract or
publication authority; the frozen install and dependency-intake guard remain
required (LP-SPEC-024).

The Bases Board/Activity renderer requires released Design Core 0.12.3 for independent repeated Board/Activity landmark and ID ownership. Root and Bases ranges declare that minimum; the root, Bases and the compatible UI peer graph resolve that released package identity. Temporary archive checks remain distinct from registry-only qualification, and this intake does not approve a plugin release.

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

The shared App-backed panel host owns the public vault-change service from ready state through teardown. It starts reconciliation before exposing the ready App and drains/stops the service before disposing views and plugins. Local file renames therefore project into the existing editor, tab and breadcrumb through the same API lifecycle used by application hosts.

The native editing-intent review family renders the public Markdown `FileEmbed`
component with its real App and writer. Its classified component scenario keeps
synthetic admission controls in the shared labelled fixture-controls surface;
source and host acceptance remain separate.

## Local validation contracts

Portable Docker images MUST NOT install or expose Deno. Each registered worker
MUST run without Deno while still requiring successful version probes for Node,
pnpm, Jujutsu, Git and mdBook; missing or failed required tools remain fatal.
The parked Sync review is browser-only after retirement of its unsupported
live-Deno driver. Future native acceptance waits for the planned Rust/Tauri
host. This tooling retirement changes no plugin, public export, Sync service,
portable engine or native contract.

LP-SPEC-016 version preparation MUST validate the source-owned qualification
data through the pinned shared Lapis CI runtime guard after a releasable public
changeset is detected and before minting the version writer App token. Empty
jobs MUST retain their no-op path without guard or writer execution. The
qualified CLI2/config/custom version command and frozen setup remain unchanged;
changed runtime or recipe inputs require source-owned requalification. The
[actual Node24 recipe proof and adoption record](../records/2026-11-16-version-runtime-guard.md)
retains the genuine historical note, exact runtime closure and separate gates.

Shared specification tooling resolves published `@lapismd/spec-validator` 0.2.0.
Host `spec:search` uses the system QMD binary and is not a Docker release lane.

The authorized October 31 Bits UI patch uses registry 2.20.2 with the retained
Link Preview timer cleanup, Slider destroyed-callback guards and owning
FocusScope same-container repair from upstream PR #2264. The root patch and
frozen-lock hash apply explicitly to every resolved copy; published dependencies
do not propagate pnpm patch settings into a host. Keep registry package identity
and normal ranges. Removal requires an equivalent upstream release and fresh
unpatched lifecycle/focus acceptance in each consumer. Source and release proof
are retained in [the intake record](../records/2026-10-31-bits-focus-patch.md).

Validation takes published API 0.2.3, UI 0.1.5, Workspace 0.3.1, Core 0.7.4 and
Mira 0.1.4 through normal ranges. API 0.2.3 retains the released minimatch repair
and adds settled Sync initialization cleanup. Its governed npm tag remains
`next`; this intake does not promote `latest`. Core 0.7.4 and Mira 0.1.4 are the
published registry versions these floors require. Each independent install root
still registers the exact published Bits patch; the library's package settings
do not propagate to its consumers. The prior Core 0.7.3 graph remains recorded in
[Core intake](../records/2026-10-31-core-073-intake.md) and
[API artifact qualification](../records/2026-10-31-framework-api-artifacts.md).

Search settings recovery preserves the existing package identity, semver ranges
and independent patch release. Its private observer uses the public owning-App
configuration contract; it adds no host API or bundled dependency. Source checks,
the production-shell recovery story, public npm/runtime artifacts and hosted and
Desktop acceptance qualify the same runtime inputs before release approval.

The Bases accessibility patch preserves independent package identity and
published dependency ranges. Its nine Select controls carry explicit purpose
names; source, same-revision npm/runtime artifacts and consumer acceptance remain
separate from the recorded Zod advisory and publication approval.

The 2026-10-25 isolated catalog qualification includes the approved Transcripts
Markdown peer and development dependency correction under LP-SPEC-011. Its
existing Zod 3 audit advisory is accepted only for this infrastructure change;
normal audit-first commands and registry-only release qualification remain
blocked as detailed in the [qualification record](../records/2026-10-25-catalog-validation.md).

CSV externalizes `@lapis-notes/api/editor/core` and `@codemirror/search` as
host peers. Package identity, publication, and the release gate stay unchanged.

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LP-SPEC-053 | Root checks, builds and portable tests MUST default to isolated Docker execution with exact tracked source, frozen registry installs, bounded resources, reusable fingerprinted images and dependency-keyed caches. Missing images MUST build automatically; native execution MUST require an explicit override and Docker failure MUST NOT fall back to the host. Runs MUST retain source/tool identities, literal arguments and reports across separate Jujutsu workspaces and remote daemons. The pull-request unit job and static publish install checksum-verified jj 0.45.1 before release checks. Story composition lists tracked files with git ls-files. Sync tests are skipped. |
| LP-SPEC-054 | Every executable story family MUST declare application, component, integration or prototype coverage. Application stories MUST reach the real public WorkspaceShell through the actual render path; imports alone, replacement chrome and unresolved alternate composition MUST fail normal and specification checks. Components MUST identify their public subject; integration fixtures and prototypes MUST identify their governing requirement and purpose. The audited inventory MUST reject missing and stale entries.                                                                                                                                                              |
| LP-SPEC-055 | Synthetic story controls MUST use a reusable padded, dotted-border FixtureControls surface outside application layout, while component fixtures MAY keep controls inline. Static parity, functional interactions, accessibility and visual approval MUST remain independent gates.                                                                                                                                                                                                                                                                                                                                                                                                        |
| LP-SPEC-058 | A resolved Bits UI version whose Slider registers document pointer listeners through the renderer's deferred pointer attachment MUST be patched so that every leaked document pointer handler stays inert once its owning Svelte effect is destroyed. Release tests MUST fail if that destroyed-state guard is removed.                                                                                                                                                                                                                                                                                                                                                                   |
| LP-SPEC-059 | Successful same-repository PR or default-branch CI completion MUST notify the dependency coordinator through the exact reviewed trusted `workflow_run` verifier. The read-only caller MUST expose no candidate execution or source-write authority, use only the existing named App key and public client ID, exclude itself and deferred Nostr/Deno surfaces, and preserve complete current-head qualification and repair ownership.                                                                                                                                                                                                                                                     |

The isolated Desktop shared-screen intake accepts portable Mira compatibility
ranges. Existing audit findings are recorded separately with the user
acceptance in `spec/records/2026-10-23-desktop-mira-compatibility.md`; no release
or audit exemption is granted.

Search query settlement changes only its owned runtime lifecycle and review
story. Package identity, independent versions, allowed host imports, payload
reproduction, signature verification and publication approval remain unchanged.

The shared catalog's disposable `.lapis` state matches the current public API
default. This fixture-only repair changes no plugin payload or migration gate.
The shared panel fixture's `Assets/map.png` is a complete image leased through
a fetchable vault resource URL. That fixture change does not alter a package
payload or release gate.

The Source Editor, Markdown and Graph dependency repair accepts Design Core
`^0.4.0 || ^0.5.1`. Their independent patch release intent is recorded; local
Desktop acceptance does not publish packages, sign production artifacts or
advance release gates.

Search accepts Design Core 0.4 and 0.5 through portable semver ranges; its
locked 0.4 graph and source/package ownership remain unchanged. Local 0.5
consumer acceptance is recorded in `spec/records/2026-10-19-search-empty-results.md`.

The independent Bases 0.1.4 candidate includes pending result-limit contrast and
picker accessibility fixes on the existing published dependency graph. It can
ship ahead of the Design Core 0.4.0 consumer refresh to avoid a framework/plugin
release dependency cycle. Publication still requires explicit approval.

The private persistent Sync review host retains the Notes application's Turso
0.7.2 compatibility pair: `@napi-rs/wasm-runtime@1.0.7` resolves both emnapi core
and runtime to registry version 1.8.1. This confines the compatibility pins to
that driver chain; other native/WASM runtimes retain their existing resolutions.

Bases carries independent patch release intent for result-limit label contrast.
The component retains Design Core typography and color; the CI repair does not
activate package publication or change plugin host contracts.

First-party plugin packages, private Sync Settings and the shared development
host require published Design Core `^0.4.0`, including prepared browser CSS and
bundled fonts alongside controlled header actions and compact file inputs.
Both the shared and parked Sync lockfiles resolve registry packages with local
pnpm hooks disabled; this does not select Sync for publication.
Both graphs include the allowed Hono Node adapter 2.1.6 security patch. Their
independent frozen-install and audit gates remain required.

The Design Core refresh patch also restores Bases picker input/list links and
accessible property-action names. Existing patch release intent includes this
repair; package publication still requires separate approval.

Lapis Sync remains private and parked under LP-SPEC-049. Its explicit shared
Storybook entry and media-only registry catalog permit UI review without
installation, publication or registry dispatch. Direct package checks qualify
its engine and UI; Deno runtime integration remains pending.

The shared CI toolchain is `lapis-ci:2026.10.14.1`, pinned by immutable digest.
Its checksum-verified GitHub CLI 2.102.0 supports package release records and
registry dispatch. The dependency cache is derived from complete source-owned inputs. Active CI,
versioning and static release verify its immutable index and signed receipt,
or use the reviewed base with the same candidate frozen install.

The static release uses published API, UI and File Explorer 0.1.2, Workspace
0.2.0 and Language Service 0.1.1 through the shared package catalog. Independently versioned
plugin candidates must retain matching npm, runtime manifest and changelog
coordinates. Slides remains an initial 0.1.0 candidate; Community stays parked.

The final static candidate prepares AI 0.1.5, History 0.1.4 and Markdown 0.1.6
from their independent Changesets. AI's Markdown peer and development edges
advance together to `^0.1.6`; unchanged plugin versions retain their existing
release coordinates. Full package, Storybook, pack and deterministic archive
qualification runs on the exact version PR in CI before release approval.

Dependency acceptance now uses published Design Core `0.3.2` and Mira `0.0.4` through portable npm ranges. Source ownership and public contracts remain
unchanged; local overrides for these released packages are retired.

Markdown's Mira floor includes the upstream pending-overlay teardown repair.
The frozen graph resolves Bits UI 2.19.5 through that released provider, while
retaining its already qualified Link Preview selection cleanup patch.

First-party packages and their shared development host resolve Design Core from
the current published npm semver range recorded in manifests and the committed
lockfile.
The Sync Settings review uses released Design Core 0.3.4 for readable label
columns and full-width action feedback beneath each setting row.

The Search checkpoint repair carries independent patch release intent and
requires the API's filtered metadata fingerprint contract. Release preparation
must establish that prerequisite version before setting the plugin API floor
and qualifying portable consumers. The static publication gate is independent
of the deferred Nostr release and registry-head renewal gates.

Signed runtime bundles share the allowlisted CodeMirror editor and Lezer core
modules with the host. Plugin-local language grammars remain bundled. Host import
maps and signed shared-dependency metadata bind these singleton contracts, whose
package roots are portable npm peers.

Development checks must resolve compatible host peers consistently across
plugins that exchange API classes through public exports. The frozen lockfile
must deduplicate compatible CodeMirror peer versions; a type cast or alias is
not a substitute for a coherent dependency graph. Audit exceptions for
unpatched advisories must record dependency paths, input exposure and removal
conditions in `spec/records` alongside their CVE entries. The explicitly approved
Picomatch CVE-2026-112366 exception covers only this unpatched advisory in root
and private Sync tooling; all other audit findings remain blocking. Its exposure
and removal condition are recorded in the November 17 audit receipt.

The shared catalog and private Sync development graph consume released UI
0.1.3, whose retained runtime imports are declared as runtime dependencies.
The registry lockfile reconciles compatible API and editor peer contexts across
plugin development checks; public plugin peer ranges remain unchanged.

The shared Storybook font gate must wait for actual catalog font faces within a
fixed timeout, including faces registered during story startup. It must reject
fallback-only availability, failed downloads and missing font tokens. Every
resolved Bits UI version must retain its qualified lifecycle patch and locked
hash until an upstream release fixes the teardown defect; the user approved the
scoped 2.19.5 patch exception for this qualification.

## Requirements

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LP-SPEC-010 | The repository MUST publish only active packages selected by `scripts/package-catalog.mjs` under their existing `@lapis-notes/*` names and runtime IDs, beginning at independently versioned `0.1.0` versions without Changesets fixed or linked groups.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| LP-SPEC-011 | Every published manifest MUST use registry semver ranges and MUST export its plugin entry, public types, `manifest.json`, and `styles.css`; package entrypoints MUST resolve packaged metadata through package self-references or another npm-package-contained path and MUST NOT depend on the source workspace layout. Published manifests MUST declare every `@lapis-notes/*` host package as a peer dependency and MUST NOT contain `workspace:`, `link:`, `file:`, or machine-local dependency paths. A plugin that imports another workspace plugin's public exports MUST also declare that peer as a semver development dependency so clean checks build the provider first without changing runtime ownership. Every literal relative import in built JavaScript, including dynamic imports, MUST resolve to a file in the npm tarball inventory. A checkout-only target MUST fail packing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| LP-SPEC-012 | Each release MUST produce matching npm and deterministic runtime artifacts. Static publication MUST sign a legacy root-signed `.lapis-plugin` archive with the configured Ed25519 release key. Deferred Nostr publication MUST retain rootless payload and portable-proof support.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LP-SPEC-013 | Static archives MUST contain `release.signed.json` first and exactly its signed sorted file list, with matching plugin ID, version, source, runtime, hashes and sizes. The deferred Nostr route MUST retain its rootless `payload.zip`, content-addressed manifest, publisher authorization, curator decision and monotonic head proof. Both routes MUST reject unsafe paths, unsigned files and mismatched coordinates.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| LP-SPEC-014 | Runtime bundling MUST externalize only approved declared `@lapis-notes/api` modules, singleton CodeMirror/Lezer and versioned Svelte renderer host modules whose package roots are peer dependencies. `@lapis-notes/markdown` MUST be bundled. A plugin that inlines Markdown MUST declare the approved editor and renderer host modules that package leaves external. Emitted JavaScript MUST have no other browser bare imports. Compiled Svelte imports MUST bind the exact locked renderer ABI; every non-host dependency MUST remain bundled or use relative URLs. Both trust routes MUST bind runtime descriptors, package name, plugin ID, version and source commit.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LP-SPEC-015 | GitHub releases MUST use package-scoped tags and attach the exact approved source/version artifacts and checksums. Static publication MUST attach the root-signed archive; Nostr publication MUST attach its payload and portable proof. Published npm versions MUST remain immutable.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LP-SPEC-016 | Static publication MUST remain manual behind explicit activation, framework-publication and first-publication approval gates and the protected `first-publication` environment. It MUST use npm trusted publishing through `release.yml`, publish npm before GitHub assets, and dispatch only the approved selected static releases to registry verification. A push to main MUST open a Changesets version pull request when a pending changeset can bump an approved public package, including Bases and History, and MUST NOT publish. Explicit future holds MUST remain separate from the approved package set. Before static registry dispatch, the sender MUST verify the actual published archive, checksum, pinned release signature and package/plugin/version coordinates, resolve its release tag, and dispatch the signed original source commit even when a rerun retained assets from an earlier source. It MUST reject invalid or mismatched published artifacts before dispatch. Operator preflight MUST verify selected packages' exact GitHub publisher tuple and direct-publish permission without claiming OIDC activation from a readable configuration. Operators MUST check connection status and complete the first successful publish within npm's two-day activation window. Partial authentication failures MUST retain only a safe npm error code, attempt remaining selected packages, withhold GitHub assets for rejected npm packages and fail before registry dispatch. Retry artifacts MUST preserve each run attempt separately; recovery MUST retain the original source selection and published versions.                                       |
| LP-SPEC-017 | Except for the strictly specification-only pull requests governed by LP-SPEC-038, CI MUST run package boundary, App-ownership, native-CSS, unit, type, Svelte, build, publint, npm-pack, specification, release-security, deterministic archive, signature, shared Storybook, interaction, accessibility and dependency-audit gates. Static-registry Web acceptance with Nostr absent MUST complete before first publication. Deferred Nostr activation MUST additionally qualify portable proofs and relay freshness.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LP-SPEC-018 | Nostr publisher and curator private keys, NIP-46 credentials and FROST shares MUST NOT enter CI or artifacts. Static Ed25519 release material MAY enter CI only through encrypted secrets and temporary restricted files removed before artifact upload. Nostr signer and relay operations MUST retain short-lived OIDC authorization.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LP-SPEC-019 | Published plugin packages MUST be directly consumable by supported Vite hosts without package-specific aliases or dependency-optimizer exceptions. Browser workers MUST use package-stable emitted paths, remain relative to the importing plugin chunk rather than the application origin, and use a standards-aligned module-worker constructor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LP-SPEC-020 | The shared Storybook and browser-test project MUST pre-bundle deep Mira modules and transitive CommonJS dependencies of excluded framework source, including dependencies used by the active API contract, while keeping `@lapis-notes/api` deduplicated. Plugin stories MUST share API-owned application and workspace state instead of embedding private state in optimized plugin chunks. Shared real-App fixtures MUST wait for explicit readiness with bounded allowance for concurrent catalog startup. The development watcher MUST exclude generated validation, release, static catalog and specification-book outputs to preserve uninterrupted review.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| LP-SPEC-021 | Every plugin MUST own V2 `registry.json` metadata matching Community supported categories, highlights, documentation and media fields. Source metadata MUST NOT contain legacy Markdown references. Per-version changelog notes MUST derive from Changesets history with optional validated `releases[version].changelog` overrides; oversized notes MUST fail without truncation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LP-SPEC-022 | Plugin source metadata MUST NOT claim registry badges or trust. Name, description, author, version, and compatibility MUST remain manifest-owned; license, homepage, repository, and issue links MUST remain package-owned. Registry automation MAY derive those fields only after verifying plugin, package, repository, and exact source-commit ownership.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LP-SPEC-023 | Metadata-only registry dispatch MUST carry only repository, package name, plugin ID, and full source commit. It MUST use the same narrowly scoped registry credential as release dispatch and MUST NOT publish npm, create release assets, or change a plugin version.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LP-SPEC-024 | The repository MUST commit its root pnpm lockfile. That lockfile MUST record registry specifiers and MUST NOT record a local pnpmfile checksum or machine-local checkout paths. Unpublished sibling framework packages MAY remain declared as semver ranges until their approved registry release; an ignored checkout hook MUST NOT mutate the committed lockfile. CI and approved-release workflows MUST install that exact dependency graph with `--frozen-lockfile` before building, testing, signing, packing, or publishing any plugin artifact.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LP-SPEC-025 | The manual release workflow MUST expose one boolean selection for every first-party plugin, default every selection to enabled, reject an empty selection, and pass only the resolved explicit package list to publication. It MUST NOT require operators to type package or plugin identifiers into a free-form field.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| LP-SPEC-026 | A same-version replacement MAY overwrite only the matching GitHub release archive and checksum after an explicit plugin selection, matching npm integrity, and proof that the registry does not publish that version. It MUST NOT overwrite, unpublish, or republish npm; a registry-published defect MUST use a fixed patch and npm deprecation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| LP-SPEC-027 | GitHub CI and release workflows MUST configure Node 24 LTS and use action majors whose JavaScript entrypoints run on Node 24, so repository automation does not depend on GitHub's deprecated Node 20 action runtime. Both workflows MUST install the pinned mdBook tool required by the canonical specification gate before release preparation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| LP-SPEC-028 | Full all-plugin release preparation MUST remove stale generated plugin archive directories before building the current active-version candidate set. A focused single-plugin build MAY preserve other current candidates, but verification of the full set MUST never scan payloads or Nostr candidate files produced for another version or source commit.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| LP-SPEC-029 | Release versioning MUST preserve Changesets-generated package history and append the candidate entry. Documentation synchronization MUST NOT regenerate or overwrite package `CHANGELOG.md` files.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LP-SPEC-030 | Every first-party `registry.json` MUST define an allowlisted semantic icon and six-digit accent colour. It MAY define a square logo as a single path or named light, dark, preview, or full images under `registry-assets/`. For each supplied image the package audit MUST reject unsafe paths, missing assets, unsupported image formats, unsafe SVG content, and invalid dimensions. Registry automation MUST hash and mirror supplied logos, and clients MUST retain the icon-and-accent fallback.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LP-SPEC-031 | Every first-party plugin MUST provide one to five deterministic 3:2 registry cards under `registry-assets/`. Each card MUST declare one fixed Storybook story, bounded alt and marketing copy, an allowlisted text palette and crop, and the four themed outputs governed by LP-SPEC-042. Governed source stories MUST remain under the owning plugin's `Registry Screenshots` section with `registry-media` and `visual-pending` tags.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| LP-SPEC-032 | Every first-party manifest MUST declare `isDesktopOnly` explicitly. Release compatibility MUST use only `web` and `desktop`: desktop-only plugins emit `desktop`, while portable plugins emit both values. Electron runtime-host terminology MUST NOT appear as a registry platform.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| LP-SPEC-033 | Every first-party `registry.json` MUST source its Overview from `registry-content/overview.md`. The Overview MUST describe end-user plugin behavior and MUST NOT include package-manager installation or static-composition instructions; package READMEs remain the source for developer integration.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LP-SPEC-034 | The shared Storybook interaction gate MUST treat Svelte runtime diagnostics from `console.warn` or `console.error` as fatal, including `derived_inert`, formatted messages, diagnostic URLs and Error objects. Diagnostics caught during teardown MUST remain recorded and fail the after-story or final-cleanup check. Unrelated logging MUST remain unchanged, and focused regressions MUST prove this contract. The local suite uses eight browser shards. Pull-request CI runs four parallel shards. Each quarter is two sequential browser eighths with a 2 GiB shared-memory mount.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| LP-SPEC-035 | Until every resolved Bits UI version ships equivalent upstream teardown behavior, the workspace MUST apply tracked pnpm patches that cancel Link Preview's deferred selection probe and Scroll Area's deferred resize work before their owning Svelte effects are destroyed. The patch mapping MUST cover every Bits UI version in the lockfile and release tests MUST fail if the mapping or either lifecycle correction is removed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LP-SPEC-036 | Pinned tool downloads MAY recover transient release-URL failures through the official asset API only for the same release and filename, with unchanged archive, root-executable and version verification and bounded requests. CI MUST consume the public multi-architecture `lapismd/lapis-ci` toolchain by the reviewed base digest. Its separate dependency-only cache MUST bind the complete prepared Docker context, toolchain digest, shared builder cohort and both Linux platforms through the shared Lapis CI identity contract. The dependency image MUST contain only the fetched pnpm store, with no source, credentials or reusable `node_modules`. Active CI, versioning and static release MUST verify the signed current-input receipt and immutable multi-architecture index before using a cache; a missing or unavailable cache MUST use the reviewed base. Every path MUST perform the candidate's exact frozen install. Invalid signatures or mismatched provenance MUST fail closed. Attestation verification MUST select the exact trusted main-workflow certificate identity using one supported CLI identity selector. Publication MUST retain an SBOM and signed input provenance; the lookup tag MUST NOT be sufficient execution authority. Turbo remote-cache artifacts MUST be signed, use bounded timeouts, receive credentials only at runtime from organization Actions settings, and degrade to normal task execution when credentials or the cache service are unavailable. Workflows MUST NOT use GitHub Actions cache storage for `.turbo`.                                                                                                    |
| LP-SPEC-037 | Package CI MUST schedule `build`, `check`, and `test` through one Turbo graph. Its default concurrency MUST be half the available processors with a minimum of one and maximum of four, while accepting an explicit numeric or percentage `TURBO_CONCURRENCY`. Standalone npm packing MUST build first, while release preparation MUST reuse the already validated build. Tarball work MUST use at most four workers and plugin runtime bundling at most two; both worker pools MUST stop scheduling queued work after failure and MUST sort results before writing manifests or logs so output remains deterministic. The repository MUST provide a digest-pinned local container runner with lockfile-keyed pnpm-store, root/package `node_modules`, and `.turbo` volumes, and MUST forward remote-cache setting names without embedding secret values.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| LP-SPEC-038 | GitHub CI MUST populate package build outputs once, then run quality, unit, static Storybook, interaction/accessibility, and release-artifact jobs concurrently in the digest-pinned dependency image. The quality job MUST run `pnpm audit` after the frozen install. Every clean job MUST explicitly trust the checked-out workspace for read-only Git metadata discovery, perform the normal frozen install, and restore package builds through the signed remote Turbo cache when available. Cache misses, fork pull requests without secrets, and cache-service failures MUST execute tasks normally. One stable `validate` job MUST require successful change classification and image resolution. Only pull requests whose complete, nonempty diff contains exclusively non-executable regular Markdown files under `spec/src/` or `spec/records/` MAY skip the framework prerequisite and product lanes, and only when the existing `pnpm spec:check` succeeds and every full lane is skipped. Classification MUST check both sides of moves and MUST retain full validation for unknown, missing or ambiguous history, other spec files and mixed changes. All other runs, including pushes, manual runs and reusable release callers, MUST require every declared framework range and AI Controller on npm and every functional lane to succeed. Unexpected skips, failures and cancellations MUST fail closed. Visual Delta capture and pending baseline work MUST remain non-blocking. Workflow concurrency MUST cancel superseded branch and pull-request runs, and candidate artifacts MUST be uploaded only by the release-artifact lane after archive verification. |
| LP-SPEC-039 | Manual publication MUST first call the same reusable blocking CI workflow, then build a rootless payload and exact Nostr candidate in the digest-pinned dependency image. Publisher signing MUST happen through an OIDC-authenticated remote signer before a separate `nostr-curation` protected-environment job pauses for human approval. Publisher signing MUST derive a deterministic curation ID binding the signed release event to plugin ID, version, manifest and payload hashes and sizes, source commit, and repository. The resumed job MUST request only the canonical curator decision for that immutable curation ID, assemble and verify the portable proof, seal the proof and unchanged payload into the offline `.lapis-plugin`, and pass the unchanged candidate to publication. Publication MUST upload the proof, payload, offline bundle, and curation record, publish the exact events, and wait for relay quorum without rebuilding or exposing signing credentials. Retries MUST be idempotent and changed candidates MUST require fresh approval.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LP-SPEC-040 | The shared Storybook host MUST compile Design Core's catalog stylesheet so DM Sans Variable and Source Code Pro Variable resolve in the browser. It MUST expose the brand-theme selector and light/dark toolbar control and apply both globals to the preview document. Browser-only dependency shims MUST preserve production named exports, including Harper's inlined `binary` value. Registry capture MUST wait for both fonts and request the declared Lapis light or dark presentation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| LP-SPEC-041 | Every first-party manifest MUST declare the HTTPS Gravatar author avatar using the SHA-256 hash of `dev@lapis.md`, size 256 and initials fallback. Manifest auditing MUST reject a missing, insecure, or different first-party avatar without changing package identity or release provenance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LP-SPEC-042 | Every first-party registry source MUST declare banner media plus one to five gallery items and MAY declare one Overview image only for a materially different full-screen state. A declared Overview MUST use a different governed story from the banner. Each item MUST expose a 1200x800 split preview and 2400x1600 split, light, and dark lossless-WebP outputs. Capture and card instructions MUST remain source-only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| LP-SPEC-043 | Registry capture MUST render each distinct story once per light and dark theme at a 1200x800 CSS viewport and 2x density, cache by story and theme, and apply an exact corner-to-corner dark-upper-left/light-lower-right diagonal over half of the affected product area. Marketing copy MUST be measured and painted with the bundled Inter font inside its fixed left column, with a clear 64px gap before the product frame; missing fonts and measured overflow MUST fail capture. It MUST reject stale, upscaled, malformed, or mismatched outputs and MUST NOT create or approve Visual Delta baselines.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| LP-SPEC-044 | Full-workspace Autodocs families, including registry-media stories, MUST use the shared padding-free Docs canvas and render each story in an isolated 700-pixel-high iframe. A repository-local specification audit MUST inventory these families and fail when a story omits the shared contract.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LP-SPEC-045 | Autodocs stories rendered through a Storybook-only demo, harness, or fixture MUST provide complete `docs.source` metadata with copyable public package usage. The canonical specification validator MUST reject missing source fields and source that exposes demo, harness, fixture, or Storybook `args` boundaries.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LP-SPEC-046 | Governed component Autodocs MUST identify the actual public component, provide non-empty component and story descriptions, and expose only that component's public properties. Injected application objects MUST remain documented but non-interactive, and story-only harness properties MUST NOT appear in Properties. A repository-local audit MUST fail closed on omissions or component drift.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| LP-SPEC-047 | The release builder MUST derive the Svelte compiler version from the root frozen lockfile and reject missing, ranged, or mismatched installed compiler state before producing plugin archives.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LP-SPEC-048 | The repository MUST run `pnpm audit` on every change through the root `check` and `ci:release` scripts and the CI quality job. Fixable findings MUST be resolved with declared ranges or workspace overrides in the same change as its lockfile. Known unpatched advisories MAY be ignored only through committed `pnpm.auditConfig.ignoreCves` entries.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| LP-SPEC-049 | A plugin with `private: true` in its package manifest MUST be parked. Active catalogs, recursive build/check/test tasks, Storybook, packing, registry discovery, metadata dispatch, and both release routes MUST exclude it. Direct release selection and stale plans containing parked coordinates MUST fail closed. Community MUST remain parked for this release; its source MUST remain retained. Static schema and build-helper consumers MUST use API exports. Relay-only tooling tests MUST remain retained in a separate deferred lane.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

| LP-SPEC-050 | Release runtime builds MUST preserve exported plugin entrypoints and emit resolvable module workers with their required chunks inside the signed archive. Worker dynamic imports MUST remain relative to an emitted worker file and MUST preserve initialization order. A worker MUST NOT import a relative chunk from a blob or data URL. |
| LP-SPEC-051 | Dependency-image publication MUST run only on main under one serialized source-owned producer. It MUST attest the staging index before promoting those exact bytes to the full input-identity lookup tag, reuse verified identities and reject unavailable or conflicting promotion state. It MUST NOT write digest-pin PRs or update the checked-in dependency pin. Superseded bot reviews MAY be closed only after replacement producer and consumer qualification. |
| LP-SPEC-052 | Production CI MUST retain the release plan, npm tarballs and checksums, and signed archives and checksums before publication. Artifact discovery MUST enumerate those public release files and fail closed on an empty upload; temporary private signing keys MUST remain outside the retained paths. |

Plugin behavior corrections use an independent package patch changeset and
retain focused owning-package checks plus real consumer Storybook acceptance as
release evidence. Preparing that candidate does not authorize npm publication,
public release assets, or registry dispatch.

Under LP-SPEC-016, generated version PRs MUST use the existing dependency App
with contents/PR writes scoped to this repository. The workflow token MUST
remain read-only and checkout MUST NOT persist credentials. Token creation
MUST follow public-package eligibility, and missing App credentials MUST fail
without falling back to the workflow token. The version step MUST NOT publish
packages or create GitHub releases; ordinary candidate CI remains required.
Registry media refinement MUST preserve the fixed story IDs and output
dimensions while strengthening each story's final-state assertions. Shared
fixtures MAY stabilize source-specific diagnostics after the real provider has
produced them, but MUST keep the editor and Problems collections consistent.
Applying that changeset to a release candidate MUST update the selected package
metadata and each owning plugin chapter together, then pass the complete
tarball, rootless-payload, portable-proof, and clean-consumer preparation gate
before approval.

Transcripts is an active catalog package so Storybook and metadata checks can
see its preview. Registry media selection includes
`Plugins/Transcripts/Registry Screenshots`. The release workflow offers the
package. A panel demo may add vault files, merge caller configuration
into the app seed, and preset the main document in the workspace seed, so the
shell's first frame is that page.

PDF is an active catalog package so Storybook and metadata checks can see
its preview. Registry media selection includes
`Plugins/PDF/Registry Screenshots`. The release workflow offers the package.
This slice does not add it to a host profile.

Canvas is an active catalog package so Storybook and metadata checks can see
its preview. Registry media selection includes
`Plugins/Canvas/Registry Screenshots`. `Plugins/Canvas/Features` is an
application story family for each canvas node and connector. The release
workflow offers the package. This slice does not add it to a host profile.
`@xyflow/svelte` is bundled in the package and is not a host external.

CSV is an active catalog package so Storybook and metadata checks can see
its table preview. Registry media selection includes
`Plugins/CSV/Registry Screenshots`. The release workflow offers CSV and
`@lapis-notes/docx`. This slice does not add either package to a host profile.
The Markdown image URL lease is a package patch and does not change how that
package is published. The vendored DOCX editor stays bundled and does not
change how packages are published. Storybook and the plugin release build
polyfill the Node builtins that the DOCX PDF export worker imports. That
polyfill is a build-host detail and does not change how packages are published.

The shared development host resolves published Mira `~0.1.4` together with
mira-editor, mira-plugin-ai, and mira-plugin-mermaid `~0.0.3`. Design Core
stays on the published `^0.7.4` range. Storybook keeps prebundling
`@lapismd/mira/**`, including that line's CommonJS highlighter dependencies.

Shared Storybook imports API's public `build/vite` helper for prebuilt Turso
client and worker modules. The helper is shipped by its owning package; consumers
do not copy its transform or rewrite dependency files. The retired shared AI controller bridge and catalog are absent under
LP-SPEC-061. Shared Storybook does not attach that legacy service; surviving
plugin stories retain their public App/workspace boot and acceptance.

Nostr release publication and head renewal remain deferred behind `NOSTR_RELEASE_ENABLED`. Static publication uses the separate `STATIC_RELEASE_ENABLED` switch, the existing `release.yml` trusted-publisher identity, and the protected first-publication gate. The protected static-publish checkout retains full source ancestry so dependency-intake qualification compares the selected source with its parent before any publication or registry dispatch. A rerun skips a published npm version, leaves a different tarball, leaves an existing GitHub release whose .lapis-plugin asset differs, and still creates a missing GitHub release. A package the trusted publisher rejects does not stop later packages, and provenance stays on. Markdown dependents declare `^0.2.0`. Until that release exists, the workspace install links the local Markdown package, and package checks wait for its build so the embed export exists.

Compiled renderer archives use `svelte/renderer/<compiler-version>` host contracts
for Svelte and its declared browser runtime exports. The host provides these
entries through its own Svelte module graph. Original private host specifiers stay
private; compiler-version drift and unsupported renderer contracts fail closed.
Npm packages keep ordinary Svelte imports and portable peers.

Browser runtime builds replace `process.env.NODE_ENV` with the production
constant during bundling. Library-mode dependencies must run without a Node
`process` global; the browser regression exercises the actual TanStack table
implementation used by Bases. No process or environment shim is installed.

The static release uses `@lapis-notes/api/registry/schema` for structured notes.
Community protocol tooling and its tests remain deferred and do not participate
in the static CI dependency graph. No Community publication is a static prerequisite.

The AI harness catalog repair carries an independent AI patch changeset. Its
npm package and locally signed review archive must retain identical source and
version coordinates; local review does not activate publication.

History's comparison-toolbar layout repair carries an independent patch
Changeset. It changes packaged component markup and CSS, with no host-module,
manifest, dependency-range or signing-contract change. Local review consumes
the rebuilt public package; production publication remains separately gated.

CI consumer fixtures use independently generated ephemeral registry and release keys.
They verify exact source/version archives through the static candidate verifier,
export only public trust keys, and remove private signing material before artifact upload.
They neither activate publication nor alter production trust.

The parked Sync catalog has its own tracked registry lockfile. CI installs it
with `--ignore-workspace --ignore-pnpmfile --frozen-lockfile` alongside the root
frozen install, which omits the local pnpmfile checksum, so clean Storybook jobs receive its icons and QR dependencies.
Sync remains excluded from recursive workspace tasks and release selection.
The review graph consumes released Design Core 0.4.0, retaining the Settings fixes.

The private `pnpm dev:sync` review host uses built plugin entrypoints and
released host packages with persistent browser storage. Its loopback-only
control-plane proxy supports connection acceptance without activating Sync
publication, enrollment or content transfer (LN-SYNC-042).

The static catalog build has a bounded 6144 MiB Node heap. The default 4 GiB
heap exhausts while compiling the complete catalog with private Sync enabled;
the build budget does not alter interaction, accessibility or artifact gates.

The Vitest Chromium provider selects Playwright's `chromium` channel for the
current headless browser, rather than its legacy headless shell. The recorded
full-shard regression closes that shell's browser connections before the last
file; the same complete shard passes in the selected channel. Each interaction
container provides a 2 GiB shared-memory mount because Docker's 64 MiB default
closes Chromium, and each quarter runs as two sequential eighths so one browser
does not hold every file. Assertions, accessibility checks,
isolation and the four-shard catalogue remain unchanged.

Shared repository-history qualification consumes its public built entrypoints
from the private catalog host. The catalog tooling uses patched Storybook
10.6.2 and Vite 6.4.4/7.3.7 or newer within their existing major versions;
Vitest 4.1.12 or newer qualifies the browser mocker boundary. Audit failures
are repaired without new advisory suppressions. Optional feature peers are
supplied explicitly by hosts rather than auto-installed by pnpm. The published
History client resolves from the registry through its portable public peer range;
old archive receipts remain historical evidence.

LN-HIST-015 uses the existing repository controller export wildcard for an
optional acquired-guard observer. It changes no package identity, host module
allowlist, archive authority or signing boundary. The independent History
Changeset retains the ordinary release gate.

The private native plugin-services crate is a recorded Rust migration
prerequisite, separate from npm publication. Its own Cargo lockfile qualifies
the native parser; Notes consumes it through an explicit temporary sibling
dependency. Shared renderer fixtures compare existing metadata outputs without
changing published plugin contracts or release coordinates.

Application panel fixtures own a full viewport even when the browser test host
omits Storybook body classes. Plays verify the actual viewport height before
checking placement; isolated Docs canvases retain their explicit 700px height.

The in-progress CSV editor metadata remains a registry-semver development graph;
local archive qualification does not approve its npm or runtime publication.

Npm import-containment checks inspect the actual packed JavaScript inventory.
Excluded compiled tests cannot block a package; any shipped test remains subject
to the same containment boundary. Clean package builds select the owning source
root explicitly when it differs from `src/lib`.

Archive-backed source qualification audits the actual installed dependency
graph under LP-SPEC-057. Source manifests/lockfiles remain portable, and native
service ownership and publication gates retain their existing contracts.

## Active manifest regression coverage

Release-tooling coverage compares metadata dispatch and active package selection
against independently read package names and runtime manifest IDs. It excludes
`private: true` plugins without assuming a fixed active-package count. Fixtures
cover changing active counts, private plugins, non-plugin folders and malformed
runtime manifests. Payload source identity, parked selection and portable-lock
checks remain enforced under LP-SPEC-049.

## One dependency-patch authority

Existing dependency patches are declared together in `pnpm-workspace.yaml`.
Package-level `pnpm.patchedDependencies` must not shadow that workspace table.
The committed registry lock retains each resolved lifecycle patch hash and no
local pnpm-hook checksum or machine paths. Regeneration uses the pinned pnpm
version with local hooks ignored; it changes no patch body, release coordinate,
native algorithm or selected consumer archive. Required source, consumer and
audit gates remain independent of lock generation.

The CSV registry screenshot family participates in the existing application
composition guard through its real public workspace shell. Recording that
coverage class changes neither the capture stories nor signed plugin payloads.

The optional Repository backup selection contract is an independent History
patch under LN-HIST-018. Its public npm/controller exports and runtime archive
retain one source identity; qualification keeps legacy services compatible.

Graph native intake uses the verified current API archive for admitted pending
operations. Its settings repair is packed at the owning source snapshot; npm
publication and signed plugin artifacts remain at their separate release gates.

Notebook canvas compatibility prepares a Markdown patch Changeset with registry-portable ranges; publication, signatures, archive reproduction and consumer qualification remain behind integrated UI approval and the explicit release gate.

The approved final cohort MUST consume registry Core 0.9.0 through portable
ranges. Markdown's patch release retains its qualified older Core hosts; the
catalog verifies 0.9 without source archives. Exact refreshed-head CI and normal
package/signature/deployment gates MUST precede its authorized publication.

The cohort also requires a dependency-only History compatibility patch because
its custom settings page shares API controller types. Preserve an independent
patch intent; Markdown-only publication MUST NOT silently select History or any
other plugin. Versioning and publication remain separate owner gates.

The private catalog development dependency on History uses `^0.2.0`, matching the existing workspace package and API 0.2 host cohort. This avoids accidentally installing the obsolete 0.1.4 registry host graph during Markdown compatibility lock refresh; History and CSV runtime source remain unchanged.

The History patch Changeset carries the left status bar placement and native remote Settings search improvements into the next version PR under LP-SPEC-029. History publication remains subject to LP-SPEC-016.

The document release recovery prepares DOCX 0.2.1, PDF 0.2.1 and Slides 0.1.2 through Changesets and the existing LP-SPEC-016 qualification gates. Their earlier npm versions and signed GitHub assets remain immutable; native service revisions and host-profile adoption retain their separate owning-consumer gates.

The Bases kanban view consumes the Design Core Kanban Board family through its
public `./workspace/kanban` subpath, with Bases and its catalog requiring the
registry range `^0.12.1` for the configurable card and Activity contracts,
including independently bordered sticky Activity headings. Its
`@lapis-notes/bases` minor release MUST
wait for the Design Core release carrying the board's card-open and read-only
move contracts, and the publishable manifest MUST reference that release with a
normal npm semver range; temporary local-archive validation setups MUST NOT be
committed. Versioning and publication remain separate owner gates.

The Bases Kanban catalog includes portable role, task and research Markdown fixtures. These examples boot the existing public plugins and carry no runtime dependency on the CV Studio checkout.
History's independent compatibility patch admits the released Core `^0.12.0`
cohort so its settings-page component and API registration share nominal
controller identity when the Bases catalog moves to that provider.
The lockfile MUST resolve History and the catalog to the same released Core
provider when qualifying this patch cohort.

Pinned validation-tool downloads retain their exact upstream release, filename,
archive SHA-256, root-executable and version admission. A transient release-URL
HTTP or transport failure MAY use GitHub's official asset API for that same
release and unique filename. Both paths MUST verify the same pinned digest;
corruption, permanent HTTP failures, ambiguous asset identities and API failures
MUST fail closed. Each request is bounded to 30 seconds and API fallback is
attempted at most once (LP-SPEC-036).

Bases registry media includes five declared gallery cards: table, cover cards,
grouped list, Kanban and Activity. Capture inputs remain source-owned metadata
and assets; package qualification verifies that registry.json retains those
entries. Generating private acceptance data does not dispatch registry updates
or publish new plugin versions.

The History transient-feedback patch is qualified as an unpublished source candidate under LN-HIST-019. Local npm-pack and deterministic payload verification do not authorize npm publication, signed public assets or registry dispatch; those remain separate release gates.

## Bases compatibility evidence

Under LN-BASE-045, the CI unit job MUST run `pnpm audit:bases` independently of the package test cache and retain the compatibility reports as artifacts. Known compatibility gaps MUST remain explicit evidence; this audit MUST NOT replace normal package, browser, accessibility or release gates.
An independent advisory job MUST compare current upstream documentation with the reviewed snapshot and retain its drift report. Network failures and upstream changes MUST remain visible without changing the blocking offline acceptance result.

Imported Bases filter fixes retain normal npm patch delivery and the existing model/write format. LN-BASE-003/004 qualification distinguishes source and real-App catalog evidence from later registry consumer adoption.

LN-BASE-046 ships as a separate Bases patch group; its expression compiler remains private and the public document model/write format is unchanged.

LN-BASE-047 is a separate value-helper patch group. Audit disposition metadata preserves the distinction between corrected defects, intentional native behavior and deferred host features; no release is implied by local validation.

LN-BASE-048 collection compatibility is a separate Bases patch group delivered through normal npm ranges; private query registrations do not add public exports.

LN-BASE-049 is a separate Bases patch group. Moment is a bundled registry dependency for the documented date-format language; no host import or public export is added.

Canvas touch gestures and explicit selection remain plugin-owned under LN-CANVAS-051/052; native acceptance must drive real touch input.

Canvas web cards own HTTP(S) admission and explicit sandboxed previews under LN-CANVAS-054/055; remote frame loading must not mutate vault content.
Text-to-note conversion uses the owning App and a captured board operation under LN-CANVAS-056/057. Installed runtime acceptance must verify lossless replacement and retained-note undo; publication remains a separate gate.
PNG export is bundled under LN-CANVAS-058/059 using a normal html-to-image registry range. Runtime acceptance verifies actual PNG output and privacy choices; export adds no publication or host profile authority.

Bases runtime descriptors MUST declare the exact versioned Svelte store host
module emitted by the Design Core 0.13 intake. Metadata synchronization MUST
retain that declaration, and the existing emitted-import audit MUST reject
archives whose shared-dependency list omits it. No raw private Svelte imports
are admitted.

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

Canvas Review and Contrast join the audited application-story inventory. Panel and registry examples share an offline coastal research board; Canvas media is refreshed from its fixed declared story IDs before packaging.

Skill contributions carry their complete authored directories in both npm and signed plugin payloads. `stagePackagedSkills` rejects symlinks and missing entrypoints; metadata synchronization keeps `skills.json` tied to the owning package version. Explicit vault updates use installation receipts rather than replacing arbitrary agent files.

Signed skill archives and npm assets are byte-compared in [archive qualification](../records/2026-11-14-plugin-skill-archives.md), including every skill body and license.

Catalog acceptance may select a checkout-local Vitest browser API port with
`LAPIS_PLUGINS_BROWSER_TEST_PORT`. The port must be an integer from 1 to 65535;
the default remains 63422. This isolates independent workspaces without changing
published package metadata, runtime admission or release artifact generation.

History's optional target-aware remotes service is a public package contract.
Generated/packaged declarations and consumer acceptance must qualify it through
public exports while preserving existing backup-only host compatibility.

Under LP-SPEC-010, compatible internal peer updates MUST preserve the declared
independent bump; out-of-range peers MUST retain major-version escalation. The
frozen Changesets 2 CLI uses its range-aware peer option, guarded by a real CLI
regression for both cases. [Peer release qualification](../records/2026-11-14-skill-release-peer-versioning.md)
records the Markdown 0.3 peer intake without native or publisher-authority changes.

History remote-management public exports use an independent minor release. The
optional service contract is additive; each native host explicitly adopts the
new package cohort after its own integration qualification.

The remotes catalog resolves the published API 0.6.2 patch and its registry
integrity, replacing the ignored development archive used to qualify the source
fix. The root range makes the required projection correction explicit.

Registry dependency intake MUST refresh compatibility-report dependency provenance
through its guarded provenance-only command when the installed API changes.
Behavior expectations and visual baselines remain independently governed.

Host-cohort qualification includes the published UI 0.2 peer accepted by API
0.6. AI and Markdown retain UI 0.1 compatibility while admitting UI 0.2;
release preparation must not publish a contradictory API/UI peer combination.

The History source/review guard patch carries an independent patch Changeset.
Local npm-pack, deterministic payload and synthetic signature checks qualify
package content only. They do not publish version 0.3.1 again or authorize
substituting local packages in consumers; final delivery uses a new registry
version through the approved GitHub release workflow.

The LN-HIST-021 native remote composition family is classified as application
coverage under LP-SPEC-054. It mounts the real enabled RepositoryPlugin in the
public WorkspaceShell with a memory-only host adapter. Its shared App bootstrap
keeps unchanged defaults for existing stories; full catalog interaction/axe and
package qualification remain distinct from either native application's delivery.

Bases, Canvas and Markdown package their skill references recursively. Public skills.json, actual npm tarballs and signed archives MUST retain every authored reference byte. The independent patch Changeset describes this content correction; publication and host intake remain separate gates.
[Qualification evidence](../records/2026-11-15-lapis-skill-references.md) retains source checks separately from consumer delivery.

History remote-action keyboard correction carries an independent patch Changeset.
Registry ranges and public exports remain unchanged; the new patch must pass
GitHub package/archive release qualification before final host adoption.

The November16 pilot intake uses registry API0.6.7, UI0.2.2, Workspace0.4.7,
Core0.13.4, repaired Mira Editor/Mermaid0.0.5 and Deno-free validator0.2.1.
[Its source record](../records/2026-11-16-first-party-pilot-intake.md) separates
normal package ranges, the ten independent runtime patch intents and a
provenance-only Bases audit refresh. Native services, signing authority and
held hosts are unchanged; publication still needs its existing exact-source gates.

Registry-fixture development now selects patched i18next 26 through its normal
private root range. The fixture's ordinary audit remains mandatory, and this
refresh creates no plugin release, public artifact or registry dispatch.

The private fixture root adopts published API ^0.6.14 alongside patched
i18next 26. It adds no plugin release intent or public registry dispatch.

Registry fixture validation retains patched cross-spawn 7.1 and ws 8.23
security ranges. Frozen installs and the normal audit, package and artifact
checks remain required before a consumer advances its fixture source pin.

Registry builds resolve the patched minimatch 11.0.10 through the existing
Notes API dependency range. Package and archive coordinates are unchanged.

Signed plugin payloads can contain an optional self-contained read-operation
module and its catalog. The package runtime and the headless provider are
separate package entries.

The current source policy covers all thirteen consumed external first-party
packages and seventeen active importers. New uncovered package or importer
edges fail the ordinary offline intake guard before any specification exemption.
