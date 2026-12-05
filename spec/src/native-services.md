# Native first-party plugin services

The native plugin browser can display catalog icons using verified registry image references before a plugin is installed.

The native host can verify declared skill files from a vault installation without executing its renderer or acquiring a plugin service grant.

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

LP-SPEC-016's shared version-runtime guard operates only in releasable package
version preparation before the writer App token. Its qualified Node24 recipe
does not activate or rewrite any native/frozen service task; native admission,
producer lifetimes and separate publication approvals retain their owners.

LN-HIST-021 additionally admits an optional native synchronization observation
port. The App-owned observer polls only passive status and sends explicit user
commands with retained revisions, candidates and apply identities. Core owns
capture, merging, guarded application, scheduling and publication; detaching the
presentation cannot create another scheduler or replay a failed command.

LN-HIST-020 presentation may read retained native status after a failed command response. That read must remain passive: it grants no credential access, re-execution, publication or reconciliation authority. Native adapters retain accepted-work lifetime and durable request identities.

The LN-HIST-020 remote UI review receives catalog-owned memory adapters only.
It introduces no native credential custody, repository write admission or host
service registration. Those remain separate native implementation and consumer
acceptance slices after UI review.

Raising the Hono override to 4.13.16 repairs the MCP-SDK audit path. It
introduces no native producer, service or transport.

Canvas 0.3.0's registry changelog override is presentation metadata. It
introduces no native producer, service or transport.

The Design Core 0.12.4 dependency intake keeps History settings components and
their owning App registration on one compatible shared package identity.
Public settings, runtime ownership and native service contracts remain intact.

Canvas palette resolution and accessible reading controls introduce no native producer, service or transport. Explicit edit buttons remain inside the existing App input fence; the upstream Mira preview fix retains parent editing-session ownership (LN-CANVAS-041).

Canvas keyboard navigation is scoped to its owning rendered board. Camera state is presentation-only; its help dialog shares the existing App input fence and creates no native service or durable writer (LN-CANVAS-048).

Connector endpoint editors and empty-space connection drops use the existing protected parent board writer (LN-CANVAS-046/047). Navigation does not create a writer; reconnection does not bypass App guards.

Canvas background dialogs use the existing parent editing guard. Image reads and URL disposal belong to each mounted surface; background changes introduce no writer or native service (LN-CANVAS-044/045).

Canvas layout flushes existing virtual editors through the parent board controller before one document mutation (LN-CANVAS-042). App input protection and native producer admission remain unchanged; layout introduces no separate writer or service.

Read-only Canvas source listeners and nested rendering remain renderer-owned. Virtual text links delegate public vault reads while their edits retain the existing parent producer; native admission and installed-release qualification remain unchanged (LN-CANVAS-037).

Canvas creation dialogs share the App producer input fence, and clipboard snapshots do not acknowledge pending native/virtual text (LN-CANVAS-032/034). Authoring/history is renderer-owned; native service and installed release identities remain unchanged.

Canvas virtual editors now participate in synchronous producer holds, protected native saved-text refresh and reviewed recovery (LN-CANVAS-029/030/031). Native admission uses the public App contract; this source qualification does not claim installed native Desktop release acceptance.

Canvas registers its board writer through the public App editing-session registry and awaits native admission when present (LN-CANVAS-027). This qualifies producer admission and protection contracts, while installed native Desktop release acceptance remains separate.

Canvas queue qualification (LN-CANVAS-024/025/026) covers captured board writes. The separate App/native producer admission evidence is LN-CANVAS-027; pending embedded buffers are covered separately by LN-CANVAS-029/030/031. Producer qualification MUST NOT be presented as native release acceptance.

Canvas editable-document validation belongs to the Canvas plugin (LN-CANVAS-005). Native Search retains its separately tested tolerant canvas-text extractor; it MUST NOT become an editable-file repair or persistence authority.

Dependency-image cache selection and publication under LP-SPEC-036/051
MUST NOT change native service revisions, runtime installation authority or
plugin archive identity. Native admission continues to use signed release
coordinates under LP-SPEC-002. The retained deferred release route keeps its
legacy pin resolver; active consumers use the verified shared resolver.
The shared verifier repair under LP-SPEC-036 selects one exact main-workflow
certificate identity; native admission still requires its separately signed
release coordinates after cache verification and frozen source installation.

The Bases embed catalog renders file and fenced Board/Activity instances with
an explicitly owned App. Read-only Search and Filter change only the embedded
query; no native writer, metadata parser revision, or installation authority
is introduced by this presentation slice (LN-BASE-008/011).

