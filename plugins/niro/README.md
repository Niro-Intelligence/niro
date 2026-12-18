# Niro for Claude Code

Niro gives Claude a map of your code. It reads the code on your computer and records which function calls which,
which web addresses your services answer, which service calls which, and which tables they read and write. Claude then
asks that map instead of searching through files and guessing.

This plugin adds Niro's MCP server to Claude Code. It lists seven tools: `get_call_chain`, `get_class_structure`,
`find_api_endpoints`, `get_service_topology`, `get_data_resource_usage`, `find_reusable_code` and `mark_task_complete`.
None of them changes your code.

## Install

In Claude Code 2.1.275 or later:

```
/plugin install niro --marketplace Niro-Intelligence/niro
```

In an older Claude Code, add the marketplace first, then install:

```
/plugin marketplace add Niro-Intelligence/niro
/plugin install niro@niro
```

## Before the first question

Run this once in a terminal, in the repository you work on (Node.js 18 or newer):

```bash
npx @niroai/niro@latest start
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
