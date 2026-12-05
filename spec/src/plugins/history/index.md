# History Plugin

The registry represents History with light and dark transparent icons depicting document history clock.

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

The package admits published Design Core `^0.7.4 || ^0.9.0` for prepared browser
CSS and bundled fonts through public exports. The Core 0.9 host cohort MUST
resolve History's settings page and API settings registration to the same Core
provider, preserving nominal controller identity without casts or aliases.
This compatibility patch changes no History behavior or native service contract.

The Core 0.12 host cohort MUST likewise bind History's settings page and API
registration to one released provider; its package range admits `^0.12.0`
alongside the previously supported cohorts without casts or aliases.

The [cohort compatibility record](../../../records/2026-10-31-notebook-canvas-compat.md)
retains the exact settings-page strict-check regression and owning package checks.

The manifest-owned author avatar uses the SHA-256 Gravatar for `dev@lapis.md`
with size 256 and initials fallback, as governed by LP-SPEC-041.

Version 0.1.4 includes the responsive comparison toolbar layout. Its generated
manifest, README installation coordinate and Changesets changelog agree on
the independent release version.

This candidate requires API 0.2.0 through its portable peer range.
Shared shell qualification uses UI 0.1.4, File Explorer 0.2.0 and Workspace 0.3.0.
Mobile shell acceptance uses the published count-bearing dock label, opens the
workspace tab chooser and returns with Done. It retains real-App plugin and
collapsed-sidebar assertions; this repairs a stale story selector.

Release qualification uses `@lapis-notes/api@^0.2.0` for the shared renderer,
diagnostics invalidation and selected metadata fingerprint contracts. Portable
consumers must resolve this prerequisite from npm before plugin publication.

Earlier dependency acceptance used Design Core `0.3.2` and Mira `0.0.3` through portable npm ranges. Source ownership and public contracts remain
unchanged; local overrides for these released packages are retired.

History presentation resolves Design Core through the repository's current
published semver range and committed lockfile.

The package-owned `registry.json` is the source for curated categories,
highlights, and registry-only Overview content under LP-SPEC-021 and LP-SPEC-033. Manifest and package
metadata remain authoritative for the fields defined by LP-SPEC-022.
Registry identity and capture-backed gallery media remain package-owned under
LP-SPEC-030 and LP-SPEC-031. Governed `Registry Screenshots` stories cover the
populated local-snapshot History sidebar and Compare view; both stay
`visual-pending` until separate visual approval.
Compare preserves the complete full-shell capture, while History retains its
declared sidebar-focused crop. Both frames retain the shared dark right-edge
gutter. The manifest summary names revision browsing, comparison, and restore
instead of the generic feature label.
The fixed banner state places Explorer left, Compare in the main area, and
History right. The separate Overview image uses the full Compare story so the
body does not repeat the hero.
The sidebar capture MUST finish with the authored revision inventory visible
rather than a transient loading or empty state.

`@lapis-notes/history` owns vault file-revision capture, the movable History
panel, and the main-area compare tab. Persistence remains the existing
`AppDatabase` file-history contract. This plugin is not AI conversation
history.
The governed real-App shell loads the public Source Editor before Markdown;
History does not carry a Storybook-only editor fixture.
Package acceptance resolves History manifest metadata from the packed npm
package, independently of the repository source layout.
The Lapis API host module is peer-provided by the application so the packed
plugin shares the host's App and framework identity.

## Requirements

