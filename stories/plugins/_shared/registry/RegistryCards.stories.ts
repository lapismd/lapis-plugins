import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import RegistryCards from "./RegistryCards.svelte";

const metadata = import.meta.glob<{
  default: {
    gallery: Array<{
      id: string;
      alt: string;
      images: Record<string, { path: string }>;
    }>;
  };
}>("../../../../packages/*/registry.json", { eager: true });
const images = import.meta.glob<string>(
  "../../../../packages/*/registry-assets/gallery/*.webp",
  { eager: true, query: "?url", import: "default" }
);
const plugins = Object.entries(metadata)
  .map(([path, module]) => ({
    name: path.split("/").at(-2)!,
    cards: module.default.gallery,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));
const assets = Object.fromEntries(
  Object.entries(images).map(([path, url]) => [
    path.split("/packages/")[1],
    url,
  ])
);

const meta = {
  title: "Plugins/Registry Media/Generated Cards",
  component: RegistryCards,
  tags: ["visual-pending"],
  argTypes: { plugins: { table: { disable: true } }, assets: { table: { disable: true } } },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Review generated registry artwork by plugin and image variant. The source stories govern product behavior; this preview checks the final composed files.",
      },
      source: { code: '<img src="registry-assets/gallery/table.dark.webp" alt="Projects filtered to Active" />', language: "html", type: "code" },
    },
  },
  args: { plugins, assets, selectedPlugin: "bases", variant: "dark" },
} satisfies Meta<typeof RegistryCards>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  play: async ({ canvasElement, args }) => {
    const images = within(canvasElement).getAllByRole("img") as HTMLImageElement[];
    const plugin = plugins.find((plugin) => plugin.name === args.selectedPlugin)!;
    expect(images).toHaveLength(plugin.cards.length);
    await waitFor(() => {
      expect(images.every((image) => image.complete && image.naturalWidth === (args.variant === "preview" ? 1200 : 2400))).toBe(true);
    }, { timeout: 20_000 });
  },
};

export const AllVariants: Story = {
  tags: ["!dev", "!autodocs"],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const plugin of plugins) {
      await userEvent.selectOptions(
        canvas.getByLabelText("Plugin"),
        plugin.name
      );
      for (const variant of ["dark", "light", "full", "preview"]) {
        await userEvent.selectOptions(canvas.getByLabelText("Image"), variant);
        await waitFor(() => {
          const images = canvas.getAllByRole("img") as HTMLImageElement[];
          expect(images).toHaveLength(plugin.cards.length);
          expect(
            images.every(
              (image) =>
                image.complete &&
                image.naturalWidth === (variant === "preview" ? 1200 : 2400)
            )
          ).toBe(true);
        }, { timeout: 20_000 });
      }
    }
    await userEvent.selectOptions(canvas.getByLabelText("Plugin"), "bases");
    await userEvent.selectOptions(canvas.getByLabelText("Image"), "dark");
  },
};