<!-- dependency-automation-policy -->

The lock-only CodeMirror Lint 6.9.8 and React/React DOM 19.3.1 stabilization is
reviewed independently from the current first-party dependency receipt. It
changes no native service, host authority, manifest range or release artifact;
the frozen root graph remains the only graph admitted by native and browser
qualification (LP-SPEC-024).

Bases consumes the released Core 0.12.3 repeated-embed accessibility repair through normal npm ranges. The root validation graph and Bases resolve the repaired Core package with their compatible UI peers; this browser renderer intake changes no native service revision or installation authority.

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

Native hosts installing a retained static archive use its original signed
source identity. Registry dispatch verifies that identity against the immutable
release tag rather than assigning the rerun's source commit. This release-tool
boundary preserves the archive bytes, runtime descriptor, native service pins
and host-owned installation admission; it introduces no native service API.
LP-SPEC-016 recovery retains the signed source identity across partial npm
publication and failed-job retries. Native installation admission consumes the
verified published archive after the selected npm/GitHub publication completes;
an operator's successful publisher-configuration audit supplies no installation
or native-service authorization.
Release bundling inlines `@lapis-notes/markdown` instead of admitting it as a host module. Plugins declare the editor and renderer host modules that inlined Markdown leaves external. This does not change a native service.

Approving Bases and History version eligibility changes only npm release
selection. The private native service crate stays separately qualified and
Git-pinned; this intake adds no Rust publication or native algorithm change.

API 0.2.3 settles browser Sync initialization before its owned cleanup. The
root and independent Sync validation graphs take that published repair while
preserving qualified Rust revisions, native algorithms and host capabilities.
Final hosted/native acceptance remains with each consumer.
Retiring the unsupported live-Deno review driver changes no LN-NATIVE-005
algorithm, fixture or source pin. The parked browser review remains available;
native account and process acceptance waits for the planned Rust/Tauri host.
Core 0.7.4 is the verified registry renderer input for both graphs. Retain the
canonical root Bits patch when building runtime bundles; changing this npm
input does not advance or replace a qualified native Git revision.

The browser panel-story host starts and drains the API-owned vault-change
service so managed renames rebind existing file views after writer guards
release. This ordinary host projection adds no native writer, persistence
fallback or alternate admission path. Native service qualification remains
separate from the focused editor-chrome stories.

Markdown preview admission adapts the App-owned native editing-intent port;
it retains the public Mira input lease and existing conditional text writer.
This binding adds no Tasks/plugin transformation engine, Rust policy or
independent persistence owner to the renderer. Native algorithms and host
selection retain their existing owning-package gates.

The private `crates/lapis-plugin-services` crate owns transport-independent
first-party algorithms for the shared Rust migration. It has no Tauri, HTTP,
database, application scheduler or renderer dependency. Published npm plugin
contracts and the standalone browser implementation remain unchanged.
Specification search uses that published validator and the system QMD binary.
It adds no native service, writer, or renderer owner.

Search settings recovery refreshes its retained plugin and mounted panels through
the public owning-App configuration events. Changed embedding and chunking data
uses the existing admitted native controls; recovery neither writes the settings
again nor adds a renderer indexing owner. The pure native service algorithms,
source pins and host-specific owner cutover retain their separate gates.

## Requirements

| ID            | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LN-NATIVE-001 | The native Markdown extractor MUST retain the existing renderer extractor's frontmatter, heading, link, tag, heading-context and UTF-16 position results. Shared fixtures MUST qualify both implementations, including serialized YAML 1.2 scalar, Unicode, alias and invalid-input outcomes.                                                                                                                                                                                                                         |
| LN-NATIVE-002 | Native Markdown cache identity MUST use the retained MD5 of the UTF-8 source bytes. Application policy MUST own index publication and unattended lifetime.                                                                                                                                                                                                                                                                                                                                                            |
| LN-NATIVE-003 | The native Markdown parser version MUST change when metadata interpretation changes so unchanged source bytes cannot reuse stale derived metadata.                                                                                                                                                                                                                                                                                                                                                                    |
| LN-NATIVE-004 | The native Canvas Search extractor MUST preserve the retained built-in provider’s ordered field extraction, blank-value filtering and original-source fallback. Shared complete outcomes MUST qualify both implementations. Application services MUST own provider selection, configuration, source admission and publication.                                                                                                                                                                                        |
| LN-NATIVE-005 | Pure Rust Sync algorithms MUST remain independent of Tauri, HTTP, databases, renderers and application scheduling. Their protocol codecs MUST match the retained TypeScript engine through a shared frozen complete-output corpus, including expected failures. NIP-01 identifiers and BIP-340 signatures MUST be recomputed and verified for every accepted outer and attested event; mutable verification caches MUST NOT authorize changed records. Runtime parity and native host adoption retain separate gates. |

