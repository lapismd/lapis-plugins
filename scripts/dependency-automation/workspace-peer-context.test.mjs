import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import test from "node:test";
import YAML from "yaml";
import { intakeFacts } from "./workspace-intake.mjs";
import {
  verifyCatalogTransition,
  verifyImmutablePackages,
} from "./workspace-catalog.mjs";
const fixture = () =>
  JSON.parse(
    gunzipSync(
      readFileSync(
        new URL(
          "./fixtures/plugins192-workspace-candidate.json.gz",
          import.meta.url,
        ),
      ),
    ),
  );
const check = (d) => {
  const policy = {
    ...JSON.parse(d.policyBytes),
    chapters: ["spec/src/dependency-intake.md"],
  };
  const old = intakeFacts(policy, d.before),
    facts = intakeFacts(policy, d.after);
  verifyImmutablePackages(policy, d.before, d.after, old, facts);
  verifyCatalogTransition(policy, d.before, d.after, old, facts);
};
test("real Plugins192 candidate preserves direct and first-party identities during peer refresh", () =>
  check(fixture()));
for (const [label, mutate] of [
  [
    "direct third-party version change",
    (l) => {
      l.importers["packages/bases"].dependencies.peaql.version = "0.1.26";
    },
  ],
  [
    "new first-party importer peer",
    (l) => {
      l.importers["packages/bases"].dependencies.peaql.version +=
        "(@lapismd/agent-ui@9.0.0)";
    },
  ],
  [
    "unselected first-party metadata change",
    (l) => {
      l.packages["@lapismd/mira@0.2.0"].resolution.integrity =
        "sha512-" + "a".repeat(86) + "==";
    },
  ],
])
  test(`real candidate rejects ${label}`, () => {
    const d = fixture(),
      l = YAML.parse(d.after["pnpm-lock.yaml"]);
    mutate(l);
    d.after["pnpm-lock.yaml"] = YAML.stringify(l);
    assert.throws(() => check(d));
  });

test("the current source facts have one bounded canonical owner", async () => {
  const { verifyIntake } = await import("./workspace-intake.mjs");
  const policyBytes = readFileSync(
      ".github/dependency-automation/canonical-intake.json",
      "utf8",
    ),
    policy = JSON.parse(policyBytes);
  assert.deepEqual(policy.chapters, ["spec/src/dependency-intake.md"]);
  const files = Object.fromEntries(
    ["pnpm-workspace.yaml", "pnpm-lock.yaml", ...policy.manifests].map(
      (path) => [path, readFileSync(path, "utf8")],
    ),
  );
  const documents = Object.fromEntries(
    policy.chapters.map((path) => [path, readFileSync(path, "utf8")]),
  );
  verifyIntake({ policyBytes, files, documents });
  for (const extra of ["x".repeat(32769), "\n".repeat(401)]) {
    const oversized = structuredClone(documents);
    oversized[policy.chapters[0]] += extra;
    assert.throws(
      () => verifyIntake({ policyBytes, files, documents: oversized }),
      /size bound/,
    );
  }
});
