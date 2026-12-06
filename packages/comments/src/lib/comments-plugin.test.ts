import { beforeEach, describe, expect, it, vi } from "vitest";

const harness = vi.hoisted(() => ({
  notices: [] as string[],
  command: null as null | { id: string; name: string; callback: () => unknown },
  menuHandler: null as null | ((context: unknown) => void),
  viewRegistration: null as null | unknown[],
  events: {} as Record<string, (...args: never[]) => void>,
  workspaceEvents: [] as string[],
  sidebar: null as null | unknown[],
  searchProvider: null as null | {
    priority?: number;
    matches(file: unknown): boolean;
    extract(ctx: unknown): Promise<{ content: string }>;
  },
}));

vi.mock("./views/review-view", () => ({
  COMMENTS_REVIEW_VIEW: "lapis-comments-review",
  CommentsReviewView: class CommentsReviewView {},
}));

vi.mock("./views/sidebar-view", () => ({
  COMMENTS_SIDEBAR_VIEW: "lapis-comments-sidebar",
  CommentsSidebarView: class CommentsSidebarView {},
}));

vi.mock("./ReviewDocument.svelte", () => ({ default: class {} }));

vi.mock("@lapis-notes/api", () => {
  class ItemView {
    actions: Array<{ icon: string; title: string; callback: () => void }> = [];
    addAction(icon: string, title: string, callback: () => void) {
      this.actions.push({ icon, title, callback });
    }
  }
  class FileView extends ItemView {
    file: { path: string; extension: string } | null = null;
    type = "markdown";
    state: Record<string, unknown> = {};
    getViewType() {
      return this.type;
    }
    getState() {
      return this.state;
    }
  }
  class Plugin {
    app: unknown;
    constructor(app: unknown) {
      this.app = app;
    }
    registerView(...args: unknown[]) {
      harness.viewRegistration = args;
    }
    registerMarkdownViewMenuItem(handler: (context: unknown) => void) {
      harness.menuHandler = handler;
    }
    registerEvent() {}
    register() {}
    registerSearchDocumentProvider(_id: string, provider: never) {
      harness.searchProvider = provider;
    }
    registerSidebarView(...args: unknown[]) {
      harness.sidebar = args;
    }
    addCommand(command: typeof harness.command) {
      harness.command = command;
    }
  }
  class Notice {
    constructor(message: string) {
      harness.notices.push(message);
    }
  }
  return { FileView, ItemView, Notice, Plugin };
});

import { FileView } from "@lapis-notes/api";
import { CommentsPlugin } from "./comments-plugin";

function createApp() {
  const on = vi.fn((name: string, handler: (...args: never[]) => void) => {
    harness.events[name] = handler;
    return { name };
  });
  const leaves: unknown[] = [];
  const workspace = {
    activeLeaf: null as unknown,
    requestSaveLayout: vi.fn(),
    on: vi.fn((name: string) => {
      harness.workspaceEvents.push(name);
      return { name };
    }),
    iterateAllLeaves: (callback: (leaf: unknown) => void) =>
      leaves.forEach(callback),
    getLeaf: vi.fn(),
    setActiveLeaf: vi.fn(),
    leaves,
  };
  const processFileCache = vi.fn(async () => null);
  return {
    app: { workspace, vault: { on }, metadataCache: { processFileCache } },
    workspace,
    processFileCache,
  };
}

function leafFor(path: string, type: string, state: Record<string, unknown>) {
  const view = new (FileView as unknown as new () => FileView & {
    file: unknown;
    type: string;
    state: Record<string, unknown>;
  })();
  view.file = {
    path,
    extension: path.split(".").at(-1) ?? "",
  } as never;
  view.type = type;
  view.state = state;
  return { view, setViewState: vi.fn(async () => undefined) };
}

