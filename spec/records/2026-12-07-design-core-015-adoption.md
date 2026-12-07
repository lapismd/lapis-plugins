# Design Core 0.15 adoption

Date: 2026-12-07

## Scope

Every plugin and the private workspace move from `@lapismd/design-core`
`^0.13.9` to the already published `^0.15.0`. The History and Markdown
compatibility ranges keep their earlier entries and add `^0.15.0`. Comments and
Transcripts use the Design Core Transcript find bar: Comments consumes it
read-only and drops its private match helper, and Transcripts restores the
bindable `searchOpen` state and the `replaceBlockText` callback now that the
published release provides them.

## Before evidence

The ordinary intake rejects a minor selected-version change and a widened
public range. The exact candidate without a receipt failed the focused source
check with `only compatible forward patches are supported` and, once the
changed-path set was supplied, with `unexpected intake source scope`.

## Bounded transition

A one-use receipt binds the transition to base revision
`7deee986e3bfe6e437782a54ac314fb78e2420ae`, unchanged intake-policy bytes, the
exact before/after root manifest, workspace and lockfile bytes, every canonical
chapter digest and the complete changed-path set. Only a receipt carrying
`minorSelected` lets the check admit a forward minor and a widened range for the
selected dependencies; ordinary intake still accepts compatible forward patches
only. A later update cannot replay the receipt because its base revision, bytes
and path set will differ. The release intent is the patch Changeset the check
derives for each public package whose declared range changed.

## Verification

The focused receipt regressions, dependency-intake suites, specification
checks and per-package check and test lanes are recorded by the pull request.
Registry publication and plugin package release remain separate gates.
