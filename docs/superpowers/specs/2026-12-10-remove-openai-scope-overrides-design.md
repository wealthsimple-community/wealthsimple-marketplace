# Remove OpenAI Scope Overrides Design

## Intent and why

Remove `baseScopes` and `defaultScopes` from Wealthsimple's OpenAI OAuth extension because OpenAI does not consume them. Rebuild the distributable plugin archive so source and shipped configuration match.

## Goals

- Remove both scope override properties from `plugins/wealthsimple/mcp.json`.
- Stop `scripts/validate.mjs` from requiring those properties.
- Preserve every other MCP and OAuth setting.
- Replace `dist/wealthsimple.zip` with an archive built from the updated plugin directory.

## Non-goals and anti-goals

- Do not change OAuth endpoints, resource, authorization server, client mode, or MCP URL/type.
- Do not change server-side OAuth scopes or Claude plugin configuration.
- Do not add dependencies, abstractions, or a permanent test for this trivial configuration deletion.
- Do not produce an archive containing stale files or an extra top-level directory.

## Constraints

- Work in the current checkout because both target files already contain relevant uncommitted user changes.
- Preserve unrelated uncommitted files and edits.
- Use the existing validator plus targeted source/archive assertions.
- Do not commit, stage, or push without explicit authorization.

## Approaches

1. **Remove only the manifest properties.** Smallest source diff, but the current validator would reject the intended configuration.
2. **Remove the properties and their validator requirements.** Chosen. Keeps validation aligned with the supported OpenAI config while preserving all remaining checks.
3. **Add optional scope-aware validation.** Rejected because no supported behavior needs these unused properties.

## Verification

First run a targeted assertion that fails while either property remains. After the edits, rerun it, run `node scripts/validate.mjs`, rebuild the archive from `plugins/wealthsimple/`, test archive integrity, compare archived `mcp.json` with source, and assert the archived auth object also omits both properties.
