import { describe, expect, it } from "vitest";
import { validAnchor } from "@lapismd/design-core/chat";
import { anchorFor } from "./anchor";
import type { StoredComment } from "./comment-store";
import { projectMarkdown } from "./project-markdown";
import { sidebarThreads } from "./sidebar-threads";

const note = `# Plan

We ship the beta on the last Friday of the month.

A second paragraph
that spans two lines.
`;

function comment(id: string, needle: string): StoredComment {
  const block = projectMarkdown(note).blocks.find((b) =>
    b.text.includes(needle)
  )!;
  const from = block.text.indexOf(needle);
  return {
    id,
    threadId: id,
    ...anchorFor(block, from, from + needle.length),
    text: `about ${needle}`,
    authorId: "a",
    authorName: "Ana",
    createdAt: 1,
    version: "1",
  };
}

describe("sidebarThreads", () => {
  it("builds one valid excerpt item per thread, in document order", () => {
    const result = sidebarThreads(note, [
      comment("c2", "second paragraph".replace("second", "A second")),
      comment("c1", "last Friday"),
    ]);
    expect(result.map((entry) => entry.threadId)).toEqual(["c1", "c2"]);
    for (const entry of result) {
      const block = entry.item.blocks[0]!;
      expect(validAnchor(block as never, entry.thread.anchor)).toBe(true);
    }
    expect(result[0]!.lineLabel).toBe("Line 3");
    expect(result[0]!.thread.anchor.quote).toBe("last Friday");
  });

  it("keeps the excerpt to the commented line", () => {
    const [entry] = sidebarThreads(note, [comment("c1", "A second")]);
    expect(entry!.item.blocks[0]!.text).toBe("A second paragraph");
  });

  it("uses the quote alone when the text is gone", () => {
    const orphan: StoredComment = {
      ...comment("c1", "last Friday"),
      blockId: "gone",
      revision: "x",
      quote: "vanished text",
      from: 0,
      to: 13,
    };
    const [entry] = sidebarThreads(note, [orphan]);
    expect(entry).toMatchObject({ orphaned: true, lineLabel: "Text removed" });
    expect(entry!.item.blocks[0]!.text).toBe("vanished text");
    expect(
      validAnchor(entry!.item.blocks[0] as never, entry!.thread.anchor)
    ).toBe(true);
  });
});
