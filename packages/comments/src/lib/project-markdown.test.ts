import { describe, expect, it } from "vitest";
import {
  blockRevision,
  frontMatterLength,
  projectMarkdown,
} from "./project-markdown";

const note = `---
title: Plan
---
# Plan

First paragraph
spanning two lines.

## Steps

- one
- two

  nested

> quoted
> text

\`\`\`ts
const a = 1;

const b = 2;
\`\`\`

| a | b |
| - | - |
| 1 | 2 |

Repeat.

Repeat.
`;

describe("projectMarkdown", () => {
  const { blocks, bodyOffset } = projectMarkdown(note);

  it("excludes front matter", () => {
    expect(bodyOffset).toBe(frontMatterLength(note));
    expect(blocks[0]!.text).toBe("# Plan");
    expect(note.slice(blocks[0]!.from, blocks[0]!.to)).toBe("# Plan");
  });

  it("splits top-level blocks", () => {
    expect(blocks.map((block) => block.kind)).toEqual([
      "heading",
      "paragraph",
      "heading",
      "list",
      "blockquote",
      "code",
      "table",
      "paragraph",
      "paragraph",
    ]);
    expect(blocks[1]!.text).toBe("First paragraph\nspanning two lines.");
    expect(blocks[3]!.text).toContain("nested");
  });

  it("keeps fenced code whole", () => {
    expect(blocks[5]!.text).toContain("const b = 2;");
  });

  it("maps ranges back to the file", () => {
    for (const block of blocks) {
      expect(note.slice(block.from, block.to)).toBe(block.text);
    }
  });

  it("derives ids from heading path and ordinal, unique for duplicates", () => {
    const ids = blocks.map((block) => block.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(blocks[1]!.headingPath).toEqual(["Plan"]);
    expect(blocks[3]!.headingPath).toEqual(["Plan", "Steps"]);
    expect(blocks[7]!.text).toBe(blocks[8]!.text);
    expect(blocks[7]!.id).not.toBe(blocks[8]!.id);
  });

  it("keeps ids stable when text above changes", () => {
    const edited = projectMarkdown(note.replace("First paragraph", "Changed"));
    expect(edited.blocks[1]!.id).toBe(blocks[1]!.id);
    expect(edited.blocks[1]!.revision).not.toBe(blocks[1]!.revision);
    expect(edited.blocks[3]!.revision).toBe(blocks[3]!.revision);
  });

  it("handles notes without front matter or content", () => {
    expect(projectMarkdown("").blocks).toEqual([]);
    expect(projectMarkdown("just text").blocks[0]!.id).toBe("b-doc-1");
  });

  it("hashes revisions deterministically", () => {
    expect(blockRevision("a")).toBe(blockRevision("a"));
    expect(blockRevision("a")).not.toBe(blockRevision("b"));
  });
});
