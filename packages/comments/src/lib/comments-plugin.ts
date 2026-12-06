import {
  FileView,
  ItemView,
  Notice,
  Plugin,
  type App,
  type MarkdownViewMenuContext,
  type PluginManifest,
  type TAbstractFile,
  type TFile,
  type WorkspaceLeaf,
} from "@lapis-notes/api";
import manifestSpec from "../../manifest.json";
import { CommentStore } from "./comment-store";
import { COMMENTS_PLUGIN_ID } from "./ids";
import { COMMENTS_SEARCH_PRIORITY, noteWithComments } from "./search-text";
import { markdownModeFrom } from "./return-target";
import { showMarkdown, showReview } from "./switch-view";
import { vaultCommentFileSystem } from "./vault-comment-fs";
import { COMMENTS_REVIEW_VIEW, CommentsReviewView } from "./views/review-view";
import {
  COMMENTS_SIDEBAR_VIEW,
  CommentsSidebarView,
} from "./views/sidebar-view";

export { COMMENTS_PLUGIN_ID, COMMENTS_REVIEW_VIEW, COMMENTS_SIDEBAR_VIEW };

const REVIEW_ACTION_TITLE = "Current view: editing\nClick to review comments";

function isMarkdownFile(file: TFile | null | undefined): file is TFile {
  if (!file) return false;
  const extension = file.extension.toLowerCase();
  return extension === "md" || extension === "markdown";
}

/** The Markdown view already shows a Review action for its return target. */
function hasReviewReturnTarget(state: unknown): boolean {
  const target = (state as { returnTarget?: { type?: unknown } } | null)
    ?.returnTarget;
  return target?.type === COMMENTS_REVIEW_VIEW;
}

export class CommentsPlugin extends Plugin {
  #store: CommentStore | null = null;

  constructor(
    app: App,
    manifest: PluginManifest = manifestSpec as PluginManifest
  ) {
    super(app, manifest);
  }

  get store(): CommentStore {
    this.#store ??= new CommentStore(vaultCommentFileSystem(this.app));
    return this.#store;
  }

  onload(): void {
    this.registerView(
      COMMENTS_REVIEW_VIEW,
      (leaf) => new CommentsReviewView(leaf, this.store),
      { kind: "file" }
    );
    this.registerSidebarView(
      COMMENTS_SIDEBAR_VIEW,
      (leaf) =>
        new CommentsSidebarView(leaf, this.store, (_app, path, threadId) =>
          this.openThread(path, threadId)
        ),
      { side: "right", title: "Comments", icon: "message-square-text" },
      {
        kind: "command",
        command: {
          id: "open-comments",
          name: "Open Comments",
          callback: () => void this.openComments(),
        },
      }
    );
    for (const event of [
      "layout-change",
      "active-leaf-change",
      "file-open",
    ] as const) {
      this.registerEvent(
        this.app.workspace.on(event, () => this.syncHeaderActions())
      );
    }
    this.syncHeaderActions();
    this.registerSearchProvider();
    this.registerMarkdownViewMenuItem(this.addMarkdownViewMenuItem);
    this.addCommand({
      id: "toggle-review-mode",
      name: "Toggle review mode",
      icon: "lucide-message-square-text",
      callback: () => this.toggleReview(this.app.workspace.activeLeaf),
    });
    this.registerEvent(
      this.app.vault.on("rename", (file: TAbstractFile, oldPath: string) => {
        if (isMarkdownFile(file as TFile)) {
          void this.store.rename(oldPath, file.path).catch(() => undefined);
        }
      })
    );
    this.registerEvent(
      this.app.vault.on("delete", (file: TAbstractFile) => {
        if (isMarkdownFile(file as TFile)) {
          void this.store.remove(file.path).catch(() => undefined);
        }
      })
    );
  }