The native Markdown service also provides strict frontmatter inspection and
per-key patching for saved notes. Patches MUST preserve the Markdown body and
unrelated YAML source, compare the reparsed result with the intended mapping,
and refuse malformed documents or layouts that cannot be safely edited.
File admission, version checks and publication belong to the host.

LN-NATIVE-005 now qualifies the protocol and runtime algorithm corpus, including
one normalized checkpoint-to-applied-tip history. It does not qualify durable
repositories, filesystem mutation, custody, scheduling, server participation or
native host selection. Those effects remain owned by later shared-core, Server
and Desktop stages.

The membership parity slice remains a pure transition over a verified record,
owner-approved public membership, installed epoch numbers and an ancestry
predicate. Signature/key custody and ancestry retrieval remain explicit caller
boundaries. This closes current/retired identity and revoked-device cutoff
outcomes without introducing a database, network client, filesystem effect or
application scheduler.

Authenticated incoming-graph validation and reconciliation are likewise pure.
The caller supplies records only after signature, ciphertext and object-graph
authentication. The shared algorithms reject missing/cyclic ancestry,
mismatched parent/HEAD references and incomparable merge bases while retaining
verified alternate encrypted archives for one immutable signed event. Fetching,
durable staging, authority lookup and current-file observation remain explicit
host responsibilities.

Stable publication retry and guarded-apply recovery now share complete-output
transitions with the TypeScript engine. Publication admission distinguishes
staged, accepted and applied receipts without regenerating outbox identity.
Apply recovery validates a durable prefix of idempotent receipts, prototype-
shaped operation IDs and paths, the expected whole-vault generation set and a
recovered mutation result before it can record progress or finalize. The Rust
transition performs no filesystem or repository I/O; durable receipt storage,
exclusive mutation ownership and crash qualification remain host-owned gates.

Three-way merge planning is now the next shared pure transition. Both engines
produce the same automatic outcomes and explicit text, binary, delete/edit,
same-path-addition and stable-identity divergent-rename conflicts. Complete
materialization fixtures cover collision-safe keep-both naming and reject
incomplete decisions, stale content generations, obsolete conflict IDs and
resolved-text choices for binary content. The transition emits candidate files
only; guarded application and durable merge publication remain separate host
and runtime responsibilities.

The final normalized history composes the same persisted checkpoint/outbox
identity, exact publication acknowledgements, authenticated incoming graph,
fast-forward reconciliation and three-step apply recovery into one resulting
tip and vault-generation outcome. This closes algorithm-composition parity; it
does not substitute an in-memory fixture for the real-disk and crash boundaries
owned by the next native-storage stage.

This intake covers the existing lightweight metadata extractor. Task, custom
projection and extension processors remain separate migration work. It neither
loads JavaScript into the Rust service nor qualifies either host's owner cutover.

## Catalog validation integration

Native hosts consume the same Bases presentation package as the browser
catalog. Purpose names for its filter, grouping, sort, summary and settings
controls remain plugin-owned presentation; runtime bundles and host intake must
qualify the same source revision as the npm package. The native service interface
and metadata outputs retain their existing contracts.

Docker catalog qualification supplies checksum-verified prerequisites before
resolving its temporary install graph. This changes no native Markdown parser
contract or output; native service acceptance and registry-only release
qualification remain separate. The native migration source stays pinned by
Notes rather than being inferred from a mutable checkout.

Repository backup services may expose LN-HIST-018's optional persisted
selection contract. Plugin start/stop then observe passively, configuration
events reconcile presentation, and native services own saved selection and
capture lifetime. Legacy services retain their behavior.

