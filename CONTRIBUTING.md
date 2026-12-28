# Contributing to lark-acp

Thank you for helping improve lark-acp. Bug reports, usage feedback, documentation updates, and focused code changes are welcome.

## Report an Issue

Use the bug report or usage feedback form. Remove App IDs, App Secrets, access tokens, private messages, internal repository details, and other sensitive data before submitting.

Include the lark-acp version, operating system, Node.js version, selected agent, reproduction steps, expected behavior, and actual behavior when reporting a bug.

## Development Setup

```bash
git clone https://github.com/JiaqiZhang-Dev/lark-acp.git
cd lark-acp
npm ci
npm run build
node dist/bin/lark-acp.js --help
npm pack --dry-run
```

Use Node.js 20.17+, 22.13+, or 23.5+. Keep changes focused and follow the existing TypeScript style.

## Pull Requests

- Open an issue first for substantial behavior changes.
- Keep each pull request focused on one problem.
- Run `npm run build` before submitting.
- Update the README and changelog when user-facing behavior changes.
- Do not include credentials, private conversations, internal company information, or generated build output.

## Community Expectations

Communicate respectfully and provide enough context for others to reproduce or review the change.
