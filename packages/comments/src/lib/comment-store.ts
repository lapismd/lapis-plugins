/** Sidecar JSON storage for note comments, kept outside the note body. */

export const COMMENTS_DIRECTORY = ".lapis/comments";
export const COMMENT_FILE_VERSION = 1;

export interface StoredComment {
  id: string;
  threadId: string;
  parentId?: string;
  replyTo?: string;
  blockId: string;
  revision: string;
  from: number;
  to: number;
  quote: string;
  prefix: string;
  suffix: string;
  headingPath: string[];
  text: string;
  authorId: string;
  authorName: string;
  createdAt?: number;
  updatedAt?: number;
  version: string;
  resolved?: boolean;
  resolvedBy?: string;
  orphaned?: boolean;
}

export interface CommentFile {
  version: typeof COMMENT_FILE_VERSION;
  path: string;
  comments: StoredComment[];
}

/** The slice of the vault adapter the store needs. */
export interface CommentFileSystem {
  exists(path: string): Promise<boolean>;
  read(path: string): Promise<string>;
  write(path: string, data: string): Promise<void>;
  mkdir(path: string): Promise<void>;
  rename(from: string, to: string): Promise<void>;
  remove(path: string): Promise<void>;
}

export async function commentFilePath(notePath: string): Promise<string> {
  const bytes = new TextEncoder().encode(notePath);
  const digest = await crypto.subtle.digest("SHA-1", bytes);
  const hex = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
  return `${COMMENTS_DIRECTORY}/${hex}.json`;
}

export function parseCommentFile(raw: string): CommentFile | null {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (record.version !== COMMENT_FILE_VERSION) return null;
  if (typeof record.path !== "string" || !record.path) return null;
  return {
    version: COMMENT_FILE_VERSION,
    path: record.path,
    comments: commentsFromValue(record.comments),
  };
}

export function serializeCommentFile(file: CommentFile): string {
  return `${JSON.stringify(file, null, 2)}\n`;
}

export function commentsFromValue(value: unknown): StoredComment[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.flatMap((entry) => {
    const comment = storedComment(entry);
    if (!comment || seen.has(comment.id)) return [];
    seen.add(comment.id);
    return [comment];
  });
}

function storedComment(value: unknown): StoredComment | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  const id = text(record.id);
  const threadId = text(record.threadId);
  const blockId = text(record.blockId);
  const revision = text(record.revision);
  const authorId = text(record.authorId);
  const authorName = text(record.authorName);
  const version = versionText(record.version);
  const quote = string(record.quote);
  const body = string(record.text);
  const from = whole(record.from);
  const to = whole(record.to);
  if (
    !id ||
    !threadId ||
    !blockId ||
    !revision ||
    !authorId ||
    !authorName ||
    !version ||
    quote === null ||
    body === null ||
    from === null ||
    to === null ||
    from < 0 ||
    to < from
  ) {
    return null;
  }
  const comment: StoredComment = {
    id,
    threadId,
    blockId,
    revision,
    from,
    to,
    quote,
    prefix: string(record.prefix) ?? "",
    suffix: string(record.suffix) ?? "",
    headingPath: Array.isArray(record.headingPath)
      ? record.headingPath.filter(
          (entry): entry is string => typeof entry === "string"
        )
      : [],
    text: body,
    authorId,
    authorName,
    version,
  };
  const parentId = text(record.parentId);
  if (parentId) comment.parentId = parentId;
  const replyTo = text(record.replyTo);
  if (replyTo) comment.replyTo = replyTo;
  const createdAt = whole(record.createdAt);
  if (createdAt !== null) comment.createdAt = createdAt;
  const updatedAt = whole(record.updatedAt);
  if (updatedAt !== null) comment.updatedAt = updatedAt;
  if (record.resolved === true) comment.resolved = true;
  const resolvedBy = text(record.resolvedBy);
  if (resolvedBy) comment.resolvedBy = resolvedBy;
  if (record.orphaned === true) comment.orphaned = true;
  return comment;
}

