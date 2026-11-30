# Wealthsimple

Connect your Wealthsimple account to supported AI assistants and ask about your
accounts, balances, transactions, spending, and recurring payments. This plugin
bundles a remote MCP connection with an onboarding skill
that helps the assistant verify the connection and explain what is available.

## Access and data

The plugin connects to Wealthsimple's MCP server at
`https://mcp.wealthsimple.com/mcp`. You must sign in to Wealthsimple and approve
the connection before the assistant can access your data. It can access only
data available to your connected account.

The plugin files contain no runtime code and store no account data. They tell
the assistant when and how to request data from the Wealthsimple MCP server.

## Install with Claude Code

```text
/plugin install wealthsimple --marketplace wealthsimple-community/wealthsimple-marketplace
```

Open `/mcp`, connect Wealthsimple, and complete OAuth in your browser.

You can disconnect at any time from your assistant's plugin or connector
settings. See Wealthsimple's [privacy policy](https://www.wealthsimple.com/en-ca/legal/privacy),
[terms of service](https://www.wealthsimple.com/en-ca/legal/terms), and
[MCP documentation](https://mcp.wealthsimple.com/docs). For help, contact
[Wealthsimple support](https://www.wealthsimple.com/en-ca/contact).
