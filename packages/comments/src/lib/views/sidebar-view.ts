import { ItemView, type App, type WorkspaceLeaf } from "@lapis-notes/api";
import { mount, unmount } from "svelte";
import CommentsSidebar from "../CommentsSidebar.svelte";
import type { CommentStore } from "../comment-store";

export const COMMENTS_SIDEBAR_VIEW = "lapis-comments-sidebar";

export class CommentsSidebarView extends ItemView {
  #component: Record<string, unknown> | null = null;

  constructor(
    leaf: WorkspaceLeaf,
    private readonly store: CommentStore,
    private readonly openThread: (
      app: App,
      filePath: string,
      threadId: string
    ) => void | Promise<void>
  ) {
    super(leaf);
  }

  getViewType(): string {
    return COMMENTS_SIDEBAR_VIEW;
  }

  getDisplayText(): string {
    return "Comments";
  }

  getIcon(): string {
    return "message-square-text";
  }

  onload(): void {
    Object.assign(this.contentEl.style, {
      display: "flex",
      flexDirection: "column",
      width: "100%",
      height: "100%",
      minWidth: "0",
      minHeight: "0",
      overflow: "hidden",
    });
    this.#component = mount(CommentsSidebar, {
      target: this.contentEl,
      props: {
        app: this.app,
        store: this.store,
        openThread: (path: string, threadId: string) =>
          this.openThread(this.app, path, threadId),
      },
    }) as Record<string, unknown>;
  }

  onunload(): void {
    if (!this.#component) return;
    void unmount(this.#component);
    this.#component = null;
  }
}
