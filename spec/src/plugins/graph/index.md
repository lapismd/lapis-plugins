# Graph Plugin

The registry represents Graph with light and dark transparent icons depicting network of linked notes.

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

The package requires Design Core `^0.7.4` for prepared browser CSS
and bundled fonts through public exports. Application state and existing plugin
behavior retain their owning contracts.

Pointer acceptance remeasures the Group remove button after query focus can
scroll the settings panel, then verifies that its current centre receives the
pointer. The hit-target assertion remains required.
The focused-node preview scenario first opens and closes a real vault note,
retaining its public workspace file context before focusing the graph. It does
not assume that an empty workspace has an active note.

The manifest-owned author avatar uses the SHA-256 Gravatar for `dev@lapis.md`
with size 256 and initials fallback, as governed by LP-SPEC-041.

Version 0.1.4 consumes published API 0.2.0 through its portable peer range.
Its Markdown peer and development dependency both accept `^0.2.0`. The published bundle inlines `@lapis-notes/markdown/embed`. Host modules remain the API, including telemetry and the editor entries Markdown leaves external, plus the Svelte renderer.
Shared shell qualification uses UI 0.1.4, File Explorer 0.2.0 and Workspace 0.3.0.

Release qualification uses `@lapis-notes/api@^0.2.0` for the shared renderer,
diagnostics invalidation and selected metadata fingerprint contracts. Portable
consumers must resolve this prerequisite from npm before plugin publication.

Earlier dependency acceptance used Design Core `0.3.2` and Mira `0.0.3` through portable npm ranges. Source ownership and public contracts remain
unchanged; local overrides for these released packages are retired.

Graph presentation resolves Design Core through the repository's current
published semver range and committed lockfile.

The package-owned `registry.json` is the source for curated categories,
highlights, and registry-only Overview content under LP-SPEC-021 and LP-SPEC-033. Manifest and package
metadata remain authoritative for the fields defined by LP-SPEC-022.
Registry identity and capture-backed gallery media remain package-owned under
LP-SPEC-030 and LP-SPEC-031. Governed `Registry Screenshots` stories cover a
focused Global Graph with a richly connected note, tag, attachment, and
unresolved-link network plus its populated Local Graph sidebar; both stay
`visual-pending` until separate visual approval.
The Global Graph card preserves the complete full-shell capture, while Local
Graph retains its declared sidebar-focused crop. Both frames retain the shared
dark right-edge gutter.
The fixed banner state places Explorer left, Global Graph in the main area,
and Local Graph right. The separate Overview image uses the focused Global
Graph story so the body adds a materially different full-screen view.
Graph captures MUST wait for the loading status to clear, the canvas to be
visible, and the deterministic node/link inventory to be populated. The Local
Graph capture additionally waits for its final focused layout paint after
debounced metadata rebuilds settle.

The package consumes the published Design Core semver contract. Its public UI
boundary MUST NOT require a sibling-repository path or workspace `link:`
override.
Package acceptance resolves Graph manifest metadata from the packed npm
package, independently of the repository source layout.
Lapis API and Markdown host modules are peer-provided by the application so the
packed plugin shares the host's App and framework identity.

`@lapis-notes/graph` owns the global and local graph views over indexed vault
metadata. It preserves the legacy canvas presentation and control structure
while adapting data, theme, and workspace integration to current Lapis APIs.

## Conceptual model

Graph data is a derived, disposable projection. Markdown and attachment files
remain vault-owned, while `MetadataCache` indexed queries provide note tags and
resolved or unresolved links. A node is a note, tag, attachment, or unresolved
target. A directed edge is a link or embed; a tag-membership edge is undirected.

The global view pages the complete indexed Markdown projection. The local view
starts at the active note and follows indexed incoming and outgoing links to the
configured depth. Both views retain filters, grouping, force settings, and
canvas positions only as presentation state.