The package also owns the extracted Desktop repository-history presentation and
controllers through its public `repository` entrypoints. The existing
AppDatabase History plugin and its runtime ID remain compatible. Hosts explicitly
choose the repository plugin and inject their own admitted services; the plugin
does not acquire native or hosted authority.
The public `repository/styles/*.css` entries retain shared column and identifier
chrome for host review compositions without depending on a desktop source path.

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LN-HIST-012 | Repository History MUST share the existing Desktop production views and controllers between hosts through public package exports. It MUST retain exact operation pins, bounded preparation, stale-response fences, independent views and explicit retry. It MUST NOT depend on Tauri or import a host application.                                                                                                                                                                                                |
| LN-HIST-013 | Repository services MUST be bound to an explicit App through a disposable lease. Hosts MUST own admission, transport, saved-write coordination and service lifetime. Browser teardown MUST NOT stop server-owned backup work. Optional unavailable services MUST NOT gain authority from persisted layout or plugin state.                                                                                                                                                                                        |
| LN-HIST-014 | Extracted repository controllers MUST retain source regression coverage for pins, wide values, concurrent selections, closure and unknown outcomes. Production views MUST have shared light/dark and narrow shell stories. Native, hosted and fixture qualification MUST remain distinct; visuals remain pending.                                                                                                                                                                                                 |
| LN-HIST-015 | Hosts MAY observe an acquired replacement guard through an App-owned disposable lease. Entry MUST occur after editor/transcript protection succeeds, and exit MUST follow action settlement. Observation MUST NOT replace protection, grant write authority, or affect another App. Disposed old leases MUST NOT remove a later binding.                                                                                                                                                                          |
| LN-HIST-016 | Selected native Repository History MUST start its admitted index owner once and observe cached status. Search, capture notifications and incomplete pages MUST NOT schedule renderer batches. Detaching MUST drain only accepted observation, discard late updates and retain native work. Failed status reads MUST remain visible and recover without restarting the owner or falling back.                                                                                                                      |
| LN-HIST-017 | Repository History MUST adapt the explicit App-owned native History index port through public contracts. Query and context MUST retain immutable saved identities, bounded request values and native failures. The selected port MUST take precedence over legacy service injection; its absence MUST NOT invent transport, admission or repository navigation authority.                                                                                                                                         |
| LN-HIST-018 | A backup service MAY expose explicit persisted selection separately from observation. When selected, observer start/stop and plugin teardown MUST NOT disable native capture. Settings MUST use the explicit selection action and reconcile saved state after failure without replay. Existing hosts without that extension MUST retain their prior behavior.                                                                                                                                                     |
| LN-HIST-019 | Repository feedback MUST use transient workspace notices. Healthy and recovered observations MUST dismiss only transient notices and MUST NOT clear or write persisted notification history.                                                                                                                                                                                                                                                                                                                      |
| LN-HIST-020 | Remotes and credentials MUST first be reviewed in shared production components mounted only by memory-backed Storybook fixtures. The preview MUST distinguish managed backup and admitted original JJ targets, explicit save/test/fetch/reviewed push, host-specific credential custody, opt-in backup synchronization and retained unknown push identities. It MUST NOT activate host transports, persist secrets or change existing plugin behavior.                                                            |
| LN-HIST-021 | Hosts supplying native remotes MUST use one App-owned controller for settings, log actions and footer status. Push review MUST remain available with the footer hidden. Renderer synchronization MUST be disabled when native remotes are supplied; an optional native synchronization port MAY provide passive status and explicit recovery through the retained inspector. Storage/adoption settings MUST remain independent of forge accounts. Admission, custody and automatic transfers remain native-owned. |
| LN-HIST-001 | The repo MUST ship `@lapis-notes/history` at `packages/history` as an independently versioned first-party external plugin. An application profile MAY enable it by default. It MUST NOT reuse AI conversation-history view types or commands.                                                                                                                                                                                                                                                                     |
| LN-HIST-002 | History MUST capture vault create, modify, rename, delete, and restore events into `AppDatabase` file-history tables only. It MUST NOT write snapshots into the vault, `.obsidian/`, or `.lapis/`.                                                                                                                                                                                                                                                                                                                |
| LN-HIST-003 | Tracking MUST skip internal `.lapis` paths, glob excludes, binaries, oversized files, and read failures. Defaults MUST be 256 KiB, 50 revisions, a 10s modify merge window, and the documented exclude globs. Empty include-glob and extension allowlists MUST track remaining UTF-8 text.                                                                                                                                                                                                                        |
| LN-HIST-004 | The plugin MUST register the `history` view through `ViewAccess.command` with `open-file-history` / `Open file history`. The opener MUST reveal an existing instance wherever it was moved or create, activate, and reveal the default right sidebar.                                                                                                                                                                                                                                                             |
| LN-HIST-005 | The plugin MUST register `history-compare` through `ViewAccess.internal` and reuse one main-area tab. Previous or selected-pair compares MUST use Design Core FileDiff. Live-file compare MUST use one-way MergeEditor. Restore and apply MUST write through the vault API, record a restore revision, and suppress the next matching-hash modify.                                                                                                                                                                |
| LN-HIST-006 | Storybook MUST demonstrate the real History panel in all six governed placements and a compare story covering FileDiff, MergeEditor, select-for-compare, restore, and History-leaf preservation. Compare Autodocs MUST document `HistoryComparePanel`, its `app` and `compareState` properties, explanatory component and story copy, and copyable public `@lapis-notes/history` source. New visuals MUST stay `visual-pending`.                                                                                  |
| LN-HIST-007 | Web, editor-demo, and audited Storybook hosts MUST register History as `enabledByDefault: true` and load it before metadata and layout restoration.                                                                                                                                                                                                                                                                                                                                                               |
| LN-HIST-008 | The timeline context menu MUST offer Select for compare and Compare with selected. The anchored revision MUST show a compare icon until cleared or the focused file changes. Compare with selected MUST stay disabled until a different revision is anchored and MUST open FileDiff of that pair.                                                                                                                                                                                                                 |
| LN-HIST-009 | The history-compare header MUST show a leading History breadcrumb plus parent-path segments of the compared file. The header title MUST be the filename and MUST NOT be editable. Selecting History MUST open or reveal the History panel for that file.                                                                                                                                                                                                                                                          |
| LN-HIST-010 | Storybook MUST provide `Plugins/History/Shell` Desktop and Mobile stories that boot a real App with Explorer on the left, a multi-section Welcome note plus its stored-pair compare in the main area, and History plus Search retained on the collapsed right. Docs source MUST use public `@lapis-notes/history` imports. New visuals MUST stay `visual-pending`.                                                                                                                                                |
| LN-HIST-011 | History MUST register a Design Core settings section titled History under core-plugins. The section MUST expose exclude globs, include globs, tracked extensions, retention, size cap, merge window, and debounce. Values MUST persist through plugin data and apply to capture.                                                                                                                                                                                                                                  |

