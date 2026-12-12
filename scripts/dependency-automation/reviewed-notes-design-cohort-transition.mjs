import { createHash } from "node:crypto";
import { isDeepStrictEqual as equal } from "node:util";

// Reviewed source, never loaded from a candidate manifest, actor or environment.
// The immutable receipt is populated after the complete candidate is assembled.
const originalReceipt = {
  sourceSha: "32b1680b478e8094716c94cdc89a4854660bf4d8",
  policy: "83acf38da08046331ae7d7475df1c73e01a0706aa7a9a97b36e1aa04c5a5cf52",
  before: {
    "package.json":
      "41a9b712397d54583ddbea6ed63e7941f6f0ab4f61631736e5b62da8354ccdb5",
    "pnpm-workspace.yaml":
      "95df0bbc119e77933b938121b60e54405d8507cb2fc3c4b8c17d9534f6d63c1b",
    "pnpm-lock.yaml":
      "be9658feabf282ff00574ef528977cfe59a75efe62edd91e5b1401908caeca8f",
  },
  after: {
    "package.json":
      "c56060c35754cadd0c5b544f5e5bfd965a9ee9c0f9d95b16f27bd4c7b92aeb80",
    "pnpm-workspace.yaml":
      "95df0bbc119e77933b938121b60e54405d8507cb2fc3c4b8c17d9534f6d63c1b",
    "pnpm-lock.yaml":
      "66c9de00de9b8872d5aeeb18081ab7897d4fc04e8bbdcc3938d51ac94288b2b6",
  },
  baseDocuments:
    "b548b6959f8fb2a20c02a3672301275e6192aeb9a010698d11b6bf2e24311d29",
  documents: "8e0962fdb9e03795964b83f715a03e765321902cb8a7add1b78975573894446a",
  paths: [
    "docs/bases-compatibility/report.json",
    "package.json",
    "pnpm-lock.yaml",
    "scripts/dependency-automation/check-workspace-intake.mjs",
    "scripts/dependency-automation/reviewed-notes-design-cohort-transition.mjs",
    "scripts/dependency-automation/reviewed-notes-design-cohort-transition.test.mjs",
    "scripts/dependency-automation/source-intake-reader.mjs",
    "scripts/dependency-automation/source-intake-reader.test.mjs",
    "scripts/dependency-automation/workspace-catalog.mjs",
    "scripts/dependency-automation/workspace-intake.mjs",
    "scripts/dependency-automation/workspace-intake.test.mjs",
    "scripts/fixtures/reviewed-notes-design-cohort-transition.json.gz",
    "scripts/validation/lanes.json",
    "spec/records/2026-11-21-notes-design-cohort-alignment.md",
    "spec/src/distribution.md",
    "spec/src/native-services.md",
    "spec/src/plugins/bases/index.md",
    "spec/src/plugins/bookmarks/index.md",
    "spec/src/plugins/canvas/index.md",
    "spec/src/plugins/csv/index.md",
    "spec/src/plugins/docx/index.md",
    "spec/src/plugins/graph/index.md",
    "spec/src/plugins/history/index.md",
    "spec/src/plugins/markdown-lint/index.md",
    "spec/src/plugins/markdown/index.md",
    "spec/src/plugins/pdf/index.md",
    "spec/src/plugins/search/index.md",
    "spec/src/plugins/slides/index.md",
    "spec/src/plugins/source-editor/index.md",
    "spec/src/plugins/spellcheck/index.md",
    "spec/src/plugins/transcripts/index.md",
    "spec/src/plugins/wordcount/index.md",
    "spec/src/spec-governance.md",
    "spec/src/verification.md",
  ],
};