## Requirements

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LN-GRAPH-001 | Graph MUST live at `packages/graph` while preserving package name `@lapis-notes/graph`, runtime id `lapis-graph`, view types `graph` and `graph-local`, command ids, and plugin-data identity.                                                                                                                                                                                                                                                                                                                             |
| LN-GRAPH-002 | Graph MUST be an independently versioned first-party external plugin. Applications and audited Storybook hosts MAY statically include it through an app-owned profile. A fresh default layout MUST NOT create either Graph leaf.                                                                                                                                                                                                                                                                                           |
| LN-GRAPH-003 | Global Graph MUST register `open-graph-view` through `ViewAccess.command` and create a main-area tab. Local Graph MUST register `open-local-graph` through `ViewAccess.command` and create a right-sidebar leaf. Each opener MUST reveal an existing moved instance before creating one.                                                                                                                                                                                                                                   |
| LN-GRAPH-004 | Graph MUST build data through 256-row indexed metadata pages projected to file, tag, and link data. Provider-owned reads MUST be bounded by page and table. Graph MUST NOT enumerate compatibility snapshots, hot caches, `resolvedLinks`, `unresolvedLinks`, or per-file child records.                                                                                                                                                                                                                                   |
| LN-GRAPH-005 | Graph MUST preserve note, tag, attachment, and unresolved nodes; link, embed, and tag-membership edges; reference counts; filters; groups; and local-depth semantics. Unresolved targets MUST remain non-navigable.                                                                                                                                                                                                                                                                                                        |
| LN-GRAPH-006 | One plugin-owned coordinator MUST serialize global Graph builds, coalesce committed metadata revisions and refresh pressure, cancel between pages, expose processed and total progress, and retain at most one pending follow-up. Local rebuilds MUST continue to suppress stale results and follow active-file changes plus bounded incoming and outgoing neighborhoods.                                                                                                                                                  |
| LN-GRAPH-007 | The migrated UI MUST retain the legacy Graph components, control order, canvas renderer, and interactions. Its viewport-clamped settings panel MUST be 300px wide, with compact Group remove actions in its right padding rather than the query row. Accordion headers MUST preserve centered alignment, a 16px start inset, source spacing and weight, right/down disclosure glyphs, and no hover underline. Existing controls MUST compose public Design Core primitives.                                                |
| LN-GRAPH-008 | Graph production styling MUST use semantic native CSS, stable `data-ui-component` and `data-ui-part` markers, and root-scoped public `--ui-graph-*` tokens. Default note nodes MUST use the muted Graph theme token rather than the accent action token. It MUST contain no Tailwind utilities or placement-specific selectors.                                                                                                                                                                                            |
| LN-GRAPH-009 | The renderer MUST preserve force layout, pan, pointer-centred wheel zoom, drag, keyboard focus, hover, labels, arrows, fit, and resize alignment. Zoom MUST clamp to `1/128…8`; wheel, key, and button steps MUST use the `1.5` scale while retaining the persisted sensitivity. Renderer colors and empty-state paint MUST resolve from Graph semantic tokens and existing `--ui-graph-*` aliases.                                                                                                                        |
| LN-GRAPH-010 | Activating an existing note or attachment MUST retain legacy leaf selection and graph-history behavior. Global Graph MUST preserve its tab when another document leaf can open the file; Local Graph MUST use normal document navigation.                                                                                                                                                                                                                                                                                  |
| LN-GRAPH-011 | Activating a tag MUST execute `search:open-search` with `tag:` followed by exactly one leading `#`. The same rule MUST drive the tag context-menu action. Missing or disabled Search MUST remain nonfatal, and Graph MUST NOT import Search internals.                                                                                                                                                                                                                                                                     |
| LN-GRAPH-012 | Storybook MUST demonstrate real global and local Graph views in all six governed panel placements over one deterministic indexed vault. Docs MUST use public `@lapis-notes/graph` imports, isolated 700px canvases, and `visual-pending` evidence.                                                                                                                                                                                                                                                                         |
| LN-GRAPH-013 | The package MUST publicly export GraphPlugin, GraphControlsOverlay, GraphEmbed, GraphRenderer, view types, settings helpers, graph types, embed entry point, and stylesheet entry points without exporting a story-only UI wrapper.                                                                                                                                                                                                                                                                                        |
| LN-GRAPH-014 | Graph stories and tests MUST cover populated, loading, query failure and recovery, filtering, local depth, note navigation, exact tag Search state, disabled Search, viewport controls, and settings persistence.                                                                                                                                                                                                                                                                                                          |
| LN-GRAPH-015 | Global Graph MUST fit and center the complete visible graph bounds when its panel first loads. It MUST NOT replace that initial whole-graph alignment with the active note. Local Graph MUST retain active-note centering.                                                                                                                                                                                                                                                                                                 |
| LN-GRAPH-016 | `Focus active file` MUST zoom to and center the active note without changing Global Graph's initial whole-graph alignment. The focused node MUST use a compact ring. Node titles MUST remain hidden below the configured zoom threshold unless hovered, and hovered titles MUST use the stronger scoped hover-label token.                                                                                                                                                                                                 |
| LN-GRAPH-017 | Graph MUST persist the versioned `graph.canonical-snapshot.v1` disposable projection in AppDatabase `app_meta` with its completion time and MetadataCache reconciliation fingerprint. A valid snapshot MUST render immediately. A matching fingerprint MUST skip the scan; a stale snapshot MUST remain visible while one background rebuild runs after MetadataCache reconciliation. Failed refreshes MUST retain cached data, while a first-load failure MUST remain retryable.                                          |
| LN-GRAPH-018 | Global Graph views MUST share the coordinator result. Display, force, filter, and Group settings MUST derive from the cached canonical graph without a database scan. Plugin-data persistence MUST debounce rapid controls and flush pending state during unload.                                                                                                                                                                                                                                                          |
| LN-GRAPH-019 | A new renderer instance MUST seed nodes deterministically in phyllotaxis order, run a bounded layout pre-warm, fit the camera once, and visibly animate the remaining force settlement without continuous auto-fit. Same-topology updates MUST preserve positions and use a gentle reheat. Reduced-motion renderers MUST settle before their first frame.                                                                                                                                                                  |
| LN-GRAPH-020 | Node screen radius MUST scale with the square root of zoom. Link thickness MUST accept `0.1…5` screen pixels without reference-count widening. Arrows, focus rings, and pointer targets MUST remain usable and screen-stable across zoom. Rendering MUST cull off-screen geometry without removing it from simulation or hit-testing.                                                                                                                                                                                      |
| LN-GRAPH-021 | Explicitly focused nodes MUST emphasize immediately. Pointer hover MUST reveal only the current label and cursor until its configured dwell elapses; then that node, direct neighbours, and incident links remain fully visible while unrelated node, link, and label opacity approaches `0.12`, `0.05`, and zero through elapsed-time-normalized exponential interpolation with decay `0.9` per 16.667ms. Reduced motion MUST snap paint only after the same delays.                                                      |
| LN-GRAPH-022 | Graph MUST expose Obsidian-compatible `--graph-*` colour roles. Idle notes and links MUST use neutral roles without accent outlines. Tags MUST remain green, attachments yellow, and unresolved nodes faint; only the emphasis source and incident links use accent paint. `--ui-graph-*` aliases and Group colour precedence MUST remain compatible.                                                                                                                                                                      |
| LN-GRAPH-023 | Graph settings MUST expose compact, always-active Groups containing a drag handle, structured query, Design Core icon-only colour popover with presets and an unrestricted picker, and remove action on one line. Pointer and Arrow-key ordering MUST preserve first-match colour precedence. Invalid or failed rules MUST show per-Group diagnostics without failing Graph loading. Settings version 2 MUST preserve legacy ids, queries, colours, and order while dropping names and activating formerly disabled rules. |
| LN-GRAPH-024 | Display MUST expose an Animate action that becomes Stop while a ten-second chronological time-lapse runs. Notes and attachments MUST use creation time, modification-time fallback, then undated-last order. Tag and unresolved nodes MUST appear with their first visible relationship, and links only when both endpoints are visible. Reveal work MUST be animation-frame-bounded and incrementally reheat the existing simulation.                                                                                     |
| LN-GRAPH-025 | Stopping, completing, changing the visible graph, or receiving a topology update MUST restore the complete current graph. Pan and zoom MUST remain usable during time-lapse. Normal first-load force settlement MUST remain independent and MUST NOT replay for same-session non-topology changes.                                                                                                                                                                                                                         |
| LN-GRAPH-026 | Center and Link controls MUST accept `0…1` and map through `(0.01^(1-v)-0.01)/0.99`. Repel MUST accept `0…20` and map to `-max(v³,1)`. Link distance MUST accept `30…500`. Defaults MUST be Center `0.518713…`, Repel `10`, Link `1`, and distance `250`.                                                                                                                                                                                                                                                                  |
| LN-GRAPH-027 | Persisted Graph settings MUST carry an internal version. Loading an unversioned file MUST replace its force values with parity defaults and immediately persist the current version. Version-1 and unversioned Groups MUST migrate to the version-2 `{ id, query, color }` shape without changing query, colour, or order. Filters, remaining display settings, and Local Graph depth MUST remain unchanged; current-version reloads MUST be idempotent.                                                                   |
| LN-GRAPH-028 | Link force MUST use D3 degree normalization without reference-count weighting. Charge MUST use minimum distance `30`; collision MUST use radius `60` and strength `0.5`. The simulation MUST retain standard D3 alpha and velocity decay.                                                                                                                                                                                                                                                                                  |
| LN-GRAPH-029 | Local Graph MUST traverse note-link neighbourhoods only and split exact frontier metadata and link reads into bounded batches before querying AppDatabase. Tags, attachments, and unresolved targets MUST be rendered only as adjacent nodes permitted by the selected depth; shared tag membership MUST NOT expand the file frontier. A large active-file neighbourhood MUST preserve depth semantics without exceeding SQLite expression-depth, bind, or desktop event-channel limits.                                   |
| LN-GRAPH-030 | Graph build failures MUST publish one owner-scoped Problems diagnostic in addition to the view error. Local failures MUST use the active note resource; global failures MUST be workspace-wide. A successful rebuild and plugin teardown MUST clear the owned diagnostic, and Graph MUST NOT open Problems automatically.                                                                                                                                                                                                  |
| LN-GRAPH-031 | Pointer emphasis MUST default to a `500 ms` activation delay and `350 ms` release grace, expose both as `0…2000 ms` sliders in `50 ms` steps, retain the previous emphasis during the grace window, and safely replace or cancel timers across node changes, drag, pan, graph replacement, time-lapse, and teardown.                                                                                                                                                                                                       |
| LN-GRAPH-032 | Cmd/Ctrl-hover on an existing Markdown note MUST immediately open a read-only public Markdown `FileEmbed` preview at a continuously updated canvas anchor, independently from emphasis dwell. The owner-document popover MUST permit pointer handoff, remain after modifier release, and close after leaving both surfaces, on Escape, graph replacement, note removal, or teardown. Tags, unresolved nodes, and attachments MUST NOT preview.                                                                             |
| LN-GRAPH-033 | Compact Group rows MUST give the drag handle balanced inline space without a mouse-hover outline. Rounded focus paint MUST cover the handle, query, colour, and close action as one row. The close action MUST remain visible, retain a trailing gutter inside the row, and gain a visible background on hover. Idle rows MUST have no divider or shadow, and focused paint MUST retain an outer trailing gap.                                                                                                             |
| LN-GRAPH-034 | Graph MUST admit pending settings changes to the owning App lifecycle before persistence debounce can omit them from native close. Rapid controls MUST retain coalesced writes, unload MUST await the final save, and failed writes MUST preserve the existing conflict barrier and report through the owning App.                                                                                                                                                                                                         |
| LN-GRAPH-035 | Graph MUST apply recovered owning Configuration plugin data to its settings and every open global/local view before subsequent control changes. Recovery MUST NOT schedule another settings write or read another App.                                                                                                                                                                                                                                                                                                     |
| LN-GRAPH-036 | Graph MUST record that the color-palette gap assertion is skipped because the palette opens about 12px from the trigger instead of within 8px; restore and fix the layout so that gap is at most 8px.                                                                                                                                                                                                                                                                                                                      |

