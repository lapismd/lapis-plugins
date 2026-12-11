import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import {
  buildSignedPluginBundle,
  buildPluginPayload,
  generateTestEd25519KeyPair,
  packageOfficialPlugin,
  signReleaseManifest,
} from "./plugin-release.mjs";
import { parsePluginBundle } from "./lib/plugin-bundle.mjs";
import {
  verifyPluginBundle,
  verifyPluginPayload,
} from "./lib/verify-plugin-release.mjs";

test("signed archive globally sorts nested paths beside hyphenated native metadata", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "plugin-archive-order-"));
  try {
    const inputDir = path.join(root, "input");
    await mkdir(path.join(inputDir, "native"), { recursive: true });
    await writeFile(
      path.join(inputDir, "manifest.json"),
      JSON.stringify({
        id: "lapis-test",
        version: "1.0.0",
        lapis: {
          manifestVersion: 1,
          runtime: {
            entries: { workspace: { path: "main.mjs", format: "esm" } },
          },
        },
      }),
    );
    await writeFile(
      path.join(inputDir, "main.mjs"),
      "export default class Plugin {}",
    );
    await writeFile(path.join(inputDir, "styles.css"), ".plugin {}");
    await writeFile(path.join(inputDir, "native-bank-providers.json"), "{}");
    await writeFile(
      path.join(inputDir, "native/ledger.mjs"),
      "export const ledger = true;",
    );
    const release = await packageOfficialPlugin({
      pluginId: "lapis-test",
      version: "1.0.0",
      inputDir,
      outDir: path.join(root, "out"),
    });
    const { privateKey, publicKey } = generateTestEd25519KeyPair();
    const privateKeyFile = path.join(root, "acceptance-key.pem");
    await writeFile(privateKeyFile, privateKey);
    const signedReleasePath = path.join(
      release.releaseDir,
      "release.signed.json",
    );
    const envelope = await signReleaseManifest({
      input: release.releasePath,
      out: signedReleasePath,
      keyId: "acceptance-only",
      privateKeyFile,
    });
    const options = {
      pluginId: "lapis-test",
      version: "1.0.0",
      releaseDir: release.releaseDir,
      signedReleasePath,
    };
    const first = await buildSignedPluginBundle(options);
    const bytes = await readFile(first.bundlePath);
    assert.deepEqual(
      [...parsePluginBundle(bytes).keys()],
      [
        "release.signed.json",
        ...envelope.signed.files.map((file) => file.path),
      ],
    );
    assert.equal(
      verifyPluginBundle({ bundleBytes: bytes, publicKey }).manifest.id,
      "lapis-test",
    );
    const payload = await buildPluginPayload({
      ...options,
      out: path.join(root, "payload.zip"),
    });
    const payloadBytes = await readFile(payload.bundlePath);
    assert.deepEqual(
      [
        ...verifyPluginPayload({
          bundleBytes: payloadBytes,
          releaseManifest: envelope.signed,
        }).files.keys(),
      ],
      envelope.signed.files.map((file) => file.path),
    );
    const reproducedPayload = await buildPluginPayload({
      ...options,
      out: path.join(root, "reproduced-payload.zip"),
    });
    assert.deepEqual(
      await readFile(reproducedPayload.bundlePath),
      payloadBytes,
    );
    const second = await buildSignedPluginBundle({
      ...options,
      out: path.join(root, "reproduced.lapis-plugin"),
    });
    assert.deepEqual(await readFile(second.bundlePath), bytes);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
