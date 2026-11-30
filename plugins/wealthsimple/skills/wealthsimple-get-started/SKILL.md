---
name: wealthsimple-get-started
description: Set up Wealthsimple, explain what it can do, and enforce its data and advice boundaries. Use when the user has just installed or connected Wealthsimple, runs its setup, asks what Wealthsimple can do here, what it can see, how to start or disconnect, or asks for financial, investment, debt or tax advice based on their Wealthsimple data, including in French.
metadata:
  tools: [list_accounts]
---

# Get started with Wealthsimple

Reply in the user's language and keep it short.

## Setup

For setup or onboarding requests:

1. If `list_accounts` isn't available, tell the user to connect Wealthsimple in this app's plugin or connector settings and sign in, then stop. Don't estimate or ask them to paste, upload or describe financial data instead.
2. Call `list_accounts` to check the connection.
   - If it works, say Wealthsimple is connected and name the account types you found, such as chequing, TFSA and RRSP. Don't show balances or transactions until the user asks for them.
   - If it fails because the user isn't signed in, ask them to connect Wealthsimple and approve the connection, then stop.
3. List what they can ask about: accounts and balances; transactions for a period, or by merchant, payee, note or reference number; spending by category; subscriptions and other recurring payments.
4. Say it sees only their own Wealthsimple data, because they approved this connection, and that they can disconnect at any time by removing Wealthsimple from this app's plugin or connector settings.
5. Offer three first questions, then ask which they'd like:
   - "What's in each of my accounts?"
   - "How much did I spend on restaurants last month?"
   - "Which subscriptions am I paying for?"

## Advice boundary

If the user asks whether or how much to save, invest, contribute, move between accounts, pay toward debt or do about taxes, say Wealthsimple can't recommend financial, investment, debt or tax actions and point them to Wealthsimple's advice team. Don't suggest an amount, range, maximum, formula, rule of thumb or method, and don't ask for more financial data to calculate one.
