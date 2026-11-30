# Wealthsimple Marketplace

Plugin packages for Wealthsimple's MCP server at
`https://mcp.wealthsimple.com/mcp`.

## Plugins available for

- ChatGPT
- Codex
- Claude

## Add the marketplace

Marketplace source:

```text
https://github.com/wealthsimple-community/wealthsimple-marketplace
```

### ChatGPT

1. Open **Admin → Plugins → Add → Import marketplace**.
2. Enter the marketplace source above and leave the path blank.
3. Install **Wealthsimple** from the imported marketplace.

### Codex

```bash
codex plugin marketplace add https://github.com/wealthsimple-community/wealthsimple-marketplace
codex plugin add wealthsimple@wealthsimple-marketplace
```

Confirm the connection is available:

```bash
codex mcp list
```

### Claude

In Claude Desktop or claude.ai:

1. Open **Customize → Plugins → Add → Add marketplace**.
2. Enter the marketplace source above.
3. Install **Wealthsimple**.

For Claude Code:

```bash
claude plugin install wealthsimple \
  --marketplace wealthsimple-community/wealthsimple-marketplace \
  --scope user
```

## Connect Wealthsimple

After installing the plugin, open the client's plugin or connector settings,
connect Wealthsimple, and complete OAuth in your browser. You can disconnect at
any time from the same settings.
