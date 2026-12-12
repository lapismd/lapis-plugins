# Comments

## 0.3.0

### Minor Changes

- [#206](https://github.com/lapismd/lapis-plugins/pull/206) [`ba90d63`](https://github.com/lapismd/lapis-plugins/commit/ba90d6334fdb4d030571421deb5c0b3b68c70608) Thanks [@stevejuma](https://github.com/stevejuma)! - Declare the `comments.added`, `comments.resolved` and `comments.deleted` workflow triggers over the comment sidecar files, emit typed `CommentEvent`s from `CommentStore`, and require `@lapis-notes/api` 0.13.

### Patch Changes

- [#206](https://github.com/lapismd/lapis-plugins/pull/206) [`ba90d63`](https://github.com/lapismd/lapis-plugins/commit/ba90d6334fdb4d030571421deb5c0b3b68c70608) Thanks [@stevejuma](https://github.com/stevejuma)! - Update dependency @lapis-notes/api to ^0.13.0

## 0.2.1

### Patch Changes

- [#198](https://github.com/lapismd/lapis-plugins/pull/198) [`8c7a85f`](https://github.com/lapismd/lapis-plugins/commit/8c7a85f6a7c9a0793df2e4f6a67c5e5054a98a61) Thanks [@stevejuma](https://github.com/stevejuma)! - Adopt the published Design Core 0.15 release, including its Transcript find bar in Comments and Transcripts.

## 0.2.0

### Minor Changes

- [#195](https://github.com/lapismd/lapis-plugins/pull/195) [`5879cb7`](https://github.com/lapismd/lapis-plugins/commit/5879cb777202492057f7958cb025ce551c562e89) Thanks [@stevejuma](https://github.com/stevejuma)! - Add review mode with threaded comments for any Markdown note. Comments live in
  a sidecar file outside the note, re-anchor after edits, and the mode toggles in
  the same tab.

## 0.1.0

### Minor Changes

- Add review mode with threaded comments for Markdown notes.
