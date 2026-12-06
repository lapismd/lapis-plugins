import { describe, expect, it } from "vitest";
import type { TranscriptSubmission } from "@lapismd/design-core/chat";
import type { StoredComment } from "./comment-store";
import {
  applySubmission,
  filterThreads,
  projectReview,
  reviewReader,
} from "./review-model";

const note = "# Doc\n\nThe quick brown fox jumps.\n\nSecond paragraph here.\n";

function submission(
  blockId: string,
  revision: string,
  threadId: string,
  commentId: string,
  text: string,
  extra: Partial<TranscriptSubmission["comments"][number]> = {},
): TranscriptSubmission {
  return {
    id: `s-${commentId}`,
    text: "",
    comments: [
      {
        threadId,
        commentId,
        text,
        author: reviewReader,
        anchor: { blockId, revision, from: 4, to: 15, quote: "quick brown" },
        ...extra,
      },
    ],
  };
}

describe("review model", () => {
  const base = projectReview(note, []);
  const block = base.blocks[1]!;

  it("projects one commentable item per block", () => {
    expect(base.items).toHaveLength(3);
    expect(base.items[1]!.blocks[0]).toMatchObject({
      id: block.id,
      kind: "markdown",
      commentable: true,
    });
  });

  it("saves a comment, a reply, an edit, and filters threads", () => {
    const first = applySubmission(
      [],
      submission(block.id, block.revision, "t1", "c1", "first"),
      base.blocks,
      10,
    );
    expect(first.versions).toEqual({ c1: "1" });
    expect(first.comments[0]).toMatchObject({
      quote: "quick brown",
      prefix: "The ",
      createdAt: 10,
    });
    const reply = applySubmission(
      first.comments,
      submission(block.id, block.revision, "t1", "c2", "reply"),
      base.blocks,
      20,
    );
    expect(reply.comments[1]!.parentId).toBe("c1");
    const edit = applySubmission(
      reply.comments,
      submission(block.id, block.revision, "t1", "c1b", "edited", {
        editOf: { commentId: "c1", messageId: "m", version: "1" },
      }),
      base.blocks,
      30,
    );
    expect(edit.comments.find((item) => item.id === "c1")).toBeUndefined();
    expect(edit.comments.find((item) => item.id === "c1b")).toMatchObject({
      version: "2",
      createdAt: 10,
    });
    const projected = projectReview(note, edit.comments);
    expect(projected.threads).toHaveLength(1);
    expect(projected.threads[0]!.thread.comments).toHaveLength(2);
    expect(filterThreads(projected.threads, "open")).toHaveLength(1);
    expect(filterThreads(projected.threads, "resolved")).toHaveLength(0);
  });

  it("re-anchors after an edit and orphans when the quote is gone", () => {
    const saved = applySubmission(
      [],
      submission(block.id, block.revision, "t1", "c1", "x"),
      base.blocks,
    ).comments;
    const moved = projectReview(
      note.replace("The quick", "Suddenly the quick"),
      saved,
    );
    expect(moved.changed).toBe(true);
    expect(moved.comments[0]!.quote).toBe("quick brown");
    expect(moved.comments[0]!.orphaned).toBeUndefined();
    const gone = projectReview(note.replace("quick brown", "slow red"), saved);
    expect(gone.threads[0]!.orphaned).toBe(true);
    expect(filterThreads(gone.threads, "orphaned")).toHaveLength(1);
    expect(filterThreads(gone.threads, "open")).toHaveLength(0);
    const back = projectReview(note, gone.comments);
    expect(back.threads[0]!.orphaned).toBe(false);
  });

  it("is stable when nothing changed", () => {
    const saved = applySubmission(
      [],
      submission(block.id, block.revision, "t1", "c1", "x"),
      base.blocks,
    ).comments as StoredComment[];
    expect(projectReview(note, saved).changed).toBe(false);
  });
});
