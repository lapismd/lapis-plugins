# Search Plugin

The registry represents Search with light and dark transparent icons depicting magnifying glass over text.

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

Catalog filter triggers use their complete current accessible name, including
the selected file type and retrieval mode. Selection and persistence assertions
remain required after opening the public controls.

The package requires Design Core `^0.7.4` for prepared browser CSS
and bundled fonts through public exports. Application state and existing plugin
behavior retain their owning contracts.

The manifest-owned author avatar uses the SHA-256 Gravatar for `dev@lapis.md`
with size 256 and initials fallback, as governed by LP-SPEC-041.

Version 0.1.4 consumes published API 0.2.0 through its portable peer range.
Shared shell qualification uses UI 0.1.4, File Explorer 0.2.0 and Workspace 0.3.0.

Release qualification uses `@lapis-notes/api@^0.2.0` for the shared renderer,
diagnostics invalidation and selected metadata fingerprint contracts. Portable
consumers must resolve this prerequisite from npm before plugin publication.

Earlier dependency acceptance used Design Core `0.3.2` and Mira `0.0.3` through portable npm ranges. Source ownership and public contracts remain
unchanged; local overrides for these released packages are retired.

Search presentation resolves Design Core through the repository's current
published semver range and committed lockfile.

The package-owned `registry.json` is the source for curated categories,
highlights, and registry-only Overview content under LP-SPEC-021 and LP-SPEC-033. Manifest and package
metadata remain authoritative for the fields defined by LP-SPEC-022.
Registry identity and capture-backed gallery media remain package-owned under
LP-SPEC-030 and LP-SPEC-031. Governed `Registry Screenshots` stories cover a
populated left Search sidebar and the same result set with its filter and view
settings open; both hide the right sidebar and stay `visual-pending` until
separate visual approval.
The filter capture MUST leave its authored controls open and assert that final
state before the media compositor reads the story.
Both focused frames retain the shared dark right-edge gutter.
The fixed banner state places populated Search in the primary left sidebar
beside an empty main workspace with the right dock closed. The separate
Overview image uses the open filter-and-view settings story.

`@lapis-notes/search` owns vault search indexing, query presentation, result
navigation, and the `search` workspace view. Query parsing and generated search
state remain API contracts, while reusable search chrome remains Design Core.
The package consumes that Design Core boundary through its published semver
contract and MUST NOT assume a sibling-repository path or workspace `link:`
override.
Package acceptance resolves Search manifest metadata from the packed npm
package, independently of the repository source layout.
The Lapis API host module is peer-provided by the application so the packed
plugin shares the host's App and framework identity.

## Requirements

