# Remove OpenAI Scope Overrides Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove unused OpenAI OAuth scope overrides and ship a refreshed Wealthsimple plugin ZIP.

**Architecture:** Delete the two unsupported properties at the manifest boundary and delete only their matching validator requirements. Rebuild the existing distribution archive directly from the plugin directory, then verify source/archive parity.

**Tech Stack:** JSON, Node.js ESM, Claude plugin validator, ZIP CLI

**Spec:** `docs/superpowers/specs/2026-12-10-remove-openai-scope-overrides-design.md`

## Global Constraints

- Preserve all MCP and OAuth fields except `baseScopes` and `defaultScopes`.
- Preserve unrelated uncommitted work in `plugins/wealthsimple/mcp.json` and `scripts/validate.mjs`.
- Add no dependencies or permanent tests.
- Work in the current checkout; do not stage, commit, or push.
- Build archive contents at ZIP root, not under a `wealthsimple/` directory.

## Review Focus

- Source config still contains either scope property: targeted source assertion must fail before and pass after edits.
- Validator still requires omitted properties: `node scripts/validate.mjs` must pass after edits.
- Another OAuth value changes accidentally: existing validator must continue checking all retained values.
- ZIP contains stale configuration: archived `mcp.json` must exactly match source.
- ZIP layout or bytes are invalid: `unzip -t` must pass and `mcp.json` must exist at archive root.

---

### Task 1: Remove scope overrides and rebuild plugin archive

**Files:**
- Modify: `plugins/wealthsimple/mcp.json:8-31`
- Modify: `scripts/validate.mjs:57-79`
- Replace generated artifact: `dist/wealthsimple.zip`

**Interfaces:**
- Consumes: Existing `mcpServers.wealthsimple.extensions["com.openai"].auth` manifest shape.
- Produces: Same manifest shape without `baseScopes` or `defaultScopes`; validator accepts that exact shape; ZIP mirrors `plugins/wealthsimple/`.

- [ ] **Step 1: Run the targeted assertion and verify RED**

```bash
node --input-type=module - <<'NODE'
import { readFile } from "node:fs/promises";

const mcp = JSON.parse(await readFile("plugins/wealthsimple/mcp.json", "utf8"));
const auth = mcp.mcpServers.wealthsimple.extensions["com.openai"].auth;
if ("baseScopes" in auth || "defaultScopes" in auth) {
  throw new Error("OpenAI auth still declares scope overrides");
}
NODE
```

Expected: FAIL with `OpenAI auth still declares scope overrides` because both properties currently exist.

- [ ] **Step 2: Remove the source properties**

Delete the complete `baseScopes` and `defaultScopes` arrays from `plugins/wealthsimple/mcp.json`. Leave `client.mode` as `"cimd"` and preserve every other value.

- [ ] **Step 3: Align validation with the intended manifest**

Delete `requiredScopes` and the two `JSON.stringify(...)` comparisons from `scripts/validate.mjs`. Keep `auth.client?.mode !== "cimd"` as the final auth condition.

- [ ] **Step 4: Rerun the targeted assertion and verify GREEN**

Run the command from Step 1.

Expected: exit 0 with no output.

- [ ] **Step 5: Run repository validation**

Run: `node scripts/validate.mjs`

Expected: exit 0 ending with `✔ marketplace files and Claude plugins validate`.

- [ ] **Step 6: Rebuild the distribution archive without stale entries**

```bash
rm -f dist/wealthsimple.zip
(cd plugins/wealthsimple && zip -qr ../../dist/wealthsimple.zip .)
```

Expected: `dist/wealthsimple.zip` exists and contains plugin files at archive root.

- [ ] **Step 7: Verify archive integrity, layout, and source parity**

```bash
unzip -t dist/wealthsimple.zip
unzip -Z1 dist/wealthsimple.zip | grep -qx 'mcp.json'
unzip -p dist/wealthsimple.zip mcp.json | diff -u plugins/wealthsimple/mcp.json -
unzip -p dist/wealthsimple.zip mcp.json | node -e '
const fs = require("node:fs");
const mcp = JSON.parse(fs.readFileSync(0, "utf8"));
const auth = mcp.mcpServers.wealthsimple.extensions["com.openai"].auth;
if ("baseScopes" in auth || "defaultScopes" in auth) {
  throw new Error("archive still declares scope overrides");
}
'
```

Expected: all commands exit 0; archive test reports no errors; diff and assertions print no failures.

- [ ] **Step 8: Review final diff and artifact metadata**

Run: `git diff -- plugins/wealthsimple/mcp.json scripts/validate.mjs && ls -lh dist/wealthsimple.zip`

Expected: diff removes only scope arrays and matching validation; rebuilt ZIP has non-zero size. No commit step: user has not authorized staging or commits.
