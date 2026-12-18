import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { components, pages } from "../apps/docs/src/catalog.ts";
import { version } from "../apps/docs/src/access.ts";

const directory = resolve(process.argv[2] ?? "node_modules/ebobo-ui");
const cli = spawn(process.execPath, [resolve(directory, "cli.mjs"), "mcp"], { stdio: ["pipe", "pipe", "inherit"] });
const lines = createInterface({input:cli.stdout})[Symbol.asyncIterator]();
let seq = 0;
async function request(method, params, notify = false) {
  const id = notify ? undefined : ++seq;
  cli.stdin.write(JSON.stringify({jsonrpc:"2.0", id, method, params}) + "\n");
  if (notify) return;
  const response = JSON.parse((await lines.next()).value);
  assert.equal(response.id, id);
  assert.ok(!response.error, JSON.stringify(response.error));
  return response.result;
}
const call = (name, args) => request("tools/call", {name, arguments:args});
const timer = setTimeout(() => cli.kill(), 30000);
try {
  const info = await request("initialize", {protocolVersion:"2025-11-25", capabilities:{}, clientInfo:{name:"ebobo-check",version:"1"}});
  assert.equal(info.serverInfo.version, version);
  await request("notifications/initialized", {}, true);
  assert.deepEqual((await request("tools/list",{})).tools.map(t=>t.name).sort(), ["docs-list","docs-show","docs-show-story"]);
  const list = (await call("docs-list",{withStoryIds:true})).content[0].text;
  for (const page of pages) {
    assert.ok(list.includes(" · id=" + page.slug + " ·"),page.slug);
    const doc = (await call("docs-show",{id:page.slug})).content[0].text;
    assert.ok(doc.startsWith("# " + page.title + "\n"), page.slug);
    assert.doesNotMatch(doc, /\/Users\/|@ebobo\/|import\.meta\.env/);
    if (!components.includes(page)) continue;
    const story = (await call("docs-show-story",{storyId:page.slug + "--example"})).content[0].text;
    assert.ok(doc.includes(story) && story.includes("export default"), page.slug);
  }
  assert.ok((await call("docs-show",{id:"missing"})).isError);
  const pkg = await import(pathToFileURL(resolve(directory,"dist/index.js")));
  assert.ok(pkg.Button && pkg.EboboProvider && pkg.Icon);
  console.log("OK", info.serverInfo, {pages:pages.length, examples:components.length, requests:seq});
} finally {
  clearTimeout(timer);
  cli.stdin.end();
}
