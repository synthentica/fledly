---
name: fledly-my-numbers
description: Read an iOS developer's own App Store Connect downloads, proceeds and RevenueCat MRR with Fledly's MCP tools and tie them to listing changes and finished ASO tips. Use when the user asks how many downloads or how much revenue their own app made, whether a metadata change or tip moved downloads, how this week compares with last week, or which storefronts bring their downloads.
---

# Your numbers with Fledly

The user's real numbers, not estimates: daily first-time downloads, redownloads, in-app purchase units and developer proceeds from their App Store Connect Sales and Trends report, plus RevenueCat MRR, active subscriptions and trials. Needs Fledly's MCP server (`https://fledly.app/mcp`) and a Pro or Studio plan with App Store Connect connected on fledly.app (Settings, Connections). If the tools are missing, follow the setup in the `fledly` skill.

## Steps

For a Monday check-in, use `your_numbers` from `get_weekly_brief` if it already covers the app, periods and metrics requested. Skip the other reads in that case. For a numbers-only question, use step 2 alone once the app is clear.

1. **Which app.** Pass the user's App Store ID or link directly to `get_my_numbers`. Use `get_my_apps` only to resolve an unclear target.
2. **The numbers.** `get_my_numbers` with `app` and `days` (28 by default, up to 365). It returns `last_7_days` and `last_28_days` against the period before, `daily`, `top_storefronts_28_days`, `revenuecat.latest` and `markers` (days the listing changed or a tip was marked done).
   - `locked: true`: the plan has no access. Say it is on Pro and Studio, once, with https://fledly.app/pricing.
   - Nothing connected: tell the user where to connect (Settings, Connections on fledly.app) and that Fledly then loads the last 90 days.
3. **Cause and effect.** For a change review, compare the 7 days before and after each marker. Reuse one matching report per app, store and time window across markers. `get_app_tips` gives the same comparison per change in `did_it_help` (downloads next to the rank moves), and `get_competitor_report` shows whether a competitor changed its listing in the same days.

## Output

Include only the requested sections.

```
<App>, through <day> (Apple's report)
Last 7 days: <downloads> downloads (<+/-%>), <proceeds> proceeds (<+/-%>)
Last 28 days: <downloads> downloads, <proceeds> proceeds
MRR: <mrr> · <active subscriptions> active · <trials> in trial (RevenueCat, <day>)
Top storefronts: <store> <downloads>, …

What changed around it
- <day>: <listing change or tip>: downloads 7 days before <n>, after <n> (<+/-%>)
```

## Rules

- These are the user's own reported numbers: quote them as numbers, not estimates. Fledly's market revenue figures (other apps) remain estimates.
- Apple reports a day the next morning Pacific time, so yesterday is often missing. Say "through <day>".
- Downloads are first-time downloads; redownloads are separate and updates are never counted.
- Proceeds are what Apple pays the developer, converted to USD at the day's reference rate.
- A change and a move in downloads in the same week are a correlation, not proof: seasonality, featuring and ads move downloads too.
- The numbers are private to the user. Don't paste them anywhere public unless the user asks.
