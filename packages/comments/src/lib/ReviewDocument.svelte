<script lang="ts">
  import { onMount, tick } from "svelte";
  import type { App, TAbstractFile, WorkspaceLeaf } from "@lapis-notes/api";
  import { createLapisMiraFileAdapter } from "@lapis-notes/markdown";
  import {
    type MessageAction,
    type TranscriptBlock,
    type TranscriptProps,
    type TranscriptSubmission,
    type TranscriptSubmissionResult,
  } from "@lapismd/design-core/chat";
  import FileCodeIcon from "@lucide/svelte/icons/file-code";
  import MessageSquareXIcon from "@lucide/svelte/icons/message-square-x";
  import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
  import ListIcon from "@lucide/svelte/icons/list";
  import MessageCircleIcon from "@lucide/svelte/icons/message-circle";
  import TriangleAlertIcon from "@lucide/svelte/icons/triangle-alert";
  import RotateCcwIcon from "@lucide/svelte/icons/rotate-ccw";
  import SearchIcon from "@lucide/svelte/icons/search";
  import SendIcon from "@lucide/svelte/icons/send-horizontal";
  import ReviewTranscript, { type CommentSend } from "./ReviewTranscript.svelte";
  import {
    CommentStore,
    setThreadResolved,
    type StoredComment,
  } from "./comment-store";
  import {
    applySubmission,
    filterThreads,
    projectReview,
    reviewReader,
    type ThreadFilter,
  } from "./review-model";
  import { showMarkdown } from "./switch-view";
  import { vaultCommentFileSystem } from "./vault-comment-fs";

  let {
    app,
    leaf = null,
    filePath,
    sourceMode = "source",
    label = "Review",
    store: providedStore,
    focusThreadId = undefined,
  }: {
    app: App;
    leaf?: WorkspaceLeaf | null;
    filePath: string;
    sourceMode?: string;
    label?: string;
    store?: CommentStore;
    /** Scroll this thread into view once the review has loaded. */
    focusThreadId?: string | undefined;
  } = $props();

  // svelte-ignore state_referenced_locally
  const store = providedStore ?? new CommentStore(vaultCommentFileSystem(app));
  const fileAdapter = $derived(createLapisMiraFileAdapter(app));

  let markdown = $state("");
  let stored = $state<StoredComment[]>([]);
  let loading = $state(true);
  let missing = $state(false);
  let filter = $state<ThreadFilter>("all");
  let searchOpen = $state(false);
  let openingSource = $state(false);
  let refreshGeneration = 0;
  let sendState = $state<CommentSend>({
    visible: false,
    enabled: false,
    send: () => undefined,
  });

  const projection = $derived(projectReview(markdown, stored));
  const visibleThreads = $derived(filterThreads(projection.threads, filter));
  const orphanedThreads = $derived(
    projection.threads.filter((thread) => thread.orphaned),
  );
  const counts = $derived({
    all: projection.threads.length,
    open: filterThreads(projection.threads, "open").length,
    resolved: filterThreads(projection.threads, "resolved").length,
    orphaned: orphanedThreads.length,
  });
  const renderedMarkdown = $derived<TranscriptProps["markdown"]>({
    sourcePath: filePath,
    fileAdapter,
  });

  async function refresh(): Promise<void> {
    const generation = ++refreshGeneration;
    const file = app.vault.getFileByPath(filePath);
    if (!file) {
      markdown = "";
      stored = [];
      missing = true;
      loading = false;
      return;
    }
    const [source, saved] = await Promise.all([
      app.vault.read(file),
      store.load(filePath),
    ]);
    if (generation !== refreshGeneration) return;
    const next = projectReview(source, saved);
    markdown = source;
    stored = next.comments;
    missing = false;
    loading = false;
    if (next.changed) {
      const anchors = new Map(next.comments.map((c) => [c.id, c]));
      await store.update(filePath, (current) =>
        current.map((comment) => anchors.get(comment.id) ?? comment),
      );
    }
  }

  async function mutate(
    change: (comments: StoredComment[]) => StoredComment[],
  ): Promise<void> {
    stored = await store.update(filePath, change);
  }

  async function persist(
    snapshot: TranscriptSubmission,
  ): Promise<TranscriptSubmissionResult> {
    if (!app.vault.getFileByPath(filePath)) {
      return { publication: "refused", error: "The note is no longer available." };
    }
    const versions: Record<string, string> = {};
    try {
      await mutate((current) => {
        const result = applySubmission(current, snapshot, projection.blocks);
        Object.assign(versions, result.versions);
        return result.comments;
      });
    } catch (error) {
      return {
        publication: "refused",
        error: error instanceof Error ? error.message : "Could not save comments.",
      };
    }
    return { publication: "published", commentVersions: versions };
  }

  function threadsForBlock(block: TranscriptBlock) {
    return projection.threads.filter(
      (thread) => thread.thread.anchor.blockId === block.id,
    );
  }

  function messageActions(
    _messageId: string,
    block: TranscriptBlock,
  ): readonly MessageAction[] {
    const threads = threadsForBlock(block);
    if (threads.length === 0) return [];
    const resolved = threads.every((thread) => thread.resolved);
    return [
      {
        id: resolved ? "reopen-comment-thread" : "resolve-comment-thread",
        label: resolved ? "Reopen thread" : "Resolve thread",
        icon: resolved ? reopenIcon : resolveIcon,
        onSelect: () => {
          void mutate((current) =>
            threads.reduce(
              (next, thread) =>
                setThreadResolved(next, thread.id, !resolved, reviewReader.id),
              current,
            ),
          );
        },
      },
      {
        id: "remove-comment-thread",
        label: threads.length === 1 ? "Remove comment" : "Remove comments",
        icon: removeIcon,
        destructive: true,
        onSelect: () => {
          void removeThreads(threads.map((thread) => thread.id));
        },
      },
    ];
  }

  async function removeThreads(threadIds: readonly string[]): Promise<void> {
    await mutate((current) =>
      current.filter((comment) => !threadIds.includes(comment.threadId)),
    );
  }

  const resolveFileLink = (
    _block: TranscriptBlock,
    destination: string,
  ): (() => void) | undefined => {
    if (!destination.trim()) return undefined;
    if (
      /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(destination) ||
      destination.startsWith("mailto:")
    ) {
      return undefined;
    }
    return () => {
      const path = destination.split("#")[0] ?? destination;
      void Promise.resolve(
        fileAdapter.resolveLink({ href: destination, path, sourcePath: filePath }),
      ).then((file) => {
        if (file) void fileAdapter.openFile?.(file);
      });
    };
  };

  async function openSource(): Promise<void> {
    if (!leaf || openingSource) return;
    openingSource = true;
    try {
      await showMarkdown(app, leaf, filePath, sourceMode);
    } finally {
      openingSource = false;
    }
  }

  const filters = [
    { id: "all", label: "All", icon: ListIcon },
    { id: "open", label: "Open", icon: MessageCircleIcon },
    { id: "resolved", label: "Resolved", icon: CircleCheckIcon },
    { id: "orphaned", label: "Orphaned", icon: TriangleAlertIcon },
  ] as const satisfies ReadonlyArray<{
    id: ThreadFilter;
    label: string;
    icon: unknown;
  }>;

  let root = $state<HTMLDivElement>();
  let focusedThread: string | undefined;

  $effect(() => {
    const target = focusThreadId;
    if (!target || loading || missing || !root) return;
    if (focusedThread === target) return;
    if (!projection.threads.some((thread) => thread.id === target)) return;
    focusedThread = target;
    if (filter !== "all") filter = "all";
    void tick().then(() => {
      const reveal = () => {
        const node = root?.querySelector<HTMLElement>(
          `[data-thread-id="${CSS.escape(target)}"]`,
        );
        node?.scrollIntoView({ block: "center" });
        node?.setAttribute("data-focused", "true");
      };
      reveal();
      // The transcript keeps settling to the end and rebuilds comment widgets
      // while blocks render, so hold the position until the layout is stable
      // or the reader scrolls.
      let held = true;
      const release = () => {
        held = false;
      };
      root?.addEventListener("wheel", release, { once: true });
      root?.addEventListener("pointerdown", release, { once: true });
      let elapsed = 0;
      const timer = setInterval(() => {
        elapsed += 150;
        if (!held || elapsed > 4000 || focusedThread !== target || !root) {
          clearInterval(timer);
          return;
        }
        reveal();
      }, 150);
    });
  });

  onMount(() => {
    const onNote = (file: TAbstractFile) => {
      if (file.path === filePath) void refresh();
    };
    const modify = app.vault.on("modify", onNote);
    void refresh();
    return () => app.vault.offref(modify);
  });
