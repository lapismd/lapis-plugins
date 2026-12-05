# CSV Plugin

The registry represents CSV with light and dark transparent icons depicting file with a spreadsheet grid and comma.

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

Generated package metadata keeps development dependency keys in canonical
lexical order. The 2026-10-25 normalization moves only `@types/papaparse`; every
JSON value, dependency range, runtime contract and package version is unchanged.
Evidence: `spec/records/2026-10-25-csv-metadata-order.md`.

The runtime shared-module metadata mirrors the workspace-host binding and the
Svelte events/reactivity renderer modules the CSV code already imports, so the
plugin archive resolves them from the host allowlist. No import, dependency
range or package version changed.
Evidence: `spec/records/2026-10-27-csv-runtime-shared-modules.md`.

`@lapis-notes/csv` opens a vault CSV or TSV as a table, in a file view and in
a note embed. `Plugins/CSV/Panels/Table` is the first governed surface. It
loads a seeded sample, including one cell whose value contains a comma, in
every placement. Middle (Top Tabs) also opens a Markdown note that embeds
that same file. The story stays `visual-pending` and does not create Visual
Delta baselines. `Plugins/CSV/Registry Screenshots` captures the release
cards.

The package lives at `packages/csv` as version `0.2.0` with runtime id
`lapis-csv`. The view type is `lapis-csv`. `App` is received by the plugin
constructor. The preview does not read or assign `globalThis.app`.

Files named `*.csv` and `*.tsv` are associated exclusively with that view,
and `registerExtensions(["csv", "tsv"], "lapis-csv")` agrees. The embed
registry entries `csv` and `tsv` are the extension renderers, so
`![[Sample.csv]]` uses the same table. An ordinary Markdown embed stays a
Markdown preview. The filename caption stays on the CSV embed. Open CSV is
the command that opens the active CSV or TSV in this view.

The file view and the embed render the original CSV table. The first row is
the header. A comma-separated file splits on commas, and a tab-separated file
splits on tabs. A quoted field keeps its comma, its line break, and a doubled
quote as one cell. Parsing and serialization use Papa Parse through the
original grid. The table uses the original rainbow columns, row numbers, and
column-actions menu, including Sort A–Z and Sort Z–A. Each column header
also has a sort button to the left of that menu. The menu icon is vertical.
The button cycles ascending, descending, and the original row order, and shows
an up-and-down icon, an up chevron, or a down chevron. Sorting writes the
reordered text back to the file. The table reads and writes the vault file
directly. Body rows are virtualized with TanStack Virtual, using the same
scroll-event window as Bases. The scrollport mounts the visible rows plus
overscan, and that window updates before the next paint so a fast scroll does
not run into an empty spacer. Spacer rows keep the scroll height. The seeded sample contains 2,500 data rows so that window stays
much smaller than the file. The header stays pinned while the body scrolls.
Hovering one header cell keeps that cell's opaque fill, a slightly darker
mix of the cell's own colour, so the rows underneath do not show through. The
other header cells stay on their own fill. That hovered column header also
draws the same inset ring a focused body cell uses, around the header border.
Editing the header label keeps that border and does not add a second ring on
the field. Holding the pointer on a body cell paints that cell immediately,
and dragging extends the selection as the pointer crosses cells. A press that
stays on one cell does not leave a selection behind.

