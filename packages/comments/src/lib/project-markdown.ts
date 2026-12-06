/** Pure projection of a Markdown note into top-level commentable blocks. */

export type MarkdownBlockKind =
  | "paragraph"
  | "heading"
  | "list"
  | "blockquote"
  | "code"
  | "table";

export interface MarkdownBlock {
  id: string;
  kind: MarkdownBlockKind;
  text: string;
  revision: string;
  /** Source range in the whole file (front matter included in offsets). */
  from: number;
  to: number;
  headingPath: string[];
}

export interface ProjectedMarkdown {
  blocks: MarkdownBlock[];
  /** Offset of the first body character, after front matter. */
  bodyOffset: number;
}

export function blockRevision(text: string): string {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `rev-${(hash >>> 0).toString(16)}`;
}

export function frontMatterLength(markdown: string): number {
  const match = /^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/.exec(
    markdown
  );
  return match ? match[0].length : 0;
}

const HEADING = /^ {0,3}(#{1,6})[ \t]+(.*?)(?:[ \t]+#+)?[ \t]*$/;
const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const LIST_ITEM = /^ {0,3}(?:[-*+]|\d{1,9}[.)])(?:[ \t]+|$)/;
const QUOTE = /^ {0,3}>/;
const TABLE_DELIMITER =
  /^ {0,3}\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/;

interface RawBlock {
  kind: MarkdownBlockKind;
  from: number;
  to: number;
}

export function projectMarkdown(markdown: string): ProjectedMarkdown {
  const bodyOffset = frontMatterLength(markdown);
  const lines = splitLines(markdown, bodyOffset);
  const raw: RawBlock[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index]!;
    if (isBlank(line.text)) {
      index += 1;
      continue;
    }
    const start = index;
    const fence = FENCE.exec(line.text);
    if (fence) {
      const marker = fence[1]!;
      index += 1;
      while (index < lines.length) {
        const closing = FENCE.exec(lines[index]!.text);
        index += 1;
        if (
          closing &&
          closing[1]![0] === marker[0] &&
          closing[1]!.length >= marker.length
        ) {
          break;
        }
      }
      raw.push(span("code", lines, start, index - 1));
    } else if (HEADING.test(line.text)) {
      index += 1;
      raw.push(span("heading", lines, start, start));
    } else if (QUOTE.test(line.text)) {
      index += 1;
      while (index < lines.length && !isBlank(lines[index]!.text)) {
        if (
          !QUOTE.test(lines[index]!.text) &&
          startsBlock(lines[index]!.text)
        ) {
          break;
        }
        index += 1;
      }
      raw.push(span("blockquote", lines, start, index - 1));
    } else if (LIST_ITEM.test(line.text)) {
      index += 1;
      while (index < lines.length) {
        const next = lines[index]!.text;
        if (isBlank(next)) {
          const after = lines[index + 1]?.text;
          if (
            after !== undefined &&
            !isBlank(after) &&
            (LIST_ITEM.test(after) || /^(?: {2,}|\t)/.test(after))
          ) {
            index += 1;
            continue;
          }
          break;
        }
        if (
          !LIST_ITEM.test(next) &&
          !/^(?: {2,}|\t)/.test(next) &&
          startsBlock(next)
        ) {
          break;
        }
        index += 1;
      }
      raw.push(span("list", lines, start, index - 1));
    } else if (
      line.text.includes("|") &&
      lines[index + 1] &&
      TABLE_DELIMITER.test(lines[index + 1]!.text) &&
      lines[index + 1]!.text.includes("-")
    ) {
      index += 2;
      while (
        index < lines.length &&
        !isBlank(lines[index]!.text) &&
        lines[index]!.text.includes("|")
      ) {
        index += 1;
      }
      raw.push(span("table", lines, start, index - 1));
    } else {
      index += 1;
      while (
        index < lines.length &&
        !isBlank(lines[index]!.text) &&
        !startsBlock(lines[index]!.text)
      ) {
        index += 1;
      }
      raw.push(span("paragraph", lines, start, index - 1));
    }
  }
  return { blocks: name(markdown, raw), bodyOffset };
}

function name(markdown: string, raw: readonly RawBlock[]): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  const seen = new Map<string, number>();
  const ordinals = new Map<string, number>();
  const path: Array<{ level: number; title: string }> = [];
  for (const block of raw) {
    const text = markdown.slice(block.from, block.to);
    if (block.kind === "heading") {
      const match = HEADING.exec(text)!;
      const level = match[1]!.length;
      while (path.length > 0 && path[path.length - 1]!.level >= level) {
        path.pop();
      }
      path.push({ level, title: match[2]!.trim() });
    }
    const headingPath = path.map((entry) => entry.title);
    const section = slug(headingPath.join("/")) || "doc";
    const ordinal = (ordinals.get(section) ?? 0) + 1;
    ordinals.set(section, ordinal);
    const base = `b-${section}-${ordinal}`;
    const occurrence = (seen.get(base) ?? 0) + 1;
    seen.set(base, occurrence);
    blocks.push({
      id: occurrence === 1 ? base : `${base}-${occurrence}`,
      kind: block.kind,
      text,
      revision: blockRevision(text),
      from: block.from,
      to: block.to,
      headingPath,
    });
  }
  return disambiguate(blocks);
}

/** Two sections can slug identically; keep every id unique. */
function disambiguate(blocks: MarkdownBlock[]): MarkdownBlock[] {
  const used = new Set<string>();
  for (const block of blocks) {
    let id = block.id;
    let suffix = 2;
    while (used.has(id)) {
      id = `${block.id}-s${suffix}`;
      suffix += 1;
    }
    block.id = id;
    used.add(id);
  }
  return blocks;
}

function startsBlock(text: string): boolean {
  return HEADING.test(text) || FENCE.test(text);
}

function isBlank(text: string): boolean {
  return text.trim().length === 0;
}

interface Line {
  text: string;
  from: number;
  to: number;
}

function splitLines(markdown: string, offset: number): Line[] {
  const lines: Line[] = [];
  let cursor = offset;
  while (cursor < markdown.length) {
    let end = markdown.indexOf("\n", cursor);
    const next = end === -1 ? markdown.length : end + 1;
    if (end === -1) end = markdown.length;
    const contentEnd = markdown[end - 1] === "\r" ? end - 1 : end;
    lines.push({
      text: markdown.slice(cursor, contentEnd),
      from: cursor,
      to: contentEnd,
    });
    cursor = next;
  }
  return lines;
}

function span(
  kind: MarkdownBlockKind,
  lines: readonly Line[],
  first: number,
  last: number
): RawBlock {
  return { kind, from: lines[first]!.from, to: lines[last]!.to };
}

function slug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9/]+/g, "-")
    .replace(/\/+/g, "~")
    .replace(/^-+|-+$/g, "");
}