Under LN-SRCH-006/011/016, recovered or externally reloaded Search plugin data
MUST refresh the plugin's settings and every mounted Search panel. The next
partial save MUST preserve recovered values, authored queries and scopes. The
observer MUST use the owning App's public configuration events, ignore unrelated
plugins and plugin-save echoes, dispose on unload, and reconcile changed native
embedding/chunking controls without writing the recovered data again.

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LN-SRCH-001 | Search MUST be ported from `/Users/stevejuma/code/lapis-notes/packages/plugins/plugin-search` at commit `8ec68e18` without copying API database or query-parser implementations.                                                                                                                                                                                                                                                                                                                                                                             |
| LN-SRCH-002 | The plugin MUST register the canonical `search` view and commands for opening Search, searching selected text, rebuilding generated state, and refreshing the vault index.                                                                                                                                                                                                                                                                                                                                                                                   |
| LN-SRCH-003 | Search indexing MUST write through `AppDatabase`, refresh files accepted by registered search-document providers after metadata loads, prune stale documents, and track later provider-owned vault, metadata, or provider changes. Vault changes that no registered Search provider accepts MUST NOT invalidate the Search checkpoint.                                                                                                                                                                                                                       |
| LN-SRCH-004 | The Search view MUST compose Design Core `SearchFilterBar` in CodeMirror mode with the API search-query language, query diagnostics, field/value completion, and expandable facets.                                                                                                                                                                                                                                                                                                                                                                          |
| LN-SRCH-005 | Search results MUST render a file-grouped tree in which every level-one result is collapsible and owns at least one level-two child. Explicit content, tag, metadata, and path snippets MUST remain children; a hit without one MUST receive a `name` child from its filename snippet or file name. The tree MUST highlight explicit ranges, expose totals and sorting, and open a selected file or source position through the API workspace.                                                                                                               |
| LN-SRCH-006 | Search MUST retain each leaf's current authored query and selected scope in newly command-created views and through layout saves, close and reload, including edits not yet rendered. It MUST retain bounded recent queries, match-case state, result-limit and snippet-length settings, and dispose indexing listeners and pending searches when disabled.                                                                                                                                                                                                  |
| LN-SRCH-007 | Markdown Tags MUST open Search with a `tag:` query. All Properties MUST open Search with an escaped bracket-property query while remaining recoverable when Search is disabled.                                                                                                                                                                                                                                                                                                                                                                              |
| LN-SRCH-008 | Storybook MUST demonstrate the real Search plugin in all six governed panel placements over an indexed in-memory vault and MUST verify query, facet, highlight, and navigation behavior.                                                                                                                                                                                                                                                                                                                                                                     |
| LN-SRCH-009 | A host that restores a persisted `search` leaf MUST load Search before metadata and layout restoration so the leaf restores as available and uses the App database search boundary.                                                                                                                                                                                                                                                                                                                                                                          |
| LN-SRCH-010 | Search panel styling MUST use native CSS and public Design Core or workspace tokens. It MUST fill the owning `WorkspaceViewHost` without placement-specific selectors or Tailwind utilities. Its nested `SearchFilterBar` MUST NOT add a second inset inside the padded panel chrome.                                                                                                                                                                                                                                                                        |
| LN-SRCH-011 | The Search view MUST expose persisted Design Core toggles for Match case, Collapse results, Show more context, and Explain search terms inside `SearchFilterBar`'s single expandable filter area. It MUST NOT render an independent settings trigger.                                                                                                                                                                                                                                                                                                        |
| LN-SRCH-012 | Collapse results MUST set the default disclosure state of every file group while preserving later per-file disclosure changes until the result set changes.                                                                                                                                                                                                                                                                                                                                                                                                  |
| LN-SRCH-013 | Show more context MUST request longer result snippets. Explain search terms MUST show or hide a plain-language summary of the active query.                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LN-SRCH-014 | Search MUST expose `auto`, `lexical`, `vector`, and `hybrid` retrieval modes and label results with the mode actually applied by `AppDatabase`.                                                                                                                                                                                                                                                                                                                                                                                                              |
| LN-SRCH-015 | Semantic search MUST default to disabled. Selecting Transformers.js MUST NOT initialize or download the configured model before the first semantic indexing or query operation, and vault contents MUST remain local.                                                                                                                                                                                                                                                                                                                                        |
| LN-SRCH-016 | Search settings MUST configure the embedding provider, model, remote-model permission, local path, chunking, result bounds, and explicit rebuild.                                                                                                                                                                                                                                                                                                                                                                                                            |
| LN-SRCH-017 | Search MUST expose semantic provider, model, indexing progress, error, and readiness through its database-neutral status API.                                                                                                                                                                                                                                                                                                                                                                                                                                |
| LN-SRCH-018 | Structured queries MUST remain lexical unless the persisted semantic-structured-query toggle is enabled. Shared API evaluation MUST preserve filters, negation, comparisons, and case behavior.                                                                                                                                                                                                                                                                                                                                                              |
| LN-SRCH-019 | The Search summary MUST expose result copy, legacy sorting, retrieval badges, and match keys. Search MAY retain bounded recent queries as settings data, but an empty query MUST NOT render result or recent-search rows.                                                                                                                                                                                                                                                                                                                                    |
| LN-SRCH-020 | Proxy browser tabs MUST execute indexing, semantic configuration, status, and queries through the owning app-database session.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LN-SRCH-021 | Local-LLM query expansion, reranking, and embedded Markdown query blocks MUST remain excluded from this intake.                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LN-SRCH-022 | Search panel facets MUST use Design Core `FilterCommandPicker` controls beneath the query, keeping file type and retrieval mode compact while preserving their existing settings.                                                                                                                                                                                                                                                                                                                                                                            |
| LN-SRCH-023 | Search result groups MUST keep inset parent rows, place an unbordered transparent match count at top-right, and keep match-field badges in bottom-left metadata rows. The results surface MUST use the resolved view background, while expanded children MUST use its contrasting secondary background, span the parent width without tree indentation, and retain a border.                                                                                                                                                                                 |
| LN-SRCH-024 | Search result-copy and sort controls MUST retain visible hover and focus paint on every workspace surface.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| LN-SRCH-025 | Search retrieval and match-field badges MUST remain visually distinct while their containing result row is hovered.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| LN-SRCH-026 | The movable Search panel MUST NOT render a persistent semantic-status tag.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| LN-SRCH-027 | Content-match rows MUST provide top-right before and bottom-right after controls while more source context exists. Each activation MUST reveal additional complete lines, grow the row, preserve the original highlight and navigation target, and stop at the file boundary. Expanded context MUST remain stable until search inputs change or the index explicitly refreshes.                                                                                                                                                                              |
| LN-SRCH-028 | Search match highlighting MUST use configurable public `--ui-search-highlight-background` and `--ui-search-highlight-foreground` tokens with a yellow-background Lapis default.                                                                                                                                                                                                                                                                                                                                                                              |
| LN-SRCH-029 | Search result counts MUST use the workspace sans-serif face and a faint foreground without a border or background fill.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LN-SRCH-030 | Result activation MUST preserve a Search view hosted in the body by opening the target in a separate body tab. Sidebar-hosted Search MAY continue to reuse the selected body leaf.                                                                                                                                                                                                                                                                                                                                                                           |
| LN-SRCH-031 | Search result parent rows MUST show only a regular-weight filename without its extension. Expanded result bodies MUST begin with a metadata header containing the full vault path and applied retrieval-mode badge.                                                                                                                                                                                                                                                                                                                                          |
| LN-SRCH-032 | An empty Search query MUST keep the result surface blank and MAY show only a neutral instruction such as `Type to search.`.                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LN-SRCH-033 | The API MUST expose a lifecycle-managed search-document provider registry. Providers MUST match files and extract normalized content, optional metadata, and tags without writing generated search state.                                                                                                                                                                                                                                                                                                                                                    |
| LN-SRCH-034 | Search MUST register Markdown and Canvas as built-in providers and MUST select one provider deterministically by priority. Equal-priority matches MUST fail that file without stopping other files from indexing.                                                                                                                                                                                                                                                                                                                                            |
| LN-SRCH-035 | Provider registration and removal MUST reconcile the index. Registrations completed before MetadataCache startup MUST be covered by the single startup reconciliation rather than scheduling competing scans. Removing or disabling a provider MUST prune its documents, while provider extraction failures MUST leave the remaining index usable.                                                                                                                                                                                                           |
| LN-SRCH-036 | Property values MUST use the canonical `["name"]:value` spelling while legacy `[name:value]` queries remain readable.                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LN-SRCH-037 | Provider metadata MUST support property filters even when the vault metadata parser does not index that file extension.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LN-SRCH-038 | Search Manager MUST stamp indexed documents with the selected source-provider id, pass optional provider allowlists to `AppDatabase`, and prune only documents owned by its registered providers so independent disposable projections remain intact.                                                                                                                                                                                                                                                                                                        |
| LN-SRCH-039 | Search MUST register `notes_search` through the application tool registry. It MUST query only Markdown documents inside the trusted conversation path prefix, apply the requested limit before returning, and expose bounded snippets with portable vault-relative paths.                                                                                                                                                                                                                                                                                    |
| LN-SRCH-040 | Search MUST register composer `/search` as a tool-dispatch command for `notes_search`. The command MUST pass the raw arguments as `query`, MUST NOT add a workspace palette command, and MUST dispose on unload. An empty query MUST be a visible usage error.                                                                                                                                                                                                                                                                                               |
| LN-SRCH-041 | Search MUST register the `notes_search` result view. A hit row MUST open that vault file in a workspace leaf without closing the chat. The view MUST consume `structuredContent.results` paths and snippets. File buttons MUST include their visible filename and path in the accessible name.                                                                                                                                                                                                                                                               |
| LN-SRCH-042 | Warm Search startup MUST reconcile lightweight document manifests against metadata hashes and provider versions. Unchanged documents MUST NOT read vault bodies, enumerate complete Search documents, regenerate chunks, or recompute embeddings.                                                                                                                                                                                                                                                                                                            |
| LN-SRCH-043 | Search syntax facets MUST query indexed metadata tags and properties asynchronously. Revision-aware refresh MUST suppress stale results and MUST NOT enumerate `MetadataCache.getAllItems`.                                                                                                                                                                                                                                                                                                                                                                  |
| LN-SRCH-044 | An active Search view MUST subscribe to revisioned AppDatabase changes and debounce re-execution of its current query after committed Search-domain changes or reset invalidation. It MUST suppress stale results and release the subscription on teardown.                                                                                                                                                                                                                                                                                                  |
| LN-SRCH-045 | Search startup MUST schedule exactly one reconciliation after the MetadataCache load promise completes and all configured startup providers are registered, and MUST keep persisted results queryable while that work runs. A matching checkpoint MUST skip the full scan even when unrelated configuration or workspace files change; missing or stale state MUST reconcile in bounded yielding batches and expose non-blocking indexing progress. A first index MUST reveal committed batches incrementally, and manual Refresh MUST force reconciliation. |
| LN-SRCH-046 | Search MUST instrument query duration, requested and applied retrieval mode, result count, checkpoint outcome, refresh reason, aggregate reconciliation counts, provider-failure count, cancellation, and failure through the App telemetry contract. Telemetry MUST NOT include the query term, path prefix value, filenames, snippets, documents, provider payloads, or error messages, and matching warm checkpoints MUST produce no reconciliation span.                                                                                                 |
| LN-SRCH-047 | AppDatabase path-only Search MUST preserve the structured-query grammar, retrieval mode, ranking, provider, path-prefix, and limit semantics of document Search while returning only ordered vault-relative paths. Graph Filters and Groups MAY consume this operation for membership without importing Search package internals or transferring document bodies and snippets.                                                                                                                                                                               |
| LN-SRCH-048 | Search tag filters MUST accept `/` after a normal word start, retain leading `/.../` regex syntax, and use quoted phrases for values containing spaces. API-owned dynamic-value formatting and Search autocomplete MUST insert parser-safe tag, path, and filename values while keeping their labels human-readable. A completed predicate facet MUST render the entire accepted value inside its chip.                                                                                                                                                      |
| LN-SRCH-049 | Search completion popups MUST portal into their owner document outside workspace clipping, remain above adjacent panels, keep every visible option hit-testable, and use Design Core's compact 18rem viewport-bounded layout with row labels and details wrapping when needed.                                                                                                                                                                                                                                                                               |
| LN-SRCH-050 | API MUST export one vault Search-filter syntax factory that owns the canonical fields, examples, notes, human-readable labels, and parser-safe filename, path, and tag insertion values. Search and Graph MUST provide their vault-derived values to that factory and compose the public Design Core query input with the API language support rather than duplicating syntax catalogs.                                                                                                                                                                      |

