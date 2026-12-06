<script lang="ts">
  import type { Snippet } from "svelte";
  import {
    CommentQueue,
    Transcript,
    TranscriptController,
    type MessageAction,
    type TranscriptBlock,
    type TranscriptCommentThread,
    type TranscriptItem,
    type TranscriptProps,
    type TranscriptSubmission,
    type TranscriptSubmissionResult,
  } from "@lapismd/design-core/chat";
  import { onDestroy, tick, untrack } from "svelte";
  import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
  import ChevronUpIcon from "@lucide/svelte/icons/chevron-up";
  import XIcon from "@lucide/svelte/icons/x";
  import { findRanges } from "./find-matches";
  import { reviewReader } from "./review-model";

  export type CommentSend = {
    visible: boolean;
    enabled: boolean;
    send: () => Promise<boolean> | false | undefined;
  };

  const idleCommentSend: CommentSend = {
    visible: false,
    enabled: false,
    send: () => undefined,
  };

  let {
    items,
    threads,
    onSend,
    getMessageActions,
    markdown,
    resolveFileLink,
    label = "Review",
    readonly = false,
    scrollButton = true,
    logLabel = "Note blocks",
    metadataSupplement = undefined,
    commentSend = $bindable(idleCommentSend),
    searchOpen = $bindable(false),
  }: {
    items: readonly TranscriptItem[];
    threads: TranscriptCommentThread[];
    commentSend?: CommentSend;
    markdown?: TranscriptProps["markdown"];
    resolveFileLink?: TranscriptProps["resolveFileLink"];
    label?: string;
    /** Show threads without selection, reply, or composer controls. */
    readonly?: boolean;
    scrollButton?: boolean;
    logLabel?: string;
    metadataSupplement?: Snippet<[TranscriptItem]> | undefined;
    searchOpen?: boolean;
    onSend?: (
      snapshot: TranscriptSubmission,
    ) => TranscriptSubmissionResult | Promise<TranscriptSubmissionResult>;
    getMessageActions?: (
      messageId: string,
      block: TranscriptBlock,
    ) => readonly MessageAction[];
  } = $props();

  // svelte-ignore state_referenced_locally
  const comments = new TranscriptController(
    () => ({
      items,
      author: reviewReader,
      canComment: !readonly,
      ...(onSend ? { canEditComment: () => true, onSend } : {}),
      ...(getMessageActions ? { getMessageActions } : {}),
      ...(resolveFileLink ? { resolveFileLink } : {}),
    }),
    [...threads],
  );
  const queuedComments = $derived(
    Boolean(comments.active) ||
      comments.pending.length > 0 ||
      comments.sending,
  );

  let host = $state<HTMLDivElement>();
  let query = $state("");
  let matches = $state<Range[]>([]);
  let current = $state(0);
  let input = $state<HTMLInputElement>();

  const HIGHLIGHT = "comments-find";
  const HIGHLIGHT_CURRENT = "comments-find-current";

  function paint(): void {
    const registry = (CSS as { highlights?: Map<string, unknown> }).highlights;
    const HighlightCtor = (globalThis as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
    if (!registry || !HighlightCtor) return;
    registry.delete(HIGHLIGHT);
    registry.delete(HIGHLIGHT_CURRENT);
    if (matches.length === 0) return;
    registry.set(HIGHLIGHT, new HighlightCtor(...matches));
    const active = matches[current];
    if (active) registry.set(HIGHLIGHT_CURRENT, new HighlightCtor(active));
  }

  function scan(reveal: boolean): void {
    if (!host || !searchOpen || !query.trim()) {
      if (matches.length > 0) matches = [];
      current = 0;
      paint();
      return;
    }
    matches = findRanges(
      host,
      query,
      (node) =>
        node instanceof Element &&
        (node.classList.contains("comments-find-bar") ||
          node.closest(".comments-find-bar") !== null),
    );
    if (current >= matches.length) current = 0;
    paint();
    if (reveal) show();
  }

  function show(): void {
    const range = matches[current];
    const element =
      range?.startContainer instanceof Element
        ? range.startContainer
        : range?.startContainer.parentElement;
    element?.scrollIntoView({ block: "center" });
  }

  function step(direction: 1 | -1): void {
    if (matches.length === 0) return;
    current = (current + direction + matches.length) % matches.length;
    paint();
    show();
  }

  function closeFind(): void {
    searchOpen = false;
  }

  // Rescan when the query or find state changes, and as the editor renders
  // blocks asynchronously.
  $effect(() => {
    void query;
    void searchOpen;
    void host;
    untrack(() => scan(true));
  });
  $effect(() => {
    if (!host || !searchOpen) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => untrack(() => scan(false)), 120);
    });
    observer.observe(host, { childList: true, subtree: true, characterData: true });
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  });
  $effect(() => {
    if (searchOpen) void tick().then(() => input?.focus());
  });
  onDestroy(() => {
    matches = [];
    paint();
  });

  $effect(() => {
    commentSend = {
      visible: queuedComments,
      enabled: comments.canSend,
      send: () => comments.send(),
    };
    return () => {
      commentSend = idleCommentSend;
    };
  });
