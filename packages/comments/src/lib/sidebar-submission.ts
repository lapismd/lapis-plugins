import type { TranscriptSubmission } from "@lapismd/design-core/chat";
import type { StoredComment } from "./comment-store";
import type { SidebarThread } from "./sidebar-threads";

/**
 * The sidebar shows excerpts under synthetic block ids. Map a submission made
 * there back onto the note: a reply or edit takes its thread's stored anchor,
 * and a new thread's selection is shifted from the excerpt into its block.
 */
export function remapSidebarSubmission(
  snapshot: TranscriptSubmission,
  entries: readonly SidebarThread[],
  stored: readonly StoredComment[]
): TranscriptSubmission {
  const byBlock = new Map(
    entries.map((entry) => [entry.item.blocks[0]!.id, entry])
  );
  return {
    ...snapshot,
    comments: snapshot.comments.map((submitted) => {
      const root = stored.find(
        (comment) =>
          comment.threadId === submitted.threadId && !comment.parentId
      );
      if (root) {
        return {
          ...submitted,
          anchor: {
            ...submitted.anchor,
            blockId: root.blockId,
            revision: root.revision,
            from: root.from,
            to: root.to,
            quote: root.quote,
          },
        };
      }
      const entry = byBlock.get(submitted.anchor.blockId);
      if (!entry?.source) return submitted;
      return {
        ...submitted,
        anchor: {
          ...submitted.anchor,
          blockId: entry.source.blockId,
          revision: entry.source.revision,
          from: submitted.anchor.from + entry.source.start,
          to: submitted.anchor.to + entry.source.start,
        },
      };
    }),
  };
}
