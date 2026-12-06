<script lang="ts">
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
    commentSend = $bindable(idleCommentSend),
    searchOpen = $bindable(false),
  }: {
    items: readonly TranscriptItem[];
    threads: TranscriptCommentThread[];
    commentSend?: CommentSend;
    markdown?: TranscriptProps["markdown"];
    resolveFileLink?: TranscriptProps["resolveFileLink"];
    label?: string;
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
      canComment: true,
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

<Transcript
  {items}
  {markdown}
  author={reviewReader}
  canComment={true}
  commentState={comments}
  view="document"
  scrollButton={true}
  {label}
  bind:searchOpen
  logLabel="Note blocks"
  afterItems={comments.pending.length > 0 ? queuedSection : undefined}
/>
