import YAML from "yaml";

// A manifest that does not exist at the immutable base revision is a newly
// added importer. It enters intake with no earlier facts, so its selected
// edges are compared against themselves, and only when every version it
// resolves is already locked at the base. Nothing else about the base changes.
export function withAddedImporters({ policy, before, current, missing }) {
  const added = policy.manifests.filter((path) => missing.has(path));
  if (added.length === 0) return before;
  const base = YAML.parse(before["pnpm-lock.yaml"]);
  const next = YAML.parse(current["pnpm-lock.yaml"]);
  const sections = ["dependencies", "devDependencies", "optionalDependencies"];
  for (const path of added) {
    const importer = path === "package.json" ? "." : path.slice(0, -13);
    if (base.importers?.[importer])
      throw Error("Added intake importer already exists at the base");
    const entry = next.importers?.[importer];
    if (!entry) throw Error("Added intake importer is missing from the lock");
    for (const section of sections)
      for (const [name, edge] of Object.entries(entry[section] ?? {})) {
        if (!policy.dependencies.includes(name)) continue;
        const version = String(edge.version).split("(")[0];
        if (!base.packages?.[`${name}@${version}`])
          throw Error("Added intake importer introduces an unlocked version");
      }
    (base.importers ??= {})[importer] = entry;
  }
  const result = { ...before, "pnpm-lock.yaml": YAML.stringify(base) };
  for (const path of added) result[path] = current[path];
  return result;
}