CSV externalizes `@lapis-notes/api/editor/core` and `@codemirror/search` as
host peers. That metadata synchronization changes no native Markdown parser
behavior. Its native migration contract remains the independently owned pure
service boundary, with source and renderer qualification recorded separately.
Including `Plugins/CSV/Registry Screenshots` in registry media selection
changes no native Markdown parser behavior. Including
`Plugins/Canvas/Registry Screenshots` in registry media selection,
`Plugins/Canvas/Features` as application stories, and bundling `@xyflow/svelte`
inside the canvas package, changes no native Markdown parser behavior. Leasing ordinary Markdown image
URLs through the owning vault uses the public Mira asset hooks and changes no
native Markdown parser behavior. The shared panel fixture's complete
`Assets/map.png` and its fetchable resource URL change no native Markdown
parser behavior. Merging caller configuration into the shared panel demo seed
changes no native Markdown parser behavior. Bundling the vendored DOCX editor changes no
native Markdown parser behavior. Polyfilling Node builtins for the DOCX PDF
export worker changes no native Markdown parser behavior.

Archive-backed source qualification audits the actual installed dependency
graph under LP-SPEC-057. Recorded unpatched audit exceptions add no native
service. Local Storybook interaction uses eight browser shards. An isolated checkout can select its strict browser API listener with `LAPIS_PLUGINS_BROWSER_TEST_PORT`; this changes no native engine or test admission. Pull-request CI runs four parallel shards. Each quarter is two sequential browser eighths with a 2 GiB shared-memory mount. The pull-request unit job and static publish install checksum-verified jj 0.45.1 before release checks. Static publish retains full source ancestry for the dependency-intake comparison; this adds no native runtime authority. Story composition lists tracked files with git ls-files. An already published npm version whose tarball differs stays on the registry, later packages continue, an existing GitHub release whose .lapis-plugin asset differs stays in place, and a missing GitHub release is still created. A trusted-publisher rejection does not stop later packages. Sync tests are skipped. Source manifests and the root lockfile stay portable and omit the local pnpmfile checksum, and native
service ownership and publication gates retain their existing contracts.

## Release-test isolation

The active/private manifest inventory used by release-tooling tests does not
select a native plugin algorithm or change its recorded prerequisite revision.
Temporary Jujutsu snapshot fixtures retain their own exact base and source
ancestry without importing an outer application-validation revision. Native
Markdown/Search contracts, public archives and application lifetime remain under
their existing independent qualification gates.

Restoring registry-only npm dependency resolution and existing lifecycle-patch
hashes does not select another native Markdown/Search implementation. Native
crate prerequisites and application/consumer qualification remain separately
pinned while the normal source graph is repaired and validated.

Regenerating the tracked Bits UI lifecycle-patch hash for the Slider
destroyed-state document-handler guards (LP-SPEC-058) keeps the same
registry-only resolution and selects no other native Markdown/Search
implementation; the native crate stages and their host selections stay
separately pinned.

The authorized composed Bits UI 2.20.2 browser patch retains Link Preview and
Slider teardown and the upstream same-container focus repair. Its explicit root
registration changes the renderer dependency input only; native algorithms,
crate pins, admitted host capabilities and independent native gates remain.

## Frontmatter source parity

The shared retained corpus compares complete metadata through the existing JSON
persistence boundary. Literal U+0085, U+2028 and U+2029 MUST remain source text;
a reader MUST NOT substitute code points before parsing. YAML core scalar
types, alias values, duplicate rejection and single-document admission retain
the TypeScript extractor. Nonfinite scalar values use the retained serialized
JSON null representation. Public extraction and source UTF-8 hashing stay
independent of application scheduling and both host selections.

CSV registry screenshot application classification changes only the existing
catalog guard inventory. It does not alter native Markdown metadata or grant
a native/host adoption exception.

## Built-in Canvas Search source

The pure native extractor stages the retained Search provider under
LN-SRCH-034 without changing that TypeScript implementation. It extracts node
type, text, label, file and URL, followed by edge labels, retaining order,
duplicates and original nonblank strings. Blankness follows ECMAScript trim,
including its distinction between U+0085 and U+FEFF. Failed JSON parsing or
invalid collection/field operations return the original source. This stage
introduces no application writer, callback runtime or npm API; both host
selections and full provider/configuration scheduling remain separate. A main push opens a Changesets version pull request only when a changeset can bump a published package, and does not publish. A release
rerun skips an npm version already on the registry, verifies that tarball, and
creates any missing GitHub release without publishing again. Markdown dependents
declare `^0.2.0` and the workspace install links the local package until that
release exists. Package checks wait for its build so the embed export exists.

The Notebook canvas cohort dependency intake retains native-service contracts; compatibility evidence and remaining full qualification are tracked in spec/records/2026-10-31-notebook-canvas-compat.md.

