import { describe, expect, it } from "vitest";
import type { StoredComment } from "./comment-store";
import { commentSearchText, noteWithComments } from "./search-text";

const comment = (id: string, over: Partial<StoredComment>): StoredComment =>
  ({
    id,
    threadId: id,
    quote: "stable API",
    text: "Link the changelog",
    authorName: "Riya",
    ...over,
  } as StoredComment);

describe("comment search text", () => {
  it("is empty without comments and leaves the note unchanged", () => {
    expect(commentSearchText([])).toBe("");
    expect(noteWithComments("# A\n", [])).toBe("# A\n");
  });

  it("lists each thread's quote once, then every comment", () => {
    const text = commentSearchText([
      comment("c1", {}),
      comment("c2", { threadId: "c1", text: "Done", authorName: "Sam" }),
    ]);
    expect(text).toBe(
      "Comment on: stable API\nRiya: Link the changelog\nSam: Done"
    );
  });

  it("appends the comments after the note body", () => {
    expect(noteWithComments("Body\n\n", [comment("c1", {})])).toBe(
      "Body\n\nComment on: stable API\nRiya: Link the changelog\n"
    );
  });
});
