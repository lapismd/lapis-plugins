# Comments Plugin

`@lapis-notes/comments` adds a review mode with threaded comments to every
Markdown note. The review view reuses the design-core chat transcript surface,
so a reader selects text, comments, replies, resolves a thread, and sends a
comment as in the Transcripts plugin. Comments are stored outside the note, so
the Markdown body is never changed by reviewing it. The mode toggles in the same
tab: a Review control in the Markdown view menu and a Toggle review mode command
swap the tab to the review view, and its Source control swaps back.

The package lives at `packages/comments` as version `0.1.0` with runtime id
`lapis-comments`. `App` is received by the plugin constructor. The plugin does
not read or assign `globalThis.app`.

## Requirements

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LN-CMT-001 | Comments MUST live at `packages/comments` as `@lapis-notes/comments@0.1.0` with runtime id `lapis-comments`. The plugin MUST register a file review view for Markdown files, a Toggle review mode command, and a Review action in the Markdown view menu. It MUST NOT become the default editor of `.md` files. Opening or leaving the review view MUST NOT change the note body, and the Source control MUST return the same tab to the Markdown view.                                                                                                                                                                                                      |
| LN-CMT-002 | The Markdown projection MUST be pure. It MUST exclude front matter and split the body into top-level blocks: paragraph, heading, list, blockquote, fenced code, and table. Fenced code MUST NOT be split on blank lines. A block id MUST be derived from its heading path and its ordinal within that section, with an occurrence suffix for duplicates, and its revision MUST be a hash of the block text. Each block MUST record its source range in the file.                                                                                                                                                                                             |
| LN-CMT-003 | Comments MUST be stored in a sidecar JSON file at `.lapis/comments/<sha1 of the note path>.json` holding `version`, the note `path`, and the comments. A comment records its id, thread id, optional parent and reply target, block id, revision, offsets, quote, prefix, suffix, heading path, text, author, timestamps, version, and resolved state. Reading MUST drop invalid entries and MUST NOT throw on corrupt JSON. Writes MUST be serialized per note and atomic. Renaming a note MUST move its sidecar and rewrite `path`. Deleting a note MUST remove its sidecar. Creating a comment MUST NOT insert front matter or otherwise modify the note. The sidecar directory is under `.lapis/`, which Sync ignores, so comments are local to the vault copy. |
| LN-CMT-004 | Anchoring MUST re-anchor when the note changes, in this order: an unchanged block id and revision keeps the range; the same block id with a changed revision relocates the quote near its previous offset; otherwise the quote is searched across all blocks, preferring the same heading path and scoring prefix and suffix; otherwise the thread is orphaned. An orphaned thread MUST stay listed with its quote and the unavailable-source state, and re-anchoring MUST NOT delete a comment.                                                                                                                                                             |
| LN-CMT-005 | The review view MUST offer open, resolved, and orphaned thread filters, a resolve and reopen action, removal, and find. Sending a comment MUST write the sidecar and report it published. Changes to the sidecar from outside the view MUST refresh the threads.                                                                                                                                                                                                                                                                                                                                                                                             |

## Verification

Package tests cover the runtime id, block projection ids, ranges, and revisions,
sidecar round trip, corrupt-entry dropping, rename and delete handling,
atomic serialized writes, and every re-anchoring outcome including orphaning.
Plugin tests cover the review view, the command, the Markdown view-menu action,
and the return to the Markdown view. Storybook stories cover adding, replying,
resolving, and re-anchoring after a source edit, with an axe pass. They stay
`visual-pending`.
