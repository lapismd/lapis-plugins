/** Pure bridge between stored comments and the design-core transcript model. */
import type {
  TranscriptAuthor,
  TranscriptCommentThread,
  TranscriptItem,
  TranscriptSubmission,
} from "@lapismd/design-core/chat";
import { anchorFor, reanchor, type StoredAnchor } from "./anchor";
import type { StoredComment } from "./comment-store";
import { projectMarkdown, type MarkdownBlock } from "./project-markdown";

export const reviewReader: TranscriptAuthor = {
  id: "local-user",
  name: "You",
  initials: "YO",
  shape: "circle",
  background: "#be185d",
};

export type ThreadFilter = "open" | "resolved" | "orphaned" | "all";

export interface ReviewThread {
  id: string;
  thread: TranscriptCommentThread;
  resolved: boolean;
  orphaned: boolean;
  quote: string;
}

export interface ReviewProjection {
  blocks: MarkdownBlock[];
  items: TranscriptItem[];
  threads: ReviewThread[];
  /** Comments with their re-anchored positions. */
  comments: StoredComment[];
  /** True when re-anchoring changed any stored comment. */
  changed: boolean;
  signature: string;
}

export function projectReview(
  markdown: string,
  stored: readonly StoredComment[]
): ReviewProjection {
  const { blocks } = projectMarkdown(markdown);
  const items = blocks.map(
    (block): TranscriptItem => ({
      id: `i-${block.id}`,
      kind: "message",
      label: "",
      blocks: [
        {
          id: block.id,
          revision: block.revision,
          kind: "markdown",
          label: blockLabel(block),
          text: block.text,
          commentable: true,
        },
      ],
    })
  );
  const reanchored = reanchorComments(stored, blocks);
  const threads = threadsOf(reanchored.comments);
  return {
    blocks,
    items,
    threads,
    comments: reanchored.comments,
    changed: reanchored.changed,
    signature: signatureOf(reanchored.comments),
  };
}

/** Accessible name for a block, e.g. "paragraph in Scope". */
export function blockLabel(block: MarkdownBlock): string {
  const kind = block.kind === "code" ? "code block" : block.kind;
  const section = block.headingPath[block.headingPath.length - 1];
  return section && block.kind !== "heading" ? `${kind} in ${section}` : kind;
}

function rootOf(comments: readonly StoredComment[]): StoredComment {
  return comments.find((comment) => !comment.parentId) ?? comments[0]!;
}

function groupByThread(
  comments: readonly StoredComment[]
): Map<string, StoredComment[]> {
  const groups = new Map<string, StoredComment[]>();
  for (const comment of comments) {
    const group = groups.get(comment.threadId);
    if (group) group.push(comment);
    else groups.set(comment.threadId, [comment]);
  }
  return groups;
}

export function reanchorComments(
  stored: readonly StoredComment[],
  blocks: readonly MarkdownBlock[]
): { comments: StoredComment[]; changed: boolean } {
  let changed = false;
  const next = new Map<string, StoredComment>();
  for (const group of groupByThread(stored).values()) {
    const root = rootOf(group);
    const result = reanchor(storedAnchor(root), blocks);
    const orphaned = result.status === "orphaned";
    for (const comment of group) {
      const updated: StoredComment = { ...comment };
      if (orphaned) updated.orphaned = true;
      else delete updated.orphaned;
      if (!orphaned && result.status === "moved") {
        Object.assign(updated, anchorFields(result.anchor));
      }
      if (JSON.stringify(updated) !== JSON.stringify(comment)) changed = true;
      next.set(comment.id, updated);
    }
  }
  return { comments: stored.map((comment) => next.get(comment.id)!), changed };
}

function storedAnchor(comment: StoredComment): StoredAnchor {
  return {
    blockId: comment.blockId,
    revision: comment.revision,
    from: comment.from,
    to: comment.to,
    quote: comment.quote,
    prefix: comment.prefix,
    suffix: comment.suffix,
    headingPath: comment.headingPath,
  };
}

function anchorFields(anchor: StoredAnchor) {
  return {
    blockId: anchor.blockId,
    revision: anchor.revision,
    from: anchor.from,
    to: anchor.to,
    quote: anchor.quote,
    prefix: anchor.prefix,
    suffix: anchor.suffix,
    headingPath: anchor.headingPath,
  };
}