/** Insert or replace a comment, bumping its version and updatedAt. */
export function upsertComment(
  existing: readonly StoredComment[],
  comment: StoredComment,
  now: number = Date.now()
): StoredComment[] {
  const index = existing.findIndex((item) => item.id === comment.id);
  if (index === -1) {
    return [...existing, { ...comment, createdAt: comment.createdAt ?? now }];
  }
  const previous = existing[index]!;
  const next = [...existing];
  next[index] = {
    ...comment,
    createdAt: previous.createdAt ?? comment.createdAt,
    updatedAt: now,
    version: nextVersion(previous.version),
  };
  return next;
}

/** Remove a comment; removing a thread's first comment removes the thread. */
export function removeComment(
  existing: readonly StoredComment[],
  id: string
): StoredComment[] {
  const target = existing.find((comment) => comment.id === id);
  if (!target) return [...existing];
  const isRoot = !target.parentId;
  return existing.filter((comment) =>
    isRoot ? comment.threadId !== target.threadId : comment.id !== id
  );
}

export function setThreadResolved(
  existing: readonly StoredComment[],
  threadId: string,
  resolved: boolean,
  resolvedBy?: string
): StoredComment[] {
  return existing.map((comment) => {
    if (comment.threadId !== threadId) return comment;
    const { resolved: _r, resolvedBy: _b, ...rest } = comment;
    return resolved
      ? { ...rest, resolved: true, ...(resolvedBy ? { resolvedBy } : {}) }
      : rest;
  });
}

export type CommentEventType = "add" | "edit" | "resolve" | "delete";

/** One change to a stored comment, emitted after it was persisted. */
export interface CommentEvent {
  type: CommentEventType;
  notePath: string;
  threadId: string;
  commentId: string;
  authorId: string;
  /** The comment after the change, or as it was before a delete. */
  comment: StoredComment;
}

/**
 * Derive events from two states of one note's comments. A comment that is
 * only re-versioned, or reopened, produces no event.
 */
export function diffCommentEvents(
  notePath: string,
  before: readonly StoredComment[],
  after: readonly StoredComment[]
): CommentEvent[] {
  const events: CommentEvent[] = [];
  const event = (
    type: CommentEventType,
    comment: StoredComment
  ): CommentEvent => ({
    type,
    notePath,
    threadId: comment.threadId,
    commentId: comment.id,
    authorId: comment.authorId,
    comment,
  });
  const previous = new Map(before.map((comment) => [comment.id, comment]));
  const present = new Set(after.map((comment) => comment.id));
  for (const comment of after) {
    const old = previous.get(comment.id);
    if (!old) {
      events.push(event("add", comment));
      continue;
    }
    if (old.text !== comment.text) events.push(event("edit", comment));
    if (!old.resolved && comment.resolved) {
      events.push(event("resolve", comment));
    }
  }
  for (const comment of before) {
    if (!present.has(comment.id)) events.push(event("delete", comment));
  }
  return events;
}

export class CommentStore {
  private readonly queues = new Map<string, Promise<unknown>>();
  private readonly listeners = new Set<(notePath: string) => void>();
  private readonly eventListeners = new Set<(event: CommentEvent) => void>();

  constructor(private readonly fs: CommentFileSystem) {}

  /** Called with the note path after its comments were written or removed. */
  subscribe(listener: (notePath: string) => void): () => void {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  }

  /** Called once per comment change after the sidecar was written. */
  subscribeEvents(listener: (event: CommentEvent) => void): () => void {
    this.eventListeners.add(listener);
    return () => void this.eventListeners.delete(listener);
  }

  private emit(events: readonly CommentEvent[]): void {
    for (const event of events) {
      for (const listener of [...this.eventListeners]) {
        try {
          listener(event);
        } catch {
          // A faulty listener must not break persistence.
        }
      }
    }
  }

  private notify(notePath: string): void {
    for (const listener of [...this.listeners]) {
      try {
        listener(notePath);
      } catch {
        // A faulty listener must not break persistence.
      }
    }
  }

