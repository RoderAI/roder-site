// Send one automations request to a short-lived local app-server.
// `roder automations` (0.7.53) ignores the configured store, so it cannot read these definitions.
//
//   node scripts/automation-rpc.mjs automations/list
//   node scripts/automation-rpc.mjs automations/runs '{"automationId":"<id>","limit":5}'
import { spawn } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";

const [method, params = "{}"] = process.argv.slice(2);
if (!method?.startsWith("automations/")) throw new Error("usage: automation-rpc.mjs automations/<method> [json-params]");
// This server exits after one reply, which would kill a run it started.
if (method === "automations/runNow") throw new Error("runNow must be handled by the long-running scheduler");

const store = join(homedir(), ".roder/automations.sqlite3");
const server = spawn("roder", ["app-server", "--disable-automations", "--automation-store", store], {
  stdio: ["pipe", "pipe", "ignore"],
});
const timer = setTimeout(() => {
  console.error("No reply from roder app-server after 60 seconds");
  process.exitCode = 1;
  server.kill();
}, 60_000);
server.on("error", (error) => {
  clearTimeout(timer);
  console.error(error.message);
  process.exitCode = 1;
});
server.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method, params: JSON.parse(params) }) + "\n");
for await (const line of createInterface({ input: server.stdout })) {
  let reply;
  try { reply = JSON.parse(line); } catch { continue; }
  if (reply.id !== 1) continue;
  clearTimeout(timer);
  console.log(JSON.stringify(reply.result ?? reply.error, null, 2));
  if (reply.error) process.exitCode = 1;
  server.kill();
  break;
}