Native remote-composition acceptance waits for the reviewed connection to be
visibly rendered before Cancel, preserving exact repository identity and
no-push assertions. [Dialog visibility evidence](../../../records/2026-11-16-history-review-visibility.md)
keeps the intermittent publisher failure distinct from cold source acceptance.

### LN-HIST-003 acceptance details

Tracking policy verifies:

- Default caps are 256 KiB, 50 revisions per file, a 10s modify merge window, and a short create/modify debounce.
- Default exclude globs are `.obsidian/**`, `.lapis/**`, `**/.git/**`, and `**/.jj/**`.
- An empty include-glob list accepts remaining paths after excludes.
- An empty tracked-extension allowlist accepts remaining UTF-8 text; a small binary deny list is skipped.
- A modify inside the merge window replaces the latest same-path modify instead of appending.

### LN-HIST-005 acceptance details

Compare and restore verify:

- FileDiff receives earlier and later snapshot texts ordered by `createdAt` and may use unified or split view from one toolbar toggle whose icon follows the current selection.
- MergeEditor one-way places the selected revision on the left and the live file on the right.
- Apply persists `onResolvedChange.content` only after an explicit user action.
- Whole-file restore writes through `vault.modify` or `vault.create` and records a `restore` event.
- Compare chrome keeps only its bottom border, places File Change Stats on the trailing edge of the revision row, and flushes embedded FileDiff and MergeEditor top, start, and end borders and radius.
- Wrap text is a pressed toggle that sets Design Core `wrap` and wraps long compare lines.
- Embedded FileDiff and MergeEditor MUST fill the compare body through Design Core ScrollArea so unwrapped horizontal scrollbars sit just above the workspace footer.

### LN-HIST-011 acceptance details

Settings registration verifies:

- `onload` registers a Design Core section titled History in the
  `core-plugins` navigation group, not only a legacy `PluginSettingTab`.
- Exclude globs, include globs, and tracked extensions are editable string
  lists. Defaults keep the documented excludes and empty include/extension
  allowlists.
- Retention, size cap, merge window, and debounce remain editable capture
  caps. Changing a field persists through plugin `saveData` and updates
  tracking.
- `Plugins/History/Shell` Desktop opens Settings, selects History, and
  proves exclude/include lists plus persisted plugin data.

## Runtime flow

```text
vault create / modify / rename / delete
        ↓
HistoryPlugin tracking + merge window
        ↓
AppDatabase.getFileHistory / storeFileHistoryRevision
        ↓
history command panel → history-compare tab
        ↓
FileDiff or MergeEditor → vault write
```

The plugin owns capture policy, settings, and presentation. It does not own
Turso drivers, workspace layout, or AI conversation files. The canonical
palette opener is `History: Open file history` (`history:open-file-history`).