The final Core 0.9 registry refresh changes no native service, plugin algorithm
or CSV behavior. Native source and host adoption remain separately qualified;
renderer dependency compatibility MUST NOT be reported as native acceptance.

History's Core 0.9 dependency compatibility repair preserves every repository
service and callback. Its native provider qualification remains distinct from
the renderer settings-page type check.

The document release recovery prepares DOCX 0.2.1, PDF 0.2.1 and Slides 0.1.2 through Changesets and the existing LP-SPEC-016 qualification gates. Their earlier npm versions and signed GitHub assets remain immutable; native service revisions and host-profile adoption retain their separate owning-consumer gates.

DOCX npm qualification bundles its browser-only WordCanvas graph and assets into the tarball. LP-SPEC-011 now checks the packed inventory for every literal relative JavaScript import, so checkout-only vendor files cannot qualify a portable package. Native service source pins and installation admission retain their existing ownership.

The Bases kanban view is a renderer-only addition: no native service, callback
or plugin algorithm changes. Its bundled archive payload remains rebuilt from
the same source commit and package version as the npm package.

Bases Markdown board reference scenarios exercise the renderer and in-memory App query boundary. Their fixture loading and grouping require no native-service transport or application-specific status model.

Configurable Bases boards use Design Core `^0.12.1` for shared presentation,
while embedded Markdown editing uses the App-owned query and file-editing services. Renderer verification may use checksum-verified
candidate archives on remote Docker while preserving all workspace dependency
security overrides and audit policy. Those renderer and packaging receipts do
not replace native-service qualification or authorize a native dependency change.
History's Core 0.12 compatibility admission binds its settings renderer to the
host's shared provider under the existing renderer qualification gates.

The validation tool installer may recover transient upstream release redirects
through GitHub's official asset API, preserving the same pinned archive bytes,
root executable and version checks. This changes no native service protocol,
parser ownership, runtime selection or host acceptance requirement.

Bases registry and record-view acceptance use explicit story-owned Apps and the
existing remote Docker transport. List activation reuses the owning plugin's
frontmatter writer; it introduces no native service, compatibility singleton
or additional application routing.

History feedback recovery preserves LN-HIST-016/019 passive observation: healthy status reads dismiss transient workspace notices without writing notification history. This changes no service admission, native owner, transport, mutation port or teardown authority.

## Bases audit boundary

The LN-BASE-045 offline query fixture starts at normalized metadata records.
It MUST NOT claim acceptance of native indexing, AppDatabase candidate pushdown,
or application lifecycle behavior. Those service boundaries retain their owning
native and application acceptance requirements.

Bases candidate limits under LN-BASE-004 are safe only when every predicate is lowered. Final PEaQL-only restrictions require complete paginated candidates before the view limit applies; no native service contract is changed.

LN-BASE-046 performs final expression/formula evaluation in Bases. It adds no native state, global App binding or database syntax contract.

LN-BASE-047 leaves host-specific this binding, typed file/link wrappers and real map-provider integration deferred under LN-BASE-012. Scalar helper fixes add no ambient App or native service state.

LN-BASE-048 collection callbacks are evaluated in Bases with lexical query variables and explicit note context; they add no ambient App state or host service contract.

LN-BASE-049 date and editor helpers remain source-owned query behavior. This change adds no host this binding, native service state or implicit App lookup.

Canvas touch gestures and explicit selection remain plugin-owned under LN-CANVAS-051/052; native acceptance must drive real touch input.

Canvas web cards own HTTP(S) admission and explicit sandboxed previews under LN-CANVAS-054/055; remote frame loading must not mutate vault content.
Text-to-note conversion uses public owning-vault creation and collision-safe paths under LN-CANVAS-056/057. Captured board identity prevents asynchronous completion from targeting a later file or owner.
PNG capture uses the owning browser document and a captured board operation under LN-CANVAS-058/059. It does not introduce a native writer, change the live camera or fetch remote resources for capture.

The Bases renderer metadata intake does not change native service ownership,
protocols, installation or native qualification. It only declares the existing
versioned browser store host module required by the refreshed registry graph.

The API 0.6 host intake retains the existing 0.2/0.4 peer lines and Canvas's
0.2.4 editing-session floor. Root qualification uses registry API 0.6.0,
File Explorer 0.2.8, Language Service 0.1.6, Workspace 0.4.3, UI 0.1.10,
Core 0.13.2 and Mira 0.2. [Release intake](../records/2026-11-14-skills-api06-release-intake.md)
separates published exports, signed skill assets and consumer rollout. No parked
package activation, native ownership change or publication bypass is introduced.