</script>

{#snippet queuedSection()}
  <CommentQueue state={comments} />
{/snippet}

{#snippet findField()}
  <div class="comments-find-bar" role="search">
    <input
      bind:this={input}
      bind:value={query}
      class="comments-find"
      type="search"
      aria-label="Find"
      placeholder="Find in note"
      onkeydown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          step(event.shiftKey ? -1 : 1);
        } else if (event.key === "Escape") {
          event.preventDefault();
          closeFind();
        }
      }}
    />
    <span class="comments-find-count" aria-live="polite">
      {#if query.trim()}
        {matches.length === 0 ? "No results" : `${current + 1} of ${matches.length}`}
      {/if}
    </span>
    <button type="button" aria-label="Previous match" disabled={matches.length === 0} onclick={() => step(-1)}>
      <ChevronUpIcon aria-hidden="true" />
    </button>
    <button type="button" aria-label="Next match" disabled={matches.length === 0} onclick={() => step(1)}>
      <ChevronDownIcon aria-hidden="true" />
    </button>
    <button type="button" aria-label="Close find" onclick={closeFind}>
      <XIcon aria-hidden="true" />
    </button>
  </div>
{/snippet}

<div class="comments-transcript-host" bind:this={host}>
<Transcript
  {items}
  {markdown}
  author={reviewReader}
  canComment={!readonly}
  commentState={comments}
  view="document"
  {scrollButton}
  {label}
  beforeItems={searchOpen ? findField : undefined}
  {logLabel}
  {metadataSupplement}
  afterItems={comments.pending.length > 0 ? queuedSection : undefined}
/>
</div>

<style>
  .comments-transcript-host {
    display: contents;
  }
  .comments-find-bar {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.5rem 0.75rem;
    border-bottom: 1px solid var(--border);
  }
  .comments-find {
    flex: 1 1 auto;
    min-width: 0;
    height: 1.75rem;
    padding: 0 0.5rem;
    border: 1px solid var(--border);
    border-radius: var(--ui-workspace-radius-small, 0.25rem);
    background: var(--background);
    color: var(--foreground);
    font: inherit;
    font-size: 0.8125rem;
  }
  .comments-find-count {
    flex: none;
    min-width: 4.5rem;
    color: var(--ui-workspace-muted-foreground, var(--muted-foreground));
    font-size: 0.75rem;
    text-align: right;
  }
  .comments-find-bar button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: 0;
    border-radius: var(--ui-workspace-radius-small, 0.25rem);
    background: transparent;
    color: inherit;
  }
  .comments-find-bar button:hover:not(:disabled) {
    background: color-mix(in srgb, var(--foreground) 8%, transparent);
  }
  .comments-find-bar button:disabled {
    opacity: 0.4;
  }
  .comments-find-bar button :global(svg) {
    width: 0.875rem;
    height: 0.875rem;
  }
  :global(::highlight(comments-find)) {
    background-color: var(--ui-search-highlight-background, #fde68a);
    color: var(--ui-search-highlight-foreground, inherit);
  }
  :global(::highlight(comments-find-current)) {
    background-color: #f59e0b;
    color: #1f1300;
  }
</style>
