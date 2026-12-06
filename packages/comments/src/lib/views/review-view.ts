import { FileView, type TFile, type WorkspaceLeaf } from "@lapis-notes/api";
import { mount, unmount } from "svelte";
import ReviewDocument from "../ReviewDocument.svelte";
import { COMMENTS_REVIEW_VIEW, markdownModeFrom } from "../return-target";

export { COMMENTS_REVIEW_VIEW };

export class CommentsReviewView extends FileView {
  #component: Record<string, unknown> | null = null;
  #sourceMode = "source";

  constructor(leaf: WorkspaceLeaf) {
    super(leaf);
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
    result: Parameters<FileView["setState"]>[1],
  ): Promise<void> {
    this.#sourceMode = markdownModeFrom(state?.["sourceMode"]);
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
      },
    }) as Record<string, unknown>;
  }

  private unmount(): void {
    if (!this.#component) return;
    void unmount(this.#component);
    this.#component = null;
  }
}
