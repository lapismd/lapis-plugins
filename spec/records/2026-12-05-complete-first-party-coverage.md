# Complete first-party coverage guard

Current main d37ebc4b covers all13 external first-party packages across17
active importers; no dependency manifest or lock change is needed. The normal
offline guard now rejects future uncovered package or importer additions while
retaining repository-owned internal packages. Independent catalog comparison
normalizes integrity only for the exact selected version, preserving other
same-name registry identities. Focused positive/negative regressions and full
qualification run in GitHub CI per operator preference.