const localizationReceipt = {
  sourceSha: "44d97ac52a04e93b872878bc448500e023446e7b",
  policy: "83acf38da08046331ae7d7475df1c73e01a0706aa7a9a97b36e1aa04c5a5cf52",
  before: {
    "package.json":
      "bf4af834b404b896afb565105166eccf62597ea709654905c02ed598433359ae",
    "pnpm-workspace.yaml":
      "95df0bbc119e77933b938121b60e54405d8507cb2fc3c4b8c17d9534f6d63c1b",
    "pnpm-lock.yaml":
      "8e47e8291545a7de58c728f2fbd6d68c2a7bf3a2532da978801ab4ac6fca246e",
  },
  after: {
    "package.json":
      "1f5dacdf1aad0daf4695376d65b0893e092ff691b2fef9ac01afe53124363b8e",
    "pnpm-workspace.yaml":
      "95df0bbc119e77933b938121b60e54405d8507cb2fc3c4b8c17d9534f6d63c1b",
    "pnpm-lock.yaml":
      "7a038bbb8ed84e04fa4d49d9f5eac4a24bfab421eb8c7665fdd85685c461e7d4",
  },
  baseDocuments:
    "ff79a09c41dec058c67175f1c0a6644f98887db74d6be9046ff3f6fc9e839550",
  documents: "4cb9d8d59ef682d798e13ffbdb22db16997aad10d8baa98b09e837bdc82cfe87",
  paths: [
    "docs/bases-compatibility/report.json",
    "package.json",
    "pnpm-lock.yaml",
    "scripts/dependency-automation/reviewed-notes-design-cohort-transition.mjs",
    "scripts/dependency-automation/reviewed-notes-design-cohort-transition.test.mjs",
    "scripts/fixtures/reviewed-localization-peer-transition.json.gz",
    "spec/records/2026-11-24-api-0614-registry-intake.md",
    "spec/src/distribution.md",
    "spec/src/native-services.md",
    "spec/src/plugins/bases/index.md",
    "spec/src/plugins/bookmarks/index.md",
    "spec/src/plugins/canvas/index.md",
    "spec/src/plugins/csv/index.md",
    "spec/src/plugins/docx/index.md",
    "spec/src/plugins/graph/index.md",
    "spec/src/plugins/history/index.md",
    "spec/src/plugins/markdown-lint/index.md",
    "spec/src/plugins/markdown/index.md",
    "spec/src/plugins/pdf/index.md",
    "spec/src/plugins/search/index.md",
    "spec/src/plugins/slides/index.md",
    "spec/src/plugins/source-editor/index.md",
    "spec/src/plugins/spellcheck/index.md",
    "spec/src/plugins/transcripts/index.md",
    "spec/src/plugins/wordcount/index.md",
    "spec/src/spec-governance.md",
    "spec/src/verification.md",
  ],
};

// Reviewed Design Core 0.13 to 0.15 minor adoption. Populated once the
// complete candidate is assembled; `minorSelected` admits this single minor.
const designCore015Receipt = {
  minorSelected: true,
  sourceSha: "7deee986e3bfe6e437782a54ac314fb78e2420ae",
  policy: "bfc6c718215bbc6996345b9d9b1a50d99fef527260aa3eecd731786d6dbcaeaf",
  before: {
    "package.json": "096f2cdbb409f6bce5b617e8f1e3c45c57332a52a2bfb1b829e3fb3abf6ef53d",
    "pnpm-workspace.yaml": "9c145a529ca77d7d3470d2dd5145e92f49dc34bdec0052abf588e5e13ee3ff06",
    "pnpm-lock.yaml": "d5c5382b37f79c7091eca1c248a2e3818a8e92ce8b0aed70fa750e2d4d2e6755"
  },
  after: {
    "package.json": "6f9567be59850323712c1d364f41317b82252c7570644f45f5592c3a7a735e13",
    "pnpm-workspace.yaml": "9c145a529ca77d7d3470d2dd5145e92f49dc34bdec0052abf588e5e13ee3ff06",
    "pnpm-lock.yaml": "d009fb74732a9cdc23ff5e893d6551dc0e2f50349ebc284923e59cb674a39b19"
  },
  baseDocuments: "f267ba30bc149d26d5006b3ffd1e16e6923f41bd2ede7cd302f18eecb0168dee",
  documents: "3196c2971bede81afeac5ec7c3bc56a3b2ad482c1fc5bacba3cb1d38f86f62c7",
  paths: [
    ".changeset/lapis-dependencies-d5c0a1e2b7f4.md",
    "package.json",
    "packages/bases/package.json",
    "packages/bookmarks/package.json",
    "packages/canvas/package.json",
    "packages/comments/package.json",
    "packages/comments/src/lib/ReviewTranscript.svelte",
    "packages/comments/src/lib/find-matches.test.ts",
    "packages/comments/src/lib/find-matches.ts",
    "packages/csv/package.json",
    "packages/graph/package.json",
    "packages/history/package.json",
    "packages/markdown/package.json",
    "packages/search/package.json",
    "packages/source-editor/package.json",
    "packages/transcripts/package.json",
    "packages/transcripts/src/lib/TranscriptDocument.svelte",
    "packages/transcripts/src/lib/TranscriptReading.svelte",
    "pnpm-lock.yaml",
    "scripts/dependency-automation/reviewed-notes-design-cohort-transition.mjs",
    "scripts/dependency-automation/reviewed-notes-design-cohort-transition.test.mjs",
    "scripts/dependency-automation/workspace-intake.mjs",
    "scripts/fixtures/reviewed-design-core-015-transition.json.gz",
    "spec/records/2026-12-07-design-core-015-adoption.md",
    "spec/src/dependency-intake.md",
    "spec/src/distribution.md",
    "spec/src/native-services.md",
    "spec/src/plugins/bases/index.md",
    "spec/src/plugins/bookmarks/index.md",
    "spec/src/plugins/canvas/index.md",
    "spec/src/plugins/comments/index.md",
    "spec/src/plugins/csv/index.md",
    "spec/src/plugins/graph/index.md",
    "spec/src/plugins/history/index.md",
    "spec/src/plugins/markdown/index.md",
    "spec/src/plugins/search/index.md",
    "spec/src/plugins/source-editor/index.md",
    "spec/src/plugins/transcripts/index.md",
    "spec/src/spec-governance.md"
  ],
};

