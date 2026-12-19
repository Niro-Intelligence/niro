# Niro for Claude Code

Niro gives Claude a map of your code. It reads the code on your computer and records which function calls which,
which web addresses your services answer, which service calls which, and which tables they read and write. Claude then
asks that map instead of searching through files and guessing.

This plugin adds Niro's MCP server to Claude Code. It lists seven tools: `get_call_chain`, `get_class_structure`,
`find_api_endpoints`, `get_service_topology`, `get_data_resource_usage`, `find_reusable_code` and `mark_task_complete`.
None of them changes your code.

## What this plugin runs

One MCP server, started on your computer with `npx -y @niroai/niro@2.6.1 mcp serve`. The version is fixed, so the code
you run is the code the directory checked; a new version of Niro arrives as an update of this plugin.

When you install the plugin, Claude Code also installs `@niroai/niro` 2.6.1 and its one dependency, `commander` 12.1.0,
from `package-lock.json` in this folder, which fixes both to the exact files the directory checked.

## Install

Add **Niro** from the plugin directory in Claude Code (`/plugin`).

## Before the first question

Run this once in a terminal, in the repository you work on (Node.js 18 or newer):

```bash
npx @niroai/niro@2.6.1 start
```

It signs you in through the browser, downloads Niro's engine and builds the map of that folder. Until then, each tool
answers that `niro start` is needed. `niro start` also registers Niro with your coding agents itself, so if you use it,
you do not need this plugin as well.

## Privacy Policy

The map stays on your computer, and questions are answered there. What is sent to Niro is listed in
[What leaves your machine](https://help.niroai.dev/cli/what-leaves-your-machine/). See the
[privacy policy](https://niro.ai/privacy) and the [terms](https://niro.ai/terms).

## Help

Guides: [help.niroai.dev/cli](https://help.niroai.dev/cli/). Questions: [ask@niro.ai](mailto:ask@niro.ai).