  async load(notePath: string): Promise<StoredComment[]> {
    return this.enqueue(notePath, async () => {
      const file = await this.read(await commentFilePath(notePath));
      return file?.comments ?? [];
    });
  }

  async save(
    notePath: string,
    comments: readonly StoredComment[]
  ): Promise<void> {
    const events = await this.enqueue(notePath, async () => {
      const target = await commentFilePath(notePath);
      const before = (await this.read(target))?.comments ?? [];
      if (comments.length === 0) {
        if (await this.fs.exists(target)) await this.fs.remove(target);
      } else {
        await this.write(target, {
          version: COMMENT_FILE_VERSION,
          path: notePath,
          comments: [...comments],
        });
      }
      return diffCommentEvents(notePath, before, comments);
    });
    this.notify(notePath);
    this.emit(events);
  }

  /** Read-modify-write under the per-note queue. */
  async update(
    notePath: string,
    change: (comments: StoredComment[]) => StoredComment[]
  ): Promise<StoredComment[]> {
    return this.enqueue(notePath, async () => {
      const target = await commentFilePath(notePath);
      const before = (await this.read(target))?.comments ?? [];
      const next = change(before);
      if (next.length === 0) {
        if (await this.fs.exists(target)) await this.fs.remove(target);
      } else {
        await this.write(target, {
          version: COMMENT_FILE_VERSION,
          path: notePath,
          comments: next,
        });
      }
      return { next, events: diffCommentEvents(notePath, before, next) };
    }).then(({ next, events }) => {
      this.notify(notePath);
      this.emit(events);
      return next;
    });
  }

  async rename(oldPath: string, newPath: string): Promise<void> {
    if (oldPath === newPath) return;
    await this.enqueue(oldPath, async () => {
      const from = await commentFilePath(oldPath);
      const file = await this.read(from);
      if (!file) return;
      await this.enqueue(newPath, async () => {
        await this.write(await commentFilePath(newPath), {
          ...file,
          path: newPath,
        });
      });
      if (await this.fs.exists(from)) await this.fs.remove(from);
    });
    this.notify(oldPath);
    this.notify(newPath);
  }

  async remove(notePath: string): Promise<void> {
    const events = await this.enqueue(notePath, async () => {
      const target = await commentFilePath(notePath);
      const before = (await this.read(target))?.comments ?? [];
      if (await this.fs.exists(target)) await this.fs.remove(target);
      return diffCommentEvents(notePath, before, []);
    });
    this.notify(notePath);
    this.emit(events);
  }

  private async read(target: string): Promise<CommentFile | null> {
    if (!(await this.fs.exists(target))) return null;
    try {
      return parseCommentFile(await this.fs.read(target));
    } catch {
      return null;
    }
  }

  /** Write a temporary file, then replace the target. */
  private async write(target: string, file: CommentFile): Promise<void> {
    await this.fs.mkdir(COMMENTS_DIRECTORY);
    const temporary = `${target}.tmp`;
    await this.fs.write(temporary, serializeCommentFile(file));
    if (await this.fs.exists(target)) await this.fs.remove(target);
    await this.fs.rename(temporary, target);
  }

  private enqueue<T>(key: string, task: () => Promise<T>): Promise<T> {
    const previous = this.queues.get(key) ?? Promise.resolve();
    const run = previous.then(task, task);
    const tail = run.catch(() => undefined);
    this.queues.set(key, tail);
    void tail.then(() => {
      if (this.queues.get(key) === tail) this.queues.delete(key);
    });
    return run;
  }
}

function nextVersion(version: string): string {
  const value = Number(version);
  return Number.isInteger(value) && value > 0 ? String(value + 1) : "2";
}

function string(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value : null;
}

function versionText(value: unknown): string | null {
  if (typeof value === "number" && Number.isInteger(value) && value > 0) {
    return String(value);
  }
  return text(value);
}

function whole(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) ? value : null;
}