  /** Index each note with its comments and re-index it when they change. */
  private registerSearchProvider(): void {
    this.registerSearchDocumentProvider("notes-with-comments", {
      version: "1",
      priority: COMMENTS_SEARCH_PRIORITY,
      matches: (file) => isMarkdownFile(file),
      extract: async ({ file, content }) => {
        const comments = await this.store
          .load(file.path)
          .catch(() => [] as never[]);
        return { content: noteWithComments(content, comments) };
      },
    });
    const unsubscribe = this.store.subscribe((path) => {
      const cache = this.app.metadataCache as {
        processFileCache?: (file: string) => Promise<unknown>;
      };
      void cache.processFileCache?.(path)?.catch(() => undefined);
    });
    this.register(unsubscribe);
  }

  private readonly addMarkdownViewMenuItem = ({
    menu,
    leaf,
  }: MarkdownViewMenuContext): void => {
    menu
      .addItem((item) => {
        item
          .setSection("view")
          .setTitle("Review comments")
          .setIcon("lucide-message-square-text")
          .onClick(() => {
            void this.toggleReview(leaf);
          });
      })
      .addSeparator();
  };

  /** Swap the same tab between the Markdown view and the review view. */
  async toggleReview(source: WorkspaceLeaf | null | undefined): Promise<void> {
    if (!source) {
      new Notice("No active file to review");
      return;
    }
    const view = source.view;
    const file = view instanceof FileView ? view.file : null;
    if (!isMarkdownFile(file)) {
      new Notice("Review is only available for Markdown files");
      return;
    }
    const state = view.getState() as Record<string, unknown>;
    if (view.getViewType() === COMMENTS_REVIEW_VIEW) {
      await showMarkdown(this.app, source, file.path, state["sourceMode"]);
    } else {
      await showReview(this.app, source, file.path, state["mode"]);
    }
  }

  /** Show the sidebar list of comments for the active note. */
  async openComments(): Promise<void> {
    const existing = this.app.workspace.getLeavesOfType(
      COMMENTS_SIDEBAR_VIEW
    )[0];
    const target =
      existing ??
      this.app.workspace.ensureSideLeaf(COMMENTS_SIDEBAR_VIEW, "right");
    if (!existing) {
      await target.setViewState({ type: COMMENTS_SIDEBAR_VIEW, state: {} });
    }
    this.app.workspace.activateLeaf(target, {
      focusRootHost: false,
      source: "api",
      operation: "open-comments",
    });
    await this.app.workspace.revealLeaf(target);
  }

  /** Open the full review on one thread, reusing the note's tab if open. */
  async openThread(filePath: string, threadId: string): Promise<void> {
    let target: WorkspaceLeaf | null = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const view = leaf.view;
      if (
        !target &&
        view instanceof FileView &&
        view.file?.path === filePath &&
        (view.getViewType() === "markdown" ||
          view.getViewType() === COMMENTS_REVIEW_VIEW)
      ) {
        target = leaf;
      }
    });
    const leaf: WorkspaceLeaf = target ?? this.app.workspace.getLeaf("tab");
    const state = leaf.view.getState() as Record<string, unknown>;
    await showReview(
      this.app,
      leaf,
      filePath,
      state["mode"] ?? state["sourceMode"],
      threadId
    );
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
  }

  /**
   * Markdown views have no public header-action contribution point yet, so the
   * Review icon is added through the view's own `addAction` and reapplied when
   * the view rebuilds its actions (mode changes, tab changes).
   */
  private syncHeaderActions(): void {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const view = leaf.view;
      if (
        view.getViewType() !== "markdown" ||
        !(view instanceof ItemView) ||
        !(view instanceof FileView) ||
        !isMarkdownFile(view.file) ||
        view.actions.some((action) => action.title === REVIEW_ACTION_TITLE) ||
        hasReviewReturnTarget(view.getState())
      ) {
        return;
      }
      view.addAction("message-square-text", REVIEW_ACTION_TITLE, () => {
        void this.toggleReview(leaf);
      });
    });
  }
}

export default CommentsPlugin;
