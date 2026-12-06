import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, waitFor } from "storybook/test";
import { WORKSPACE_SHELL_DOCS_PARAMETERS } from "../../workspace/docs-parameters";
import { registryPanelApp } from "../_shared/registry/registry-story-helpers";
import {
  pluginWorkspaceSource,
  registryStoryParameters,
} from "../_shared/registry/registry-docs";
import ReviewDemo from "./ReviewDemo.svelte";

const registrySource = pluginWorkspaceSource(
  "@lapis-notes/comments",
  "CommentsPlugin",
  "lapis-comments:open-comments"
);

const meta = {
  title: "Plugins/Comments/Registry Screenshots",
  component: ReviewDemo,
  tags: ["registry-media", "visual-pending"],
  parameters: {
    layout: "fullscreen",
    docs: {
      ...WORKSPACE_SHELL_DOCS_PARAMETERS,
      description: {
        component:
          "An app-backed review of a launch plan with the Comments sidebar open. The left sidebar stays closed.",
      },
    },
  },
} satisfies Meta<typeof ReviewDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

function shellRender(props: {
  start: "markdown" | "review";
  focusThread?: string;
}): Story["render"] {
  return (() => ({
    Component: ReviewDemo,
    props: { ...props, explorer: false },
  })) as Story["render"];
}

function expectLeftSidebarClosed(canvasElement: HTMLElement): void {
  const surface = canvasElement.querySelector<HTMLElement>(
    '[data-workspace-surface="left-sidebar"]'
  );
  expect(surface?.getBoundingClientRect().width ?? 0).toBeLessThan(2);
}

async function expectReviewWithSidebar(
  canvasElement: HTMLElement,
  options: { review: boolean }
): Promise<void> {
  await registryPanelApp(canvasElement);
  await waitFor(
    () => {
      const sidebar = canvasElement.querySelector<HTMLElement>(
        '[data-testid="comments-sidebar"]'
      );
      expect(sidebar?.checkVisibility()).toBe(true);
      expect(sidebar?.textContent).toContain("Line 7");
      if (options.review) {
        const review = canvasElement.querySelector<HTMLElement>(
          '[data-testid="comments-review"]'
        );
        expect(review?.checkVisibility()).toBe(true);
        expect(review?.textContent).toContain("Can we confirm the date");
      }
      expectLeftSidebarClosed(canvasElement);
    },
    { timeout: 20_000 }
  );
}

export const Overview: Story = {
  name: "Overview",
  parameters: registryStoryParameters(
    registrySource,
    "A launch plan in review mode, with threads in the note and the Comments sidebar beside it."
  ),
  render: shellRender({ start: "review", focusThread: "c1" }),
  play: async ({ canvasElement }) => {
    await expectReviewWithSidebar(canvasElement, { review: true });
  },
};

export const MarkdownEntry: Story = {
  name: "Markdown entry",
  parameters: registryStoryParameters(
    registrySource,
    "The Markdown note keeps its Review icon in the header while the sidebar lists every thread."
  ),
  render: shellRender({ start: "markdown" }),
  play: async ({ canvasElement }) => {
    await expectReviewWithSidebar(canvasElement, { review: false });
  },
};

export const ThreadFocus: Story = {
  name: "Thread focus",
  parameters: registryStoryParameters(
    registrySource,
    "Choosing a thread in the sidebar opens the review scrolled to it and marks it."
  ),
  render: shellRender({ start: "review", focusThread: "c10" }),
  play: async ({ canvasElement }) => {
    await expectReviewWithSidebar(canvasElement, { review: true });
    await waitFor(() => {
      expect(
        canvasElement.querySelector(
          '[data-thread-id="c10"][data-focused="true"]'
        )
      ).not.toBeNull();
    });
  },
};
