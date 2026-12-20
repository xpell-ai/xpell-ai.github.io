# For AI Coding Agents: Xpell 2.2.0

The open runtime for apps, agents, and connected systems. Use the public npm SDK release 2.2.0 and exact version pins. The no-key agent demo uses Node 22 or 24; validated on Node 24.24.0 and npm 11.21.3.

## Run the first agent

Follow [Build an AI Agent](https://xpell.ai/build/agent/), use the files verbatim and expect `Hello from XAgent`. The test uses a temporary loopback listener and does not require a provider key, private repository, starter, editor or separately installed database. The typed read-tool sample independently proves valid input, invalid-input rejection and policy denial; it does not imply the mock model invokes a tool.

## Sources and contracts

- [Build an AI Agent](https://xpell.ai/build/agent/): Empty npm project; deterministic 2.2.0 agent, host-controlled read tool, valid and denied cases.
- [Getting Started](https://xpell.ai/getting-started/): Pick the agent, Core app, connected service or Visual Xpell developer preview.
- [Package catalog](https://xpell.ai/packages/): All 12 exact SDK packages, roles, engines, examples and public sources.
- [Versioned package manifest inventory](https://xpell.ai/packages/2.2.0.json): Imports, exports, license and dependency ranges for the exact release.
- [Xpell 2.2.0 release notes](https://xpell.ai/releases/2.2.0/): Stable npm release; separate from the release candidate and editor preview.
- [Composition Guide](https://xpell.ai/build/): Start small and add interfaces, channels, storage and transport only when necessary.
- [API & Troubleshooting](https://xpell.ai/build/troubleshooting/): Actual result/error contracts and the scope of the local fixtures.
- [Security & Trust](https://xpell.ai/build/trust/): Host authorization, durable proposals, and limits of the in-process controls.
- [Examples](https://xpell.ai/examples/): Existing Xpell browser demos and source entry points.

## Public skills

Review the [pinned Skills list](https://xpell.ai/build/#skills). Use the 2.2.0 npm exports for signatures; skill instructions can target a separate checkout.

## Fresh-context review prompt

> Using only the public documentation at https://xpell.ai and its linked public resources, build a minimal working AI agent using Xpell 2.2.0. Start from an empty npm project. Run the no-key mock turn and typed read-tool fixture; report commands, versions, observed output and any missing instructions. Do not use private code, paid providers, deploy or publish.

This prompt is suitable for Codex, Claude Code and Gemini CLI when separately authorized. Do not assume any of those clients or a public indexing service has consumed this site.
