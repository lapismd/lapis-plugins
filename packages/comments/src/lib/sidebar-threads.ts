/**
 * Excerpt-only transcript data for the Comments sidebar: one short item per
 * thread, so the design-core transcript renders each comment card exactly as
 * the review view does, without the rest of the note.
 */
import type {
  TranscriptCommentThread,
  TranscriptItem,
} from "@lapismd/design-core/chat";
import type { StoredComment } from "./comment-store";
import { blockRevision } from "./project-markdown";
import { projectReview } from "./review-model";
import { lineLabel, summarizeThreads } from "./thread-summary";

const CONTEXT = 120;

export interface SidebarThread {
  threadId: string;
  itemId: string;
  lineLabel: string;
  resolved: boolean;
  orphaned: boolean;
  /** The note block the excerpt was cut from; absent when the text is gone. */
  source?: { blockId: string; revision: string; start: number };
  item: TranscriptItem;
  thread: TranscriptCommentThread;
}

/** Threads in document order, with unavailable text last. */
export function sidebarThreads(
  markdown: string,
  stored: readonly StoredComment[]
): SidebarThread[] {
  const projection = projectReview(markdown, stored);
  const reviewThreads = new Map(
    projection.threads.map((thread) => [thread.id, thread])
  );
  const blocks = new Map(projection.blocks.map((block) => [block.id, block]));
  const result: SidebarThread[] = [];
  for (const summary of summarizeThreads(markdown, stored)) {
    const review = reviewThreads.get(summary.threadId);
    if (!review) continue;
    const anchor = review.thread.anchor;
    const source = review.orphaned ? undefined : blocks.get(anchor.blockId);
    const excerpt = source
      ? windowAround(source.text, anchor.from, anchor.to)
      : { text: anchor.quote, from: 0, to: anchor.quote.length, start: 0 };
    const blockId = `s-${summary.threadId}`;
    const revision = blockRevision(excerpt.text);
    const itemId = `i-${blockId}`;
    result.push({
      threadId: summary.threadId,
      itemId,
      lineLabel: lineLabel(summary),
      resolved: summary.resolved,
      orphaned: summary.orphaned,
      ...(source
        ? {
            source: {
              blockId: source.id,
              revision: source.revision,
              start: excerpt.start,
            },
          }
        : {}),
      item: {
        id: itemId,
        kind: "message",
        label: "",
        blocks: [
          {
            id: blockId,
            revision,
            kind: "markdown",
            label: summary.startLine
              ? `${lineLabel(summary).toLowerCase()}`
              : "removed text",
            text: excerpt.text,
            commentable: Boolean(source),
          },
        ],
      },
      thread: {
        ...review.thread,
        anchor: {
          blockId,
          revision,
          from: excerpt.from,
          to: excerpt.to,
          quote: excerpt.text.slice(excerpt.from, excerpt.to),
        },
      },
    });
  }
  return result;
}

function windowAround(
  text: string,
  from: number,
  to: number
): { text: string; from: number; to: number; start: number } {
  const lineStart = text.lastIndexOf("\n", from - 1) + 1;
  const nextBreak = text.indexOf("\n", to);
  const lineEnd = nextBreak === -1 ? text.length : nextBreak;
  const start = Math.max(lineStart, from - CONTEXT);
  const end = Math.min(lineEnd, to + CONTEXT);
  return {
    text: text.slice(start, end),
    from: from - start,
    to: to - start,
    start,
  };
}
