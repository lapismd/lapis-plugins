import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, waitFor, within } from "storybook/test";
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
    },
  },
} satisfies Meta<typeof ReviewDocument>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ReviewMode: Story = {
  name: "Review mode",
  render: () => ({ Component: ReviewDemo }),
  play: async ({ canvasElement }) => {
    await waitFor(
      () =>
        expect(
          canvasElement.querySelector('[data-status="ready"]'),
        ).not.toBeNull(),
      { timeout: 30_000 },
    );
    const canvas = within(canvasElement);
    await waitFor(
      () => expect(canvas.getByText(/Confirmed for the 28th/)).toBeVisible(),
      { timeout: 15_000 },
    );
    expect(canvas.getByText(/Can we confirm the date/)).toBeVisible();
  },
};
