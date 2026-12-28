# Fledly for AI agents

[Fledly](https://fledly.app) gives your AI assistant access to iOS App Store market data. Compare app ideas against a solo build schedule, investigate a drop in downloads or check which market to localize next.

The hosted MCP server at `https://fledly.app/mcp` supplies the data. This package includes a guide to choosing the right tool and 18 workflows for research, launches and growth.

Sign in with your Fledly account the first time a tool runs. A free account works, and there is no API key to paste.

## Install

| You use | Install |
| --- | --- |
| Antigravity (Google) | `agy plugin install https://github.com/synthentica/fledly` |
| Claude.ai, Claude Desktop | Settings > Connectors: add Fledly from the directory, or add a custom connector with `https://fledly.app/mcp` |
| Claude Code | `claude mcp add --transport http fledly https://fledly.app/mcp`, or the plugin: `/plugin marketplace add synthentica/fledly`, then `/plugin install fledly@fledly` |
| Cursor | Install Fledly from the Cursor Marketplace, or add the server to `~/.cursor/mcp.json` (below) |
| Gemini CLI | `gemini extensions install https://github.com/synthentica/fledly`, then run `/mcp auth fledly` in Gemini CLI to sign in |
| Hermes Agent | [Check your Hermes version and choose a connection](#hermes-agent) |
| OpenCode | `opencode plugin opencode-fledly` |
| Any agent with skills (Cursor, Codex, Claude Code and others) | `npx skills add synthentica/fledly` (the skills only; add the MCP server too) |
| ChatGPT and other MCP clients | Add a remote MCP server or connector with `https://fledly.app/mcp` |

### Cursor

`~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "fledly": { "url": "https://fledly.app/mcp" }
  }
}
```

Open Cursor Settings > MCP and sign in to Fledly when Cursor asks.

### Hermes Agent

Use **Hermes Agent 1.0.0 or newer** for both setup options. Check with `hermes --version` before installing directly from GitHub. Choose one connection per profile.

Both options set `trust: untrusted`. Hermes asks for approval before account changes and buyer panel runs, subject to your saved permissions. It may also ask before reads. Choose one-time approval if you want to review each request.

**Before you share a draft.** The `check_metadata` tool sends the fields you supply to `https://fledly.app/mcp`. These can include unpublished titles, subtitles, private App Store keywords and the locale, even when the assistant reads them from local Fastlane files. The `build_keyword_field` tool can also send the app name and proposed keywords. If the draft must stay local, skip these tools and ask for a local review.

#### Plugin with 19 skills

Use Node.js 20 or newer with `npx` on your `PATH`.

```bash
hermes plugins install synthentica/fledly --no-enable
hermes plugins enable fledly
```

Start a new session. The first time the server starts, your browser opens the Fledly sign-in page; sign in and approve. The token is kept and refreshed, so you sign in once. If the tools don't show up after you sign in, run `/reload-mcp`.

The Hermes package is `plugin.json`, `mcp.json` and the skills in `skills/`. It ships no code of its own. Before you install, know that:

- `mcp.json` runs the pinned `mcp-remote@0.15.2` through `npx`, which downloads it from npm on first use. It opens a local callback port for the sign-in and stores the OAuth tokens in `~/.mcp-auth`.
- Every tool call goes to `fledly.app` and acts on your own Fledly account. The server decides the tool set at runtime, so the pinned commit doesn't cover it.
- `track_app`, `track_keywords`, `untrack_keyword`, `track_competitor`, `untrack_competitor`, `save_idea`, `save_my_profile`, `mark_keyword` and `mark_tip_done` change tracking, saved ideas, profile details, keyword notes or tip status. Ask before changing account data. `test_idea_with_buyers` runs a simulated panel and consumes one monthly panel credit. Run it only on explicit request.
- The package sends no telemetry.

#### Manual OAuth connection

For a direct connection without the plugin, merge this entry into your active Hermes profile’s `config.yaml` (by default `~/.hermes/config.yaml`). If you already have an `mcp_servers` section, add or update just the `fledly` entry under it. A manual entry takes precedence over the plugin, so keep `trust: untrusted` even if you previously connected with the CLI.

```yaml
mcp_servers:
  fledly:
    url: https://fledly.app/mcp
    auth: oauth
    trust: untrusted
```

Start a new session and follow the Hermes OAuth sign-in prompt.

### OpenCode

```sh
opencode plugin opencode-fledly
```

or add it to `opencode.json` (project) or `~/.config/opencode/opencode.json` (global):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["opencode-fledly"]
}
```

Restart OpenCode. The first Fledly tool call opens the sign-in page; you can also sign in ahead of time with `opencode mcp auth fledly`. `opencode mcp list` shows the connection, `opencode mcp logout fledly` signs out. Without the plugin:

```json
{
  "mcp": {
    "fledly": { "type": "remote", "url": "https://fledly.app/mcp" }
  }
}
```

## Skills

| Skill | Use it for |
| --- | --- |
| `fledly` | Which Fledly tool answers which question (the umbrella skill) |
| `fledly-idea-finder` | Compare projects by time, solo scope and dependencies |
| `fledly-download-review` | Investigate losses over two complete reporting weeks |
| `fledly-next-country` | Check download traction and local searches before translating |
| `fledly-growth-experiment` | Preview a weekly change or check an active test |
| `fledly-price-test` | Review aggregated visits and signups for a Launch Kit |
| `fledly-revenue-goal` | Estimate subscriber targets at different prices |
| `fledly-aso-audit` | A scored review of your App Store listing and the fixes in order of impact |
| `fledly-keyword-research` | Which searches to target, how crowded each is, where you rank |
| `fledly-metadata-rewrite` | Title, subtitle and 100-character keyword field within Apple's limits |
| `fledly-competitor-watch` | What competitors changed, where they outrank you, words they use that you don't |
| `fledly-app-idea-validation` | Build, consider or skip: young earners, prices, complaints and red flags for an idea |
| `fledly-launch-plan` | First listing, target searches and a launch-week checklist for a new app |
| `fledly-localization` | Which languages each App Store indexes and extra keyword fields from cross-localization |
| `fledly-weekly-review` | Monday check-in: what moved, what competitors did, what to do this week |
| `fledly-subscription-pricing` | What the niche charges and which pricing model earns |
| `fledly-market-pulse` | Top charts, new apps that earn and hot categories in one store |
| `fledly-my-numbers` | Your own App Store Connect downloads and proceeds and RevenueCat MRR, next to your listing changes (Pro, Studio) |
| `fledly-ai-visibility` | Whether ChatGPT and Claude recommend your app, and which sources they cite (Pro, Studio) |

Market revenue figures are estimates from chart positions. Connected sales and first downloads come from the user's reports.

## Try

- "Which iPhone apps released this year already earn over $50k a month in the US?"
- "Show Fledly's top proven app ideas I could build alone, and the competitors behind each one."
- "Compare an aesthetic camera and a retro music player for iPhone in the US. Which fits a four-week solo project?"
- "Check my title, subtitle and keyword field against Apple's limits and build a better keyword field."
- "What did my competitors change in their App Store listings this week?"

## What's in this repo

| Path | For |
| --- | --- |
| `skills/` | The skills, shared by every client |
| `.antigravity-plugin/plugin.json`, `mcp_config.json` | Google Antigravity plugin (skills + hosted MCP server) |
| `plugin.json`, `mcp.json` | Agent Plugins v1 package (Hermes Agent) |
| `.cursor-plugin/`, `cursor-mcp.json` | Cursor Marketplace plugin (skill + hosted MCP server) |
| `claude/`, `.claude-plugin/marketplace.json` | Claude Code plugin (copy of the skills + hosted MCP server) and its marketplace |
| `.mcp.json` | Project MCP config for clients that read it from the repo root |
| `index.js`, `package.json` | The `opencode-fledly` npm package for OpenCode |
| `gemini-extension.json` | Gemini CLI extension (skill + hosted MCP server) |
| `GEMINI.md` | Context for Gemini CLI (how to use the Fledly tools) |

Tools, data coverage and privacy: https://fledly.app/docs/mcp/. Support: hello@fledly.app.

## License

MIT

## Questions for a connected app

- Where did first downloads fall last week? Show the net change and the strongest clue.
- Which country has evidence for a translation? Separate local searches from downloads.
- Is there a test running? If not, suggest one change and a measure.
- Which unbranded AI question should I improve? Check earlier changes first.

Reports depend on workspace access, plan and available history. These questions read existing evidence. They do not start experiments, generate new scans or spend panel credits. Launch Kit owners can also compare aggregate signups by price without sharing visitor addresses.
