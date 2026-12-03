# Registry marketing copy bounds

The live audit inspected all 20 listed plugins and 40 gallery cards in their
full, light, and dark presentations. Twelve cards had marketing text in the
screenshot gap: five Bases, two Beancount, two CSV, one Markdown Lint, one
Slides, and one Spell Check. DOCX also had one malformed light gallery image.
Tasks, Notebook, and the retained AI images had no matching clipping.

The owning compositor now measures and paints bundled Inter with Chromium.
Copy fits a fixed 768px column with a 64px gap to the product frame. Missing
fonts and measured overflow fail generation. Both themes reuse the same copy
pixels. The source audit additionally checks the gap in every generated variant.

DOCX metadata already declared Banner and EmbeddedNote captures, but their
stories and capture title mapping were missing. The exact stories now use the
existing real-App viewing fixture and its existing accessibility boundary.
The eight DOCX browser cases pass. No visual baselines were changed.

The generated-card Storybook preview selects every local plugin and all four
variants. Its two native dropdowns keep keyboard behavior and a 12px inset
after each custom chevron. The visible Gallery stays still for manual review;
a separate test story exercises every plugin and variant.

The exact generated-gallery regression changed from seven failing plugin
families to 17 passing families. The original raster audit found 53 bad source
variants across the 240 declared outputs. After regeneration the gap regression
has zero failures. The direct shared-renderer acceptance also passes all six
Beancount, Tasks, and Notebook card contracts.

Local validation passes: specification, App ownership, all 17 package check and
unit tasks, all 16 package builds including publint, npm pack acceptance, 285
release-tooling tests, and all eight Storybook shards (414 tests in 73 files).
The cold catalog build and DOCX capture pass. Full byte reproduction is running
separately and must pass before PR delivery. The unavailable Omarchy host was
reported; these local results do not establish hosted Ubuntu qualification.

The required audit exposed an existing DOMPurify advisory. Its existing
registry override and lockfile now select the patched 3.4.18 release, with no
additional audit exception. The normal audit has zero unignored findings.
