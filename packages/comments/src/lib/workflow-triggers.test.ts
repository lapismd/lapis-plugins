import { validateLapisManifest } from "@lapis-notes/api";
import { describe, expect, it } from "vitest";
import manifest from "../../manifest.json";
import {
  COMMENT_FILE_VERSION,
  CommentStore,
  diffCommentEvents,
  serializeCommentFile,
  setThreadResolved,
  upsertComment,
  type CommentEvent,
  type CommentFile,
  type CommentFileSystem,
  type StoredComment,
} from "./comment-store";

type PluginTriggerRule =
  | { kind: "array-item-added"; path: string; key: string }
  | { kind: "array-item-removed"; path: string; key: string }
  | {
      kind: "field-changed";
      path: string;
      key: string;
      field: string;
      from?: unknown;
      to?: unknown;
    };

interface WorkflowTriggerContribution {
  id: string;
  rule: PluginTriggerRule;
  payload: Record<string, { from: string; type: string }>;
}

const triggers = manifest.lapis.contributes
  .workflowTriggers as unknown as WorkflowTriggerContribution[];

function trigger(id: string): WorkflowTriggerContribution {
  const found = triggers.find((item) => item.id === id);
  if (!found) throw new Error(`missing trigger ${id}`);
  return found;
}

type Json = Record<string, unknown>;

function at(value: unknown, dotted: string): unknown {
  return dotted
    .split(".")
    .reduce<unknown>(
      (current, key) => (current as Json | undefined)?.[key],
      value
    );
}

function items(doc: unknown, rule: PluginTriggerRule): Json[] {
  const found = at(doc, rule.path.replace(/\[\]$/, ""));
  return Array.isArray(found) ? (found as Json[]) : [];
}

/**
 * Reference evaluator of the declared rule and payload, as the native engine
 * is specified to apply them to the previous and the new sidecar document.
 */
function occurrences(
  declaration: WorkflowTriggerContribution,
  file: string,
  before: unknown,
  after: unknown
): Array<Record<string, unknown>> {
  const { rule, payload } = declaration;
  const previous = new Map(
    items(before, rule).map((i) => [at(i, rule.key), i])
  );
  const next = new Map(items(after, rule).map((i) => [at(i, rule.key), i]));
  const fired: Array<{ doc: unknown; item: Json }> = [];
  if (rule.kind === "array-item-added") {
    for (const [key, item] of next) {
      if (!previous.has(key)) fired.push({ doc: after, item });
    }
  } else if (rule.kind === "array-item-removed") {
    for (const [key, item] of previous) {
      if (!next.has(key)) fired.push({ doc: before, item });
    }
  } else {
    for (const [key, item] of next) {
      const old = previous.get(key);
      if (!old) continue;
      const was = at(old, rule.field) ?? null;
      const now = at(item, rule.field) ?? null;
      if (was === now) continue;
      if (rule.from !== undefined && was !== rule.from) continue;
      if (rule.to !== undefined && now !== rule.to) continue;
      fired.push({ doc: after, item });
    }
  }
  return fired.map(({ doc, item }) =>
    Object.fromEntries(
      Object.entries(payload).map(([name, field]) => {
        const [root, ...rest] = field.from.slice(1).split(".");
        const path = rest.join(".");
        const value =
          root === "item"
            ? at(item, path)
            : root === "doc"
            ? at(doc, path)
            : path === "path"
            ? file
            : file.split("/").pop();
        return [name, value];
      })
    )
  );
}

function stored(id: string, extra: Partial<StoredComment> = {}): StoredComment {
  return {
    id,
    threadId: extra.threadId ?? id,
    blockId: "b-1",
    revision: "r1",
    from: 0,
    to: 3,
    quote: "abc",
    prefix: "",
    suffix: "",
    headingPath: [],
    text: "hello",
    authorId: "ada",
    authorName: "Ada",
    version: "1",
    ...extra,
  };
}

function sidecar(comments: StoredComment[]): CommentFile {
  return { version: COMMENT_FILE_VERSION, path: "Notes/Plan.md", comments };
}

/** The persisted JSON, as the engine would read it. */
function json(comments: StoredComment[]): unknown {
  return JSON.parse(serializeCommentFile(sidecar(comments)));
}

const FILE = ".lapis/comments/0a1b2c.json";
const root = stored("c1", { threadId: "t1" });
const reply = stored("c2", { threadId: "t1", parentId: "c1", authorId: "bob" });

