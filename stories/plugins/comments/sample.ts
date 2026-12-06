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

## Rollout

Week one opens the beta to the design partners who asked for early access. Week two widens it to every workspace on the waitlist, and week three removes the invitation requirement.

## Support

Support handles beta questions through the shared inbox. Escalations that need an engineer go to the on-call rotation, which is staffed during working hours only.

## Metrics

We track weekly active vaults, review comments per note and the share of notes that open in review mode. The target is forty percent weekly retention after the first month.

## Pricing

The beta is free. Paid plans start when the beta ends, and existing beta vaults keep their storage allowance for a further quarter.

## Documentation

The guide covers installing the plugin, adding the first comment and resolving a thread. Screenshots are refreshed before the public announcement.

## Open questions

Do we need a separate announcement for plugin authors? Which analytics events are safe to collect without consent?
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
    make(
      "c5",
      "design partners who asked for early access",
      "Which partners are on this list? I only know of three.",
      { authorName: "Sam", authorId: "reviewer-2" }
    ),
    make(
      "c6",
      "design partners who asked for early access",
      "Five, see the tracker.",
      {
        threadId: "c5",
        parentId: "c5",
      }
    ),
    make(
      "c7",
      "invitation requirement",
      "Should this wait for the security review?"
    ),
    make(
      "c8",
      "shared inbox",
      "Add the escalation address so nobody has to look it up.",
      { authorName: "Sam", authorId: "reviewer-2" }
    ),
    make(
      "c9",
      "staffed during working hours only",
      "Is that enough for a public beta?",
      {
        resolved: true,
        resolvedBy: "reviewer-1",
      }
    ),
    make(
      "c10",
      "forty percent weekly retention",
      "Where does the forty percent come from?"
    ),
    make(
      "c11",
      "existing beta vaults keep their storage allowance",
      "Confirm this with finance before we publish.",
      {
        authorName: "Sam",
        authorId: "reviewer-2",
      }
    ),
    make("c12", "Screenshots are refreshed", "Dark and light, please."),
    make("c13", "without consent", "Legal needs to answer this one.", {
      authorName: "Sam",
      authorId: "reviewer-2",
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