## Runtime flow

```text
vault + metadata events
        ↓
SearchManager → API AppDatabase generated search state
        ↓
Design Core SearchFilterBar → API search-query grammar → Search results
        ↓
API workspace file navigation
```

The plugin owns provider selection, indexing policy, local embedding
configuration, and presentation state. It does not own Turso drivers,
workspace layout, vault selection, Markdown metadata parsing, or domain file
parsers. Domain plugins contribute normalized documents through the public API
registry without importing Search internals. Tags and Properties depend only
on the registered Search command, not on Search package internals.
Its bundled `notes_search` callback captures `SearchManager`, requests only the
`search:markdown` source under the trusted scope prefix, and projects bounded
path, score, and snippet data without exposing database or MCP objects.
The tool description names indexed vault search and tells the agent to prefer
it over host-cwd shell lookup (LN-SRCH-039).
The tool also enforces an aggregate structured-result budget after database
ranking, so a high requested limit cannot expand transport or durable tool
projection beyond the host's bounded-result contract.
Composer `/search` is the user-facing tool-dispatch path for the same
`notes_search` callback; it stays off the workspace palette and disappears
when Search unloads (LN-SRCH-040).
The same plugin registers the `notes_search` chat result view so hit rows
open the matching vault file (LN-SRCH-041); empty results MUST use Design Core
Empty with a search icon and muted description instead of plain paragraph text.
`@lapis-notes/search/agent-tools` exposes only the portable factory used by the
explicit real-agent probe; indexing ownership and plugin registration remain in
the Search root package.
The canonical palette opener is `Search: Open Search` (`search:open-search`);
it accepts the existing optional query argument, reuses a moved Search leaf,
or creates, activates, and reveals the default left-sidebar leaf.
Vault refresh and embedding rebuild report each file path through
`notifications.withProgress`. App `app:rebuild-generated-state` executes
`search:rebuild-search-index` when Search is loaded (LN-PKG-098). Web vault
copy progress stays on that same notification or startup-detail surface
(LN-WEB-042, LN-WEB-043).
Warm refresh merge-compares sorted Search and metadata manifests with the vault
stat manifest. Matching provider version, projection signature, stat, and
metadata hash skip body reads, metadata hydration, chunking, and embedding.
Startup performs this work once after MetadataCache finishes its own load and
all configured providers have registered. Provider registrations from that
initial plugin-loading phase are absorbed into the one startup fingerprint;
unrelated vault configuration writes do not dirty it. The scan is skipped
entirely when the versioned Search checkpoint matches. Persisted rows
remain queryable throughout a stale or first-index reconciliation, whose
bounded batches yield to renderer input and report through the status progress
surface. Manual Refresh remains a forced reconciliation.
Search syntax tag suggestions use revision-aware indexed facets.
The governed Search panel story starts from persisted indexed facets, exposes a
failed facet query as an alert, and proves a later committed invalidation
recovers without enumerating Search documents or MetadataCache snapshots.
Path-only Search remains an API database capability rather than a Search-plugin
presentation API. Consumers receive membership paths only; indexing,
structured-query semantics, and Search-domain revision ownership remain here.
Search query words may contain `/` after their first character, so hierarchical
tags such as `tag:#team/project` remain bare while a leading slash continues to
start a regex. Values containing whitespace use quoted field syntax, for example
`tag:"#project alpha"`. Dynamic tag, path, and filename suggestions retain their
plain labels and delegate insertion escaping to the API formatter so selected
values always round-trip through the shared parser. The API vault-syntax
factory is the single catalog consumed by Search and Graph; each plugin owns
only its value discovery, diagnostics, and query consequences.