Release versioning retains the independent native qualification lanes while
refreshing Bases report provenance under LN-BASE-045. The provenance-only mode
MUST preserve native and TypeScript source fingerprints, accepted observations
and baseline outcomes; package version synchronization cannot admit a native
behavior change or replace native artifact acceptance.

The LP-SPEC-016 version-PR App authentication migration changes only PR creation
authority. Native service admission, signed artifacts and their qualification
lanes retain their existing ownership and checks.

Canvas review adds no native service or parser changes. Settings and selection use existing App protection and plugin configuration contracts; PNG export and note conversion retain their released runtime and ownership boundaries.

Native hosts consume skill asset data through public package exports or verified installed-plugin files. Skill installation belongs to the shared application service; plugin archives contain workflow text and grant no native execution authority.

The legacy AI skill-update command delegates to App skill management so the admitted native service retains write authority.

The optional History remotes port carries explicit targets, opaque credential
references, native configuration revisions and push review/status identities.
Its shared presentation controller neither authorizes endpoints nor retries
uncertain native mutations; host custody and publication retain authority.

Under LP-SPEC-010, compatible internal peer updates MUST preserve the declared
independent bump; out-of-range peers MUST retain major-version escalation. The
frozen Changesets 2 CLI uses its range-aware peer option, guarded by a real CLI
regression for both cases. [Peer release qualification](../records/2026-11-14-skill-release-peer-versioning.md)
records the Markdown 0.3 peer intake without native or publisher-authority changes.

The catalog's API 0.6.2 registry refresh changes no native custody or transport
authority. It supplies the source-owned optional-state projection fix needed by
History recovery interactions; cold host qualification remains separate.

The UI 0.2 / API 0.6 peer-cohort correction changes renderer package admission,
not native algorithms, service ownership, or protocol capabilities. Native
consumers retain their exact source pins and independent host qualification.

The History source/review guard patch changes no native custody, generated
command or transport authority. Native source identity is retained in renderer
parsing; session dismissal and withdrawn push capability remain presentation
rules. Production adoption and actual-host acceptance stay separate.

The approved LN-HIST-021 adoption binds the optional native remotes service to
one App-owned plugin controller. Settings, log actions and working-copy status
share its explicit target commands and secret-free observations. Push review
lives outside footer/settings lifetime; late replies are fenced on plugin close.
Native custody, scheduling, authentication and transfer admission remain in the
executing host. Hosts without this port retain legacy synchronization. The History status placement and Settings search patch changes only the renderer, with no native command or custody changes.

Skill supporting references are passive package assets. Adding Lapis syntax, view and source-ownership guidance does not execute renderer code or grant native writes. Existing receipt and full-directory update guards also protect nested references.
[Qualification evidence](../records/2026-11-15-lapis-skill-references.md) retains source checks separately from consumer delivery.

History remote-action tab order is renderer-only presentation. It does not
change explicit targets, credential custody, command admission, synchronization
semantics or native source identity. Disabled tooltips retain keyboard access.

The LP-SPEC-059 completion callback reads workflow metadata through pinned
coordinator code. It changes no native service, credential custody or plugin
runtime, and grants no native or publication authority. Existing functional
checks and excluded Nostr/Deno routes retain their current boundaries.

The November16 pilot intake uses registry API0.6.7, UI0.2.2, Workspace0.4.7,
Core0.13.4, repaired Mira Editor/Mermaid0.0.5 and Deno-free validator0.2.1.
[Its source record](../records/2026-11-16-first-party-pilot-intake.md) separates
normal package ranges, the ten independent runtime patch intents and a
provenance-only Bases audit refresh. Native services, signing authority and
held hosts are unchanged; publication still needs its existing exact-source gates.

The registry fixture's patched localization development dependency changes no
native engine revision, generated native contract, feature gate or host custody.

The API 0.6.14 fixture intake changes only the private registry development
graph; native revisions, host custody and feature authority retain their gates.

Registry fixture validation retains patched cross-spawn 7.1 and ws 8.23
security ranges. Frozen installs and the normal audit, package and artifact
checks remain required before a consumer advances its fixture source pin.

Registry media qualification uses the shared browser-measured Inter compositor
and the generated-card Storybook preview described in [Registry Media](registry-media.md).
Its image audit is separate from native service and platform acceptance.

The workspace minimatch refresh affects JavaScript dependency resolution.
Native service crate pins and installation admission remain unchanged.
