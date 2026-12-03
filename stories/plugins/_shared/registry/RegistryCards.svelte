<script lang="ts">
  type Card = { id: string; alt: string; images: Record<string, { path: string }> };
  type Plugin = { name: string; cards: Card[] };
  let { plugins, assets, selectedPlugin = "bases", variant = "dark" }: {
    plugins: Plugin[];
    assets: Record<string, string>;
    selectedPlugin?: string;
    variant?: string;
  } = $props();
  const selected = $derived(plugins.find((plugin) => plugin.name === selectedPlugin));
</script>

<main aria-label="Generated registry cards">
  <header>
    <h1>Registry cards</h1>
    <p>Generated artwork from the governed Storybook captures.</p>
    <label>Plugin <select bind:value={selectedPlugin}>
      {#each plugins as plugin}<option value={plugin.name}>{plugin.name}</option>{/each}
    </select></label>
    <label>Image <select bind:value={variant}>
      <option value="dark">Dark</option><option value="light">Light</option>
      <option value="full">Split</option><option value="preview">Split preview</option>
    </select></label>
  </header>
  {#each selected?.cards ?? [] as card}
    <figure>
      <img src={assets[`${selectedPlugin}/${card.images[variant].path}`]} alt={card.alt} width="2400" height="1600" />
      <figcaption>{selectedPlugin} / {card.id}</figcaption>
    </figure>
  {/each}
</main>

<style>
  main { padding: 24px; max-width: 1248px; margin: auto; }
  header { margin-bottom: 24px; }
  h1 { font-size: 24px; font-weight: 600; }
  p { margin: 8px 0 16px; }
  label { position: relative; display: inline-flex; align-items: center; gap: 8px; margin-right: 16px; }
  label::after { content: ""; position: absolute; inset-inline-end: 12px; top: 50%; width: 6px; height: 6px; border-right: 1.5px solid currentColor; border-bottom: 1.5px solid currentColor; transform: translateY(-75%) rotate(45deg); pointer-events: none; }
  select { appearance: none; color: var(--text-normal); background: var(--background-primary); border: 1px solid var(--background-modifier-border); border-radius: 6px; padding: 6px 32px 6px 10px; }
  figure { margin: 0 0 24px; }
  img { display: block; width: 100%; height: auto; border-radius: 12px; }
  figcaption { margin-top: 8px; }
</style>