The furthest-right header cell switches the current leaf to the raw CSV. Toggle
CSV source is the command for the same switch. A file view can also open the
same grid as a canvas sheet. Show CSV canvas is the command, and the footer
switches among the table, the canvas, and the source. The leaf keeps that
choice. With no leaf mode, the CSV setting `lapis-csv.defaultView` chooses
`table` or `canvas`, and `canvas` is the default. A note embed follows that
default: canvas paints the sheet in the embed frame, and table keeps the DOM
table. The canvas paints column letters, a shaded header from the first
row, a row-number gutter, hairline grid lines, a selected range, and an
active-cell border. The letter row, the CSV header, and the row-number rail
stay fixed while the body scrolls. The rail is one band with a single edge,
so scrolled grid lines do not show through it. It paints only the visible
rows of the sample. Cell text is clipped at the cell edge. Wrap text on the
toolbar wraps a long cell onto extra lines and grows that row to fit, up to
four lines. Dragging a column
boundary resizes that column for the session and does not write the width
into the file. Double-clicking that boundary sizes the column to its text.
The active cell is an editor over the painted cell. Enter commits, Escape
cancels, and the edit uses the same grid write as the table. Clicking a
column letter selects that column without opening the header cell for
editing, and Delete removes that column. Clicking a header cell selects
that cell so it can be edited. A selected fixed header uses the same light
selection as a body cell. Header row on the toolbar defaults to on: it
styles the first row as a header and keeps that row fixed. Turning it off
leaves the first row as ordinary data. A sort button on the right of
the column letter uses the table's sort icons, shows a hover state, and
cycles the sort. Clicking the corner cell selects every row and column. Clicking a
row number selects that row. Right-clicking the corner, or anywhere while
every row and column is selected, keeps that selection and offers clear and
delete.
Right-clicking a column letter, header, or sort button selects that column
and offers move left, move right, clear, and delete. Right-clicking a row
number selects that row and offers move up, move down, clear, and delete.
Right-clicking a cell selects that cell and offers clear and delete. Every
menu item shows an icon. A toolbar above the sheet shows the same actions as
icon buttons with tooltips for the selected column, row, or cell. Those
buttons show a hover state, and a pressed toggle uses the theme accent. The
address box accepts a cell, column, or row and scrolls to it. Its row
number matches the row rail, so the first row is row 1 even when Header row
keeps that row fixed. Undo and redo
sit beside that box and step through sheet edits. Wrap text, Column colours, and Header row sit on that bar. Header row
defaults to on. Column colours paints each column in the
table palette. The painted cells, headers, and column colours follow the
active light or dark theme. The sort button sits on the column letter. Find and replace, and those menu actions, write the file. The
sheet menu and toolbar use the interface face. Row and column drag-reorder
stays on the DOM table. `Plugins/CSV/Panels/Canvas` opens that sheet on
`Sample.csv` in every governed placement. Middle (Top Tabs) also embeds the
sheet in a note, edits a cell, resizes a column, and checks the file text.
It stays `visual-pending`.

The source editor uses the Lapis markup editor, the same shell as the source
editor, with the CSV language layered on it, so the editor keeps the configured
monospace face and the host editor settings. The editor and the CSV language
share one `@codemirror/view`. Each column, including a quoted
cell, keeps `cm-csv-cell1` through `cm-csv-cell5`, and separators keep
`cm-csv-separator`.

The row-actions column stays pinned to the inline end of the scrollport,
including inside a note embed, so the hover menu stays visible when the table
is wider than the frame. Hovering a body row reveals that row's actions
button. Table and source text use the theme monospace face.

The file view and the embed show a footer with the column count, the data row
count, and find and replace. Footer icons use the transcript status size. The file view footer also switches among the table, the canvas, and the
source, and the header-cell switch stays. Find and replace uses
the transcript search bar: case, whole word, regular expression, previous,
next, replace, and replace all. The table searches cell text and writes
replacements back to the file. A non-empty valid table search hides body rows
that contain no match, and the footer then reports the shown rows against the
total, as in `4 columns · Showing 23 rows (filtered from 57 total rows)`.
Clearing or closing the search shows every row and the plain count again. The
header stays. The source searches the editor document and keeps every line.
Command-F or Control-F opens the bar. Middle (Top Tabs)
also leaves a tab on that source.
`Plugins/CSV/Registry Screenshots` supplies the release-page capture. The
banner is the open table, overview is the coloured source, and the gallery
cards are that source, the note embed, find on the quoted cell, the canvas
sheet, and that sheet embedded in a note. Those
stories stay `visual-pending`. Capture uses
`pnpm registry:media:capture --plugin csv`. Lint, delimiter and header
settings, and web or native viewing stay deferred. This slice does not
publish the package and does not add it to a host profile.

