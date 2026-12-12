#!/usr/bin/env node
import { readPackagedSkills } from "./plugin-skill-assets.mjs";
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  frameworkPackageVersions,
  pluginFrameworkPeerVersions,
  pluginPackages,
  sharedEditorHostModules,
} from "./package-catalog.mjs";

const repositoryRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const mode = process.argv[2] ?? "--check";
assert.ok(
  mode === "--check" || mode === "--write",
  "Usage: sync-package-metadata.mjs --check|--write",
);

import { versionedRendererHostSpecifier } from "./lib/svelte-runtime-contract.mjs";
import { rendererCompilerVersionFromLockfile } from "./lib/runtime-host-modules.mjs";
const rendererVersion = rendererCompilerVersionFromLockfile(
  await readFile(path.join(repositoryRoot, "pnpm-lock.yaml"), "utf8"),
);
const rendererSharedDependencies = new Map(
  Object.entries({
    ai: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/internal/flags/legacy",
      "svelte/reactivity",
      "svelte/store",
    ],
    bases: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/internal/flags/legacy",
      "svelte/reactivity",
      "svelte/store",
    ],
    bookmarks: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/internal/flags/legacy",
      "svelte/reactivity",
    ],
    graph: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/internal/flags/legacy",
      "svelte/reactivity",
    ],
    history: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/reactivity",
      "svelte/store",
    ],
    markdown: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/reactivity",
    ],
    "markdown-lint": [],
    search: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/internal/flags/legacy",
      "svelte/reactivity",
    ],
    slides: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/reactivity",
    ],
    pdf: [
      "svelte",
      "svelte/attachments",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
    ],
    canvas: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/internal/flags/legacy",
      "svelte/reactivity",
    ],
    docx: [
      "svelte",
      "svelte/attachments",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
    ],
    csv: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/reactivity",
    ],
    comments: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/internal/flags/legacy",
      "svelte/reactivity",
      "svelte/store",
    ],
    transcripts: [
      "svelte",
      "svelte/attachments",
      "svelte/events",
      "svelte/internal/client",
      "svelte/internal/disclose-version",
      "svelte/internal/flags/legacy",
      "svelte/reactivity",
      "svelte/store",
    ],
    "source-editor": [],
    spellcheck: [],
    wordcount: [],
  }),
);

const descriptions = new Map([
  [
    "community",
    "Nostr community client with host-owned local and remote signing",
  ],
  ["markdown-lint", "Markdown diagnostics for Lapis applications"],
  [
    "markdown",
    "Markdown editing, preview, metadata, and panels for Lapis applications",
  ],
  ["source-editor", "Source editing for text, JSON, and YAML files"],
  ["slides", "Presentation mode for Markdown notes"],
  ["pdf", "PDF file view and note embed for Lapis applications"],
  ["canvas", "JSON Canvas file view and note embed for Lapis applications"],
  ["docx", "Word document file view and note embed for Lapis applications"],
  ["csv", "CSV and TSV table view and note embed for Lapis applications"],
  ["comments", "Review mode with threaded comments for any Markdown note"],
  ["transcripts", "Speaker-separated reading view for Markdown transcripts"],
  ["spellcheck", "Harper grammar and spelling diagnostics for open notes"],
  ["wordcount", "Status bar word, character, and reading-time counts"],
]);
const sharedDependencies = new Map([
  [
    "ai",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/agent-skills",
      "@lapis-notes/api/agent-tools",
      "@lapis-notes/api/app-database",
      "@lapis-notes/api/desktop-native",
      "@lapis-notes/api/path",
      "@lapis-notes/api/vault",
      "@lapis-notes/api/workspace-host",
      "@lapis-notes/api/editor/core",
      "@lapis-notes/api/editor/language-service",
    ],
  ],
  [
    "bases",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/editor",
      "@lapis-notes/api/editor/core",
      "@lapis-notes/api/editor/extensions/class-highlighter",
      "@lapis-notes/api/icon",
      "@lapis-notes/api/metadata-value",
    ],
  ],
  ["bookmarks", ["@lapis-notes/api"]],
  ["community", ["@lapis-notes/api"]],
  [
    "graph",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/telemetry",
      "@lapis-notes/api/editor/core",
      "@lapis-notes/api/editor/language-service",
    ],
  ],
  ["history", ["@lapis-notes/api", "@lapis-notes/api/workspace-host"]],
  [
    "markdown",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/agent-tools",
      "@lapis-notes/api/editor",
      "@lapis-notes/api/editor/core",
      "@lapis-notes/api/editor/language-service",
      "@lapis-notes/api/icon",
      "@lapis-notes/api/vault",
      "@lapis-notes/api/workspace-host",
    ],
  ],
  [
    "markdown-lint",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/language-service",
      "@lapis-notes/api/language-service/worker",
      "@lapis-notes/api/workspace-host",
    ],
  ],
  [
    "search",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/agent-skills",
      "@lapis-notes/api/agent-tools",
    ],
  ],
  [
    "slides",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/editor/core",
      "@lapis-notes/api/editor/language-service",
    ],
  ],
  ["pdf", ["@lapis-notes/api", "@lapis-notes/api/workspace-host"]],
  [
    "canvas",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/editor/core",
      "@lapis-notes/api/editor/language-service",
    ],
  ],
  ["docx", ["@lapis-notes/api"]],
  [
    "csv",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/editor/core",
      "@lapis-notes/api/menu",
      "@lapis-notes/api/workspace-host",
    ],
  ],
  ["comments", ["@lapis-notes/api"]],
  ["transcripts", ["@lapis-notes/api"]],
  [
    "source-editor",
    [
      "@lapis-notes/api",
      "@lapis-notes/api/editor",
      "@lapis-notes/api/workspace-host",
    ],
  ],
  ["spellcheck", ["@lapis-notes/api", "@lapis-notes/api/workspace-host"]],
  ["wordcount", ["@lapis-notes/api"]],
]);

