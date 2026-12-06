import { describe, expect, it } from "vitest";
import { anchorFor, reanchor } from "./anchor";
import { projectMarkdown } from "./project-markdown";

const original = `# Doc

The quick brown fox jumps over the lazy dog.

## Other

Another paragraph about foxes.
`;

function anchorQuote(markdown: string, quote: string) {
  const { blocks } = projectMarkdown(markdown);
  const block = blocks.find((candidate) => candidate.text.includes(quote))!;
  const from = block.text.indexOf(quote);
  return anchorFor(block, from, from + quote.length);
}

describe("reanchor", () => {
  const anchor = anchorQuote(original, "brown fox");

  it("keeps an unchanged block", () => {
    const result = reanchor(anchor, projectMarkdown(original).blocks);
    expect(result.status).toBe("exact");
    expect(result.anchor).toEqual(anchor);
  });

  it("follows the block when a sibling is inserted above it", () => {
    const edited = original.replace("# Doc", "# Doc\n\nNew intro.");
    const result = reanchor(anchor, projectMarkdown(edited).blocks);
    expect(result.status).toBe("moved");
    expect(result.anchor.blockId).not.toBe(anchor.blockId);
    expect([result.anchor.from, result.anchor.quote]).toEqual([
      anchor.from,
      "brown fox",
    ]);
  });

  it("keeps an anchor whose section is untouched by an edit elsewhere", () => {
    const edited = original.replace("Another paragraph", "A new paragraph");
    expect(reanchor(anchor, projectMarkdown(edited).blocks).status).toBe(
      "exact"
    );
  });

  it("shifts the range when the block text changes around the quote", () => {
    const edited = original.replace("The quick", "Surprisingly, the quick");
    const result = reanchor(anchor, projectMarkdown(edited).blocks);
    expect(result.status).toBe("moved");
    expect(result.anchor.quote).toBe("brown fox");
    expect(result.anchor.from).toBeGreaterThan(anchor.from);
  });

  it("follows a block moved to another section", () => {
    const moved = `# Doc

## Other

Another paragraph about foxes.

The quick brown fox jumps over the lazy dog.
`;
    const result = reanchor(anchor, projectMarkdown(moved).blocks);
    expect(result.status).toBe("moved");
    expect(result.anchor.quote).toBe("brown fox");
    expect(result.anchor.headingPath).toEqual(["Doc", "Other"]);
  });

  it("matches across reflowed whitespace", () => {
    const edited = original.replace("brown fox", "brown\nfox");
    const result = reanchor(anchor, projectMarkdown(edited).blocks);
    expect(result.status).toBe("moved");
    expect(result.anchor.quote).toBe("brown\nfox");
  });

  it("prefers the occurrence with matching context", () => {
    const text = "# T\n\nfoo bar one.\n\nfoo bar two.\n";
    const second = anchorQuote(text, "foo bar two");
    const edited = "# T\n\nfoo bar one.\n\nfoo bar two!\n\nextra\n";
    const narrowed = { ...second, quote: "foo bar", to: second.from + 7 };
    const result = reanchor(narrowed, projectMarkdown(edited).blocks);
    expect(result.anchor.blockId).toBe(second.blockId);
  });

  it("orphans a comment whose quote is gone and keeps the anchor", () => {
    const edited = original.replace("brown fox", "red panda");
    const result = reanchor(anchor, projectMarkdown(edited).blocks);
    expect(result.status).toBe("orphaned");
    expect(result.anchor).toEqual(anchor);
  });

  it("orphans when the note is empty", () => {
    expect(reanchor(anchor, []).status).toBe("orphaned");
  });
});
