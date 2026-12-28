# Changelog

## 0.4.1 - 2026-12-28

### Added

- Added `--fresh-session` to skip stale persisted ACP sessions and replace each mapping after a new session starts.

### Fixed

- Fixed generated Feishu Bot AppLinks to use the supported `openId` parameter.

## 0.4.0 - 2026-12-28

### Added

- Added Windows and Linux CI checks for dependency installation, TypeScript compilation, CLI startup, and npm package contents.
- Added a manual GitHub Actions workflow for token-free npm trusted publishing from `main`.
- Added an MIT license, contribution guide, structured bug report, and usage feedback forms.
- Added security, privacy, and troubleshooting guidance for local credentials, session data, agent permissions, and working-directory access.

### Changed

- Aligned the supported Node.js versions with the runtime requirements of the prompt dependency.

### Security

- Updated the Lark SDK, setup CLI, prompts, and Zod dependencies.
- Pinned patched transitive versions of `protobufjs`, `qs`, and `ws`.

## 0.3.0

### Features

- Session persistence — conversations survive lark-acp restarts via `~/.lark-acp/sessions.json`.
- Session resume/load — automatically tries `resumeSession` or `loadSession` on reconnect, falls back to new session.

### Bug Fixes

- Fixed capability detection using wrong property path on `InitializeResponse`.
- Fixed `loadSession` missing required `cwd` and `mcpServers` params.
- Fixed non-Error objects logged as `[object Object]`.

## 0.2.0

### Features

- Agent-specific authentication hints — auth failures now show actionable remediation (e.g., `Run "claude" in a terminal and complete the login flow first`) in both the console and the Feishu reply.
- CLI argument validation — `--agent`, `--cwd`, `--idle-timeout`, and `--max-sessions` validate values upfront with descriptive error messages.
- `--cwd` validation — verifies the directory exists before starting.
- `lark-acp help` subcommand — works alongside `--help`.
- Expanded help text with usage examples and clearer option descriptions.

### Bug Fixes

- Agent crashes and authentication errors are now distinguished in Feishu replies (previously both shown as generic "Agent error").
- Agent spawn errors (init, auth, session creation) are caught individually with clear messages instead of unhandled exceptions.
- Unknown CLI flags now print a helpful hint to run `--help` instead of silently failing.

## 0.1.0

### Features

- Bridge Feishu/Lark messages to any ACP-compatible agent via WebSocket long connection.
- Built-in presets: `copilot`, `claude`, `codex`, `gemini`, `opencode`.
- Interactive first-run setup via `lark-cli` browser OAuth.
- Per-user sessions with idle timeout and eviction.
- Auto-forwarding of agent thoughts, tool calls, and diffs.
- Auto-allow permission requests from agents.
- Markdown reply formatting for Feishu rich text.
