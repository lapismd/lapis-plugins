# History changelog

## 0.6.1

### Patch Changes

- [#198](https://github.com/lapismd/lapis-plugins/pull/198) [`8c7a85f`](https://github.com/lapismd/lapis-plugins/commit/8c7a85f6a7c9a0793df2e4f6a67c5e5054a98a61) Thanks [@stevejuma](https://github.com/stevejuma)! - Adopt the published Design Core 0.15 release, including its Transcript find bar in Comments and Transcripts.

## 0.6.0

### Minor Changes

- [#195](https://github.com/lapismd/lapis-plugins/pull/195) [`5879cb7`](https://github.com/lapismd/lapis-plugins/commit/5879cb777202492057f7958cb025ce551c562e89) Thanks [@stevejuma](https://github.com/stevejuma)! - Track the Comments sidecar (`.lapis/comments/<sha1>.json`) in file history even though it lives under `.lapis`.

## 0.5.2

### Patch Changes

- [#189](https://github.com/lapismd/lapis-plugins/pull/189) [`9bb729a`](https://github.com/lapismd/lapis-plugins/commit/9bb729a39050d9298627806f3c12532ea3ad8f21) Thanks [@stevejuma](https://github.com/stevejuma)! - Move Repository History status to the left section of the workspace status bar. Find remote connection fields and credential settings by their visible labels or descriptions, and jump to the matching field.

## 0.5.1

### Patch Changes

- [#146](https://github.com/lapismd/lapis-plugins/pull/146) [`03edd84`](https://github.com/lapismd/lapis-plugins/commit/03edd845b35cb3e33f4c963fce3ea787f8e373c4) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep remote action keyboard navigation to one tab stop per enabled button, while retaining tooltip access for disabled actions.

## 0.5.0

### Minor Changes

- [#138](https://github.com/lapismd/lapis-plugins/pull/138) [`d13859a`](https://github.com/lapismd/lapis-plugins/commit/d13859a5462de81d0bd18e3ae7f40f3598a1377d) Thanks [@stevejuma](https://github.com/stevejuma)! - Observe native vault backup synchronization through an optional host port. Reuse
  the existing sync card and conflict inspector for progress, explicit resolution
  and exact apply recovery without scheduling transfers in the renderer.

## 0.4.0

### Minor Changes

- [#133](https://github.com/lapismd/lapis-plugins/pull/133) [`138a46a`](https://github.com/lapismd/lapis-plugins/commit/138a46a1d1851523a2384e967685089c9cca76be) Thanks [@stevejuma](https://github.com/stevejuma)! - Adopt host-provided native remotes in Repository History settings, both log
  headers and the existing Git footer. One plugin-owned push review remains
  available while the footer is hidden. Keep storage and adoption settings
  independent of forge accounts, and leave synchronization to native hosts when
  they provide remote services.

## 0.3.2

### Patch Changes

- [#131](https://github.com/lapismd/lapis-plugins/pull/131) [`04f6357`](https://github.com/lapismd/lapis-plugins/commit/04f6357cda1ca302aaa81e81828fe2f520a204c6) Thanks [@stevejuma](https://github.com/stevejuma)! - Preserve the native working-copy source, keep dismissed push reviews hidden
  during refresh, and disable a retained review when push capability is unavailable.

## 0.3.1

### Patch Changes

- [#124](https://github.com/lapismd/lapis-plugins/pull/124) [`025e455`](https://github.com/lapismd/lapis-plugins/commit/025e455896eb78224df983d98a53a9b88c521fee) Thanks [@stevejuma](https://github.com/stevejuma)! - Show progress for the selected remote operation and read retained native status
  following a failed response, preserving recovery identities without replaying
  fetch or publication commands.

## 0.3.0

### Minor Changes

- [#121](https://github.com/lapismd/lapis-plugins/pull/121) [`0475d96`](https://github.com/lapismd/lapis-plugins/commit/0475d96d6aee7c56822339a01d582d0ba16dd1e6) Thanks [@stevejuma](https://github.com/stevejuma)! - Add shared repository remote and credential review components, exercised only
  by memory-backed Storybook previews before desktop or hosted adoption.

  Expose optional target-aware host remote management with configuration revision
  checks, native push review/status identities and a disposable presentation
  controller that never retries uncertain mutations.

## 0.2.7

### Patch Changes

- [#113](https://github.com/lapismd/lapis-plugins/pull/113) [`48d4fd7`](https://github.com/lapismd/lapis-plugins/commit/48d4fd7abc585d05b8ccfa3bf4c161d4c301117a) Thanks [@stevejuma](https://github.com/stevejuma)! - Admit the released API 0.6 host alongside earlier supported API ranges. Qualify the active plugin cohort against the registry API with plugin-contributed skill contracts.

## 0.2.6

### Patch Changes

- [#103](https://github.com/lapismd/lapis-plugins/pull/103) [`694be86`](https://github.com/lapismd/lapis-plugins/commit/694be869a1494851a86b48d79a36d28541b9db36) Thanks [@stevejuma](https://github.com/stevejuma)! - Admit the released API 0.4 host alongside the existing API 0.2 contract and qualify the matching published Workspace/Core/Mira cohort.

## 0.2.5

### Patch Changes

- [#95](https://github.com/lapismd/lapis-plugins/pull/95) [`23605d7`](https://github.com/lapismd/lapis-plugins/commit/23605d7e44739714d9aca45e8ff005f8b4aa89c6) Thanks [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! - Refresh first-party Lapis dependencies to the published versions recorded in this pull request.

## 0.2.4

### Patch Changes

- [#75](https://github.com/lapismd/lapis-plugins/pull/75) [`785db1d`](https://github.com/lapismd/lapis-plugins/commit/785db1dcd08734ee6f9cfc05b13f689cf766d54c) Thanks [@stevejuma](https://github.com/stevejuma)! - Keep repository error recovery transient instead of clearing persistent notification history on every healthy native status observation.

## 0.2.3

### Patch Changes

- [#62](https://github.com/lapismd/lapis-plugins/pull/62) [`fe8e1d7`](https://github.com/lapismd/lapis-plugins/commit/fe8e1d757b51a15118983727880343042f0c07d3) Thanks [@stevejuma](https://github.com/stevejuma)! - Add configurable Markdown Kanban and Activity layouts, inline file editing, property grids, generic stamp badges, column filters and optional anchoring. Derive summaries from Markdown bodies or mapped properties, preserve the host background in embedded editors and start embedded editing with collapsed properties. Keep dated Activity headings sticky with visible column borders. Admit the released Core 0.12 cohort in History so its settings component shares the host controller type.

- [#61](https://github.com/lapismd/lapis-plugins/pull/61) [`9210719`](https://github.com/lapismd/lapis-plugins/commit/921071900dc14f6ffdcd09080a33cf330135955f) Thanks [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! - Refresh first-party Lapis dependencies to the published versions recorded in this pull request.

## 0.2.2

### Patch Changes

- [#54](https://github.com/lapismd/lapis-plugins/pull/54) [`91d0014`](https://github.com/lapismd/lapis-plugins/commit/91d001499930e7c4ea2c9ea622e3f5ed2d956ab3) Thanks [@lapismd-dependency-bot](https://github.com/apps/lapismd-dependency-bot)! - Refresh first-party Lapis dependencies to the published versions recorded in this pull request.

## 0.2.1

### Patch Changes

- [#49](https://github.com/lapismd/lapis-plugins/pull/49) [`bb3a6a4`](https://github.com/lapismd/lapis-plugins/commit/bb3a6a4526a7eb5826b2b8763d18c61142248ea5) Thanks [@stevejuma](https://github.com/stevejuma)! - Admit Design Core 0.9 alongside 0.7.4 so History's settings page shares the host API's controller types. Preserve existing History behavior and native-service contracts.

## 0.2.0

### Minor Changes

- [#28](https://github.com/lapismd/lapis-plugins/pull/28) [`d27467e`](https://github.com/lapismd/lapis-plugins/commit/d27467ee80c273011b7eb6ae792fa8e0330a11c1) Thanks [@stevejuma](https://github.com/stevejuma)! - Share the existing repository-history views and controllers through injected host services. Preserve the legacy file-history plugin and provide public repository entrypoints for desktop and hosted applications.

### Patch Changes

- [#28](https://github.com/lapismd/lapis-plugins/pull/28) [`9c21eb6`](https://github.com/lapismd/lapis-plugins/commit/9c21eb6038363c2398231e04b318c1d5ff9568f7) Thanks [@stevejuma](https://github.com/stevejuma)! - Expose an App-owned observer for acquired replacement guards so hosted services can coordinate existing protection without reacquiring the same guard.

- [#28](https://github.com/lapismd/lapis-plugins/pull/28) [`b1cdd70`](https://github.com/lapismd/lapis-plugins/commit/b1cdd70ae9444cb8de28c46bbba23b3b0eb54534) Thanks [@stevejuma](https://github.com/stevejuma)! - Separate explicit persisted backup selection from passive native observation
  while preserving legacy backup-service behavior and retained settings/status UI.

- [#28](https://github.com/lapismd/lapis-plugins/pull/28) [`56b5d6c`](https://github.com/lapismd/lapis-plugins/commit/56b5d6c1a016ef9bca43703b5fecf57f8234d1af) Thanks [@stevejuma](https://github.com/stevejuma)! - Consume published Design Core 0.4.0 with prepared browser CSS and bundled font assets through normal npm ranges.

  Restore Bases picker input/list accessibility relationships and name property actions.

- [#28](https://github.com/lapismd/lapis-plugins/pull/28) [`c9febb1`](https://github.com/lapismd/lapis-plugins/commit/c9febb1c8b431db30ecdcf7507cfff8f727bc4ed) Thanks [@stevejuma](https://github.com/stevejuma)! - Consume the published Notes next packages, Mira 0.1.4, and Design Core 0.7.4. The semver floors require those published versions. Markdown dependents accept ^0.2.0. History keeps its public repository entrypoints, and Bases keeps the file-icon contract on API 0.2.0.

## 0.1.4

### Patch Changes

- [#6](https://github.com/lapismd/lapis-plugins/pull/6) [`03b483c`](https://github.com/lapismd/lapis-plugins/commit/03b483c89f4e3d9b8ce9af2919903ad42e9b66ad) Thanks [@stevejuma](https://github.com/stevejuma)! - Center comparison actions between revision timestamps and diff statistics on one
  row, wrapping the actions below on narrow workspace panes.

## 0.1.3

### Patch Changes

- Add official author avatars and deterministic split, light, and dark registry media for plugin banners, overviews, and galleries.

## 0.1.2

- Initial independent public package extracted from Lapis Notes without changing
  the runtime plugin ID.
