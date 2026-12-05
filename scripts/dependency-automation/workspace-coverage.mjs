import YAML from "yaml";

/** Repository-owned packages stay internal; every external first-party edge
 * in an active importer requires a reviewed source preparation capability.
 */
export function verifyCompleteRegistryCoverage(read, policy) {
  const lock = YAML.parse(read("pnpm-lock.yaml"));
  const manifests = Object.keys(lock.importers ?? {}).map((importer) => {
    const path = importer === "." ? "package.json" : `${importer}/package.json`;
    return { path, manifest: JSON.parse(read(path)) };
  });
  const owned = new Set(manifests.map(({ manifest }) => manifest.name));
  for (const { path, manifest } of manifests)
    for (const type of [
      "dependencies",
      "devDependencies",
      "optionalDependencies",
      "peerDependencies",
    ])
      for (const [name, range] of Object.entries(manifest[type] ?? {})) {
        if (
          !/^@(?:lapismd|lapis-notes)\//.test(name) ||
          owned.has(name) ||
          String(range).startsWith("workspace:")
        )
          continue;
        if (
          !policy.dependencies.includes(name) ||
          !policy.manifests.includes(path)
        )
          throw Error(
            `Uncovered first-party registry dependency: ${path}:${type}:${name}`,
          );
      }
}