## Runtime flow

```text
MetadataCache indexed rows + link queries
                    ↓
       global paging / local bounded BFS
                    ↓
        GraphData nodes and typed edges
                    ↓
       legacy controls + canvas renderer
                    ↓
file navigation or search:open-search
```

Graph owns graph derivation, settings, and presentation. Search owns query
state and results; Graph crosses that boundary only through the registered
command for tag navigation and the API path-only membership operation for
filters. Design Core owns reusable query, colour, sort, and popover controls;
Markdown owns read-only note rendering. Workspace placement and vault
persistence remain application concerns. Initial Global alignment is a
projection-wide fit; active-file focus is a separate, explicit camera action.
Graph declares Markdown as both a runtime peer and a development dependency so
clean workspace validation builds Markdown's public `FileEmbed` exports before
Graph checks them while released applications still own the shared peer.

The coordinator treats the canonical snapshot as disposable generated state.
It reads database readiness separately from MetadataCache reconciliation,
publishes any valid snapshot before waiting for reconciliation, and advances
the snapshot only after a stable-fingerprint build completes. Metadata changes
during a build queue one follow-up instead of opening another native event
stream. Progress and telemetry contain aggregate pages, files, nodes, links,
durations, and outcomes only; paths, labels, tags, and query text remain local.