Search registry-media Autodocs use the shared full-workspace framing governed
by LP-SPEC-044, show public plugin setup under LP-SPEC-045, and provide
component and story descriptions under LP-SPEC-046.

LP-SPEC-014 governs the signed runtime editor boundary. This package declares
`@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/language`, `@codemirror/state`, `@codemirror/view`, `@lezer/common`, `@lezer/highlight`, `@lezer/lr`
as shared host modules and portable npm peers. Its bundled language grammars
reuse these host-owned editor and parser core instances.

The signed runtime declares its compiled Svelte imports through the exact
compiler-versioned renderer contracts in LP-SPEC-014 and LP-SPEC-047. Host-owned
components and archived components share that renderer graph; npm package peers
remain portable.

Startup checkpoint validity includes the API metadata reconciliation fingerprint
filtered to files accepted by registered Search providers under LN-SRCH-003.
Selected metadata parser or provider changes invalidate Search even when file
statistics and Search provider versions remain unchanged. Metadata inputs for
files without a Search provider do not invalidate the checkpoint.

## Federated historical results

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LN-SRCH-051 | Search MUST consume App-owned, lifecycle-managed result providers with cancellable pages, stable identities, declared capabilities and provider-owned navigation/context. Current-file queries and document providers MUST remain independent.                                                                                                        |
| LN-SRCH-052 | Search MUST default to Current files and offer History and Everything scopes. Historical matches MUST group distinct versions beneath file rows, retain exact revision labels and distinguish saved versions, checkpoint metadata, deletions and unavailable text. Unsupported filters or retrieval modes MUST NOT silently broaden a provider query. |
| LN-SRCH-053 | Search MUST publish provider pages incrementally, preserve successful peers after source failure, fence obsolete replies and generations, retain row expansion and loaded context, and keep incomplete indexing/paging distinguishable from a final empty result. Version activation and context expansion MUST remain provider-owned.                |
| LN-SRCH-054 | Search MUST send command and background-indexing notices through its explicitly owned App. A concurrent compatibility host, delayed failure or vault switch MUST NOT redirect feedback to another App.                                                                                                                                                |

