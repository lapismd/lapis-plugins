import { describe, expect, it } from "vitest";
import {
  CommentStore,
  commentFilePath,
  commentsFromValue,
  parseCommentFile,
  removeComment,
  setThreadResolved,
  upsertComment,
  type CommentFileSystem,
  type StoredComment,
} from "./comment-store";

function memoryFs() {
  const files = new Map<string, string>();
  const fs: CommentFileSystem = {
    exists: async (path) => files.has(path),
    read: async (path) => {
      const value = files.get(path);
      if (value === undefined) throw new Error("missing");
      return value;
    },
    write: async (path, data) => void files.set(path, data),
    mkdir: async () => undefined,
    rename: async (from, to) => {
      if (files.has(to)) throw new Error("exists");
      files.set(to, files.get(from)!);
      files.delete(from);
    },
    remove: async (path) => void files.delete(path),
  };
  return { files, fs };
}

function comment(
  id: string,
  extra: Partial<StoredComment> = {}
): StoredComment {
  return {
    id,
    threadId: extra.threadId ?? id,
    blockId: "b-doc-1",
    revision: "rev-1",
    from: 0,
    to: 3,
    quote: "abc",
    prefix: "",
    suffix: "",
    headingPath: [],
    text: "hello",
    authorId: "me",
    authorName: "Me",
    version: "1",
    ...extra,
  };
}

describe("comment store", () => {
  it("round-trips comments through the sidecar", async () => {
    const { fs, files } = memoryFs();
    const store = new CommentStore(fs);
    await store.save("notes/a.md", [
      comment("c1", { replyTo: "x", resolved: true }),
    ]);
    const path = await commentFilePath("notes/a.md");
    expect(path).toMatch(/^\.lapis\/comments\/[0-9a-f]{40}\.json$/);
    expect(JSON.parse(files.get(path)!).path).toBe("notes/a.md");
    expect(files.has(`${path}.tmp`)).toBe(false);
    expect(await store.load("notes/a.md")).toEqual([
      comment("c1", { replyTo: "x", resolved: true }),
    ]);
  });

  it("returns nothing for missing or corrupt sidecars", async () => {
    const { fs, files } = memoryFs();
    const store = new CommentStore(fs);
    expect(await store.load("a.md")).toEqual([]);
    files.set(await commentFilePath("a.md"), "{not json");
    expect(await store.load("a.md")).toEqual([]);
  });

  it("drops invalid and duplicate entries", () => {
    expect(
      commentsFromValue([
        comment("ok"),
        comment("ok"),
        { id: "bad" },
        null,
        { ...comment("neg"), from: -1 },
        { ...comment("inv"), to: -2 },
      ]).map((entry) => entry.id)
    ).toEqual(["ok"]);
    expect(
      parseCommentFile('{"version":2,"path":"a","comments":[]}')
    ).toBeNull();
  });

  it("moves the sidecar on rename and rewrites the path", async () => {
    const { fs, files } = memoryFs();
    const store = new CommentStore(fs);
    await store.save("a.md", [comment("c1")]);
    await store.rename("a.md", "b.md");
    expect(files.has(await commentFilePath("a.md"))).toBe(false);
    expect(JSON.parse(files.get(await commentFilePath("b.md"))!).path).toBe(
      "b.md"
    );
    expect(await store.load("b.md")).toHaveLength(1);
  });

  it("removes the sidecar on delete and when emptied", async () => {
    const { fs, files } = memoryFs();
    const store = new CommentStore(fs);
    await store.save("a.md", [comment("c1")]);
    await store.remove("a.md");
    expect(files.size).toBe(0);
    await store.save("a.md", [comment("c1")]);
    await store.save("a.md", []);
    expect(files.size).toBe(0);
  });

  it("serializes concurrent updates", async () => {
    const { fs } = memoryFs();
    const store = new CommentStore(fs);
    await Promise.all(
      Array.from({ length: 8 }, (_, index) =>
        store.update("a.md", (items) => [...items, comment(`c${index}`)])
      )
    );
    expect(await store.load("a.md")).toHaveLength(8);
  });
});

describe("comment helpers", () => {
  it("bumps the version on edit and keeps createdAt", () => {
    const first = upsertComment([], comment("c1"), 10);
    expect(first[0]!.createdAt).toBe(10);
    const next = upsertComment(first, comment("c1", { text: "edit" }), 20);
    expect(next[0]).toMatchObject({
      version: "2",
      createdAt: 10,
      updatedAt: 20,
    });
  });

  it("removes a whole thread with its root, only the reply otherwise", () => {
    const items = [
      comment("r", { threadId: "t" }),
      comment("p", { threadId: "t", parentId: "r" }),
    ];
    expect(removeComment(items, "p").map((entry) => entry.id)).toEqual(["r"]);
    expect(removeComment(items, "r")).toEqual([]);
  });

  it("resolves and reopens a thread", () => {
    const items = [comment("r", { threadId: "t" })];
    const resolved = setThreadResolved(items, "t", true, "me");
    expect(resolved[0]).toMatchObject({ resolved: true, resolvedBy: "me" });
    expect(
      setThreadResolved(resolved, "t", false)[0]!.resolved
    ).toBeUndefined();
  });
});

describe("CommentStore.subscribe", () => {
  it("notifies after update, rename and remove, and stops on unsubscribe", async () => {
    const store = new CommentStore(memoryFs().fs);
    const seen: string[] = [];
    const stop = store.subscribe((path) => seen.push(path));
    await store.update("a.md", () => [comment("c1")]);
    await store.rename("a.md", "b.md");
    await store.remove("b.md");
    expect(seen).toEqual(["a.md", "a.md", "b.md", "b.md"]);
    stop();
    await store.update("c.md", () => [comment("c1")]);
    expect(seen).toHaveLength(4);
  });
});