Graph registry-media Autodocs use the shared full-workspace framing governed
by LP-SPEC-044, show public plugin setup under LP-SPEC-045, and provide
component and story descriptions under LP-SPEC-046.

LP-SPEC-014 governs the signed runtime editor boundary. This package declares
`@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/language`, `@codemirror/lint`, `@codemirror/state`, `@codemirror/view`, `@lezer/common`, `@lezer/highlight`, `@lezer/lr`
as shared host modules and portable npm peers. Its bundled language grammars
reuse these host-owned editor and parser core instances.

The signed runtime declares its compiled Svelte imports through the exact
compiler-versioned renderer contracts in LP-SPEC-014 and LP-SPEC-047. Host-owned
components and archived components share that renderer graph; npm package peers
remain portable.

The package test toolchain uses patched Vite 6.4.4 and Vitest 4.1.12
or newer within the existing major versions. Shared catalog qualification uses
the patched Storybook toolchain described in distribution; application behavior
and public package ownership remain unchanged.

Current shared-shell qualification uses the released Design Core 0.6
public boundary and matching Notes framework archives. Published dependency
ranges now admit that boundary directly; the Avatar repair remains a recorded
local candidate until the separate release gate.

Catalog validation follows LP-SPEC-054/055: application fixtures fill the actual
browser viewport and synthetic setup stays in the declared fixture-controls
boundary. The focus/preview scenario establishes its file through the owned
workspace before checking pointer interaction.

