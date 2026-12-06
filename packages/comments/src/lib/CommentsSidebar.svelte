<script lang="ts">
  import { onMount } from "svelte";
  import { FileView, type App, type TAbstractFile } from "@lapis-notes/api";
  import type { TranscriptItem } from "@lapismd/design-core/chat";
  import { createLapisMiraFileAdapter } from "@lapis-notes/markdown";
  import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
  import SendIcon from "@lucide/svelte/icons/send";
  import TriangleAlertIcon from "@lucide/svelte/icons/triangle-alert";
  import type { CommentStore } from "./comment-store";
  import ReviewTranscript from "./ReviewTranscript.svelte";
  import type {
    TranscriptSubmission,
    TranscriptSubmissionResult,
  } from "@lapismd/design-core/chat";
  import { applySubmission, projectReview } from "./review-model";
  import { remapSidebarSubmission } from "./sidebar-submission";
  import { sidebarThreads, type SidebarThread } from "./sidebar-threads";

  let {
    app,
    store,
    openThread,
  }: {
    app: App;
    store: CommentStore;
    /** Open the full review view on this thread. */
    openThread: (filePath: string, threadId: string) => void | Promise<void>;
  } = $props();

  let filePath = $state<string | null>(null);
  let entries = $state<SidebarThread[]>([]);
  let source = "";
  let sendState = $state<{
    visible: boolean;
    enabled: boolean;
    send: () => Promise<boolean> | false | undefined;
  }>({ visible: false, enabled: false, send: () => undefined });
  let loading = $state(false);
  let generation = 0;

  const fileName = $derived(filePath?.split("/").pop() ?? "");
  const fileAdapter = $derived(createLapisMiraFileAdapter(app));
  const markdown = $derived({ sourcePath: filePath ?? "", fileAdapter });
  const byItem = $derived(new Map(entries.map((e) => [e.itemId, e])));
  const signature = $derived(JSON.stringify(entries.map((e) => [e.threadId, e.item.blocks[0]!.revision, e.thread.comments.map((c) => [c.id, c.text, c.version])])));

  /** A plain click on a thread's excerpt opens the full review. */
  function openFromClick(event: MouseEvent): void {
    if (!filePath || !(event.target instanceof Element)) return;
    if (!event.target.closest(".ui-transcript-text-block")) return;
    if (event.target.closest("[data-chat-comment-area], button, input, textarea")) {
      return;
    }
    if (!window.getSelection()?.isCollapsed) return;
    const item = event.target.closest<HTMLElement>("[data-chat-item]");
    const entry = item?.dataset["chatItem"]
      ? byItem.get(item.dataset["chatItem"])
      : undefined;
    if (entry) void openThread(filePath, entry.threadId);
  }

  /** Replies, acknowledgements and new comments are written to the note's sidecar. */
  async function persist(
    snapshot: TranscriptSubmission,
  ): Promise<TranscriptSubmissionResult> {
    const path = filePath;
    if (!path || !app.vault.getFileByPath(path)) {
      return { publication: "refused", error: "The note is no longer available." };
    }
    const versions: Record<string, string> = {};
    try {
      await store.update(path, (current) => {
        const remapped = remapSidebarSubmission(snapshot, entries, current);
        const { blocks } = projectReview(source, current);
        const result = applySubmission(current, remapped, blocks);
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

  function isMarkdownPath(path: string | undefined): path is string {
    return !!path && /\.(md|markdown)$/i.test(path);
  }

  /** The note in front, or the last one when this panel itself is focused. */
  function trackFile(): void {
    const active = app.workspace.activeLeaf;
    const view = active?.view;
    const candidate =
      view instanceof FileView ? view.file?.path : app.workspace.getActiveFile()?.path;
    if (isMarkdownPath(candidate) && candidate !== filePath) {
      filePath = candidate;
      void refresh();
    } else if (view && !(view instanceof FileView) && filePath === null) {
      const fallback = app.workspace.getActiveFile()?.path;
      if (isMarkdownPath(fallback)) {
        filePath = fallback;
        void refresh();
      }
    }
  }

  async function refresh(): Promise<void> {
    const path = filePath;
    const current = ++generation;
    if (!path) {
      entries = [];
      return;
    }
    loading = true;
    const file = app.vault.getFileByPath(path);
    if (!file) {
      entries = [];
      loading = false;
      return;
    }
    const [text, stored] = await Promise.all([
      app.vault.read(file),
      store.load(path),
    ]);
    if (current !== generation) return;
    source = text;
    entries = sidebarThreads(text, stored);
    loading = false;
  }

  onMount(() => {
    trackFile();
    const unsubscribers = [
      app.workspace.on("active-leaf-change", trackFile),
      app.workspace.on("file-open", trackFile),
      app.workspace.on("layout-change", trackFile),
    ].map((ref) => () => app.workspace.offref(ref as never));
    const onNote = (file: TAbstractFile) => {
      if (file.path === filePath) void refresh();
    };
    const modify = app.vault.on("modify", onNote);
    const stop = store.subscribe((path) => {
      if (path === filePath) void refresh();
    });
    return () => {
      for (const off of unsubscribers) off();
      app.vault.offref(modify);
      stop();
    };
  });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="comments-sidebar" data-testid="comments-sidebar">
  <header class="comments-sidebar-header">
    <h2>Comments</h2>
    {#if filePath}<span class="comments-sidebar-file" title={filePath}>{fileName}</span>{/if}
  </header>
  {#if !filePath}
    <p class="comments-sidebar-empty">Open a Markdown note to see its comments.</p>
  {:else if loading && entries.length === 0}
    <p class="comments-sidebar-empty">Loading comments…</p>
  {:else if entries.length === 0}
    <p class="comments-sidebar-empty">No comments on this note yet.</p>
  {:else}
    <div class="comments-sidebar-body" onclick={openFromClick}>
      {#key signature}
        <ReviewTranscript
          items={entries.map((entry) => entry.item)}
          threads={entries.map((entry) => entry.thread)}
          {markdown}
          label="Comments"
          logLabel="Comment threads"
          scrollButton={false}
          onSend={persist}
          bind:commentSend={sendState}
          {metadataSupplement}
        />
      {/key}
    </div>
    {#if sendState.visible}
      <footer class="comments-sidebar-footer">
        <button
          type="button"
          class="comments-sidebar-send"
          aria-label="Send comments"
          title="Send comments (⌘ / Ctrl + Enter)"
          aria-keyshortcuts="Control+Enter Meta+Enter"
          disabled={!sendState.enabled}
          onclick={() => void sendState.send()}
        >
          <SendIcon aria-hidden="true" /> Send
        </button>
      </footer>
    {/if}
  {/if}
</div>

{#snippet metadataSupplement(item: TranscriptItem)}
  {@const entry = byItem.get(item.id)}
  {#if entry}
    <button
      type="button"
      class="comments-sidebar-open"
      data-orphaned={entry.orphaned}
      onclick={(event) => {
        event.stopPropagation();
        void openThread(filePath!, entry.threadId);
      }}
    >
      {#if entry.orphaned}<TriangleAlertIcon aria-hidden="true" />{/if}
      {entry.lineLabel}
    </button>
    {#if entry.resolved}
      <span class="comments-sidebar-resolved">
        <CircleCheckIcon aria-hidden="true" /> Resolved
      </span>
    {/if}
  {/if}
{/snippet}

<style>
  .comments-sidebar {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
    overflow: hidden;
    background: var(--background);
    color: var(--foreground);
    font-size: 0.8125rem;
  }
  .comments-sidebar-header {
    box-sizing: border-box;
    display: flex;
    flex: 0 0 var(--ui-workspace-tab-height, 2.5rem);
    align-items: center;
    gap: 0.5rem;
    height: var(--ui-workspace-tab-height, 2.5rem);
    padding-inline: 0.75rem;
    border-block-end: 1px solid var(--ui-workspace-border, var(--border));
  }
  .comments-sidebar-header h2 {
    margin: 0;
    font-size: 0.8125rem;
    font-weight: 600;
  }
  .comments-sidebar-file {
    min-width: 0;
    overflow: hidden;
    color: var(--ui-workspace-muted-foreground, var(--muted-foreground));
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .comments-sidebar-empty {
    margin: 0;
    padding: 0.75rem;
    color: var(--ui-workspace-muted-foreground, var(--muted-foreground));
  }
  .comments-sidebar-body {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-height: 0;
    cursor: pointer;
  }
  .comments-sidebar-body :global([data-ui-component="transcript"]) {
    flex: 1;
    height: 100%;
    min-height: 0;
  }
  .comments-sidebar-body :global(.ui-transcript-document) {
    padding-block-start: 0.5rem;
    padding-inline: 0.75rem 2.25rem;
    padding-block-end: 0.75rem;
  }
  .comments-sidebar-body
    :global(.ui-transcript-message[data-ui-component="ai-chat-message"]) {
    grid-template-columns: minmax(0, 1fr) !important;
  }
  .comments-sidebar-body
    :global(.ui-transcript-message [data-ui-part="avatar"]) {
    display: none;
  }
  .comments-sidebar-body
    :global(.ui-transcript-message [data-ui-part="content"]) {
    grid-column: 1;
  }
  .comments-sidebar-body :global([data-ui-part="footer"]) {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
  }
  .comments-sidebar-footer {
    display: flex;
    flex: none;
    justify-content: flex-end;
    padding: 0.375rem 0.75rem;
    border-top: 1px solid var(--border);
  }
  .comments-sidebar-send {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    border: 0;
    border-radius: var(--ui-workspace-radius-small, 0.25rem);
    padding: 0 0.625rem;
    background: var(--primary);
    color: var(--primary-foreground);
    font: inherit;
    font-size: 0.75rem;
    line-height: 1.5rem;
  }
  .comments-sidebar-send:disabled {
    opacity: 0.45;
  }
  .comments-sidebar-send :global(svg) {
    width: 0.875rem;
    height: 0.875rem;
  }
  .comments-sidebar-open {
    display: inline-flex;
    align-items: center;
    border: 0;
    border-radius: var(--ui-workspace-radius-small, 0.25rem);
    padding: 0 0.375rem;
    background: transparent;
    color: var(--ui-workspace-muted-foreground, var(--muted-foreground));
    font: inherit;
    font-size: 0.75rem;
    line-height: 1.25rem;
  }
  .comments-sidebar-open {
    gap: 0.25rem;
  }
  .comments-sidebar-open :global(svg) {
    width: 0.875rem;
    height: 0.875rem;
    flex: none;
  }
  .comments-sidebar-open:hover,
  .comments-sidebar-open:focus-visible {
    color: var(--foreground);
    background: color-mix(in srgb, var(--foreground) 8%, transparent);
  }
  .comments-sidebar-open[data-orphaned="true"] {
    color: var(--destructive, #b45309);
  }
  .comments-sidebar-resolved {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    color: var(--ui-workspace-muted-foreground, var(--muted-foreground));
    font-size: 0.75rem;
  }
  .comments-sidebar-resolved :global(svg) {
    width: 0.75rem;
    height: 0.75rem;
  }
</style>
