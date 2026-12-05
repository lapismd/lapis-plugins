import test from "node:test";
import assert from "node:assert/strict";
import YAML from "yaml";
import { verifyCatalogTransition } from "./workspace-catalog.mjs";

test("an admitted patch cannot rewrite another same-name version's integrity", () => {
  const name = "@lapismd/foundation";
  const facts = (version) => ({
    manifests: { "package.json": { devDependencies: { [name]: { version } } } },
  });
  const files = (version, otherIntegrity) => ({
    "pnpm-workspace.yaml": "{}\n",
    "pnpm-lock.yaml": YAML.stringify({
      importers: {
        ".": { devDependencies: { [name]: { specifier: version, version } } },
      },
      packages: {
        [`${name}@${version}`]: {
          resolution: { integrity: "sha512-" + "a".repeat(86) + "==" },
        },
        [`${name}@1.0.10`]: { resolution: { integrity: otherIntegrity } },
      },
      snapshots: {},
    }),
  });
  assert.throws(
    () =>
      verifyCatalogTransition(
        { dependencies: [name] },
        files("1.0.0", "sha512-" + "b".repeat(86) + "=="),
        files("1.0.1", "sha512-" + "c".repeat(86) + "=="),
        facts("1.0.0"),
        facts("1.0.1"),
      ),
    /unrelated first-party metadata/,
  );
});
