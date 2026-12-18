<a href="https://niro.ai">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/niro-wordmark-dark.svg">
    <img src="assets/niro-wordmark-light.svg" alt="Niro" width="200">
  </picture>
</a>

# Niro: a map of your code for coding agents

**Niro gives your coding agent a map of your code.** It reads the code on your computer and records
which function calls which, which web addresses your services answer, which service calls which, and
which tables they read and write. Claude Code, Cursor, Codex and other agents ask that map over MCP
(the Model Context Protocol) instead of searching through files and guessing.

Ask your agent things like:

- "What breaks if I change `PaymentService.refund`?"
- "Which services call the `/orders` endpoint?"
- "What reads and writes the `customers` table?"

This repository holds this introduction and the list of guides, not Niro's source code. Niro itself is
the npm package [`@niroai/niro`](https://www.npmjs.com/package/@niroai/niro).

## Install

You need Node.js 18 or newer. In the repository you are working on, run:

```bash
npx @niroai/niro@latest start
```

This checks your computer, signs you in through the browser, downloads the local engine, builds the map
of this folder and connects your coding agents. Restart your agent afterwards. To add another
repository, run `niro init` inside it.

**Signing up.** You create your account during this step. With a work email address, or a GitHub account
you have used for a while, you can normally start straight away. New GitHub accounts and personal email
addresses (Gmail, Outlook, Yahoo and similar) may wait for our approval first. If it takes long, write to
[ask@niro.ai](mailto:ask@niro.ai).

### Add Niro to Claude Code or Cursor in one step

`niro start` connects your coding agents for you. To add only the MCP server instead:

- **Claude Code:** install the Niro plugin from this repository (Claude Code 2.1.275 or later):
  ```
  /plugin install niro --marketplace Niro-Intelligence/niro
  ```
  In an older Claude Code, run `/plugin marketplace add Niro-Intelligence/niro`, then `/plugin install niro@niro`.
- **Cursor:** [![Add Niro to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/install-mcp?name=niro&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIkBuaXJvYWkvbmlyb0BsYXRlc3QiLCJtY3AiLCJzZXJ2ZSJdLCJlbnYiOnsiTklST19NQ1BfTU9ERSI6ImxvY2FsIn19)

Either way, run `niro start` once before the first question: until then each tool says it is needed.

### Add the MCP server by hand

`niro start` does this for you. If your agent is not in the list below, run `niro start` once and then
add this to the agent's MCP settings:

```json
{
  "mcpServers": {
    "niro": {
      "command": "npx",
      "args": ["-y", "@niroai/niro", "mcp", "serve"],
      "env": { "NIRO_MCP_MODE": "local" }
    }
  }
}
```

Before `niro start`, the server still lists its tools, and a call to one says to run `niro start` first.

## How it works

Niro has two parts, and both run on your computer:

| Part | What it does |
|---|---|
| **niro-cli** (the `niro` command) | Signs you in, installs the engine, connects your coding agents, watches your files for changes, and runs the MCP server your agent talks to (`niro mcp serve`). |
| **niro-local** (the engine) | Reads your code, builds the map, keeps it in one file (`~/.niro-local/graph.db`), and answers your agent's questions from it. |

When your agent asks a question, the `niro` command passes it to the engine, and the engine answers from
the map on your computer. After you edit files, the background watcher rebuilds what changed.

## Tools your agent gets

| Tool | What it answers |
|---|---|
| `get_call_chain` | Who calls a function and what it calls, across services too |
| `get_class_structure` | One type: its methods, fields, parents and subclasses |
| `find_api_endpoints` | The REST endpoints the code exposes, and the method that handles each |
| `get_service_topology` | Which service calls which, over HTTP or events |
| `get_data_resource_usage` | What reads, writes or deletes one table, collection, cache or queue |
| `find_reusable_code` | Methods already in your code that may do what the agent is about to write |
| `mark_task_complete` | Records what Niro did in a task, for the line shown at the end |

None of them changes your code. More detail is in the
[MCP tools reference](https://help.niroai.dev/cli/reference-mcp-tools/).

## Find Niro in MCP directories

[![Niro on Glama](https://glama.ai/mcp/servers/Niro-Intelligence/niro/badges/score.svg)](https://glama.ai/mcp/servers/Niro-Intelligence/niro)
[![Niro on MCP.so](https://mcp.so/api/badge/server/niro-code-map-for-coding-agents.svg)](https://mcp.so/servers/niro-code-map-for-coding-agents)

- [Official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers/ai.niro%2Fniro/versions/latest): `ai.niro/niro`
- [Glama](https://glama.ai/mcp/servers/Niro-Intelligence/niro): browse Niro's tools and quality score, and try it online with Glama's MCP Inspector
- [MCP.so](https://mcp.so/servers/niro-code-map-for-coding-agents)

## What it supports

- **Languages:** Java, Kotlin, JavaScript, TypeScript, Python, C#, Go, PHP, Ruby, Swift, Rust, C, C++, Perl and PL/SQL.
- **Computers:** macOS and Linux (Intel and ARM), and Windows on Intel.
- **Coding agents:** Claude Code, Claude Desktop, Cursor, Windsurf, VS Code (GitHub Copilot), Codex,
  Gemini CLI, GitHub Copilot CLI, Factory, Goose, OpenCode, Cline, Kiro and Antigravity.

## What leaves your computer

The map stays on your computer, and questions are answered there. Some things are sent to Niro:

- your sign-in and a check of your plan;
- a record of which Niro tools ran, with the names, paths and search text your agent asked about and a
  short summary of the task;
- for each line of code Niro could not read, the method that holds it and the lines it refers to, with
  secrets masked and author and company names removed, and the names of the outside libraries your code
  imports;
- your indexed files, with secrets masked and author and company names removed, **only** while code
  sharing is on for your account (`niro plan` shows whether it is).

The full list is in [What leaves your machine](https://help.niroai.dev/cli/what-leaves-your-machine/).
See also the [privacy policy](https://niro.ai/privacy) and [terms](https://niro.ai/terms).

## Niro on the web

This page is about Niro on your computer. Niro also has a web version, which you connect to your
repositories:

- **Code review:** reviews your pull requests and shows which code in your other repositories a change
  could break. [See how it works](https://niro.ai/code-review)

The web version handles code differently from the setup on this page. See the
[privacy policy](https://niro.ai/privacy).

## Guides

All guides are on [help.niroai.dev](https://help.niroai.dev/cli/). They also ship inside the package:
run `niro guide` to list them offline.

### Start

- [Overview](https://help.niroai.dev/cli/)
- [Install and update](https://help.niroai.dev/cli/install/)
- [Uninstall](https://help.niroai.dev/cli/uninstall/)
- [Connect your coding agent](https://help.niroai.dev/cli/connect-your-ai-assistant/)
- [Plans and limits](https://help.niroai.dev/cli/plans/)

### Guides

- [How Niro fits your workflow](https://help.niroai.dev/cli/lifecycle-overview/)
- [Plan and design](https://help.niroai.dev/cli/lifecycle-plan-and-design/)
- [Write code](https://help.niroai.dev/cli/lifecycle-write-code/)
- [Review changes](https://help.niroai.dev/cli/lifecycle-review/)
- [Choose what to test](https://help.niroai.dev/cli/lifecycle-test/)
- [Debug](https://help.niroai.dev/cli/lifecycle-debug/)
- [Learn a codebase](https://help.niroai.dev/cli/lifecycle-onboarding/)
- [Tokens, speed and accuracy](https://help.niroai.dev/cli/tokens-speed-and-accuracy/)
- [Get shorter answers](https://help.niroai.dev/cli/answer-shapes/)
- [Check what Niro did](https://help.niroai.dev/cli/evaluate-what-niro-did/)

### Playbooks

- [Debug an error or stack trace](https://help.niroai.dev/cli/playbook-debug-exception/)
- [Debug a wrong value](https://help.niroai.dev/cli/playbook-debug-wrong-value/)
- [Debug a failing service call](https://help.niroai.dev/cli/playbook-debug-failing-service-call/)
- [Debug after a change](https://help.niroai.dev/cli/playbook-debug-after-a-change/)
- [Debug config and environment](https://help.niroai.dev/cli/playbook-debug-config/)
- [Debug a slow path](https://help.niroai.dev/cli/playbook-debug-slow-path/)
- [Change code safely](https://help.niroai.dev/cli/playbook-change-safely/)
- [Add a feature](https://help.niroai.dev/cli/playbook-add-a-feature/)
- [Review a change](https://help.niroai.dev/cli/playbook-review-a-change/)
- [Test a change](https://help.niroai.dev/cli/playbook-test-a-change/)
- [Learn a new codebase](https://help.niroai.dev/cli/playbook-onboard/)
- [Data stores and events](https://help.niroai.dev/cli/playbook-data-and-events/)

### Connect

- [Ways to connect](https://help.niroai.dev/cli/connect-overview/)
- [Use from the terminal](https://help.niroai.dev/cli/connect-terminal/)
- [Use in CI](https://help.niroai.dev/cli/connect-ci/)
- [Shared team server](https://help.niroai.dev/cli/connect-team-server/)
- [Review bots](https://help.niroai.dev/cli/connect-review-bots/)
- [Web agents](https://help.niroai.dev/cli/connect-web-agents/)

### Coding agents

[Antigravity](https://help.niroai.dev/cli/agent-antigravity/) · [Claude Code](https://help.niroai.dev/cli/agent-claude-code/) · [Claude Desktop](https://help.niroai.dev/cli/agent-claude-desktop/) · [Cline](https://help.niroai.dev/cli/agent-cline/) · [Codex](https://help.niroai.dev/cli/agent-codex/) · [Cursor](https://help.niroai.dev/cli/agent-cursor/) · [Factory (droid)](https://help.niroai.dev/cli/agent-factory/) · [Gemini CLI](https://help.niroai.dev/cli/agent-gemini-cli/) · [GitHub Copilot CLI](https://help.niroai.dev/cli/agent-copilot-cli/) · [Goose](https://help.niroai.dev/cli/agent-goose/) · [Kiro](https://help.niroai.dev/cli/agent-kiro/) · [OpenCode](https://help.niroai.dev/cli/agent-opencode/) · [VS Code (GitHub Copilot)](https://help.niroai.dev/cli/agent-vscode/) · [Windsurf](https://help.niroai.dev/cli/agent-windsurf/)

### How it works

- [How the graph works](https://help.niroai.dev/cli/how-the-graph-works/)
- [Builds and updates](https://help.niroai.dev/cli/builds-and-updates/)
- [Auto-index](https://help.niroai.dev/cli/auto-index/)
- [Clusters](https://help.niroai.dev/cli/clusters/)
- [Worktrees and branches](https://help.niroai.dev/cli/worktrees-and-branches/)
- [Configure a folder](https://help.niroai.dev/cli/configuring-a-folder/)
- [Where things are stored](https://help.niroai.dev/cli/where-things-are-stored/)
- [Upgrades](https://help.niroai.dev/cli/upgrades/)

### Privacy and plans

- [What leaves your machine](https://help.niroai.dev/cli/what-leaves-your-machine/)
- [Secrets and masking](https://help.niroai.dev/cli/secrets-and-masking/)
- [Coverage audit](https://help.niroai.dev/cli/coverage-audit-and-consent/)
- [Security and privacy](https://help.niroai.dev/cli/lifecycle-security-and-privacy/)
- [Licence and plans](https://help.niroai.dev/cli/licence-and-plans/)

### Languages

[Supported languages](https://help.niroai.dev/cli/supported-overview/) · [C](https://help.niroai.dev/cli/supported-c/) · [C#](https://help.niroai.dev/cli/supported-csharp/) · [C++](https://help.niroai.dev/cli/supported-cpp/) · [Go](https://help.niroai.dev/cli/supported-go/) · [Java](https://help.niroai.dev/cli/supported-java/) · [JavaScript](https://help.niroai.dev/cli/supported-javascript/) · [Kotlin](https://help.niroai.dev/cli/supported-kotlin/) · [PHP](https://help.niroai.dev/cli/supported-php/) · [Python](https://help.niroai.dev/cli/supported-python/) · [Ruby](https://help.niroai.dev/cli/supported-ruby/) · [Rust](https://help.niroai.dev/cli/supported-rust/) · [Swift](https://help.niroai.dev/cli/supported-swift/) · [TypeScript](https://help.niroai.dev/cli/supported-typescript/)

### Reference

- [CLI commands](https://help.niroai.dev/cli/reference-cli/)
- [Engine commands](https://help.niroai.dev/cli/reference-engine-commands/)
- [MCP tools](https://help.niroai.dev/cli/reference-mcp-tools/)
- [Settings files](https://help.niroai.dev/cli/reference-config-files/)
- [Environment variables](https://help.niroai.dev/cli/reference-environment-variables/)
- [Limits](https://help.niroai.dev/cli/reference-limits/)
- [Exit codes](https://help.niroai.dev/cli/reference-exit-codes/)

### Help

- [Troubleshooting](https://help.niroai.dev/cli/troubleshooting/)
- [llms.txt](https://help.niroai.dev/cli/llms/)

### When Niro says

- [All messages](https://help.niroai.dev/cli/reference-messages/)
- [Setup and sign-in](https://help.niroai.dev/cli/messages-setup/)
- [Building and folders](https://help.niroai.dev/cli/messages-building/)
- [Answers and coding agents](https://help.niroai.dev/cli/messages-answers/)
- [Plans, sharing and receipts](https://help.niroai.dev/cli/messages-plans/)
- [Upgrades and uninstall](https://help.niroai.dev/cli/messages-updates/)

## Help

- [Troubleshooting](https://help.niroai.dev/cli/troubleshooting/)
- [Discord](https://discord.gg/ea9hF8sSNF)
- From the terminal: `niro support` opens a ticket with the Niro team

## Licence

The files in this repository and the `@niroai/niro` npm package are under the [MIT licence](LICENSE).
The local engine that `niro start` downloads is covered by the [Niro terms](https://niro.ai/terms). The
Niro name and logo belong to Niro Intelligence Ltd and are not covered by the MIT licence.
