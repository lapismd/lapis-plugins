import { describe, expect, it } from "vitest";
import { run } from "../operation-provider";

const text =
  "---\ntimestamp_format: mm:ss:cs\n---\n\nAmara (01:02:12)\nA follow-up 🪨\n\n01:03:00 Jo\nAnother turn\n";
const source = { path: "Meetings/Planning.md", version: "saved", text };

describe("signed transcript read operations", () => {
  it("lists only files qualified by the transcript parser", () => {
    expect(
      run({
        operation: "list",
        source: {
          files: [
            { path: source.path, text },
            { path: "Notes.md", text: "# Just a note" },
          ],
        },
      }),
    ).toEqual({ paths: [source.path] });
  });
  it("returns revision, timestamps and ranges that resolve to the saved source", () => {
    const page = run({ operation: "read", input: { limit: 1 }, source });
    expect(page).toMatchObject({
      path: source.path,
      revision: "saved",
      timestamp_format: "mm:ss:cs",
      next_offset: 1,
    });
    if (!("turns" in page)) throw new Error("Expected turns");
    const [turn] = page.turns!;
    expect(turn).toMatchObject({
      speaker: "Amara",
      timestamp: "01:02:12",
      seconds: 62.12,
    });
    expect(text.slice(turn!.bodyRange.start, turn!.bodyRange.end)).toBe(
      "A follow-up 🪨",
    );
  });
  it("combines speaker, text and time filters and excludes unqualified notes", () => {
    const page = run({
      operation: "search",
      input: {
        query: "ANOTHER",
        speaker: "jo",
        start_seconds: 63,
        end_seconds: 64,
      },
      source,
    });
    expect(page.turns?.map((turn) => turn.speaker)).toEqual(["Jo"]);
    expect(page.next_offset).toBeNull();
    expect(
      run({
        operation: "read",
        input: {},
        source: { ...source, text: "# An ordinary note" },
      }).turns,
    ).toEqual([]);
  });
});