describe("CommentsPlugin", () => {
  beforeEach(() => {
    harness.notices.length = 0;
    harness.command = null;
    harness.menuHandler = null;
    harness.viewRegistration = null;
    harness.events = {};
    harness.workspaceEvents = [];
    harness.sidebar = null;
    harness.searchProvider = null;
  });

  it("registers the review view, command, menu item, and vault events", () => {
    const { app } = createApp();
    new CommentsPlugin(app as never).onload();
    expect(harness.viewRegistration?.[0]).toBe("lapis-comments-review");
    expect(harness.viewRegistration?.[2]).toEqual({ kind: "file" });
    expect(harness.command).toMatchObject({
      id: "toggle-review-mode",
      name: "Toggle review mode",
    });
    expect(harness.menuHandler).toBeTypeOf("function");
    expect(Object.keys(harness.events).sort()).toEqual(["delete", "rename"]);
  });

  it("notices when there is nothing reviewable", async () => {
    const { app, workspace } = createApp();
    new CommentsPlugin(app as never).onload();
    await harness.command?.callback();
    workspace.activeLeaf = leafFor("diagram.json", "markdown", {});
    await harness.command?.callback();
    expect(harness.notices).toEqual([
      "No active file to review",
      "Review is only available for Markdown files",
    ]);
  });

  it("swaps the same tab to review and remembers the Markdown mode", async () => {
    const { app, workspace } = createApp();
    const leaf = leafFor("Notes/a.md", "markdown", { mode: "preview" });
    workspace.activeLeaf = leaf;
    new CommentsPlugin(app as never).onload();
    await harness.command?.callback();
    expect(leaf.setViewState).toHaveBeenCalledWith(
      {
        type: "lapis-comments-review",
        state: { file: "Notes/a.md", sourceMode: "preview" },
      },
      { history: true }
    );
    expect(workspace.requestSaveLayout).toHaveBeenCalledOnce();
  });

  it("swaps back to Markdown with a return target to Review", async () => {
    const { app, workspace } = createApp();
    const leaf = leafFor("Notes/a.md", "lapis-comments-review", {
      sourceMode: "live-preview",
    });
    workspace.activeLeaf = leaf;
    new CommentsPlugin(app as never).onload();
    await harness.command?.callback();
    expect(leaf.setViewState).toHaveBeenCalledWith(
      {
        type: "markdown",
        state: {
          file: "Notes/a.md",
          mode: "live-preview",
          returnTarget: {
            type: "lapis-comments-review",
            label: "Review",
            icon: "message-square-text",
          },
        },
      },
      { history: true }
    );
  });

  it("moves and removes the sidecar with the note", async () => {
    const { app } = createApp();
    const plugin = new CommentsPlugin(app as never);
    const rename = vi.spyOn(plugin.store, "rename").mockResolvedValue();
    const remove = vi.spyOn(plugin.store, "remove").mockResolvedValue();
    plugin.onload();
    const file = { path: "b.md", extension: "md" };
    (harness.events.rename as (f: unknown, o: string) => void)(file, "a.md");
    (harness.events.delete as (f: unknown) => void)(file);
    (harness.events.delete as (f: unknown) => void)({
      path: "x.png",
      extension: "png",
    });
    expect(rename).toHaveBeenCalledWith("a.md", "b.md");
    expect(remove).toHaveBeenCalledOnce();
    expect(remove).toHaveBeenCalledWith("b.md");
  });

  it("registers the comments sidebar on the right with an open command", () => {
    const { app } = createApp();
    new CommentsPlugin(app as never).onload();
    expect(harness.sidebar?.[0]).toBe("lapis-comments-sidebar");
    expect(harness.sidebar?.[2]).toEqual({
      side: "right",
      title: "Comments",
      icon: "message-square-text",
    });
    expect(harness.sidebar?.[3]).toMatchObject({
      kind: "command",
      command: { id: "open-comments", name: "Open Comments" },
    });
    expect(harness.workspaceEvents.sort()).toEqual([
      "active-leaf-change",
      "file-open",
      "layout-change",
    ]);
  });

  it("adds one Review header action to Markdown views and not to others", async () => {
    const { app, workspace } = createApp();
    const note = leafFor("Notes/a.md", "markdown", { mode: "source" });
    const other = leafFor("Notes/a.md", "lapis-comments-review", {});
    const plain = leafFor("data.json", "markdown", {});
    workspace.leaves.push(note, other, plain);
    const plugin = new CommentsPlugin(app as never);
    plugin.onload();
    plugin.onload();
    const noteView = note.view as unknown as {
      actions: Array<{ title: string; callback: () => void }>;
    };
    expect(noteView.actions).toHaveLength(1);
    expect(noteView.actions[0]?.title).toContain("review comments");
    expect(
      (other.view as unknown as { actions: unknown[] }).actions
    ).toHaveLength(0);
    expect(
      (plain.view as unknown as { actions: unknown[] }).actions
    ).toHaveLength(0);
    noteView.actions[0]!.callback();
    await Promise.resolve();
    expect(note.setViewState).toHaveBeenCalledWith(
      {
        type: "lapis-comments-review",
        state: { file: "Notes/a.md", sourceMode: "source" },
      },
      { history: true }
    );
  });

  it("does not duplicate the return-target action on Markdown views", () => {
    const { app, workspace } = createApp();
    const note = leafFor("Notes/a.md", "markdown", {
      mode: "source",
      returnTarget: { type: "lapis-comments-review", label: "Review" },
    });
    workspace.leaves.push(note);
    new CommentsPlugin(app as never).onload();
    expect(
      (note.view as unknown as { actions: unknown[] }).actions
    ).toHaveLength(0);
  });

  it("opens the review on a thread in the note's existing tab", async () => {
    const { app, workspace } = createApp();
    const note = leafFor("Notes/a.md", "markdown", { mode: "live-preview" });
    workspace.leaves.push(note);
    const plugin = new CommentsPlugin(app as never);
    await plugin.openThread("Notes/a.md", "t-1");
    expect(note.setViewState).toHaveBeenCalledWith(
      {
        type: "lapis-comments-review",
        state: {
          file: "Notes/a.md",
          sourceMode: "live-preview",
          focusThread: "t-1",
        },
      },
      { history: true }
    );
    expect(workspace.setActiveLeaf).toHaveBeenCalledWith(note, { focus: true });
  });

  it("indexes notes together with their comments and re-indexes on change", async () => {
    const { app, processFileCache } = createApp();
    const plugin = new CommentsPlugin(app as never);
    vi.spyOn(plugin.store, "load").mockResolvedValue([
      {
        id: "c1",
        threadId: "c1",
        quote: "stable API",
        text: "Link the changelog",
        authorName: "Riya",
      } as never,
    ]);
    plugin.onload();
    const provider = harness.searchProvider!;
    expect(provider.priority).toBeGreaterThan(0);
    expect(provider.matches({ extension: "md" })).toBe(true);
    expect(provider.matches({ extension: "canvas" })).toBe(false);
    const result = await provider.extract({
      file: { path: "a.md" },
      content: "# A",
    });
    expect(result.content).toContain("# A");
    expect(result.content).toContain("Riya: Link the changelog");
    await plugin.store.save("a.md", []).catch(() => undefined);
    (plugin.store as unknown as { notify(p: string): void }).notify("a.md");
    expect(processFileCache).toHaveBeenCalledWith("a.md");
  });
});