Saved-version rows use compact disclosures and matching snippet insets, without
inheriting a second Sidebar sub-list indent. The sort control keeps its
accessible name and hides its label when the Search pane is narrow.
Accessible names on source, count, file and version controls include their
visible text while retaining path, revision and activation meaning.
Expanded version details are a nested group so their actions and snippets do not
replace the version row label.
Saving recent queries or unrelated view preferences does not restart a provider
query. Only its query/scope/options identity changes trigger a new search.
Current-file totals describe renderable live-file hits; stale unresolved paths
are not advertised as visible results. Open Search returns its activation task.
Version containers derive their names from visible content, while header
actions retain concise names. Their nested matches have independent targets.

The package test toolchain uses patched Vite 6.4.4 and Vitest 4.1.12
or newer within the existing major versions. Shared catalog qualification uses
the patched Storybook toolchain described in distribution; application behavior
and public package ownership remain unchanged.

Current shared-shell qualification uses the released Design Core 0.6
public boundary and matching Notes framework archives. Published dependency
ranges now admit that boundary directly; the Avatar repair remains a recorded
local candidate until the separate release gate.

Filter review stories assert the complete current Design Core accessible
trigger name, including its selected value, and retain all filter mutations
and persisted-setting checks.

Search view close awaits its owned Svelte panel teardown before the App can
release persistence. The final live query/scope snapshot remains available;
unload reuses that same idempotent teardown.
Results completing after plugin disable are obsolete: they do not update
presentation or persist recent queries. Active query failures are reported
through the owning App's notice surface, and recent-query persistence settles
inside that same operation.