## Requirements

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LN-CSV-001 | CSV MUST live at `packages/csv` as `@lapis-notes/csv@0.2.0` with runtime id `lapis-csv` and view type `lapis-csv`. The plugin class MUST receive `App` from its constructor and MUST NOT read or assign `globalThis.app`. It MUST register the file view, an exclusive `*.csv` and `*.tsv` association, `registerExtensions(["csv", "tsv"], "lapis-csv")`, an Open CSV command, and `embedRegistry.register` for both `csv` and `tsv`. The file view and both embeds MUST render the original CSV table. The first row MUST be the header. Comma-separated text MUST split on commas and tab-separated text MUST split on tabs. A quoted field MUST keep an internal comma, a line break, and a doubled quote as one cell. The table MUST show rainbow columns, row numbers, and a column-actions menu with Sort A–Z and Sort Z–A. Each column header MUST show a sort button to the left of that menu, the menu icon MUST be vertical, and the button MUST cycle ascending, descending, and the original row order. Editing a header label MUST keep the header border ring and MUST NOT draw a second focus ring on the field. Body rows MUST be virtualized so a large file mounts only the rows inside the scrollport, and scrolling MUST keep that window filled instead of showing an empty gap ahead of the next rows. The header row MUST stay visible while those body rows scroll. The row-actions column MUST stay inside the scrollport, including when the table is wider than an embed frame. Hovering a body row MUST reveal that row's actions button inside the scrollport. Table and source text MUST use the theme monospace face. Hovering one header cell MUST keep an opaque fill that is a darker mix of that cell's own colour, and the other header cells MUST keep their own fill. Hovering a column header MUST draw the same inset ring a focused body cell uses, around that header's border. The furthest-right header cell MUST switch the current leaf to the raw CSV, and Toggle CSV source MUST perform the same switch. The source MUST use the Lapis markup editor with the CSV language layered on it, so editor content keeps the configured monospace face and host editor settings, with rainbow classes `cm-csv-cell1` through `cm-csv-cell5` on each column, including quoted cells, and `cm-csv-separator` on the separators. The file view and the embed MUST show a footer with the column count, the data row count, and find and replace. The file view footer MUST also switch between the table and the source, and the header-cell switch MUST remain. Find and replace MUST use the transcript search bar, including case, whole word, regular expression, previous, next, replace, and replace all. The table MUST search cell text and write replacements back to the file. A non-empty valid table search MUST hide body rows that contain no match, keep the header, and the footer MUST report the shown row count against the total. Clearing or closing that search MUST show every row and the plain count again. The source MUST search the editor document and MUST keep every line.                                                                                                                                                                                                                                                          |
| LN-CSV-002 | `Plugins/CSV/Panels/Table` MUST open `packages/csv/assets/sample.csv`, seeded as `Sample.csv`, in all six governed placements: Middle (Top Tabs), Stacked Tabs, Left Sidebar, Right Sidebar, Bottom Panel, and Sidebar As a Group. The story MUST show the header, the row-number gutter, the column-actions control, the header sort button, the quoted comma cell as one cell, and both sidebars for that placement. Scrolling the table MUST show a later body cell and unmount the quoted cell, and scrolling back MUST show the quoted cell again. The header MUST stay in place while the body scrolls. The table MUST show the column count, the data row count, and find and replace in the footer, and a search for the quoted cell MUST report one match, hide the other body rows, and report that one shown row against the total. Closing the search MUST show the other rows again. Closing or leaving the view MUST remove that table. The play function MUST then restore the open file, and Middle (Top Tabs) MUST restore the note, so the settled story shows the table. Middle (Top Tabs) MUST also open a Markdown note containing `![[Sample.csv]]` and show the same table inside the embed frame with the filename caption, and MUST leave a tab whose CSV view state is `mode: "source"`. An ordinary note embed in that note MUST stay a Markdown preview. The table stories MUST stay `visual-pending` and MUST NOT create Visual Delta baselines.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LN-CSV-003 | `Plugins/CSV/Registry Screenshots` MUST capture the open table as the banner, the coloured source as overview, and gallery cards for that source, the note embed, find on the quoted cell, the canvas sheet, and that sheet embedded in a note. Those stories MUST stay `visual-pending` and MUST NOT create Visual Delta baselines. Lint, delimiter and header settings, and web or native viewing MUST stay deferred. This slice MUST NOT publish the package or add it to a host profile.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LN-CSV-004 | The file view MUST open as `table`, `canvas`, or `source`. `lapis-csv.defaultView` MUST be `table` or `canvas` and MUST default to `canvas` when the leaf has no mode. The footer and Show CSV canvas MUST switch the leaf, and a note embed MUST follow that default, painting the canvas sheet or keeping the DOM table. The canvas MUST paint column letters, the header from the first row, row numbers, grid lines, the selected range, and the active cell, and MUST paint a window of a long file instead of every row. The letter row, the CSV header, and the row-number rail MUST stay fixed while the body scrolls, and scrolled grid lines MUST NOT show through the rail. Cell text MUST be clipped at the cell edge unless Wrap text is on, in which case a long cell MUST wrap onto extra lines and that row MUST grow to fit, up to four lines. Dragging a column boundary MUST resize that column without writing the width into the CSV, and double-clicking that boundary MUST size the column to its text. Clicking a column letter MUST select that column without opening the header cell for editing, and Delete MUST remove that column. Clicking a header cell MUST select that cell so it can be edited. A selected fixed header MUST use the same light selection as a body cell. Header row MUST default to on, style the first row as a header, and keep it fixed; turning it off MUST leave the first row as ordinary data, a sort button on the right of the column letter MUST use the table sort icons, show a hover state, and cycle the sort, clicking the corner cell MUST select every row and column, and clicking a row number MUST select that row. Right-clicking a column letter, header, or sort button MUST select that column and offer move left, move right, clear, and delete. Right-clicking a row number MUST select that row and offer move up, move down, clear, and delete. Right-clicking a cell MUST select that cell and offer clear and delete. Right-clicking the corner, or anywhere while every row and column is selected, MUST keep that selection and offer clear and delete. Every menu item MUST show an icon. A toolbar MUST show those same actions as icon buttons with tooltips for the selected column, row, or cell. Toolbar buttons MUST show a hover state, and a pressed toggle MUST use the theme accent. The address box MUST accept a cell, column, or row and scroll to it, and its row number MUST match the row rail, with the first row as row 1 even when that row is the fixed header. The toolbar MUST include Undo and Redo beside the address box, and Wrap text and Column colours. Column colours MUST paint each column in the table palette. The painted cells, headers, and column colours MUST follow the active light or dark theme. The sort button MUST sit on the column letter. The sort button MUST keep padding around its icon. Editing a cell, sorting a column, find and replace, and those menu actions MUST write through the same grid as the table. The sheet menu and toolbar MUST use the interface face. `Plugins/CSV/Panels/Canvas` MUST open the canvas on `Sample.csv` in all six governed placements. Middle (Top Tabs) MUST embed that sheet in a note, edit a cell, resize a column, and check the file text. It MUST stay `visual-pending` and MUST NOT create Visual Delta baselines. |

