#!/usr/bin/env node
import { existsSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const image = process.env.MCP_EXT_FS_DOCKER_IMAGE ?? "mcp-ext-fs-oc-example:local"
const buildOnly = process.argv.includes("--build")

function run(command, commandArgs, options = {}) {
  const result = spawnSync(command, commandArgs, { cwd: root, stdio: "inherit", ...options })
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

run("docker", ["build", "--tag", image, root])
if (buildOnly) process.exit(0)

const interactive = Boolean(process.stdin.isTTY && process.stdout.isTTY)
run("docker", [
  "run",
  "--rm",
  interactive ? "-it" : "-i",
  "--security-opt",
  "no-new-privileges",
  "--cap-drop",
  "ALL",
  image
])