The History panel chrome is an Explorer-style icon toolbar. It uses the
legacy compare icons (`git-compare`, `git-compare-arrows`) plus restore, and
it omits an in-panel title and file path. Timeline markers use
`git-commit-vertical`; the selected revision fills that marker. The panel
consumes `--ui-workspace-view-*` so ungrouped sidebars keep panel paint.
Compare FileDiff and MergeEditor keep Design Core typography: chrome
inherits the view font, and code uses `--ui-diff-mono` bound to
`--studio-font-mono`. The compare chrome arranges revision timestamps in
the leading column, a centered Explorer-style icon toolbar, and File Change
Stats at the trailing edge on one row. Below 40rem of owning-pane width, the
toolbar wraps onto a centered second row while timestamps and stats remain
above. It omits the file path
and close control, keeps the chrome bottom border, and flushes Diff card
radius. The compare tab header shows `History` plus parent-path
segments and the filename title; History opens or reveals the History
panel. `Plugins/History/Shell` is the full-app Desktop and Mobile catalog
family. Live-file compare enables MergeEditor scroll sync. FileDiff and
MergeEditor fill the compare body through Design Core ScrollArea so
unwrapped horizontal scrollbars sit just above the workspace footer.
Unified and split FileDiff share one toolbar toggle whose icon follows
the current view. Wrap text is a pressed toggle that wraps long FileDiff
and MergeEditor lines. The plugin registers a Design Core History settings
section for exclude/include globs, tracked extensions, and capture caps.

History registry-media Autodocs use the shared full-workspace framing governed
by LP-SPEC-044.

The signed runtime declares its compiled Svelte imports through the exact
compiler-versioned renderer contracts in LP-SPEC-014 and LP-SPEC-047. Host-owned
components and archived components share that renderer graph; npm package peers
remain portable.

Repository exports require the released API 0.2.0 contract. The independent
package metadata retains that peer prerequisite; legacy History
behaviors remain compatible. `jj-history` is an optional feature peer. Hosts
using repository exports supply its public client, while legacy file-history
users do not need it. The package check installs published
`@lapismd/jj-history` 0.1.0 so repository types resolve from the registry.

The [shared repository guide](../../../../docs/repository-history.md) documents
public entrypoints, host ownership, optional clients and provenance.

Current shared-shell qualification uses the released Design Core 0.6
public boundary and matching Notes framework archives. Published dependency
ranges now admit that boundary directly; the Avatar repair remains a recorded
local candidate until the separate release gate.

Current App-backed catalog seeds and copyable host examples use `.lapis`
for application state, matching the Notes-wide default. This package does not
migrate or edit historical vault data.

The Core 0.13 maintenance lockfile resolves the existing compatible History
dependency to 0.13.2, matching the settings registration provider. Its public
compatibility union remains unchanged; nominal controller identity MUST NOT
be concealed with a cast or an alias.

The public API peer admits released `^0.6.0` alongside its existing 0.2 and
0.4 ranges. Shared shell qualification uses API 0.6.0, File Explorer 0.2.8,
Language Service 0.1.6, Workspace 0.4.3, Core 0.13.2 and Mira 0.2 through
registry exports. [Registry qualification](../../../records/2026-11-14-skills-api06-release-intake.md)
retains package identity, explicit App ownership and separate native/release gates.

## Remotes and credentials review

The review MUST use the full viewport and genuine WorkspaceShell footer, without
a description banner or a separate remote toolbar above History. The Git status
icon MUST open the existing working-copy details directly, with remote actions
and Settings aligned at the trailing edge of its header. It MUST NOT offer
backup/original target choices there. The footer entry MUST be a split control: Git opens working-copy details, and a
double-right chevron expands inline local-save status, diff statistics and
available incoming/outgoing counts/actions. The opposite chevron collapses it.
Expansion starts collapsed and MUST expose its state to assistive technology.
Narrow layouts MUST retain keyboard access and return focus after dismissal.

Default JJ Log and Op Log headers MUST omit their dropdowns. A configured target
MAY supply header remote actions; unconfigured targets MUST omit them. Multiple
operation heads MUST remain selectable in the empty log body. The new remote
presentation MUST show one Fetch action and one reviewed Push action, reusing
matching circular down/up icons and round buttons in Settings, the footer and
log headers. Fetch follows `jj git fetch` for the selected remote and branch,
including JJ tracked-bookmark reconciliation; it MUST NOT imply Git-style pull
semantics. Native bookmark, conflict and working-copy effects require later
transport qualification. The existing controller-backed sync path remains
compatible.

GitHub sign-in MUST use the existing GitHub artwork and offer one button to copy
the current code and open the approved device-verification URL. Expired codes
MUST disable that action until sign-in restarts. The host port owns clipboard
and browser effects; catalog fixtures record that handoff in memory only.

