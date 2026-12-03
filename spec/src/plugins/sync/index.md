# Lapis Sync

The user-approved temporary Picomatch CVE-2026-112366 exception covers Sync's
`svelte-check > fdir > picomatch` development path only. No patched npm release
exists. Remove it after qualified patched intake and an audit without the ignore;
see the [audit receipt](../../../records/2026-11-17-picomatch-audit-exception.md).

Rust/Tauri delivery is governed by the [implementation plan](implementation-plan.md),
with [source context and historical qualification](implementation-context.md)
and the [Desktop integration backlog](https://github.com/lapismd/lapis-desktop/blob/main/spec/src/backlog/lapis-sync.md).
The active scope is the manual encrypted two-device macOS MVP with a
ciphertext-only Server destination. The full enrolled/editable-server roadmap
is retained as deferred follow-up, separate from Git repository synchronization. Implementation work does not change the parked-package
or release gates. References below to native Desktop custody and Deno destination
delivery describe the retained Deno-era source; they do not qualify Tauri or
the current Rust server. The new roadmap owns future native delivery.

The package requires published Design Core `^0.7.4` for prepared browser CSS
and bundled fonts through public exports. Application state and existing plugin
behavior retain their owning contracts. Its independent audit graph now
overrides Hono below 4.13.16 to the patched range so MCP-SDK findings fail
closed without a new CVE ignore.
Its separately frozen review graph verifies the released Core artifact and the
same explicit composed Bits patch as the root. Source qualification does not
enable this parked package or complete its outstanding consumer/native gates.

Native desktop account integration uses the released API's native bridge and
the owning App database's stable vault ID. The native host retains the verifier,
bearer credential and OS-store access. Explicit account adapters continue to own
the private browser review and catalog fixtures. The default native adapter
restores account presentation, routes connection/discovery reads, invalidates
late results on account or server changes, and closes before plugin teardown.

The manifest-owned author avatar uses the SHA-256 Gravatar for `dev@lapis.md`
with size 256 and initials fallback, as governed by LP-SPEC-041.

Lapis Sync starts with the headless Nostr-compatible protocol foundation.
The package remains private and parked until the Rust destination, endpoint
security and consumer acceptance are complete. Its retained TypeScript unit and
Storybook interaction/accessibility suites execute as the source oracle. The UI
may be previewed in the shared catalog while Sync remains excluded from
installation and releases. The existing Nostr Sync plugin keeps its identity and
installation behavior.

Its shared-catalog dependencies are pinned by `packages/sync/pnpm-lock.yaml`
and installed separately in CI with frozen registry resolution. This supports
clean UI review while retaining the private package and recursive-task exclusion.
The independent graph resolves the permitted Hono Node adapter range to
registry 2.1.6, clearing its two moderate advisories without a new audit exception.
The isolated development manifest explicitly supplies released UI `^0.1.5` to
the API peer graph, including its corrected runtime dependency declarations.
This development edge does not expand the plugin runtime host contract.

Its independent root also registers the authorized composed Bits UI 2.20.2
patch from `../../patches/bits-ui@2.20.2.patch`, with a frozen hash. Root workspace
settings cannot substitute for this separately installed graph. The patch
retains Link Preview/Slider cleanup and FocusScope same-container identity;
upstream-equivalence removal and original diagnostics remain required.
API 0.2.3 retains the released minimatch repair and settled initialization
cleanup; the independent development
root explicitly supplies its compatible Mira 0.1.4 peer.
Sync remains parked and excluded from package publication.

## Requirements

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-049 | A native Sync installation MUST obtain account state and authenticated connection/discovery reads through a profile-bound host session. It MUST NOT receive bearer credentials or authorization verifiers. Restore, server changes, cancellation, sign-out and unload MUST reject obsolete responses and keep account access separate from enrollment and content synchronization. Explicit host adapters MUST take precedence; an older native host MUST show account unavailability. |

Stage 0C consumes released API 0.1.4, Design Core 0.3.4 and Mira 0.0.5
through npm. Sync's API and Design Core floors cover its required public
contracts. The shared catalog provides UI review while production runtime
wiring remains pending; landing these sources does not enable synchronization.

The Settings follow-up consumes Design Core's released label-column and
full-width action-feedback layout through its public npm exports.

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-001 | `packages/sync` MUST reserve `@lapis-notes/lapis-plugin-sync` and runtime identity `sync`, use Apache-2.0, and remain private/parked during foundation and UI qualification. Private UI MAY appear in the shared development catalog. Reused source MUST retain its source inventory and attribution. |
| LN-SYNC-002 | The `./engine` export MUST be usable in Node and Deno without loading UI, DOM, Svelte, host application modules or ambient App state. Non-host runtime dependencies MUST be bundled. |
| LN-SYNC-003 | Signed events, current device/root attestation envelopes, revision/HEAD payloads, versions, tags, event IDs and archive references MUST retain the existing Nostr Sync wire format. Legacy reads MUST remain explicit. |
| LN-SYNC-004 | Event filters MUST support exact outer IDs/authors, kinds, first `d`, any `p`/`v`, inclusive `since`, AND across fields and OR across field values or filters. Empty arrays MUST match nothing. Unsupported fields MUST fail explicitly. |
| LN-SYNC-005 | Replaceable events MUST compare newest timestamp first and lowest lexical event ID on ties, only within kind/outer-author/first-`d` addresses. Independent device HEADs MUST remain independent. |
| LN-SYNC-006 | Attestation readers MUST verify event IDs and both signatures, enforce matching kind/timestamp/tags, and reject malformed envelopes. Verification MUST use fresh event data rather than trust cached library verification flags. |
| LN-SYNC-007 | Revision and HEAD writers MUST encrypt through opaque endpoint crypto before device and transport signing. Plaintext fallback MUST NOT exist. Private keys MUST NOT enter runtime protocol modules. |
| LN-SYNC-008 | Encryption and membership authority MUST remain separate from transport signature verification. Deno MUST NOT expose accepted publication until enrolled-participant authority and dependency validation are implemented. |
| LN-SYNC-009 | The plugin MUST export `SyncPlugin`, public UI/runtime types, manifest metadata and `styles.css`. It MUST retain the independently bundled `./engine` export and runtime identity `sync`. |
| LN-SYNC-010 | The plugin MUST register command views `sync`, `sync-history` and `sync-file-history`, plus internal `sync-compare` and `sync-merge` views. Open commands MUST reveal existing instances wherever placed. Devices MUST remain in declarative settings. |
| LN-SYNC-011 | Sync MUST retain the compact status badge and icon-only checkpoint/sync toolbar, inset pending-file listing and merge-required action. Busy or unavailable operations MUST be disabled; empty disconnected or error states MUST NOT claim successful sync. Pending-file selection MUST activate and reveal an existing file tab before creating a new tab. |
| LN-SYNC-012 | History MUST retain the lane-based revision DAG, device tips and Column Canvas. Revision selection MUST expand its inline changes; selecting it again MUST collapse changes and comparison. File History MUST filter changes and reconnect retained ancestors. |
| LN-SYNC-013 | Comparison MUST use public Design Core FileDiff with unified/split and wrap controls. History comparison MUST use one wrapping header row with title, action controls, then diff counts and Close, spaced with justify-between without a second action row before the diff. Restore MUST invoke the active runtime, surface failure and produce pending local work. Binary changes MUST NOT be presented as empty text. |
| LN-SYNC-014 | Merge MUST use public Design Core MergeEditor and runtime-owned drafts. Explicit local/remote/base/delete/keep-both or resolved-text choices MUST invoke runtime actions. Publish MUST stay disabled until every conflict is resolved; stale drafts and failures MUST remain reviewable. |
| LN-SYNC-015 | Status MUST register through the owning App, show a green icon when synced, and open a keyboard-dismissable, focus-managed popover using application theme tokens, compact typography, Lapis Server health and copyable revision identifiers. Subscriptions, views, status items, settings and popover MUST be disposed on plugin unload. |
| LN-SYNC-016 | Settings MUST use one declarative controlled source with Sync services, This device, Active devices, Pair a device and Recovery groups. Persist only versioned provider configuration and enablement; keys, decrypted snapshots, pairing state and recovery files MUST NOT enter plugin data. Last operation MUST show completed settings actions, errors, or an explicit initial empty state. Action feedback MUST span a complete row beneath its controls; ordinary desktop labels MUST retain at least half the row. |
| LN-SYNC-017 | Lapis Server MUST be the first destination choice, with HTTPS URL and managed-vault ID. Encryption MUST be shown as mandatory without a toggle. Account authorization and enrollment MUST remain distinct; unavailable, locked or unenrolled runtimes MUST fail closed for sync and content mutations. |
| LN-SYNC-018 | Pairing, membership and recovery UI MUST delegate to the host/runtime. Owner actions MUST respect authority; revocation MUST retain the pre-revocation access warning. QR, paste, camera, SAS and recovery-preview controls MUST NOT accept private-key text. The pairing action MUST show Create before an active invitation/session and replace it with Cancel while active, above the generated invitation. Invitation and recovery labels MUST share a row with their inputs where space permits. |
| LN-SYNC-019 | UI MUST receive App explicitly and use public host/Design Core contracts. Production defaults MUST contain no demo history or simulated connection success. An explicitly injected runtime MAY supply a host integration; Storybook fixtures MUST remain outside npm artifacts. |
| LN-SYNC-020 | The shared Storybook MUST cover each command view in six real WorkspaceShell placements, shell Desktop/Mobile, settings states, compare/merge and disconnected/dirty/busy/offline/error/conflicted/restored states. Plays MUST verify meaningful actions and accessibility. New stories MUST remain visual-pending without baseline approval. |
| LN-SYNC-021 | Recoverable runtime failures MUST be published through the owning App Problems collection and cleared after recovery. |
| LN-SYNC-022 | Private Sync UI MUST provide a fixed banner and up to five gallery cards under Plugins/Sync/Registry Screenshots. registry.json MUST declare fixed story IDs and light/dark image variants. Default and explicit Sync capture/check selection MUST include these previews without admitting Sync to activation, metadata dispatch, packaging or release selection. Capture/check MUST NOT approve visual baselines. |

## Durable local runtime

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-023 | Checkpoints MUST persist encrypted objects, signed revisions and an encrypted outbox locally before provider calls. Offline history MUST survive restart without relying on disposable search indexes. |
| LN-SYNC-024 | Retry MUST reuse persisted ciphertext, event IDs and HEADs. All objects and the revision MUST be durably accepted before publishing its HEAD; staged publication MUST remain pending. |
| LN-SYNC-025 | Local state MUST use authenticated, purpose-separated encryption bound to the logical vault and device. Durable state updates MUST compare versions and reject competing writers without overwriting history. |
| LN-SYNC-026 | Snapshot creation MUST use stable file identities and verify file generations before committing. Ambiguous content equality MUST NOT invent rename identity. |
| LN-SYNC-027 | Object graph readers MUST verify ciphertext hashes, authenticated decryption, manifest sizes and path safety before use. Streaming MUST preserve the existing chunk format and bounded memory target. |
| LN-SYNC-028 | Local state and encrypted objects MUST remain available when publication fails. Locked, unenrolled or revoked endpoints MUST fail closed before checkpoint or publication. |
| LN-SYNC-029 | Reconciliation MUST preserve independent participant tips and resolve divergence through ancestry and explicit merge decisions. Persisted merge decisions MUST remain encrypted and stale generations MUST reject apply. |
| LN-SYNC-030 | Encrypted file/tree manifests and chunk formats MUST remain compatible with Nostr Sync. Frozen objects emitted by the original source MUST materialize to their original bytes and stable file identities. |

## Incoming history and recoverable apply

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-031 | Incoming HEADs and archived ancestors MUST verify both signatures, vault scope, supported payloads and authenticated ciphertext. An explicit endpoint membership policy MUST authorize incoming records; transport signatures alone MUST NOT grant authority. |
| LN-SYNC-032 | Incoming objects and ancestry MUST be locally durable before a discovered tip is persisted. Missing, corrupt or cyclic dependencies MUST preserve the prior accepted state. Traversal MUST be bounded. |
| LN-SYNC-033 | Discovery MUST retain independent device tips and use ancestry for fast-forward or conflict planning. Older same-address HEADs MUST NOT regress accepted tips. Uncheckpointed local files and unrelated histories MUST require explicit reconciliation. |
| LN-SYNC-034 | Apply MUST persist an encrypted intent before any working-file mutation and record each operation's progress. Host mutations MUST use captured identity/generation guards and durable idempotent receipts. Applied state MUST advance only after the complete plan is verified. |
| LN-SYNC-035 | Restart MUST resume pending apply work without duplicating completed mutations. Edits after planning or after an unrecorded mutation MUST remain intact; ambiguous or stale recovery MUST stop with the intent available for review. |
| LN-SYNC-036 | Apply MUST preserve protocol file identity, avoid excluded configuration paths and stream file content from authenticated local objects. Checkpoint/publication MUST NOT capture a partially applied vault. |

## Enrolled history authority

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-037 | History authority MUST use an owner-authorized membership snapshot supplied by the enrolled host for the expected vault and owner. Missing membership, unknown devices, future generations and unavailable key epochs MUST fail closed. |
| LN-SYNC-038 | Revoked-device revisions MUST require ancestry at or before their owner-approved cutoff; revoked-device HEADs MUST NOT become current tips. Retired Sync Identities MUST require their authorized generation interval and device cutoff ancestry. Legacy records MUST require their explicit activation cutoff after a Sync Identity exists. |
| LN-SYNC-039 | Incoming records MUST remain unaccepted until authenticated ancestry is available for membership cutoff proofs. A valid shared outer signature MUST NOT authorize a missing or revoked device attestation. Cached history MUST be rechecked under current membership when used for planning or apply. |
| LN-SYNC-040 | Checkpoint and incoming acceptance MUST reject a changed membership generation or key epoch between planning and durable commit. Rejection MUST preserve prior history, queued publication and working files. |
| LN-SYNC-041 | State commits, guarded mutations and receipt recovery MUST forward the operation's captured vault, device, key epoch and membership generation to the host. Asynchronous admission MUST NOT upgrade that authority. Apply progress commits MUST retain the same captured authority as their mutation/recovery operation. These fences MUST remain outside signed events and encrypted protocol objects. |

## Connection-only runtime

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-042 | The private browser review MUST verify account-authorized managed-vault access without claiming enrollment or synchronized content. Owner or editor access is required. Connection checks MUST use deadlines, reject redirects and stale or disposed results, distinguish access denial from an unavailable server, never persist credentials, and require HTTPS except explicitly allowed literal-loopback development. Live native acceptance MUST wait for the planned Rust/Tauri host. |

## Managed vault selection

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-043 | Sync Settings MUST discover active managed vaults through the configured server's authenticated vault-list query and display their names in a dropdown while persisting only the selected vault ID. Viewer-only vaults MUST be unavailable for selection. Loading, empty, sign-in and request failures MUST remain visible. Changing servers or disposing Settings MUST cancel pending discovery and discard stale results. Discovery MUST NOT grant content authority or silently select a vault. |
| LN-SYNC-044 | The selected managed-vault UUID MUST remain available through the shared truncated copy control. Copying MUST use the complete UUID and show success or failure feedback. The vault picker MUST retain the selected vault name when closed and reload names from the configured server after reopening Settings. Its refresh control MUST use the shared Settings control height and a transparent idle appearance. |
| LN-SYNC-045 | Pairing invitation actions MUST share the invitation label row, aligned to its trailing edge. Generated invitation details MUST remain below that row, and the Invitation URL input MUST align to its row's trailing edge where inline layout fits. |
| LN-SYNC-046 | The recovery export action MUST be labelled Export recovery bundle. Its file picker MUST use the shared Settings Input geometry without consumer paint overrides. |

## Remote account presentation

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-047 | Sync Settings MUST expose host-backed sign-in, browser approval, cancellation and sign-out with explicit account, waiting, unavailable and failure states. Sign in MUST open the approval window within the click's user activation and retain a visible approval link with a copy action when opening is blocked. Account actions MUST pair relevant icons with their text labels. Account guidance MUST use shared smaller, muted settings-description styling; errors MUST remain distinct. Credentials MUST remain host-owned and MUST NOT enter Settings values or plugin persistence. Account sign-in MUST NOT enable enrollment or content operations. The private review host MAY keep its account session in memory until protected persistence is delivered. |
| LN-SYNC-048 | Account changes and sign-out MUST invalidate connection health and cached vault discovery, abort pending discovery, and reject stale results. Changing the server MUST cancel the previous handoff and prevent credentials or results from crossing destinations. The review host MUST use direct cross-origin bearer requests without its earlier cookie proxy. |

## Native algorithm parity

<!-- prettier-ignore -->
| ID | Requirement |
| --- | --- |
| LN-SYNC-050 | The retained TypeScript engine and pure Rust Sync algorithms MUST execute the same frozen complete-output fixtures for canonical JSON, supported event filters, replaceable ordering, ancestry, revision/HEAD legacy readers, fixed cryptographic vectors, NIP-01 event identity/signatures and device/root attestation envelopes. The fixture loader MUST preserve prototype-shaped own keys. Invalid filters, readers, signatures and envelopes MUST fail closed. Runtime parity additionally requires membership cutoff ancestry, missing-dependency ingestion, stable outbox retries, durable apply recovery, merge planning and one complete history; protocol-only evidence MUST NOT claim the Stage 2 exit boundary. |

## Delivery status

The TypeScript source oracle is rebaselined before native parity work. All 18
retained unit files execute independently with 205 passing cases, and all eight
Sync story files execute 57 interaction/accessibility cases. The failed custom
reporter invocation and unavailable local Docker context are retained in the
[fresh receipt](../../../records/2026-11-15-sync-typescript-rebaseline.md); the
explicit native run and hosted CI evidence do not qualify a local Docker run.
No visual baseline, activation, publication or native-host claim follows from
this source qualification.

Native Stage 2 is complete in the isolated implementation stack. The audited work adds NIP-01 identifier
and BIP-340 verification plus device/root envelope validation, and runs one
frozen complete-output corpus through both implementations. The shared corpus
currently passes 121 TypeScript cases and fourteen Rust fixture families; the Rust
Sync unit total is 88. This protocol, membership and history-graph evidence is recorded in the
[Stage 2 parity receipt](../../../records/2026-11-15-sync-rust-parity.md).
Stable outbox retry, pure durable apply-recovery planning, full merge planning
and one normalized checkpoint-to-applied-tip history are included. This claims
only the pure Stage 2 algorithm boundary; real native storage, guarded filesystem
effects, custody, host selection and application scheduling remain unqualified.
The [current-main rebase receipt](../../../records/2026-11-15-sync-main-rebase.md)
separately qualifies the conflict-free Stage 1 and Stage 2 heads against the
0.3.0 Plugins main line without changing those ownership boundaries.

The foundation implements protocol codecs, event filtering and replaceable
ordering. UI qualification adds the plugin class, views, status and settings against an
explicit runtime interface. The headless engine now adds encrypted local checkpoints,
object graphs and a version-guarded persistent publication queue. Incoming history,
ancestry planning and recoverable guarded fast-forward are qualified against an
explicit authority policy and fixture host. Production membership and filesystem
integration, merge/restore and automatic scheduling remain pending. The reusable
history-authority policy now implements enrolled membership, revocation and
Sync Identity cutoff rules; a packed-engine check uses actual host membership
and identity rotation. Production capability wiring remains pending.
The owning host also qualifies a guarded native filesystem kernel with durable
receipts and real paired-device/packed-engine acceptance in Node and Deno.
Completed native receipts are independently encrypted and indexed outside its
active journal. Pairing rendezvous and production runtime guards remain
required before activating that kernel. The owning API now
qualifies explicit host-delivery pairing, actual installed-epoch reporting and
a public headless security export in Node and Deno.
It also qualifies a dedicated wrapped-key SQLite store and headless metadata
contract, with independent Node/Deno process readback. Existing credentials are
not automatically migrated.
The API also qualifies per-plugin host security delegation with scoped grant
checks and awaited revocation, including unload failures. Desktop now selects
native security custody for `sync`, bound to admitted profile/runtime sessions.
It qualifies dedicated key storage, protected OS wrapping, JSON crypto RPC and
drained teardown, including a real macOS Keychain restart and cold packaged app.
Legacy Nostr custody stays in its existing location. The API now qualifies
optional scoped local file/storage capabilities and a native adapter over the
guarded kernel, with separate engine/apply stores, explicit inclusion and
drained stream ownership. Packed paired-engine acceptance passes through the
adapter and direct kernel in Node and frozen Deno. Desktop data RPC now shares
the admitted security session and checks captured operation authority. The
packed engine's exact encrypted offline history survives an actual Deno JSON/
Keychain restart. Actual editor/exclusive-writer guards, server key lifecycle
and network pairing delivery remain required before production runtime activation.
The native kernel durably upgrades supported legacy roots to indexed journal
format 2 before access; actual earlier kernels reject that format in Node and
Deno acceptance. This does not activate application or server synchronization.
The private browser default checks account access through the existing control
plane. It starts disconnected and exposes only connection testing; success does
not grant enrollment or content authority. Native event/object storage,
enrollment and server capture/apply remain subsequent Rust/Tauri slices in the
saved implementation plan.

The owning API also qualifies registered/protected asynchronous document loads
and managed file/folder rename admission through public editing sessions.
Original drafts persist before switching or movement; stale/canceled/failed reads
cannot replace another document. Workspace navigation, complete rename rebinding,
Mira/domain writers and App shutdown remain required before production guard
selection. This host milestone does not connect the Sync UI or activate apply.

Current App-backed catalog seeds and copyable host examples use `.lapis`
for application state, matching the Notes-wide default. Historical vault data
is not migrated or edited; retired host source remains only in repository
history.

The private catalog install is frozen separately from the root workspace. Its
current API 0.2.3/Core 0.7.2 graph and validation tooling retain the published
Vitest, body-parser and fast-uri repairs. Its audit has no unignored findings;
the historical Zod gate no longer applies to this graph. The existing scoped
development deepmerge CVE-2026-93753 ignore remains until a patched release.

The parked package explicitly supplies patched i18next `^26.3.4` in its private
standalone development graph. Its independent audit rejects the vulnerable
inherited API peer resolution. The retained API 0.2.3 declaration produces a
visible legacy peer warning; this private validation context does not change
that published contract or qualify Sync for installation or publication.
Retirement guards, unfinished test skips and workspace exclusions remain in force.

The separately frozen Sync validation graph retains patched cross-spawn, ws
and minimatch ranges for current audit findings. Its existing recorded audit
exceptions remain unchanged; no hosted capability or publication is enabled.

The generated registry gallery uses the shared [Registry Media](../../registry-media.md)
copy bounds and bundled Inter rendering. Its image audit covers every declared
preview, split, light, and dark variant independently of plugin runtime acceptance.