const editorSharedDependencies = new Map(
  Object.entries({
    ai: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    bases: [
      "@codemirror/autocomplete",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    bookmarks: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    graph: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    history: [],
    markdown: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    "markdown-lint": [],
    search: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    slides: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    pdf: [],
    canvas: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    docx: [],
    csv: [
      "@codemirror/language",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    comments: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    transcripts: [
      "@codemirror/autocomplete",
      "@codemirror/commands",
      "@codemirror/language",
      "@codemirror/lint",
      "@codemirror/search",
      "@codemirror/state",
      "@codemirror/view",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    "source-editor": [
      "@codemirror/language",
      "@lezer/common",
      "@lezer/highlight",
      "@lezer/lr",
    ],
    spellcheck: [],
    wordcount: ["@codemirror/state", "@codemirror/view"],
  }),
);

const findings = [];
for (const plugin of pluginPackages) {
  const packageRoot = path.join(repositoryRoot, "packages", plugin.directory);
  const packagePath = path.join(packageRoot, "package.json");
  const manifestPath = path.join(packageRoot, "manifest.json");
  const packageJson = JSON.parse(await readFile(packagePath, "utf8"));
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

  const normalizedManifest = normalizeManifest(
    manifest,
    plugin,
    packageJson.version,
  );
  const normalizedPackage = normalizePackage(
    packageJson,
    normalizedManifest,
    plugin,
  );
  await compareOrWrite(packagePath, packageJson, normalizedPackage);
  await compareOrWrite(manifestPath, manifest, normalizedManifest);
  if (normalizedManifest.lapis?.contributes?.agentSkills?.length) {
    const file = path.join(packageRoot, "skills.json");
    const bundles = await readPackagedSkills(packageRoot, normalizedManifest);
    await compareOrWrite(
      file,
      JSON.parse(await readFile(file, "utf8")),
      bundles,
    );
  }
}

if (findings.length) {
  console.error(findings.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    mode === "--write"
      ? `Synchronized ${pluginPackages.length} plugin package manifests.`
      : `Verified ${pluginPackages.length} plugin package manifests.`,
  );
}

function normalizeManifest(manifest, plugin, packageVersion) {
  const declared = sharedDependencies.get(plugin.directory);
  const editor = editorSharedDependencies.get(plugin.directory);
  assert.ok(declared && editor, `Missing host modules for ${plugin.directory}`);
  const packageSharedDependencies = [
    ...declared,
    ...editor,
    ...rendererSharedDependencies
      .get(plugin.directory)
      .map((specifier) =>
        versionedRendererHostSpecifier(specifier, rendererVersion),
      ),
  ];
  const lapis = manifest.lapis ?? {};
  return {
    ...manifest,
    id: plugin.pluginId,
    version: packageVersion,
    minAppVersion: "0.1.0",
    isDesktopOnly: manifest.isDesktopOnly ?? false,
    lapis: {
      ...lapis,
      manifestVersion: 1,
      source: "official",
      locked: false,
      enabledByDefault: true,
      runtime: {
        ...(lapis.runtime ?? {}),
        entries: {
          ...(lapis.runtime?.entries ?? {}),
          workspace: {
            ...(lapis.runtime?.entries?.workspace ?? {}),
            path: "main.mjs",
            format: "esm",
            sharedDependencies: packageSharedDependencies,
            requiresReloadOnUpdate: false,
          },
        },
      },
    },
  };
}

function normalizePackage(packageJson, manifest, plugin) {
  const normalized = { ...packageJson };
  delete normalized.private;
  normalized.name = plugin.packageName;
  normalized.version = manifest.version;
  normalized.description =
    packageJson.description ??
    descriptions.get(plugin.directory) ??
    manifest.description;
  normalized.license = "Apache-2.0";
  normalized.type = "module";
  normalized.repository = {
    type: "git",
    url: "git+https://github.com/lapismd/lapis-plugins.git",
    directory: `packages/${plugin.directory}`,
  };
  normalized.homepage = `https://github.com/lapismd/lapis-plugins/tree/main/packages/${plugin.directory}#readme`;
  normalized.bugs = {
    url: "https://github.com/lapismd/lapis-plugins/issues",
  };
  normalized.publishConfig = { access: "public" };
  normalized.files = [
    "dist",
    "manifest.json",
    "registry.json",
    "registry-content",
    "styles.css",
    "README.md",
    "CHANGELOG.md",
    "LICENSE.md",
    "!dist/**/*.test.*",
    "!dist/**/*.spec.*",
    ...(manifest.lapis?.contributes?.agentSkills?.length
      ? ["skills", "skills.json"]
      : []),
  ];
  normalized.sideEffects = ["**/*.css"];
  normalized.svelte = "./dist/index.js";
  normalized.types = "./dist/index.d.ts";
  normalized.exports = normalizeExports(normalized.exports);
  if (manifest.lapis?.contributes?.agentSkills?.length)
    normalized.exports["./skills.json"] = "./skills.json";
  normalized.scripts = normalizeScripts(packageJson.scripts ?? {});
  moveHostPackagesToPeers(normalized);
  for (const specifier of editorSharedDependencies.get(plugin.directory) ??
    []) {
    normalized.peerDependencies[specifier] =
      sharedEditorHostModules.get(specifier);
  }
  for (const field of [
    "dependencies",
    "optionalDependencies",
    "peerDependencies",
    "devDependencies",
  ]) {
    if (normalized[field]) {
      normalized[field] = normalizeDependencies(
        normalized[field],
        plugin.directory,
      );
    }
  }
  return normalized;
}

function moveHostPackagesToPeers(packageJson) {
  const peerDependencies = { ...(packageJson.peerDependencies ?? {}) };
  for (const field of ["dependencies", "optionalDependencies"]) {
    const dependencies = { ...(packageJson[field] ?? {}) };
    for (const [name, version] of Object.entries(dependencies)) {
      if (
        !name.startsWith("@lapis-notes/") &&
        !sharedEditorHostModules.has(name)
      )
        continue;
      peerDependencies[name] = version;
      delete dependencies[name];
    }
    if (Object.keys(dependencies).length > 0) packageJson[field] = dependencies;
    else delete packageJson[field];
  }
  if (Object.keys(peerDependencies).length > 0) {
    packageJson.peerDependencies = peerDependencies;
  }
}

function normalizeExports(exports) {
  const normalized =
    exports && typeof exports === "object" && !Array.isArray(exports)
      ? { ...exports }
      : {};
  normalized["."] = {
    types: "./dist/index.d.ts",
    svelte: "./dist/index.js",
    import: "./dist/index.js",
    default: "./dist/index.js",
  };
  normalized["./manifest.json"] = "./manifest.json";
  normalized["./registry.json"] = "./registry.json";
  normalized["./styles.css"] = "./styles.css";
  return normalized;
}

function normalizeScripts(scripts) {
  const normalized = { ...scripts };
  normalized.build = "pnpm run prepack";
  normalized.prepack = normalized.prepack?.includes("svelte-package")
    ? normalized.prepack
    : "svelte-package --input src --output dist --tsconfig tsconfig.json && publint";
  if (!normalized.prepack.includes("publint")) {
    normalized.prepack = `${normalized.prepack} && publint`;
  }
  normalized.publint = "publint";
  normalized.pack = "pnpm pack --pack-destination ../../.release/npm";
  if (normalized.check?.includes("packages/plugins/")) {
    normalized.check = normalized.check.replace(
      /pnpm --dir \.\.\/\.\.\/\.\. check:no-tailwind packages\/plugins\/plugin-[^ ]+\/src && /,
      "",
    );
  }
  return normalized;
}

function normalizeDependencies(dependencies, plugin) {
  const normalized = {};
  for (const [name, version] of Object.entries(dependencies).sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    // Canvas uses App editing sessions and conditional text persistence from 0.2.4.
    const canvasApi = plugin === "canvas" && name === "@lapis-notes/api";
    normalized[name] = canvasApi
      ? "^0.2.4 || ^0.4.0 || ^0.6.0"
      : (pluginFrameworkPeerVersions.get(plugin)?.get(name) ??
        frameworkPackageVersions.get(name) ??
        version);
  }
  return normalized;
}

async function compareOrWrite(filePath, current, normalized) {
  const expected = `${JSON.stringify(normalized, null, 2)}\n`;
  if (mode === "--write") {
    await writeFile(filePath, expected);
    return;
  }
  const actual = `${JSON.stringify(current, null, 2)}\n`;
  if (actual !== expected) {
    findings.push(
      `${path.relative(
        repositoryRoot,
        filePath,
      )} is not synchronized; run pnpm packages:sync`,
    );
  }
}