</script>

{#snippet removeIcon()}<MessageSquareXIcon aria-hidden="true" />{/snippet}
{#snippet resolveIcon()}<CircleCheckIcon aria-hidden="true" />{/snippet}
{#snippet reopenIcon()}<RotateCcwIcon aria-hidden="true" />{/snippet}

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="comments-review"
  data-testid="comments-review"
  bind:this={root}
  onkeydown={(event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "f") {
      event.preventDefault();
      searchOpen = true;
    }
  }}
>
  <div class="comments-review-frame">
    {#if loading}
      <p class="comments-review-empty">Loading review…</p>
    {:else if missing}
      <p class="comments-review-empty">This note is no longer available.</p>
    {:else}
      {#key projection.signature + filter}
        <ReviewTranscript
          items={projection.items}
          threads={visibleThreads.map((t) => t.thread)}
          markdown={renderedMarkdown}
          {resolveFileLink}
          {label}
          onSend={persist}
          getMessageActions={messageActions}
          bind:commentSend={sendState}
          bind:searchOpen
        />
      {/key}
    {/if}
  </div>
  <div class="comments-review-status" data-testid="comments-review-status">
    <button
      type="button"
      class="comments-review-icon"
      aria-label="Find"
      aria-pressed={searchOpen}
      title="Find"
      onclick={() => (searchOpen = !searchOpen)}
    >
      <SearchIcon aria-hidden="true" />
    </button>
    <div class="comments-review-filters" role="group" aria-label="Thread filter">
      {#each filters as option (option.id)}
        {@const Icon = option.icon}
        <button
          type="button"
          aria-pressed={filter === option.id}
          aria-label={`${option.label}, ${counts[option.id]}`}
          title={`${option.label} (${counts[option.id]})`}
          onclick={() => (filter = option.id)}
        >
          <Icon class="comments-review-filter-icon" aria-hidden="true" />
          <span class="comments-review-filter-label">{option.label}</span>
          <span class="comments-review-count">{counts[option.id]}</span>
        </button>
      {/each}
    </div>
    <span class="comments-review-spacer"></span>
    {#if orphanedThreads.length > 0}
      <button
        type="button"
        class="comments-review-icon"
        aria-label="Remove orphaned comments"
        title="Remove orphaned comments"
        onclick={() =>
          void removeThreads(orphanedThreads.map((thread) => thread.id))}
      >
        <MessageSquareXIcon aria-hidden="true" />
      </button>
    {/if}
    <button
      type="button"
      class="comments-review-icon"
      aria-label="Source"
      title="Source"
      disabled={openingSource || !leaf}
      onclick={() => void openSource()}
    >
      <FileCodeIcon aria-hidden="true" />
    </button>
    {#if sendState.visible}
      <button
        type="button"
        class="comments-review-icon comments-review-send"
        aria-label="Send message"
        title="Send message (⌘ / Ctrl + Enter)"
        aria-keyshortcuts="Control+Enter Meta+Enter"
        disabled={!sendState.enabled}
        onclick={() => void sendState.send()}
      >
        <SendIcon aria-hidden="true" />
      </button>
    {/if}
  </div>
</div>

<style>
  .comments-review {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
    background: var(--background);
  }
  .comments-review-frame {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }
  .comments-review-frame :global([data-ui-component="transcript"]) {
    flex: 1;
    height: 100%;
    min-height: 0;
  }
  .comments-review :global(.ui-transcript-document) {
    padding-block-start: var(--ui-transcript-hover-clearance, 3rem);
    padding-inline: 1.25rem 2.25rem;
    padding-block-end: 1.25rem;
  }
  .comments-review-empty {
    margin: 0;
    padding: 1.25rem;
    color: var(--ui-workspace-muted-foreground, var(--muted-foreground));
  }
  .comments-review-status {
    container-type: inline-size;
    container-name: comments-status;
    box-sizing: border-box;
    display: flex;
    flex: 0 0 2rem;
    align-items: center;
    gap: 0.375rem;
    height: 2rem;
    padding-inline: 0.5rem;
    border-block-start: 1px solid var(--ui-workspace-border, var(--border));
    background: var(--background);
    color: var(--ui-workspace-muted-foreground, var(--muted-foreground));
    font-size: 0.75rem;
    user-select: none;
  }
  .comments-review-spacer {
    flex: 1 1 auto;
  }
  .comments-review-filters {
    display: flex;
    gap: 0.125rem;
  }
  .comments-review-filters button {
    border: 0;
    border-radius: var(--ui-workspace-radius-small, 0.25rem);
    padding: 0 0.375rem;
    background: transparent;
    color: inherit;
    font: inherit;
    line-height: 1.5rem;
  }
  .comments-review-filters button:hover,
  .comments-review-filters button[aria-pressed="true"] {
    color: var(--foreground);
    background: color-mix(in srgb, var(--foreground) 8%, transparent);
  }
  .comments-review-filters button {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
  }
  .comments-review-filters :global(.comments-review-filter-icon) {
    display: none;
    width: 0.875rem;
    height: 0.875rem;
    flex: none;
  }
  /* Narrow footer: keep each filter as its icon and count. */
  @container comments-status (max-width: 26rem) {
    .comments-review-filter-label {
      display: none;
    }
    .comments-review-filters :global(.comments-review-filter-icon) {
      display: block;
    }
  }
  .comments-review-count {
    margin-inline-start: 0.125rem;
    font-variant-numeric: tabular-nums;
  }
  .comments-review-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: 0;
    border-radius: var(--ui-workspace-radius-small, 0.25rem);
    padding: 0;
    background: transparent;
    color: inherit;
  }
  .comments-review-icon:hover:not(:disabled),
  .comments-review-icon[aria-pressed="true"] {
    color: var(--foreground);
    background: color-mix(in srgb, var(--foreground) 8%, transparent);
  }
  .comments-review-icon :global(svg) {
    width: 0.875rem;
    height: 0.875rem;
  }
  /* Ring inside the card: an outline on the area is clipped by the editor. */
  .comments-review
    :global(
      [data-thread-id][data-focused="true"] .ui-transcript-comment-surface
    ) {
    box-shadow: inset 0 0 0 2px var(--ring, var(--primary));
  }
  .comments-review-icon.comments-review-send {
    border-radius: 50%;
    background: var(--primary);
    color: var(--primary-foreground);
  }
  .comments-review-icon.comments-review-send:disabled {
    opacity: 0.45;
  }
</style>