The combined first-party maintenance intake resolves the compatible Core
0.13 package line to released 0.13.2 alongside Mira 0.2. Package dependencies
remain registry semver ranges; runtime identity, App ownership and this
plugin's behavior contracts remain unchanged.

The public API peer admits released `^0.6.0` alongside its existing 0.2 and
0.4 ranges. Shared shell qualification uses API 0.6.0, File Explorer 0.2.8,
Language Service 0.1.6, Workspace 0.4.3, Core 0.13.2 and Mira 0.2 through
registry exports. [Registry qualification](../../../records/2026-11-14-skills-api06-release-intake.md)
retains package identity, explicit App ownership and separate native/release gates.

The Markdown peer and development ranges also admit compatible `^0.3.0` while
retaining the existing 0.2 floor. [Peer release qualification](../../../records/2026-11-14-skill-release-peer-versioning.md)
keeps this compatible dependency intake on its declared independent bump.

The reviewed first-party maintenance intake updates `@lapismd/design-core` `^0.13.2` → `^0.13.4` (dependencies).
[Registry intake evidence](../../../records/2026-11-16-first-party-pilot-intake.md)
retains the package identity, existing App ownership and independent release
intent. This dependency qualification does not replace its functional,
interaction, accessibility or publication gates.

The generated registry gallery uses the shared [Registry Media](../../registry-media.md)
copy bounds and bundled Inter rendering. Its image audit covers every declared
preview, split, light, and dark variant independently of plugin runtime acceptance.
