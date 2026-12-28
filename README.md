# lark-acp

[![npm](https://img.shields.io/npm/v/feishu-acp)](https://www.npmjs.com/package/feishu-acp)
[![npm downloads](https://img.shields.io/npm/dm/feishu-acp)](https://www.npmjs.com/package/feishu-acp)
[![CI](https://github.com/JiaqiZhang-Dev/lark-acp/actions/workflows/ci.yml/badge.svg)](https://github.com/JiaqiZhang-Dev/lark-acp/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Use AI coding agents (Copilot, Claude, Codex, Gemini…) directly from Feishu/Lark — no server, no webhook, runs on your machine.

![lark-acp connecting a Feishu conversation to an ACP-compatible coding agent](image.png)

## How it works

Feishu message → WebSocket long connection → ACP agent subprocess → reply back to Feishu

No public endpoint needed. The bridge runs locally and connects out.

## Requirements

- **Node.js 20.17+, 22.13+, or 23.5+**
- **An ACP-compatible agent** installed and authenticated (e.g. `gh copilot`, `claude`, `gemini`)
- **A Feishu account** — personal or enterprise, created automatically on first run via `lark-cli`

## Quick Start

```bash
npx feishu-acp@latest --agent copilot
```

First run opens an interactive setup to create or connect your Feishu bot.

Verify the CLI before setup:

```bash
npx feishu-acp@latest --help
```

## Agents

| Preset | Agent |
|---|---|
| `copilot` | GitHub Copilot CLI |
| `claude` | Claude Code |
| `codex` | OpenAI Codex CLI |
| `gemini` | Gemini CLI |
| `opencode` | OpenCode |

```bash
npx feishu-acp agents   # list all presets
```

Custom command also works:

```bash
npx feishu-acp --agent "npx my-agent --acp"
```

## Options

| Flag | Description | Default |
|---|---|---|
| `--agent <preset\|cmd>` | Agent to run (required) | — |
| `--cwd <dir>` | Working directory for the agent | `process.cwd()` |
| `--setup` | Re-run Feishu bot setup | — |
| `--idle-timeout <min>` | Session idle timeout in minutes (`0` = unlimited) | `1440` |
| `--max-sessions <n>` | Max concurrent user sessions | `10` |
| `--fresh-session` | Do not resume stored ACP sessions during this run; new sessions still replace stored mappings | — |
| `--hide-thoughts` | Don't forward agent reasoning to Feishu | — |

## Feishu App Setup

First run handles this automatically via `lark-cli` browser OAuth. To set up manually:

1. [Create a self-built app](https://open.feishu.cn/app) on Feishu Open Platform
2. Enable **Bot** capability
3. Add permissions: `im:message`, `im:message:send_as_bot`, `im:message.react:create`
4. Subscribe to event `im.message.receive_v1` using **long connection** mode
5. Run `npx feishu-acp setup` → choose "existing app"

Credentials are saved to `~/.lark-channel/config.json` and auto-loaded on next run.

## Security and Privacy

- lark-acp runs on your machine and does not operate an additional hosted relay. Messages still pass through Feishu/Lark and the selected agent provider.
- Feishu App credentials are stored as plain JSON in `~/.lark-channel/config.json` and `~/.lark-acp/config.json`. Protect these files and never include them in logs, issues, or commits.
- lark-acp stores user-to-session mappings and working directories in `~/.lark-acp/sessions.json`. The selected agent can store its own history separately.
- ACP permission requests are automatically approved, and the built-in Copilot preset uses `--yolo`. The `--cwd` option sets the initial working directory but does not restrict filesystem access. Run only trusted agents, and use a restricted OS account, container, or virtual machine when isolation is required.
- Use `--hide-thoughts` if agent thought chunks must not be forwarded to Feishu.

## Troubleshooting

### The agent does not start

Run the selected agent directly in a terminal and complete its authentication flow. Then start lark-acp again.

### The bot receives no messages

Confirm that the Feishu app has Bot capability, the required message permissions, and the `im.message.receive_v1` long-connection event subscription.

### The agent uses the wrong project

Set the working directory explicitly:

```bash
npx feishu-acp@latest --agent copilot --cwd /path/to/project
```

### A restored agent session uses stale context or an unavailable model

Start the bridge with `--fresh-session`. While that process runs, it creates new ACP sessions instead of restoring persisted ones. Each successfully created session replaces that user's stored mapping.

```bash
npx feishu-acp@latest --agent copilot --fresh-session
```

### The CLI reports an unknown option

Run `npx feishu-acp@latest --help` and confirm that npm installed the latest published version.

## Development

```bash
git clone https://github.com/JiaqiZhang-Dev/lark-acp.git
cd lark-acp
npm ci
npm run build          # compile TypeScript → dist/
npm run dev            # watch mode
node dist/bin/lark-acp.js --agent copilot
```

## Feedback and Contributing

Report problems with the [bug report form](https://github.com/JiaqiZhang-Dev/lark-acp/issues/new?template=bug_report.yml) and share use cases through the [usage feedback form](https://github.com/JiaqiZhang-Dev/lark-acp/issues/new?template=usage_feedback.yml). Contributions are welcome; read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Acknowledgements

Inspired by [wechat-acp](https://github.com/formulahendry/wechat-acp) — the original project that bridges WeChat to ACP agents. lark-acp brings the same idea to Feishu/Lark.

## License

[MIT](LICENSE)
