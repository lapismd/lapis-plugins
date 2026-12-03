import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, waitFor } from "storybook/test";
import { SAMPLE_DOCX_PATH, SAMPLE_READING_NOTE_PATH } from "@lapis-notes/docx";
import { registryPanelApp } from "../_shared/registry/registry-story-helpers";
import { pluginWorkspaceSource, registryStoryParameters } from "../_shared/registry/registry-docs";
import { WORKSPACE_SHELL_DOCS_PARAMETERS } from "../../workspace/docs-parameters";
import ViewingPanelDemo from "./panels/ViewingPanelDemo.svelte";
import { MiddleTopTabs } from "./panels/Viewing.stories";

const meta = {
  title: "Plugins/DOCX/Registry Screenshots",
  component: ViewingPanelDemo,
  tags: ["registry-media", "visual-pending"],
  parameters: {
    ...MiddleTopTabs.parameters,
    layout: "fullscreen",
    docs: {
      ...WORKSPACE_SHELL_DOCS_PARAMETERS,
      description: { component: "The seeded Word document in the real Lapis workspace, both as a file view and as a Markdown embed." },
    },
  },
  args: { layout: "middle-top-tabs" },
} satisfies Meta<typeof ViewingPanelDemo>;
export default meta;
type Story = StoryObj<typeof meta>;
const source = pluginWorkspaceSource("@lapis-notes/docx", "DOCXPlugin");

function captureStory(role: "file" | "embed"): Story {
  const path = role === "file" ? SAMPLE_DOCX_PATH : SAMPLE_READING_NOTE_PATH;
  return {
    parameters: registryStoryParameters(source, role === "file"
      ? "The seeded Word document is open in the real Lapis workspace."
      : "A reading note embeds the seeded Word document in the real Lapis workspace."),
    play: async ({ canvasElement }) => {
      const app = await registryPanelApp(canvasElement);
      const leaf = app.workspace.getLeavesOfType(role === "file" ? "lapis-docx" : "markdown")
        .find((leaf) => (leaf.view as { file?: { path?: string } }).file?.path === path);
      if (!leaf) throw new Error(`Missing DOCX registry leaf for ${path}`);
      app.workspace.setActiveLeaf(leaf, { focus: false });
      await app.workspace.revealLeaf(leaf);
      await waitFor(() => {
        const viewer = canvasElement.querySelector<HTMLElement>(`[data-testid="docx-viewer"][data-docx-role="${role}"]`);
        expect(viewer).toBeVisible();
        expect(viewer?.dataset.docxError ?? "").toBe("");
        const canvas = viewer?.querySelector("canvas");
        expect(canvas).not.toBeNull();
        expect(canvas!.width).toBeGreaterThan(0);
        expect(canvas!.height).toBeGreaterThan(0);
        if (role === "embed") {
          expect(viewer?.closest("figure")?.querySelector("figcaption")).toHaveTextContent("Sample.docx");
        }
      }, { timeout: 45_000 });
    },
  };
}
export const Banner: Story = captureStory("file");
export const EmbeddedNote: Story = captureStory("embed");
