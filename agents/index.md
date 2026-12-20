# Quickstart for coding assistants

This guide is for developers and coding assistants such as Codex or ChatGPT. It uses the released Xpell SDK 2.1.0 from the public npm registry, not the historical Codex skill or Visual Xpell preview. [Xpell 2.2.0](https://xpell.ai/releases/2.2.0/) is the current stable SDK. Keep the 2.1.0 pins below when reproducing this verified quickstart.

## Find the right repository

| What to build | Published package | Where to look |
| --- | --- | --- |
| Runtime state, events, and objects | `@xpell/core@2.1.0` | [Xpell Core source](https://github.com/xpell-ai/xpell-core) |
| Browser views and interfaces | `@xpell/ui@2.1.0` | [XUI source](https://github.com/xpell-ai/xpell-ui) |
| Node.js services and transport | `@xpell/node@2.1.0` | [XNode source](https://github.com/xpell-ai/xnode) |
| Tool-using agents | `@xpell/agent@2.1.0` | [Versioned npm package](https://www.npmjs.com/package/@xpell/agent/v/2.1.0) · [XAgent source](https://github.com/xpell-ai/xagent) |

Start an application in your own Git repository and install published packages from npm. Clone a component repository only if you want to inspect or contribute to its source. For exact API names, use the installed version's exports and types; a GitHub default branch can be ahead of npm.

## Create and verify a minimal project

Prerequisites: Git, npm, and Node.js. The example below was tested on Node.js 22.23.1. In an existing repo, use the project's own package manager and conventions; these commands are for a new directory.

```sh
mkdir xpell-first-app
cd xpell-first-app
git init
printf 'node_modules/\n' > .gitignore
npm init -y
npm install --save-exact @xpell/core@2.1.0

cat > first-app.mjs <<'APP'
import { XData } from '@xpell/core';

XData.set('orders', 1);
XData.set('orders', XData.get('orders') + 1);
console.log('Orders:', XData.get('orders'));
APP

node first-app.mjs
```

Expected output: `Orders: 2`. This is in-memory runtime state. No AI credentials, server, or editor are required. Keep the npm lockfile with the app; keep dependencies out of Git.

## Give your coding assistant a concrete task

> In a new local Git project, follow the [Xpell quickstart for coding assistants](https://xpell.ai/agents/index.md) and build the runnable XData example with `@xpell/core@2.1.0`. Run it and report the observed output and package version. Then explain which Xpell package you would add for my next requirement, using the release notes and versioned API. Do not push or deploy without my approval.

For an existing project, have the assistant read that repository's guidance (including `AGENTS.md` if present), inspect its dependencies, and make the smallest change that meets the task.

## Go further

- [Run your first XAgent](https://xpell.ai/agents/hello-xagent/): Start an XAgent with the released ADK and run one local mock turn. The XData example above does not start an agent.

- [SDK quickstart](https://xpell.ai/getting-started/#install-sdk)
- [Xpell 2.1.0 release and full package list](https://xpell.ai/releases/2.1.0/)
- [Architecture and released vs. illustrative examples](https://xpell.ai/architecture/)
