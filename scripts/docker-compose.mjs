#!/usr/bin/env node
import { existsSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const action = process.argv[2]

function run(command, commandArgs) {
  const result = spawnSync(command, commandArgs, { cwd: root, stdio: "inherit" })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

function ensureSubmodules() {
  const files = [
    "vendor/opencode/package.json",
    "packages/mcp-ext-fs/package.json",
    "packages/mcp-ext-fs-oc-plugin/package.json",
  ]
  if (!files.every((file) => existsSync(path.join(root, file)))) {
    run("git", ["submodule", "update", "--init", "--recursive"])
  }
}

switch (action) {
  case "up":
    ensureSubmodules()
    run("docker", ["compose", "up", "-d", "--build"])
    console.log("Container is running detached. Open a shell with: pnpm run docker:attach")
    break
  case "attach":
    run("docker", ["compose", "exec", "demo", "bash"])
    break
  case "down":
    run("docker", ["compose", "down"])
    break
  default:
    console.error("usage: node scripts/docker-compose.mjs <up|attach|down>")
    process.exit(2)
}
