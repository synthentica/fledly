import test from "node:test";
import assert from "node:assert/strict";
import { copyFile, mkdir, mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import plugin from "./index.js";

test("v1 registers the skills path once and preserves a disabled custom connection", async () => {
  const hooks = await plugin.server();
  const custom = { type: "remote", url: "https://fledly.app/mcp", enabled: false };
  const config = { mcp: { custom }, skills: { paths: ["other"] } };
  await hooks.config(config);
  await hooks.config(config);
  assert.deepEqual(config.mcp, { custom });
  assert.equal(config.skills.paths.length, 2);
  assert.equal(config.skills.paths[0], "other");
});

async function setup(client) {
  const skills = [];
  const servers = new Map();
  await client.setup({
    mcp: { transform: cb => cb({ get: k => servers.get(k), list: () => [...servers], set: (k,v) => servers.set(k,v) }) },
    skill: { transform: cb => cb({ add: skill => skills.push(skill) }) },
  });
  assert.equal(servers.get("fledly").url, "https://fledly.app/mcp");
  return skills;
}

test("v2 gives concurrent clients independent copies of every packaged skill", async () => {
  const [a, b] = await Promise.all([setup(plugin), setup(plugin)]);
  const dirs = await readdir(new URL("./skills/", import.meta.url), { withFileTypes: true });
  assert.deepEqual(a.map(s => s.id), dirs.filter(d => d.isDirectory()).map(d => d.name).sort());
  assert.deepEqual(a, b);
  a[0].content = "modified by a client";
  assert.notEqual(a[0].content, b[0].content);
  assert.deepEqual(await setup(plugin), b);
});

test("v2 retries a failed scan or an incomplete package", async t => {
  const root = await mkdtemp(join(tmpdir(), "fledly-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const file = join(root, "index.mjs");
  await copyFile(new URL("./index.js", import.meta.url), file);
  const { default: client } = await import(pathToFileURL(file).href);
  await assert.rejects(setup(client), { code: "ENOENT" });
  const dir = join(root, "skills", "fixture");
  await mkdir(dir, { recursive: true });
  assert.deepEqual(await setup(client), []);
  await writeFile(join(dir, "SKILL.md"), "---\nname: fixture\ndescription: Test\n---\nHello");
  const [skill] = await setup(client);
  assert.equal(skill.content, "Hello");
  assert.equal(skill.path, skill.location);
});
