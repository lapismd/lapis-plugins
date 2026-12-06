import { describe, expect, it } from "vitest";
import { anchorFor } from "./anchor";
import type { StoredComment } from "./comment-store";
import { projectMarkdown } from "./project-markdown";
import { excerpt, lineAt, lineLabel, summarizeThreads } from "./thread-summary";

const note = `---
title: Plan
---

# Plan

First paragraph here.

## Scope

A second paragraph
that spans two lines.
`;

function comment(
  id: string,
  needle: string,
  extra: Partial<StoredComment> = {}
): StoredComment {
  const block = projectMarkdown(note).blocks.find((b) =>
    b.text.includes(needle)
  )!;
  const from = block.text.indexOf(needle);
  return {
    id,
    threadId: extra.threadId ?? id,
    ...anchorFor(block, from, from + needle.length),
    text: `about ${needle}`,
    authorId: "a",
    authorName: "Ana",
    createdAt: 1,
    version: "1",
    ...extra,
  };
}

describe("lineAt", () => {
  it("counts lines from one", () => {
    expect(lineAt("a\nb\nc", 0)).toBe(1);
    expect(lineAt("a\nb\nc", 2)).toBe(2);
    expect(lineAt("a\nb\nc", 99)).toBe(3);
  });
});

describe("summarizeThreads", () => {
  it("reports source lines including front matter", () => {
    const [summary] = summarizeThreads(note, [
      comment("c1", "First paragraph"),
    ]);
    expect(summary).toMatchObject({ startLine: 7, endLine: 7 });
    expect(lineLabel(summary!)).toBe("Line 7");
  });

  it("spans multiple lines for a quote across a line break", () => {
    const [summary] = summarizeThreads(note, [
      comment("c1", "paragraph\nthat spans"),
    ]);
    expect(summary).toMatchObject({ startLine: 11, endLine: 12 });
    expect(lineLabel(summary!)).toBe("Lines 11–12");
  });

  it("orders by position and puts removed text last", () => {
    const orphan: StoredComment = {
      ...comment("c3", "First paragraph"),
      blockId: "gone",
      revision: "x",
      quote: "vanished",
      from: 0,
      to: 8,
    };
    const summaries = summarizeThreads(note, [
      orphan,
      comment("c2", "second paragraph".replace("second", "A second")),
      comment("c1", "First paragraph"),
    ]);
    expect(summaries.map((s) => s.threadId)).toEqual(["c1", "c2", "c3"]);
    expect(summaries[2]).toMatchObject({ orphaned: true });
    expect(summaries[2]!.startLine).toBeUndefined();
    expect(lineLabel(summaries[2]!)).toBe("Text removed");
  });

  it("counts replies and resolution", () => {
    const root = comment("c1", "First paragraph", { resolved: true });
    const reply = comment("c2", "First paragraph", {
      threadId: "c1",
      parentId: "c1",
      resolved: true,
      authorName: "Bo",
    });
    const [summary] = summarizeThreads(note, [root, reply]);
    expect(summary).toMatchObject({
      replies: 1,
      resolved: true,
      authorName: "Ana",
    });
  });

  it("follows edits above the comment", () => {
    const edited = `Intro line\n\n${note}`;
    const [summary] = summarizeThreads(edited, [
      comment("c1", "First paragraph"),
    ]);
    expect(summary!.startLine).toBe(9);
  });
});

describe("excerpt", () => {
  it("collapses whitespace and truncates", () => {
    expect(excerpt("a  b\n c", 10)).toBe("a b c");
    expect(excerpt("abcdefghij", 5)).toBe("abcd…");
  });
});