The [preview inventory](../../../../docs/repository-remotes-preview.md) defines
the first UI review slice under LN-HIST-020. That slice kept shared settings,
history actions, credentials and push review unregistered in runtime plugin
composition. The user's completed UI review authorizes capability-gated adoption
under LN-HIST-021. Catalog adapters remain memory-backed fixtures; they never
qualify real host custody or transport.
Credential submission clears the transient token field; inventories and activity
contain identities only. Saving never performs a test, fetch or push.

Backup and original connections have independent names, endpoints, branches and
credentials. Original publication selects one local bookmark. Unknown outcomes
retain the original request for observation without replay. New backup
connections start with automatic synchronization off.

Desktop OS storage, server encryption, SSH host setup and live publication are
proposed UI states, not qualified implementations. Plain Git admission, original
separate pull/merge commands, force-push and key management remain outside this slice. Review and
app adoption, native custody/transport acceptance and release are separate gates.

## Host remote service contract

The public repository service MAY provide remote management alongside the legacy
backup-only remote port. It MUST expose path-free snapshots, explicit target
selection, advertised transport capabilities and opaque credential references.
Every connection or transfer command MUST carry the expected native configuration
revision. Push execution MUST identify a prior native review; uncertain results
MUST retain their request identity for observation rather than replay.

The shared presentation controller MUST NOT retry failed mutations automatically,
transfer after saving, persist tokens, or accept late responses after disposal.
Pending transfers MUST project progress only to their selected target, including
new subscribers. After a mutation fails, one secret-free status read MAY expose
its retained native request; a failed status read MUST preserve the original
failure and last observation. This recovery never retries a mutation.
Connection tests are explicit reachability/authentication checks without
publication. Host implementations own credential custody and endpoint admission;
presentation validation cannot authorize transport.

Working-copy frame parsing MUST preserve its native history source for subsequent
navigation. Legacy frames without an explicit source retain backup semantics;
unknown or null sources refuse. Dismissing a push review MUST suppress that same
target/review identity through later observations in the current controller
session, while a new native review remains visible. A retained review MUST NOT
enable publication when the host withdraws push capability, including locked
credential storage; Cancel remains available when no push is running.

Registry qualification for optional-state projection consumes API `^0.6.2` from
npm. The temporary built API archive is retired after publication; hosted
multiple-head recovery stories retain their exact first-click assertions.

## Native remote presentation adoption

When a host supplies `services.remotes`, the enabled Repository History plugin
owns one native observation controller and one push-review host. Retained reviews
MUST NOT open automatically during shell startup. An explicit review action
selects its target; native settings, JJ Log, Op Log and the working-copy header
share those actions. Footer hiding or settings closure MUST NOT dispose that
controller or prevent review. Plugin teardown fences late replies and disposes
its App-document portal without stopping already accepted native work.

Both log headers show fetch/push only for their configured source. The existing
working-copy details and split Git footer select the working-copy source, retain
saved-local status and native diff statistics, and use observed incoming/outgoing
counts. The Repository contribution MUST use the workspace status bar’s left
section, including when native remotes are available. Missing connections open the matching settings. Native remote settings
remain separate from storage, adoption and restore controls; unavailable forge
accounts MUST NOT hide independent controls. Hosts without native remotes retain
legacy compatibility. Settings searches MUST index native remote connection fields
under their owning target and reveal the matching field. Saved credential is
indexed for connections that use a saved token or forge account. Search results
MUST match the same labels and help text shown in Settings without indexing
connection values or credential metadata.

Providing native remotes disables renderer RepositorySync;
only the executing host schedules explicitly opted-in backup synchronization.

History 0.5.0 has [verified npm, signed archive and live registry delivery](../../../records/2026-11-15-history-050-publication.md). Host registry intake and cold application acceptance remain separate gates under LN-HIST-021.

Enabled upstream actions MUST contribute one keyboard tab stop per button;
tooltip wrappers MUST NOT add redundant stops. Disabled controls MAY retain a
focusable tooltip trigger so their unavailable explanation remains reachable.
This applies to admitted remote actions and retained backup-service controls.

History 0.5.1 has [verified GitHub signing and live registry delivery](../../../records/2026-11-16-history-051-publication.md), superseding the pending keyboard patch publication. Host acceptance and releases remain separately owned.

The generated registry gallery uses the shared [Registry Media](../../registry-media.md)
copy bounds and bundled Inter rendering. Its image audit covers every declared
preview, split, light, and dark variant independently of plugin runtime acceptance.
