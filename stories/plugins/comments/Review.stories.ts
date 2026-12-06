import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { ReviewDocument } from "@lapis-notes/comments";
import ReviewDemo from "./ReviewDemo.svelte";

const meta = {
  title: "Plugins/Comments/Review",
  component: ReviewDocument,
  tags: ["visual-pending"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A Markdown note in review mode inside the shared workspace shell: an open thread with a reply, a resolved thread and an orphaned comment, loaded from the `.lapis/comments` sidecar.",
      },
      source: {
        language: "svelte",
        type: "code",
        code: '<script lang="ts">\n  import type { App } from "@lapis-notes/api";\n  import { WorkspaceShell } from "@lapis-notes/workspace";\n  let { app }: { app: App } = $props();\n</script>\n<WorkspaceShell {app} />',
      },
    },
  },
} satisfies Meta<typeof ReviewDocument>;

export default meta;
type Story = StoryObj<typeof meta>;

const ready = async (canvasElement: HTMLElement) => {
  await waitFor(
    () =>
      expect(
        canvasElement.querySelector('[data-status="ready"]')
      ).not.toBeNull(),
    { timeout: 30_000 }
  );
  return within(canvasElement);
};

interface DemoApp {
  commands: { executeCommand: (id: string) => Promise<unknown> | unknown };
  workspace: {
    getLeavesOfType: (type: string) => unknown[];
    setActiveLeaf: (leaf: unknown, options?: { focus?: boolean }) => void;
  };
}

export const FromMarkdown: Story = {
  name: "From Markdown to review",
  parameters: {
    docs: {
      description: {
        story:
          "A Markdown note opened from the Explorer. The Toggle review mode command (also in the note's menu as Review comments) swaps the same tab to the threaded review view.",
      },
    },
  },
  render: () => ({ Component: ReviewDemo, props: { start: "markdown" } }),
  play: async ({ canvasElement }) => {
    const canvas = await ready(canvasElement);
    await waitFor(
      () =>
        expect(
          canvasElement.querySelector(
            '[data-ui-component="markdown-editing-surface"]'
          )?.textContent
        ).toContain("Launch plan"),
      { timeout: 15_000 }
    );
    expect(canvas.queryByText(/Confirmed for the 28th/)).toBeNull();
    const owner = canvasElement.querySelector<
      HTMLElement & { __lapisApp?: DemoApp }
    >("[data-testid='panel-demo']");
    const lapisApp = owner?.__lapisApp;
    expect(lapisApp).toBeDefined();
    // Focus the note's tab, as a click on it would, before toggling.
    lapisApp!.workspace.setActiveLeaf(
      lapisApp!.workspace.getLeavesOfType("markdown")[0],
      { focus: true }
    );
    await lapisApp!.commands.executeCommand(
      "lapis-comments:toggle-review-mode"
    );
    await waitFor(
      () => expect(canvas.getByText(/Confirmed for the 28th/)).toBeVisible(),
      { timeout: 15_000 }
    );
    // The sidebar lists the threads with their source lines and removed text.
    const sidebar = within(
      canvasElement.querySelector<HTMLElement>(
        "[data-testid='comments-sidebar']"
      )!
    );
    await waitFor(() => expect(sidebar.getByText("Line 7")).toBeVisible());
    expect(sidebar.getByText("Line 11")).toBeVisible();
    expect(sidebar.getByText("Text removed")).toBeVisible();
    await userEvent.click(sidebar.getByText("Line 11"));
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-thread-id][data-focused="true"]')
      ).not.toBeNull()
    );
  },
};

export const ReviewMode: Story = {
  name: "Review mode",
  render: () => ({ Component: ReviewDemo, props: { start: "review" } }),
  play: async ({ canvasElement }) => {
    const canvas = await ready(canvasElement);
    await waitFor(
      () => expect(canvas.getByText(/Confirmed for the 28th/)).toBeVisible(),
      { timeout: 15_000 }
    );
    expect(canvas.getByText(/Can we confirm the date/)).toBeVisible();
  },
};
