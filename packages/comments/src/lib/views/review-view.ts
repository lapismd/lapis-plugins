import { FileView, type TFile, type WorkspaceLeaf } from "@lapis-notes/api";
import { mount, unmount } from "svelte";
import ReviewDocument from "../ReviewDocument.svelte";
import type { CommentStore } from "../comment-store";
import { COMMENTS_REVIEW_VIEW, markdownModeFrom } from "../return-target";
import { showMarkdown } from "../switch-view";

export { COMMENTS_REVIEW_VIEW };

export class CommentsReviewView extends FileView {
  #component: Record<string, unknown> | null = null;
  #sourceMode = "source";
  #focusThread: string | undefined;
  readonly #store: CommentStore | undefined;

  constructor(leaf: WorkspaceLeaf, store?: CommentStore) {
    super(leaf);
    this.#store = store;
  }

  getViewType(): string {
    return COMMENTS_REVIEW_VIEW;
  }

  getDisplayText(): string {
    return this.file?.basename ?? "Review";
  }

  getIcon(): string {
    return "message-square-text";
  }

  canAcceptExtension(extension: string): boolean {
    const normalized = extension.toLowerCase();
    return normalized === "md" || normalized === "markdown";
  }

  getState(): Record<string, unknown> {
    return { ...super.getState(), sourceMode: this.#sourceMode };
  }

  async setState(
    state: Record<string, unknown>,
    result: Parameters<FileView["setState"]>[1]
  ): Promise<void> {
    this.#sourceMode = markdownModeFrom(state?.["sourceMode"]);
    const focus = state?.["focusThread"];
    this.#focusThread = typeof focus === "string" ? focus : undefined;
    await super.setState(state, result);
  }

  async onLoadFile(file: TFile): Promise<void> {
    this.file = file;
    this.mount();
  }

  async onUnloadFile(_file: TFile): Promise<void> {
    this.file = null;
  }

  async onRename(file: TFile): Promise<void> {
    this.file = file;
    this.mount();
  }

  onload(): void {
    this.addAction(
      "file-code",
      "Current view: review\nClick to edit the Markdown source",
      () => {
        const file = this.file;
        if (file)
          void showMarkdown(this.app, this.leaf, file.path, this.#sourceMode);
      }
    );
    this.prepareHost();
    this.mount();
  }

  onunload(): void {
    this.unmount();
  }

  private prepareHost(): void {
    Object.assign(this.contentEl.style, {
      display: "flex",
      flexDirection: "column",
      width: "100%",
      height: "100%",
      minWidth: "0",
      minHeight: "0",
      overflow: "hidden",
    });
  }

  private mount(): void {
    this.prepareHost();
    this.unmount();
    if (!this.file) return;
    this.#component = mount(ReviewDocument, {
      target: this.contentEl,
      props: {
        app: this.app,
        leaf: this.leaf,
        filePath: this.file.path,
        sourceMode: this.#sourceMode,
        ...(this.#store ? { store: this.#store } : {}),
        ...(this.#focusThread ? { focusThreadId: this.#focusThread } : {}),
      },
    }) as Record<string, unknown>;
  }

  private unmount(): void {
    if (!this.#component) return;
    void unmount(this.#component);
    this.#component = null;
  }
}
