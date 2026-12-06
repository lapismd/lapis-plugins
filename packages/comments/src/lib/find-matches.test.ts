import { describe, expect, it } from "vitest";
import { matchOffsets } from "./find-matches";

describe("matchOffsets", () => {
  it("finds every case-insensitive occurrence without overlap", () => {
    expect(matchOffsets("Beta beta BETA", "beta")).toEqual([0, 5, 10]);
    expect(matchOffsets("aaaa", "aa")).toEqual([0, 2]);
  });

  it("returns nothing for an empty or absent query", () => {
    expect(matchOffsets("text", "")).toEqual([]);
    expect(matchOffsets("text", "  ")).toEqual([]);
    expect(matchOffsets("text", "zzz")).toEqual([]);
  });
});
