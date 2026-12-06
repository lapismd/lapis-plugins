/** Pure re-anchoring of stored comment anchors against a fresh projection. */
import type { MarkdownBlock } from "./project-markdown";

export interface StoredAnchor {
  blockId: string;
  revision: string;
  /** Offsets within the block text. */
  from: number;
  to: number;
  quote: string;
  prefix: string;
  suffix: string;
  headingPath: string[];
}

export type AnchorStatus = "exact" | "moved" | "orphaned";

export interface AnchorResult {
  status: AnchorStatus;
  anchor: StoredAnchor;
}

const CONTEXT = 32;

export function contextFor(
  text: string,
  from: number,
  to: number
): { prefix: string; suffix: string } {
  return {
    prefix: text.slice(Math.max(0, from - CONTEXT), from),
    suffix: text.slice(to, to + CONTEXT),
  };
}

export function anchorFor(
  block: MarkdownBlock,
  from: number,
  to: number
): StoredAnchor {
  return {
    blockId: block.id,
    revision: block.revision,
    from,
    to,
    quote: block.text.slice(from, to),
    ...contextFor(block.text, from, to),
    headingPath: [...block.headingPath],
  };
}

export function reanchor(
  anchor: StoredAnchor,
  blocks: readonly MarkdownBlock[]
): AnchorResult {
  const same = blocks.find((block) => block.id === anchor.blockId);
  if (same && same.revision === anchor.revision) {
    return { status: "exact", anchor };
  }
  if (anchor.quote.length === 0) {
    if (same) return moved(anchor, same, 0, 0);
    return { status: "orphaned", anchor };
  }
  if (same) {
    const hit = nearest(findAll(same.text, anchor.quote), anchor.from);
    if (hit) return moved(anchor, same, hit.from, hit.to);
  }
  let best: {
    score: number;
    block: MarkdownBlock;
    from: number;
    to: number;
  } | null = null;
  for (const block of blocks) {
    for (const hit of findAll(block.text, anchor.quote)) {
      const score = scoreHit(anchor, block, hit.from, hit.to);
      if (!best || score > best.score) best = { score, block, ...hit };
    }
  }
  if (best) return moved(anchor, best.block, best.from, best.to);
  return { status: "orphaned", anchor };
}

function moved(
  anchor: StoredAnchor,
  block: MarkdownBlock,
  from: number,
  to: number
): AnchorResult {
  const next: StoredAnchor = {
    ...anchor,
    blockId: block.id,
    revision: block.revision,
    from,
    to,
    quote: block.text.slice(from, to),
    ...contextFor(block.text, from, to),
    headingPath: [...block.headingPath],
  };
  const unchanged =
    next.blockId === anchor.blockId &&
    next.revision === anchor.revision &&
    next.from === anchor.from &&
    next.to === anchor.to;
  return { status: unchanged ? "exact" : "moved", anchor: next };
}

interface Hit {
  from: number;
  to: number;
}

/** Exact occurrences first; otherwise whitespace-insensitive occurrences. */
export function findAll(text: string, quote: string): Hit[] {
  const hits: Hit[] = [];
  let at = text.indexOf(quote);
  while (at !== -1) {
    hits.push({ from: at, to: at + quote.length });
    at = text.indexOf(quote, at + 1);
  }
  if (hits.length > 0) return hits;
  const words = quote.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return hits;
  const pattern = new RegExp(words.map(escapeRegExp).join("\\s+"), "g");
  for (const match of text.matchAll(pattern)) {
    hits.push({ from: match.index, to: match.index + match[0].length });
  }
  return hits;
}

function nearest(hits: readonly Hit[], from: number): Hit | null {
  let best: Hit | null = null;
  for (const hit of hits) {
    if (!best || Math.abs(hit.from - from) < Math.abs(best.from - from)) {
      best = hit;
    }
  }
  return best;
}

function scoreHit(
  anchor: StoredAnchor,
  block: MarkdownBlock,
  from: number,
  to: number
): number {
  const before = block.text.slice(Math.max(0, from - CONTEXT), from);
  const after = block.text.slice(to, to + CONTEXT);
  let score =
    commonSuffix(before, anchor.prefix) + commonPrefix(after, anchor.suffix);
  if (sameHeading(block.headingPath, anchor.headingPath)) score += CONTEXT;
  if (block.id === anchor.blockId) score += CONTEXT;
  return score;
}

function sameHeading(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((entry, index) => entry === b[index]);
}

function commonPrefix(a: string, b: string): number {
  let index = 0;
  while (index < a.length && index < b.length && a[index] === b[index]) {
    index += 1;
  }
  return index;
}

function commonSuffix(a: string, b: string): number {
  let index = 0;
  while (
    index < a.length &&
    index < b.length &&
    a[a.length - 1 - index] === b[b.length - 1 - index]
  ) {
    index += 1;
  }
  return index;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
