import assert from "node:assert/strict";
import test from "node:test";
import YAML from "yaml";
import { withAddedImporters } from "./added-importers.mjs";

const policy = {
  manifests: ["package.json", "packages/new/package.json"],
  dependencies: ["@scope/dep"],
};
const lock = (importers, packages) =>
  YAML.stringify({ lockfileVersion: "9.0", importers, packages });
const edge = (version) => ({
  dependencies: { "@scope/dep": { specifier: `^${version}`, version } },
});
const base = lock({ ".": {} }, { "@scope/dep@1.0.0": {} });
const current = (version) => ({
  "pnpm-lock.yaml": lock(
    { ".": {}, "packages/new": edge(version) },
    { "@scope/dep@1.0.0": {} },
  ),
  "packages/new/package.json": "{}",
});
const run = (version, extra = {}) =>
  withAddedImporters({
    policy,
    before: {
      "pnpm-lock.yaml": base,
      "package.json": "{}",
      "packages/new/package.json": undefined,
      ...extra,
    },
    current: current(version),
    missing: new Set(["packages/new/package.json"]),
  });

test("a new importer enters with its already-locked edges", () => {
  const before = run("1.0.0");
  assert.equal(before["packages/new/package.json"], "{}");
  assert.equal(
    YAML.parse(before["pnpm-lock.yaml"]).importers["packages/new"]
      .dependencies["@scope/dep"].version,
    "1.0.0",
  );
});

test("a new importer cannot introduce a version the base never locked", () => {
  assert.throws(() => run("2.0.0"), /unlocked version/);
});

test("nothing changes when no manifest is new", () => {
  const before = { "pnpm-lock.yaml": base };
  assert.equal(
    withAddedImporters({ policy, before, current: {}, missing: new Set() }),
    before,
  );
});

test("an importer already present at the base is rejected", () => {
  assert.throws(
    () =>
      withAddedImporters({
        policy,
        before: {
          "pnpm-lock.yaml": lock(
            { ".": {}, "packages/new": edge("1.0.0") },
            { "@scope/dep@1.0.0": {} },
          ),
        },
        current: current("1.0.0"),
        missing: new Set(["packages/new/package.json"]),
      }),
    /already exists/,
  );
});
