// Starts the MCP server given on the command line, asks for its tools over stdio, and fails unless it lists
// at least MIN_TOOLS of them. Used by .github/workflows/check.yml against the Docker image.
"use strict";
const { spawn } = require("child_process");

const MIN_TOOLS = Number(process.env.MIN_TOOLS || 7);
const [cmd, ...args] = process.argv.slice(2);
const child = spawn(cmd, args, { stdio: ["pipe", "pipe", "inherit"] });
let out = "";
const timer = setTimeout(() => { console.error("No tool list within 60 s"); child.kill(); process.exit(1); }, 60000);

child.stdout.on("data", (chunk) => {
  out += chunk;
  for (const line of out.split("\n")) {
    let msg;
    try { msg = JSON.parse(line); } catch { continue; }
    if (msg.id !== 2) continue;
    clearTimeout(timer);
    const names = (msg.result && msg.result.tools || []).map((t) => t.name);
    console.log(`${names.length} tools: ${names.join(", ")}`);
    child.removeAllListeners("exit");
    child.kill();
    process.exit(names.length >= MIN_TOOLS ? 0 : 1);
  }
});

child.stdin.on("error", () => {}); // a server that dies early is reported by the exit handler below
child.on("exit", (code) => { console.error(`The server exited (code ${code}) before listing its tools`); process.exit(1); });

const send = (m) => child.stdin.write(JSON.stringify(m) + "\n");
send({ jsonrpc: "2.0", id: 1, method: "initialize",
  params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "check", version: "1" } } });
send({ jsonrpc: "2.0", method: "notifications/initialized" });
send({ jsonrpc: "2.0", id: 2, method: "tools/list" });
