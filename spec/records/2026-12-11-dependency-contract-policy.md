# Dependency contract policy

Routine version updates and lockfile refreshes use content-based classification
for every author on PRs and main. Stable exact contract slots replace repeated
versions/hashes. Source-owned manifests, registry/peer coverage and integrity
remain authoritative; functional, source, release and App ownership gates remain.

Exact unchanged-contract regression fails before and passes after the migration.
All 17 intake cases and four spec lanes pass. The frozen graph is unchanged.
The audit reports no actionable advisories (its metadata retains one low count).
Hosted functional and package qualification remains required.

The source graph is preserved for this migration; released validator 0.2.2
adoption follows separately without specification edits. No visual baselines
were changed. Hosted checks remain pending and blocking.

The complete intake suite exposed two historical receipt fixtures whose chapter
shapes were rejected before their immutable admission ran. Verify the exact
receipt first, then retain its hash-bound historical shape; ordinary intake
continues to require the current single canonical owner. No receipt changed.
