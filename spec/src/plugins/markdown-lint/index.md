# Markdown Lint Plugin

The registry represents Markdown Lint with light and dark transparent icons depicting hash with a warning triangle.

Current registry coordinates are maintained in [First-party dependency intake](../../dependency-intake.md).

The manifest-owned author avatar uses the SHA-256 Gravatar for `dev@lapis.md`
with size 256 and initials fallback, as governed by LP-SPEC-041.

Version 0.1.3 consumes published API 0.2.0 through its portable peer range.
Shared shell qualification uses UI 0.1.4, File Explorer 0.2.0 and Workspace 0.3.0.

Release qualification uses `@lapis-notes/api@^0.2.0` for the shared renderer,
diagnostics invalidation and selected metadata fingerprint contracts. Portable
consumers must resolve this prerequisite from npm before plugin publication.

The package-owned `registry.json` is the source for curated categories,
highlights, and registry-only Overview content under LP-SPEC-021 and LP-SPEC-033. Manifest and package
metadata remain authoritative for the fields defined by LP-SPEC-022.
Registry identity and capture-backed gallery media remain package-owned under
LP-SPEC-030 and LP-SPEC-031. The governed `Registry Screenshots` story covers
real Markdownlint editor diagnostics with a populated Problems panel while both
sidebars are hidden, and stays `visual-pending` until separate visual approval.
The shared registry fixture MUST retain the source-specific editor and Problems
diagnostics through settled capture readiness.
Its generated card preserves the complete full-shell capture so the editor and
Problems surface remain visible before the shared dark right-edge gutter.
The fixed banner state uses that populated diagnostics shell with both
sidebars closed. The plugin omits Overview media because its available
full-screen state would repeat the banner.

`@lapis-notes/markdown-lint` adapts open Markdown document diagnostics into the
shared Problems infrastructure. Language-service, Problems panel, desktop
sidecar, and host lifecycle requirements remain defined by their owning
chapters.
Lapis API and Language Service host modules are peer-provided by the
application so the packed plugin shares the host's App and framework identity.
The portable Language Service peer and release-tool dependency require at least
published version 0.1.1, whose emitted module-worker constructor replaces the
older inline worker.

## Requirements

| ID         | Requirement                                                                                                                                                                                                                                                                                                                             |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LN-MDL-001 | Markdownlint Settings MUST seed `markdown-lint.disabledRules` with `MD013` and list every default rule so a vault can enable or disable it. Stock MD018 MUST stay replaced by the Lapis tag-aware rule unless MD018 is disabled.                                                                                                        |
| LN-MDL-002 | Markdownlint Settings MUST expose include and exclude globs for open Markdown documents. Empty include MUST lint remaining Markdown after excludes. Defaults MUST cover common Markdown extensions and skip `node_modules`, `.git`, `vendor`, and vault config trees.                                                                   |
| LN-MDL-003 | Changing a Markdownlint setting MUST apply on the next open-document diagnostics request in worker and native desktop runtimes. The plugin MUST own the sole renderer provider, and the host MUST NOT add an unconfigured duplicate. The provider MUST NOT scan unopened vault files.                                                   |
| LN-MDL-004 | Markdownlint diagnostics MUST format each message as the rule names joined by `/`, a colon, and the rule description. An error detail MAY follow in square brackets.                                                                                                                                                                    |
| LN-MDL-005 | Markdownlint code actions MUST offer vscode-markdownlint titles for the current rule path: Fix this violation, Fix all in the document when more than one exists, Disable for this line, Disable for this file, and Disable in this vault. Vault disable MUST append `markdown-lint.disabledRules`. User-scope disable MUST NOT appear. |

Settings persist through API configuration. Include and exclude globs use the
shared editor-association glob dialect, not vscode `!` negation in one list.
Code actions follow vscode-markdownlint titles, including vault-scope disable
through `markdown-lint.disabledRules` (LN-MDL-005).

Markdown Lint registry-media Autodocs use the shared full-workspace framing
governed by LP-SPEC-044, show public plugin setup under LP-SPEC-045, and
provide component and story descriptions under LP-SPEC-046.

Registry metadata uses the shared V2 presentation contract under LP-SPEC-021; static archive publication follows LP-SPEC-012–018 while Nostr publication remains deferred.

The TypeScript-only package uses `tsc -p tsconfig.json --noEmit` for its
`check:types` gate. Svelte component checks apply to packages with Svelte source.

The package test toolchain uses patched Vite 6.4.4 and Vitest 4.1.12
or newer within the existing major versions. Shared catalog qualification uses
the patched Storybook toolchain described in distribution; application behavior
and public package ownership remain unchanged.

The public API peer admits released `^0.6.0` alongside its existing 0.2 and
0.4 ranges. Shared shell qualification uses API 0.6.0, File Explorer 0.2.8,
Language Service 0.1.6, Workspace 0.4.3, Core 0.13.2 and Mira 0.2 through
registry exports. [Registry qualification](../../../records/2026-11-14-skills-api06-release-intake.md)
retains package identity, explicit App ownership and separate native/release gates.

The generated registry gallery uses the shared [Registry Media](../../registry-media.md)
copy bounds and bundled Inter rendering. Its image audit covers every declared
preview, split, light, and dark variant independently of plugin runtime acceptance.
