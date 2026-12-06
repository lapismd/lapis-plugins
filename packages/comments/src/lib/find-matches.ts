/** Start offsets of every case-insensitive occurrence of `query` in `text`. */
export function matchOffsets(text: string, query: string): number[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const haystack = text.toLowerCase();
  const offsets: number[] = [];
  let at = haystack.indexOf(needle);
  while (at !== -1) {
    offsets.push(at);
    at = haystack.indexOf(needle, at + needle.length);
  }
  return offsets;
}

/** Ranges for every match inside `root`'s text, skipping `ignore` subtrees. */
export function findRanges(
  root: HTMLElement,
  query: string,
  ignore: (node: Node) => boolean
): Range[] {
  const needle = query.trim();
  if (!needle) return [];
  const ranges: Range[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      let parent = node.parentNode;
      while (parent && parent !== root) {
        if (ignore(parent)) return NodeFilter.FILTER_REJECT;
        parent = parent.parentNode;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? "";
    for (const offset of matchOffsets(text, needle)) {
      const range = document.createRange();
      range.setStart(node, offset);
      range.setEnd(node, offset + needle.length);
      ranges.push(range);
    }
  }
  return ranges;
}
