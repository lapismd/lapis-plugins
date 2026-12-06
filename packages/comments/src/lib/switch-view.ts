import type { App, WorkspaceLeaf } from "@lapis-notes/api";
import {
  COMMENTS_REVIEW_VIEW,
  REVIEW_RETURN_TARGET,
  markdownModeFrom,
} from "./return-target";

/** Swap the leaf to the Markdown view, with a header action back to review. */
export async function showMarkdown(
  app: App,
  leaf: WorkspaceLeaf,
  filePath: string,
  sourceMode: unknown
): Promise<void> {
  await leaf.setViewState(
    {
      type: "markdown",
      state: {
        file: filePath,
        mode: markdownModeFrom(sourceMode),
        returnTarget: { ...REVIEW_RETURN_TARGET },
      },
    },
    { history: true }
  );
  app.workspace.requestSaveLayout();
}

/** Swap the leaf to the review view, optionally scrolling to one thread. */
export async function showReview(
  app: App,
  leaf: WorkspaceLeaf,
  filePath: string,
  markdownMode: unknown,
  focusThread?: string
): Promise<void> {
  await leaf.setViewState(
    {
      type: COMMENTS_REVIEW_VIEW,
      state: {
        file: filePath,
        sourceMode: markdownModeFrom(markdownMode),
        ...(focusThread ? { focusThread } : {}),
      },
    },
    { history: true }
  );
  app.workspace.requestSaveLayout();
}