Catalog fixtures declare their actual composition under LP-SPEC-054. Synthetic
setup actions use the separate LP-SPEC-055 fixture-controls surface; application
stories retain the production WorkspaceShell. Loading and failure placeholders
remain explicitly identified as boot status rather than alternate app chrome.

The private native plugin crate stages the same built-in Canvas extraction
under LN-NATIVE-004. Complete shared source outcomes qualify the unchanged
TypeScript provider and its native counterpart. Search provider selection,
chunking configuration, scheduling and both application adoptions remain
separate Rust-migration gates; standalone Web retains this implementation.

## Explicit native indexing ownership

Under LN-SRCH-003/017/045, an explicitly supplied App background-indexing
observer owns native provider selection, reconciliation and generated Search
publication. Search MUST forward only registered provider identities, versions,
priorities and retained chunk settings. Unsupported providers and selected
service failures MUST remain observable without a callback or browser-writer
fallback. Absent native selection MUST retain the standalone browser path.

SearchManager MUST retain queries and its status presentation while omitting
client file/metadata writer listeners and checkpoint writes under native
selection. Native active or pending work MUST remain distinguishable from ready;
the completion timestamp MUST come from the successful native pass. Query
telemetry MUST use the last observed native activity without adding service
reads to query execution.
Manager/view disposal MUST remain passive and MUST NOT wait for accepted native
refresh work; explicit plugin disable uses the App-owned native drain.
Late settings/provider continuations MUST NOT select or refresh native indexing
after the manager is disposed. Already accepted work may finish passively.
Explicit disable MUST fence new declarations before awaiting native drain.
Explicit re-enable MUST create a fresh presentation lifetime; old startup or
provider continuations MUST NOT act on its replacement.
Chunk-setting/provider changes declare the new selection. Query/view preferences
MUST NOT redeclare indexing. Native rebuild requests MUST use the service's
rebuild control instead of a client database writer.

The [source adapter receipt](../../../records/2026-10-26-native-search-adapter.md)
records independent API, plugin source, consumer and actual-host gates.

The combined first-party maintenance intake resolves the compatible Core
0.13 package line to released 0.13.2 alongside Mira 0.2. Package dependencies
remain registry semver ranges; runtime identity, App ownership and this
plugin's behavior contracts remain unchanged.

The public API peer admits released `^0.6.0` alongside its existing 0.2 and
0.4 ranges. Shared shell qualification uses API 0.6.0, File Explorer 0.2.8,
Language Service 0.1.6, Workspace 0.4.3, Core 0.13.2 and Mira 0.2 through
registry exports. [Registry qualification](../../../records/2026-11-14-skills-api06-release-intake.md)
retains package identity, explicit App ownership and separate native/release gates.

The reviewed first-party maintenance intake updates `@lapismd/design-core` `^0.13.2` → `^0.13.4` (dependencies).
[Registry intake evidence](../../../records/2026-11-16-first-party-pilot-intake.md)
retains the package identity, existing App ownership and independent release
intent. This dependency qualification does not replace its functional,
interaction, accessibility or publication gates.

The Search tool-result catalog mounts the public `SearchToolResult` with an
explicit real App and WorkspaceShell. It verifies accessible filename/path
naming, real vault-leaf opening, retained result visibility and the production
empty state without the retired shared AI chat harness (LP-SPEC-061). Native
chat/transcript retention remains a separate host integration boundary.

The generated registry gallery uses the shared [Registry Media](../../registry-media.md)
copy bounds and bundled Inter rendering. Its image audit covers every declared
preview, split, light, and dark variant independently of plugin runtime acceptance.
