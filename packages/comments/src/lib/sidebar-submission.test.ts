import { describe, expect, it } from "vitest";
import type { StoredComment } from "./comment-store";
import { remapSidebarSubmission } from "./sidebar-submission";
import type { SidebarThread } from "./sidebar-threads";

const entry = {
  threadId: "c1",
  item: { blocks: [{ id: "s-c1" }] },
  source: { blockId: "b-real", revision: "rev", start: 10 },
} as unknown as SidebarThread;

const root = {
  id: "c1",
  threadId: "c1",
  blockId: "b-real",
  revision: "rev",
  from: 14,
  to: 20,
  quote: "stable",
} as StoredComment;

const submit = (threadId: string, blockId: string) =>
  ({
    comments: [
      {
        commentId: "n1",
        threadId,
        text: "hi",
        anchor: { blockId, revision: "x", from: 4, to: 9, quote: "q" },
      },
    ],
  } as never);

describe("remapSidebarSubmission", () => {
  it("gives a reply the stored anchor of its thread", () => {
    const out = remapSidebarSubmission(submit("c1", "s-c1"), [entry], [root]);
    expect(out.comments[0]!.anchor).toMatchObject({
      blockId: "b-real",
      revision: "rev",
      from: 14,
      to: 20,
      quote: "stable",
    });
  });

  it("moves a new selection from the excerpt into its note block", () => {
    const out = remapSidebarSubmission(submit("new", "s-c1"), [entry], [root]);
    expect(out.comments[0]!.anchor).toMatchObject({
      blockId: "b-real",
      revision: "rev",
      from: 14,
      to: 19,
      quote: "q",
    });
  });

  it("leaves a selection in unavailable text unchanged", () => {
    const orphan = { ...entry, source: undefined } as SidebarThread;
    const snapshot = submit("new", "s-c1");
    expect(remapSidebarSubmission(snapshot, [orphan], [])).toEqual(snapshot);
  });
});
