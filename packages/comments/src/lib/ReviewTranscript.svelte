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
  <input class="comments-find" type="text" aria-label="Find" />
{/snippet}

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
