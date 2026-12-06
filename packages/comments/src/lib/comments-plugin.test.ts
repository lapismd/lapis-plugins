import { beforeEach, describe, expect, it, vi } from "vitest";

const harness = vi.hoisted(() => ({
  notices: [] as string[],
  command: null as null | { id: string; name: string; callback: () => unknown },
  menuHandler: null as null | ((context: unknown) => void),
  viewRegistration: null as null | unknown[],
  events: {} as Record<string, (...args: never[]) => void>,
}));

vi.mock("./views/review-view", () => ({
  COMMENTS_REVIEW_VIEW: "lapis-comments-review",
  CommentsReviewView: class CommentsReviewView {},
}));

vi.mock("./ReviewDocument.svelte", () => ({ default: class {} }));

vi.mock("@lapis-notes/api", () => {
  class FileView {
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
    addCommand(command: typeof harness.command) {
      harness.command = command;
    }
  }
  class Notice {
    constructor(message: string) {
      harness.notices.push(message);
    }
  }
  return { FileView, Notice, Plugin };
});

import { FileView } from "@lapis-notes/api";
import { CommentsPlugin } from "./comments-plugin";

function createApp() {
  const on = vi.fn((name: string, handler: (...args: never[]) => void) => {
    harness.events[name] = handler;
    return { name };
  });
  const workspace = { activeLeaf: null as unknown, requestSaveLayout: vi.fn() };
  return { app: { workspace, vault: { on } }, workspace };
}

function leafFor(path: string, type: string, state: Record<string, unknown>) {
  const view = new (FileView as unknown as new () => FileView & {
    file: unknown;
    type: string;
    state: Record<string, unknown>;
  })();
  view.file = { path, extension: path.split(".").at(-1) ?? "" };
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
      { history: true },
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
      { history: true },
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
});