## Verification

The Canvas documentation identifies the public WorkspaceShell, uses an isolated
700px Docs frame, and supplies a complete App/CSVPlugin/vault/layout example for
each placement. Canvas and Registry Screenshots retain application composition
declarations; current canvas embeds, theme repaint and placement plays remain.

Package tests cover the runtime id, the exclusive `*.csv` and `*.tsv`
association, both embed registrations, the Open CSV command, Toggle CSV
source, the CSV language cells, quoted-cell colours, and separator, the Lapis
markup editor shell after layout, cell search and replacement, the original grid parser,
quoted commas, quoted line breaks, column sort, and drag-selection bounds.
`Plugins/CSV/Panels/Table` asserts the header, that the header stays in place
after the table body scrolls, that a later row replaces the quoted cell and
scrolling back restores it, the row-number gutter, the
column-actions control, the header sort button, the quoted cell, the row-actions column inside the
scrollport, the theme monospace face, the row-actions button revealed on
hover, the column-header ring, the footer counts, a find match for
that quoted cell that hides the other body rows and reports the one shown
row against the total, the placement sidebars, and removal
of the table after the view closes. The play function then restores the open
file, and Middle (Top Tabs) restores the note, so the settled story shows
the table. Middle (Top Tabs) also asserts the filename caption on
`![[Sample.csv]]` and keeps `![[Welcome.md]]` as a Markdown preview. The
sample is `packages/csv/assets/sample.csv`.
`Plugins/CSV/Registry Screenshots` asserts the open table, the coloured
source, the note embed, find left open on the quoted cell, the canvas sheet,
and that sheet embedded in a note, with both sidebars closed. Sheet layout tests cover column letters, the minimum column
width, a column sized to its text, the visible row window of the 2,500-row
sample, and pointer hits for a header cell, a body cell, a column boundary,
the sort button, and the row gutter.
`Plugins/CSV/Panels/Canvas` opens the sheet in every governed placement.
Middle (Top Tabs) embeds that sheet in a note, edits a canvas cell, resizes
a column, and reads the new text back from the file. It stays `visual-pending`.

The combined first-party maintenance intake resolves the compatible Core
0.13 package line to released 0.13.2 alongside Mira 0.2. Package dependencies
remain registry semver ranges; runtime identity, App ownership and this
plugin's behavior contracts remain unchanged.

The public API peer admits released `^0.6.0` alongside its existing 0.2 and
0.4 ranges. Shared shell qualification uses API 0.6.0, File Explorer 0.2.8,
Language Service 0.1.6, Workspace 0.4.3, Core 0.13.2 and Mira 0.2 through
registry exports. [Registry qualification](../../../records/2026-11-14-skills-api06-release-intake.md)
retains package identity, explicit App ownership and separate native/release gates.

CSV accepts the published API 0.6 / UI 0.2 host cohort while retaining UI 0.1
compatibility. The shared catalog qualifies the current public UI exports.

The reviewed first-party maintenance intake updates `@lapismd/design-core` `^0.13.2` → `^0.13.4` (dependencies).
[Registry intake evidence](../../../records/2026-11-16-first-party-pilot-intake.md)
retains the package identity, existing App ownership and independent release
intent. This dependency qualification does not replace its functional,
interaction, accessibility or publication gates.

The generated registry gallery uses the shared [Registry Media](../../registry-media.md)
copy bounds and bundled Inter rendering. Its image audit covers every declared
preview, split, light, and dark variant independently of plugin runtime acceptance.