// Reviewed API 0.13 host adoption: the workspace moves to the published
// `@lapis-notes/api` ^0.13.0 and Comments raises its API peer for workflow
// triggers. Populated by the receipt generator once the candidate is complete.
const api013Receipt = {
  minorSelected: true,
  peersSelected: true,
  sourceSha: "c178b3642b52043d7dd73c4197cfd82a6dcaac19",
  policy: "bfc6c718215bbc6996345b9d9b1a50d99fef527260aa3eecd731786d6dbcaeaf",
  before: {
    "package.json": "c1c53f9cff47cc5c629a3ded4ebc3953364df501c53d668fb1def1634650ae27",
    "pnpm-workspace.yaml": "9c145a529ca77d7d3470d2dd5145e92f49dc34bdec0052abf588e5e13ee3ff06",
    "pnpm-lock.yaml": "f0ce7cf86f2f33b55b6d4492f04c2077fcf1047c6f3c9daade57b3a444a49fb4"
  },
  after: {
    "package.json": "073db5b4c32de56499e3408ab4fa90e92a3ae316de899a333dd76ce5a686a3d0",
    "pnpm-workspace.yaml": "9c145a529ca77d7d3470d2dd5145e92f49dc34bdec0052abf588e5e13ee3ff06",
    "pnpm-lock.yaml": "0c3627dae1f76e4f006c96c03255af8556bedd7aa723a54058e161de010e284e"
  },
  baseDocuments: "c90be630b4d61bd39daf131c192aff080c6eaec892cfe36e77eaeddad3ba04ac",
  documents: "c90be630b4d61bd39daf131c192aff080c6eaec892cfe36e77eaeddad3ba04ac",
  paths: [
    ".changeset/comments-workflow-triggers.md",
    ".changeset/lapis-dependencies-3f9c1a7d5e20.md",
    ".github/versioning-runtime.json",
    "docs/bases-compatibility/report.json",
    "package.json",
    "packages/comments/manifest.json",
    "packages/comments/package.json",
    "packages/comments/src/lib/comment-store.ts",
    "packages/comments/src/lib/workflow-triggers.test.ts",
    "pnpm-lock.yaml",
    "scripts/dependency-automation/reviewed-notes-design-cohort-transition.mjs",
    "scripts/dependency-automation/reviewed-notes-design-cohort-transition.test.mjs",
    "scripts/dependency-automation/workspace-intake.mjs",
    "scripts/fixtures/reviewed-api-013-transition.json.gz",
    "scripts/package-catalog.mjs",
    "scripts/sync-package-metadata.mjs",
    "spec/records/2026-12-12-api-013-adoption.md",
    "spec/src/distribution.md",
    "spec/src/native-services.md",
    "spec/src/plugins/comments/index.md",
    "spec/src/spec-governance.md",
    "spec/src/verification.md"
  ],
};

const hash = (value) => createHash("sha256").update(value).digest("hex");

export function reviewedNotesDesignCohortTransition(data) {
  if (
    !data.changedFiles.includes(
      "scripts/dependency-automation/reviewed-notes-design-cohort-transition.mjs",
    )
  )
    return null;
  const fail = () => {
    throw Error("Reviewed Notes and Design cohort transition binding mismatch");
  };
  const receipt = [
    originalReceipt,
    localizationReceipt,
    designCore015Receipt,
    api013Receipt,
  ].find(
    (entry) => entry.sourceSha === data.sourceSha,
  );
  if (
    !receipt ||
    data.sourceSha !== receipt.sourceSha ||
    hash(data.policyBytes) !== receipt.policy ||
    hash(data.basePolicyBytes) !== receipt.policy ||
    !equal([...data.changedFiles].sort(), receipt.paths)
  )
    fail();
  for (const [field, values] of Object.entries({
    before: receipt.before,
    files: receipt.after,
  })) {
    if (!data[field]) fail();
    for (const [path, digest] of Object.entries(values))
      if (
        typeof data[field][path] !== "string" ||
        hash(data[field][path]) !== digest
      )
        fail();
  }
  if (
    !data.baseDocuments ||
    !data.documents ||
    hash(JSON.stringify(data.baseDocuments)) !== receipt.baseDocuments ||
    hash(JSON.stringify(data.documents)) !== receipt.documents
  )
    fail();
  return {
    paths: receipt.paths,
    notesDesignCohortTransition: true,
    minorSelected: receipt.minorSelected === true,
    peersSelected: receipt.peersSelected === true,
  };
}
