/** Pure summaries of a note's comment threads for list surfaces (sidebar). */
import type { StoredComment } from "./comment-store";
import { projectReview } from "./review-model";

export interface ThreadSummary {
  threadId: string;
  /** The commented text, whitespace-collapsed and truncated. */
  quote: string;
  /** The first comment's text, whitespace-collapsed and truncated. */
  snippet: string;
  authorName: string;
  /** Comments in the thread after the first. */
  replies: number;
  resolved: boolean;
  orphaned: boolean;
  /** 1-based inclusive source lines; absent while the text is unavailable. */
  startLine?: number;
  endLine?: number;
  createdAt?: number;
}

const QUOTE_LIMIT = 120;
const SNIPPET_LIMIT = 160;

export function lineAt(markdown: string, offset: number): number {
  let line = 1;
  const end = Math.min(Math.max(offset, 0), markdown.length);
  for (let index = 0; index < end; index += 1) {
    if (markdown.charCodeAt(index) === 10) line += 1;
  }
  return line;
}

export function excerpt(text: string, limit: number): string {
  const collapsed = text.replace(/\s+/g, " ").trim();
  return collapsed.length > limit
    ? `${collapsed.slice(0, limit - 1).trimEnd()}…`
    : collapsed;
}

/**
 * Summaries ordered by position in the note, with unavailable threads last.
 * Anchors are re-resolved against `markdown`, so lines follow edits.
 */
export function summarizeThreads(
  markdown: string,
  stored: readonly StoredComment[]
): ThreadSummary[] {
  const projection = projectReview(markdown, stored);
  const blocks = new Map(projection.blocks.map((block) => [block.id, block]));
  const byThread = new Map<string, StoredComment[]>();
  for (const comment of projection.comments) {
    const group = byThread.get(comment.threadId);
    if (group) group.push(comment);
    else byThread.set(comment.threadId, [comment]);
  }
  const summaries: Array<ThreadSummary & { position: number }> = [];
  for (const thread of projection.threads) {
    const group = byThread.get(thread.id) ?? [];
    const root = group.find((comment) => !comment.parentId) ?? group[0];
    if (!root) continue;
    const block = thread.orphaned ? undefined : blocks.get(root.blockId);
    const summary: ThreadSummary & { position: number } = {
      threadId: thread.id,
      quote: excerpt(root.quote, QUOTE_LIMIT),
      snippet: excerpt(root.text, SNIPPET_LIMIT),
      authorName: root.authorName,
      replies: group.length - 1,
      resolved: thread.resolved,
      orphaned: thread.orphaned,
      position: Number.POSITIVE_INFINITY,
      ...(root.createdAt === undefined ? {} : { createdAt: root.createdAt }),
    };
    if (block) {
      const start = block.from + root.from;
      const end = block.from + Math.max(root.to - 1, root.from);
      summary.startLine = lineAt(markdown, start);
      summary.endLine = lineAt(markdown, end);
      summary.position = start;
    }
    summaries.push(summary);
  }
  summaries.sort(
    (a, b) =>
      a.position - b.position ||
      (a.createdAt ?? 0) - (b.createdAt ?? 0) ||
      a.threadId.localeCompare(b.threadId)
  );
  return summaries.map(({ position: _position, ...summary }) => summary);
}

export function lineLabel(summary: ThreadSummary): string {
  if (summary.startLine === undefined) return "Text removed";
  return summary.endLine === undefined || summary.endLine === summary.startLine
    ? `Line ${summary.startLine}`
    : `Lines ${summary.startLine}–${summary.endLine}`;
}
