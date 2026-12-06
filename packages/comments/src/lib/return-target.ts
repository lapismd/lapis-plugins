import type { MarkdownViewReturnTarget } from "@lapis-notes/api";

export const COMMENTS_REVIEW_VIEW = "lapis-comments-review";

export const REVIEW_RETURN_TARGET: MarkdownViewReturnTarget = {
  type: COMMENTS_REVIEW_VIEW,
  label: "Review",
  icon: "message-square-text",
};

export type MarkdownMode = "source" | "preview" | "live-preview";

export function markdownModeFrom(value: unknown): MarkdownMode {
  return value === "preview" || value === "live-preview" ? value : "source";
}
