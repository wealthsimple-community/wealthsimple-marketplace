#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const marketplaceFiles = [
  {
    file: ".agents/plugins/marketplace.json",
    manifest: "plugin.json",
    sourceFor: (plugin) => plugin.source?.source === "local" ? plugin.source.path : undefined,
  },
  {
    file: ".claude-plugin/marketplace.json",
    manifest: ".claude-plugin/plugin.json",
    sourceFor: (plugin) => plugin.source,
  },
];

const fail = (message) => {
  console.error(`✖ ${message}`);
  process.exit(1);
};
const exists = (file) => fs.access(file).then(() => true, () => false);
const isName = (value) => typeof value === "string" && value.trim().length > 0;

for (const { file, manifest, sourceFor } of marketplaceFiles) {
  let marketplace;
  try {
    marketplace = JSON.parse(await fs.readFile(path.join(root, file), "utf8"));
  } catch (error) {
    fail(`${file} could not be read as JSON: ${error.message}`);
  }

  if (!isName(marketplace.name) || !Array.isArray(marketplace.plugins) || !marketplace.plugins.length) {
    fail(`${file} must have a name and at least one plugin`);
  }

  for (const plugin of marketplace.plugins) {
    const source = sourceFor(plugin);
    if (!isName(plugin.name) || typeof source !== "string") {
      fail(`${file} has a plugin without a name or local source`);
    }
    if (!(await exists(path.join(root, source, manifest)))) {
      fail(`${file} plugin ${plugin.name} points to missing ${source}/${manifest}`);
    }
  }
}

for (const target of [".", "plugins/wealthsimple", "plugins/wealthsimple/skills"]) {
  const result = spawnSync("claude", ["plugin", "validate", "--strict", target], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.error) fail(`could not run claude: ${result.error.message}`);
  if (result.status !== 0) process.exit(result.status ?? 1);
}

console.log("✔ marketplace files and Claude plugins validate");