export function authorFor(comment: StoredComment): TranscriptAuthor {
  if (comment.authorId === reviewReader.id) return reviewReader;
  const parts = comment.authorName.trim().split(/\s+/).filter(Boolean);
  const initials =
    parts.length > 1
      ? `${parts[0]![0]}${parts[1]![0]}`.toUpperCase()
      : (parts[0] ?? "?").slice(0, 2).toUpperCase();
  return {
    id: comment.authorId,
    name: comment.authorName,
    initials,
    shape: "circle",
    background: "#64748b",
  };
}

function threadsOf(comments: readonly StoredComment[]): ReviewThread[] {
  const threads: ReviewThread[] = [];
  for (const [id, group] of groupByThread(comments)) {
    const root = rootOf(group);
    threads.push({
      id,
      quote: root.quote,
      resolved: group.every((comment) => comment.resolved === true),
      orphaned: root.orphaned === true,
      thread: {
        id,
        label: root.authorName,
        anchor: {
          blockId: root.blockId,
          revision: root.revision,
          from: root.from,
          to: root.to,
          quote: root.quote,
        },
        comments: group.map((comment) => ({
          id: comment.id,
          author: authorFor(comment),
          text: comment.text,
          status: "sent" as const,
          version: comment.version,
          createdAt: comment.createdAt,
          ...(comment.replyTo ? { replyTo: comment.replyTo } : {}),
        })),
      },
    });
  }
  return threads;
}

export function filterThreads(
  threads: readonly ReviewThread[],
  filter: ThreadFilter
): ReviewThread[] {
  return threads.filter((thread) => {
    if (filter === "all") return true;
    if (filter === "orphaned") return thread.orphaned;
    if (thread.orphaned) return false;
    return filter === "resolved" ? thread.resolved : !thread.resolved;
  });
}

/** Apply a design-core submission to the stored comments. */
export function applySubmission(
  existing: readonly StoredComment[],
  snapshot: TranscriptSubmission,
  blocks: readonly MarkdownBlock[],
  now: number = Date.now()
): { comments: StoredComment[]; versions: Record<string, string> } {
  let next = [...existing];
  const versions: Record<string, string> = {};
  for (const submitted of snapshot.comments) {
    const previous = submitted.editOf
      ? next.find((item) => item.id === submitted.editOf!.commentId)
      : undefined;
    if (previous) next = next.filter((item) => item.id !== previous.id);
    const siblings = next.filter(
      (item) => item.threadId === submitted.threadId
    );
    const root = siblings.find((item) => !item.parentId) ?? previous;
    const block = blocks.find((item) => item.id === submitted.anchor.blockId);
    const anchor = block
      ? {
          ...anchorFor(block, submitted.anchor.from, submitted.anchor.to),
          quote: submitted.anchor.quote,
        }
      : null;
    const saved: StoredComment = {
      id: submitted.commentId,
      threadId: submitted.threadId,
      blockId: submitted.anchor.blockId,
      revision: submitted.anchor.revision,
      from: submitted.anchor.from,
      to: submitted.anchor.to,
      quote: submitted.anchor.quote,
      prefix: anchor?.prefix ?? "",
      suffix: anchor?.suffix ?? "",
      headingPath: anchor?.headingPath ?? [],
      text: submitted.text,
      authorId: submitted.author.id,
      authorName: submitted.author.name,
      createdAt: previous?.createdAt ?? now,
      version: previous ? bump(previous.version) : "1",
    };
    if (previous?.parentId) saved.parentId = previous.parentId;
    else if (root && root.id !== saved.id) saved.parentId = root.id;
    if (previous) saved.updatedAt = now;
    if (previous?.replyTo) saved.replyTo = previous.replyTo;
    if (root?.resolved) delete saved.resolved;
    // A reply reopens a resolved thread.
    if (siblings.some((item) => item.resolved)) {
      next = next.map((item) => {
        if (item.threadId !== submitted.threadId) return item;
        const { resolved: _r, resolvedBy: _b, ...rest } = item;
        return rest;
      });
    }
    next.push(saved);
    versions[submitted.commentId] = saved.version;
  }
  return { comments: next, versions };
}

function bump(version: string): string {
  const value = Number(version);
  return Number.isInteger(value) && value > 0 ? String(value + 1) : "2";
}

function signatureOf(comments: readonly StoredComment[]): string {
  return JSON.stringify(
    comments.map((comment) => [
      comment.id,
      comment.threadId,
      comment.blockId,
      comment.revision,
      comment.from,
      comment.to,
      comment.text,
      comment.version,
      comment.resolved === true,
      comment.orphaned === true,
    ])
  );
}
