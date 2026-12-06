import {
  FileView,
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
import { markdownModeFrom } from "./return-target";
import { vaultCommentFileSystem } from "./vault-comment-fs";
import { COMMENTS_REVIEW_VIEW, CommentsReviewView } from "./views/review-view";

export { COMMENTS_PLUGIN_ID, COMMENTS_REVIEW_VIEW };

function isMarkdownFile(file: TFile | null | undefined): file is TFile {
  if (!file) return false;
  const extension = file.extension.toLowerCase();
  return extension === "md" || extension === "markdown";
}

export class CommentsPlugin extends Plugin {
  #store: CommentStore | null = null;

  constructor(
    app: App,
    manifest: PluginManifest = manifestSpec as PluginManifest,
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
      (leaf) => new CommentsReviewView(leaf),
      { kind: "file" },
    );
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
      }),
    );
    this.registerEvent(
      this.app.vault.on("delete", (file: TAbstractFile) => {
        if (isMarkdownFile(file as TFile)) {
          void this.store.remove(file.path).catch(() => undefined);
        }
      }),
    );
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
    if (view.getViewType() === COMMENTS_REVIEW_VIEW) {
      const state = view.getState() as Record<string, unknown>;
      await source.setViewState(
        {
          type: "markdown",
          state: {
            file: file.path,
            mode: markdownModeFrom(state["sourceMode"]),
            returnTarget: {
              type: COMMENTS_REVIEW_VIEW,
              label: "Review",
              icon: "message-square-text",
            },
          },
        },
        { history: true },
      );
    } else {
      const state = view.getState() as Record<string, unknown>;
      await source.setViewState(
        {
          type: COMMENTS_REVIEW_VIEW,
          state: { file: file.path, sourceMode: markdownModeFrom(state["mode"]) },
        },
        { history: true },
      );
    }
    this.app.workspace.requestSaveLayout();
  }
}

export default CommentsPlugin;
