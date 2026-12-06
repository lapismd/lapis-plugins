<script lang="ts">
  import { onMount } from "svelte";
  import type { App, WorkspaceLeaf } from "@lapis-notes/api";
  import { WorkspaceShell } from "@lapis-notes/workspace";
  import { BookmarksViewType } from "@lapis-notes/bookmarks";
  import {
    COMMENTS_REVIEW_VIEW,
    CommentsPlugin,
  } from "@lapis-notes/comments";
  import { FileExplorerView } from "@lapis-notes/file-explorer";
  import { bootPanelDemo } from "../_shared/panels/create-panel-demo";
  import { sampleNoteMarkdown, sampleNotePath, sampleSidecar } from "./sample";
  import "../../workspace/lapis-editor-demo/lapis-editor-demo.css";
  import "@lapismd/mira/themes/obsidian.css";
  import "@lapismd/mira-editor/styles.css";

  let {
    start = "markdown",
    explorer = true,
    focusThread,
  }: {
    start?: "markdown" | "review";
    /** Open the file explorer in the left dock; registry captures keep it closed. */
    explorer?: boolean;
    /** Open the review scrolled to this thread. */
    focusThread?: string;
  } = $props();

  const OPEN_EXPLORER_COMMAND = "lapis-file-explorer:open-explorer";

  let app = $state<App | null>(null);
  let status = $state("booting");
  let root = $state<HTMLDivElement>();

  $effect(() => {
    if (!root || !app) return;
    const ownedRoot = root as HTMLDivElement & { __lapisApp?: App };
    ownedRoot.__lapisApp = app;
    return () => {
      if (ownedRoot.__lapisApp === app) delete ownedRoot.__lapisApp;
    };
  });

  onMount(() => {
    let cancelled = false;
    const runtimePromise = bootPanelDemo("bookmarks", "middle-top-tabs", {
      diagnostics: "none",
      hideLeftSidebar: !explorer,
      plugins: [
        {
          plugin: CommentsPlugin,
          required: false,
          enabledByDefault: true,
          distribution: "bundled",
        },
      ],
    }).then(async (runtime) => {
      let leaf: WorkspaceLeaf | null = null;
      runtime.app.workspace.iterateAllLeaves((candidate) => {
        if (!leaf && candidate.view.getViewType() === BookmarksViewType) {
          leaf = candidate;
        }
      });
      if (!leaf) throw new Error("The workspace shell has no main leaf");
      const adapter = runtime.app.vault.adapter;
      if (!runtime.app.vault.getAbstractFileByPath("Notes")) {
        await runtime.app.vault.createFolder("Notes");
      }
      await runtime.app.vault.create(sampleNotePath, sampleNoteMarkdown);
      const sidecar = await sampleSidecar();
      await adapter.mkdir(".lapis/comments");
      await adapter.write(sidecar.path, sidecar.data);
      const note = runtime.app.vault.getFileByPath(sampleNotePath);
      if (!note) throw new Error("Missing sample note");
      const mainLeaf = leaf as WorkspaceLeaf;
      if (start === "review") {
        await mainLeaf.setViewState({
          type: COMMENTS_REVIEW_VIEW,
          state: {
            file: sampleNotePath,
            ...(focusThread ? { focusThread } : {}),
          },
        });
      } else {
        await mainLeaf.openFile(note);
      }
      runtime.app.workspace.setActiveLeaf(mainLeaf, { focus: false });
      if (explorer) {
        await runtime.app.commands.executeCommand(OPEN_EXPLORER_COMMAND);
        const explorerLeaf = await waitForExplorer(runtime.app);
        if (explorerLeaf.view instanceof FileExplorerView) {
          explorerLeaf.view.revealPath(sampleNotePath);
        }
      }
      await runtime.app.commands.executeCommand("lapis-comments:open-comments");
      runtime.app.workspace.setActiveLeaf(mainLeaf, { focus: false });
      return runtime;
    });
    void runtimePromise
      .then((runtime) => {
        if (cancelled) return;
        app = runtime.app;
        status = "ready";
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          status = reason instanceof Error ? reason.message : "failed";
        }
      });
    return () => {
      cancelled = true;
      void runtimePromise
        .then((runtime) => runtime.dispose())
        .catch(() => undefined);
    };
  });

  async function waitForExplorer(app: App): Promise<WorkspaceLeaf> {
    const started = Date.now();
    while (Date.now() - started < 5_000) {
      const found = app.workspace.getLeavesOfType("file-explorer")[0];
      if (found?.view instanceof FileExplorerView) return found;
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    throw new Error("Open Explorer did not create a file explorer leaf");
  }
</script>

<div
  bind:this={root}
  class="panel-demo"
  data-testid="panel-demo"
  data-panel-kind="comments"
  data-status={status}
>
  <div class="panel-demo__status" data-testid="panel-demo-status">{status}</div>
  {#if app}
    <WorkspaceShell {app} />
  {/if}
</div>

<style>
  :global(
      body.sb-main-fullscreen:has(#storybook-root .panel-demo) #storybook-root
    ) {
    box-sizing: border-box;
    width: 100vw;
    height: 100vh;
    padding: 0 !important;
    overflow: hidden;
  }

  .panel-demo {
    position: relative;
    display: flex;
    width: 100%;
    height: 100vh;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  .panel-demo > :global([data-ui-component="lapis-workspace-shell"]) {
    flex: 1 1 0;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
  }

  .panel-demo__status {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
</style>