describe("comments workflow trigger manifest", () => {
  it("validates with the Lapis manifest validator", () => {
    expect(validateLapisManifest("lapis-comments", manifest.lapis)).toEqual([]);
    expect(triggers.map((item) => item.id)).toEqual([
      "comments.added",
      "comments.resolved",
      "comments.deleted",
    ]);
  });
});

describe("comments workflow trigger rules on sidecar fixtures", () => {
  it("fires comments.added once for a new reply with its payload", () => {
    expect(
      occurrences(
        trigger("comments.added"),
        FILE,
        json([root]),
        json([root, reply])
      )
    ).toEqual([
      {
        notePath: "Notes/Plan.md",
        threadId: "t1",
        commentId: "c2",
        authorId: "bob",
      },
    ]);
    expect(
      occurrences(trigger("comments.added"), FILE, json([root]), json([root]))
    ).toEqual([]);
  });

  it("fires comments.resolved for every comment of a resolved thread", () => {
    const before = json([root, reply]);
    const after = json(setThreadResolved([root, reply], "t1", true, "ada"));
    expect(
      occurrences(trigger("comments.resolved"), FILE, before, after).map(
        (payload) => payload.commentId
      )
    ).toEqual(["c1", "c2"]);
    // Reopening and unrelated edits do not fire.
    expect(
      occurrences(trigger("comments.resolved"), FILE, after, before)
    ).toEqual([]);
    expect(
      occurrences(
        trigger("comments.resolved"),
        FILE,
        before,
        json([{ ...root, text: "changed" }, reply])
      )
    ).toEqual([]);
  });

  it("fires comments.deleted from the previous document", () => {
    expect(
      occurrences(
        trigger("comments.deleted"),
        FILE,
        json([root, reply]),
        json([root])
      )
    ).toEqual([
      {
        notePath: "Notes/Plan.md",
        threadId: "t1",
        commentId: "c2",
        authorId: "bob",
      },
    ]);
  });

  it("reads the note path from the document, not the hashed file name", () => {
    expect(trigger("comments.added").payload.notePath.from).toBe("$doc.path");
  });
});

describe("comment events", () => {
  it("diffs add, edit, resolve and delete", () => {
    const before = [root, reply];
    const after = [
      { ...root, text: "edited", resolved: true },
      stored("c3", { threadId: "t1", parentId: "c1" }),
    ];
    expect(
      diffCommentEvents("Notes/Plan.md", before, after).map((event) => [
        event.type,
        event.commentId,
      ])
    ).toEqual([
      ["edit", "c1"],
      ["resolve", "c1"],
      ["add", "c3"],
      ["delete", "c2"],
    ]);
  });

  it("emits events from the store after each persisted change", async () => {
    const files = new Map<string, string>();
    const fs: CommentFileSystem = {
      exists: async (path) => files.has(path),
      read: async (path) => files.get(path) ?? "",
      write: async (path, data) => void files.set(path, data),
      mkdir: async () => undefined,
      rename: async (from, to) => {
        files.set(to, files.get(from)!);
        files.delete(from);
      },
      remove: async (path) => void files.delete(path),
    };
    const store = new CommentStore(fs);
    const seen: CommentEvent[] = [];
    const unsubscribe = store.subscribeEvents((event) => seen.push(event));
    store.subscribeEvents(() => {
      throw new Error("faulty listener");
    });
    const note = "Notes/Plan.md";

    await store.update(note, (list) => upsertComment(list, root));
    await store.update(note, (list) => upsertComment(list, reply));
    await store.update(note, (list) =>
      setThreadResolved(list, "t1", true, "ada")
    );
    await store.update(note, (list) =>
      upsertComment(list, { ...root, text: "edited", resolved: true })
    );
    await store.remove(note);

    expect(seen.map((event) => `${event.type}:${event.commentId}`)).toEqual([
      "add:c1",
      "add:c2",
      "resolve:c1",
      "resolve:c2",
      "edit:c1",
      "delete:c1",
      "delete:c2",
    ]);
    expect(seen[0]).toMatchObject({
      notePath: note,
      threadId: "t1",
      authorId: "ada",
    });

    unsubscribe();
    await store.save(note, [root]);
    expect(seen).toHaveLength(7);
  });
});
