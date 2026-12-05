# PDF Plugin

The registry represents PDF with light and dark transparent icons depicting stack of fixed-layout pages.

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

`@lapis-notes/pdf` opens a vault PDF in a file view and in a note embed.
`Plugins/PDF/Panels/Viewing` is the first governed surface. It loads a seeded
sample, with a photograph, two columns, and a table, in every placement, and Middle (Top Tabs) also opens a Markdown
note that embeds that same file. The story stays `visual-pending`. It does not
capture registry media and it does not create Visual Delta baselines.

The package lives at `packages/pdf` as version `0.2.1` with runtime id
`lapis-pdf`. The view type is `lapis-pdf`. `App` is received by the plugin
constructor. The preview does not read or assign `globalThis.app`.

A file named `*.pdf` is associated exclusively with that view, and
`registerExtensions(["pdf"], "lapis-pdf")` agrees. The embed registry entry
`pdf` is the extension renderer, so `![[Sample.pdf]]` uses the same viewer.
An ordinary Markdown embed stays a Markdown preview. The filename caption
stays on the PDF embed. Open PDF is the command that opens the active PDF in
this view.

The file view and the embed call one mount helper. That helper lazy-loads
`@embedpdf/snippet`, opens the file with `vault.getResourceUrl`, and revokes
that URL on destroy. When the issued URL is not `blob:`, `http:`, or `https:`,
the helper reads the vault bytes, opens a blob URL, and revokes that blob URL
instead. A mount that finishes after dispose destroys the viewer and revokes
the URL immediately. EmbedPDF document open and document close stay disabled,
so the viewer cannot replace the vault file. The host has a real pixel height
so pages, not only toolbar chrome, lay out. `@embedpdf/snippet` is bundled.
It is not a host external.

The first slice uses these defaults: fit-width zoom, vertical scroll, and
page gap 10. PDF settings expose **Invert PDF pages in dark mode** as
configuration key `lapis-pdf.forceDarkPages`, defaulting to on. While that
setting is on and the document is dark, rendered page images use
`invert(1) hue-rotate(180deg)`. The viewer theme preference follows
`app.isDarkMode`, and also the `dark` class Storybook uses for the same
switch, including after that class changes. An embedded PDF uses the theme
border and a small theme radius. Zoom, scroll, page gap, `--pdf-*` tokens,
and the file-view pane action stay deferred.

`Plugins/PDF/Registry Screenshots` supplies the release-page capture. The
banner is the open PDF and the gallery card is the note embed, both
`visual-pending`, captured with `pnpm registry:media:capture --plugin pdf`.
Web and native viewing, including Tauri resource URLs, stay a later host
check. Storybook does not prove those URLs. This slice does not publish the
package and does not add it to a host profile.

## Requirements

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LN-PDF-001 | PDF MUST live at `packages/pdf` as `@lapis-notes/pdf@0.2.1` with runtime id `lapis-pdf` and view type `lapis-pdf`. The plugin class MUST receive `App` from its constructor and MUST NOT read or assign `globalThis.app`. It MUST register the file view, an exclusive `*.pdf` association, `registerExtensions(["pdf"], "lapis-pdf")`, an Open PDF command, and `embedRegistry.register("pdf", ...)`. The file view and the embed MUST call one mount helper. That helper MUST lazy-load `@embedpdf/snippet`, open the file through `vault.getResourceUrl`, and revoke the issued URL on destroy. A non-fetchable URL MUST fall back to a blob URL created from `readBinary`, and that blob URL MUST be revoked instead. A mount that finishes after dispose MUST be destroyed immediately. Document open and document close MUST be disabled. The host MUST have a pixel height. `@embedpdf/snippet` MUST be bundled and MUST NOT be added to the host external allowlist. Defaults MUST be fit-width zoom, vertical scroll, and page gap 10. The plugin MUST register a PDF settings section and configuration schema for `lapis-pdf.forceDarkPages`, defaulting to on. While that setting is on and the document theme is dark, rendered page images MUST use `invert(1) hue-rotate(180deg)`. An open viewer MUST follow a later change to the setting or the document theme class. An embedded PDF MUST use the theme border and a small theme radius. |
| LN-PDF-002 | `Plugins/PDF/Panels/Viewing` MUST open `packages/pdf/assets/sample.pdf`, seeded as `Sample.pdf`, in all six governed placements: Middle (Top Tabs), Stacked Tabs, Left Sidebar, Right Sidebar, Bottom Panel, and Sidebar As a Group. The story MUST show the viewer host, at least one rendered page, and both sidebars for that placement. It MUST NOT depend on PDF text being selectable in the DOM. Closing or leaving the view MUST remove that viewer. The play function MUST then restore the open file, and Middle (Top Tabs) MUST restore the note, so the settled story shows the file. Middle (Top Tabs) MUST also open a Markdown note containing `![[Sample.pdf]]` and show the same viewer inside the embed frame with the filename caption. An ordinary note embed in that note MUST stay a Markdown preview. The viewing stories MUST stay `visual-pending` and MUST NOT create Visual Delta baselines. `Plugins/PDF/Registry Screenshots` MUST capture the open PDF as the banner and the note embed as the gallery card, with `registry-media` and `visual-pending` tags.                                                                                                                                                                                                                                                                                                                                                                 |
| LN-PDF-003 | Zoom, scroll, and page-gap settings, `--pdf-*` theme tokens, the file-view pane action for page inversion, and web or native resource-url checks MUST stay deferred. Publication MUST follow the explicit LP-SPEC-016 release gate and use a new immutable patch version. Host-profile adoption MUST remain separately approved.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

## Verification

Package tests cover the runtime id, the exclusive `*.pdf` association, the
`pdf` embed registration, the Open PDF command, fetchable and blob resource
URLs, revoke on destroy, a mount that is disposed before EmbedPDF
initializes, a theme change after the viewer opens, and the invert-pages
setting defaulting to on. `Plugins/PDF/Panels/Viewing` asserts the viewer host, a rendered
page, the placement sidebars, and removal of the viewer after the view closes.
The play function then restores the open file, and Middle (Top Tabs) restores
the note, so the settled story shows the file.
Middle (Top Tabs) also asserts the filename caption on `![[Sample.pdf]]` and
keeps `![[Welcome.md]]` as a Markdown preview. The sample is
`packages/pdf/assets/sample.pdf`.

## Clean package validation

The package explicitly builds `src` into `dist` so its declared runtime and type
entrypoints exist in a clean npm archive. Registry loading and failure
presentation use an accessible status region; the settled capture still mounts
the production workspace shell. Functional checks do not approve visual media.

Release recovery prepares `pdf@0.2.1` from the current source through the common signed-archive pipeline. The earlier `0.2.0` npm version and GitHub assets remain immutable. Package, archive and Storybook qualification precede the manual publication gate.

The public API peer admits released `^0.6.0` alongside its existing 0.2 and
0.4 ranges. Shared shell qualification uses API 0.6.0, File Explorer 0.2.8,
Language Service 0.1.6, Workspace 0.4.3, Core 0.13.2 and Mira 0.2 through
registry exports. [Registry qualification](../../../records/2026-11-14-skills-api06-release-intake.md)
retains package identity, explicit App ownership and separate native/release gates.

The generated registry gallery uses the shared [Registry Media](../../registry-media.md)
copy bounds and bundled Inter rendering. Its image audit covers every declared
preview, split, light, and dark variant independently of plugin runtime acceptance.
