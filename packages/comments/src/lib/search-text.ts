import type { StoredComment } from "./comment-store";

/** Priority above Search's built-in Markdown provider so comments are indexed with the note. */
export const COMMENTS_SEARCH_PRIORITY = 10;

/**
 * Plain text for vault search: the quoted text and the words of every comment,
 * grouped by thread. Empty when the note has no comments.
 */
export function commentSearchText(comments: readonly StoredComment[]): string {
  if (comments.length === 0) return "";
  const lines: string[] = [];
  const seen = new Set<string>();
  for (const comment of comments) {
    if (!seen.has(comment.threadId) && comment.quote.trim()) {
      seen.add(comment.threadId);
      lines.push(`Comment on: ${comment.quote.trim()}`);
    }
    const text = comment.text.trim();
    if (text) {
      lines.push(`${comment.authorName || "Comment"}: ${text}`);
    }
  }
  return lines.join("\n");
}

/** The note body followed by its comments, so a search hit can find either. */
export function noteWithComments(
  content: string,
  comments: readonly StoredComment[]
): string {
  const text = commentSearchText(comments);
  return text ? `${content.replace(/\s+$/, "")}\n\n${text}\n` : content;
}
