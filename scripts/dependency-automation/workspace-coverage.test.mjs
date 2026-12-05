import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import { verifyCompleteRegistryCoverage } from "./workspace-coverage.mjs";

const read = (path) => readFileSync(path, "utf8");
const policy = JSON.parse(
  read(".github/dependency-automation/canonical-intake.json"),
);
test("all current active first-party importer edges have source policy coverage", () => {
  verifyCompleteRegistryCoverage(read, policy);
});
test("a new external first-party edge requires explicit source coverage", () => {
  const manifest = JSON.parse(read("package.json"));
  manifest.devDependencies["@lapismd/new-library"] = "^1.0.0";
  assert.throws(
    () =>
      verifyCompleteRegistryCoverage(
        (p) => (p === "package.json" ? JSON.stringify(manifest) : read(p)),
        policy,
      ),
    /Uncovered first-party/,
  );
});
test("an active importer cannot lose coverage for an existing package", () => {
  assert.throws(
    () =>
      verifyCompleteRegistryCoverage(read, {
        ...policy,
        manifests: policy.manifests.filter(
          (p) => p !== "packages/history/package.json",
        ),
      }),
    /Uncovered first-party/,
  );
});
