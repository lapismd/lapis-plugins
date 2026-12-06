import {
  anchorFor,
  commentFilePath,
  projectMarkdown,
  serializeCommentFile,
  type StoredComment,
} from "@lapis-notes/comments";

export const sampleNotePath = "Notes/Launch plan.md";

export const sampleNoteMarkdown = `---
title: Launch plan
---

# Launch plan

We ship the first public beta on the last Friday of the month.

## Scope

The beta covers sync, review mode and the new search panel. Plugin authors get a stable API surface.

## Risks

Migration of older vaults is the largest open risk and needs a dry run.
`;

/** A comment whose quote was removed from the note, to show the orphaned state. */
const orphanedQuote = "Offline mode ships in the same release.";

export async function sampleSidecar(): Promise<{
  path: string;
  data: string;
}> {
  const { blocks } = projectMarkdown(sampleNoteMarkdown);
  const find = (needle: string) => {
    const block = blocks.find((b) => b.text.includes(needle));
    if (!block) throw new Error(`Missing sample block: ${needle}`);
    const from = block.text.indexOf(needle);
    return { block, from, to: from + needle.length };
  };
  const make = (
    id: string,
    needle: string,
    text: string,
    extra: Partial<StoredComment> = {}
  ): StoredComment => {
    const { block, from, to } = find(needle);
    return {
      id,
      threadId: extra.threadId ?? id,
      ...anchorFor(block, from, to),
      text,
      authorId: "reviewer-1",
      authorName: "Riya",
      createdAt: 1_700_000_000_000,
      updatedAt: 1_700_000_000_000,
      version: "1",
      ...extra,
    };
  };
  const comments: StoredComment[] = [
    make(
      "c1",
      "last Friday of the month",
      "Can we confirm the date with support?"
    ),
    make("c2", "last Friday of the month", "Confirmed for the 28th.", {
      threadId: "c1",
      parentId: "c1",
      authorId: "reviewer-2",
      authorName: "Sam",
    }),
    make("c3", "stable API surface", "Link to the API changelog here.", {
      resolved: true,
      resolvedBy: "reviewer-2",
    }),
  ];
  const { block } = find("dry run");
  comments.push({
    id: "c4",
    threadId: "c4",
    blockId: "b-removed-0",
    revision: "deadbeef",
    from: 0,
    to: orphanedQuote.length,
    quote: orphanedQuote,
    prefix: "",
    suffix: "",
    headingPath: ["Launch plan", "Scope"],
    text: "This claim looks wrong now.",
    authorId: "reviewer-1",
    authorName: "Riya",
    createdAt: 1_700_000_000_000,
    updatedAt: 1_700_000_000_000,
    version: "1",
  });
  void block;
  return {
    path: await commentFilePath(sampleNotePath),
    data: serializeCommentFile({ version: 1, path: sampleNotePath, comments }),
  };
}
