#!/usr/bin/env node
import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const pnpm = process.platform === "win32" ? "pnpm.cmd" : "pnpm"
const bun = process.platform === "win32" ? "bun.exe" : "bun"

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit", ...options })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

const submoduleFiles = [
  "vendor/opencode/package.json",
  "packages/mcp-ext-fs/package.json",
  "packages/mcp-ext-fs-oc-plugin/package.json"
]
if (!submoduleFiles.every((file) => existsSync(path.join(root, file)))) {
  run("git", ["submodule", "update", "--init", "--recursive"])
}
run(bun, ["install", "--frozen-lockfile", "--cwd", path.join(root, "vendor", "opencode")])
run(pnpm, ["install", "--frozen-lockfile"])
run(pnpm, ["run", "build:packages"])
run(pnpm, ["run", "build:examples"])
run(pnpm, ["run", "build:opencode"])
