#!/usr/bin/env node
import { readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const cliDir = path.join(root, "vendor", "opencode", "packages", "cli")
const version = JSON.parse(readFileSync(path.join(root, "vendor", "opencode", "package.json"), "utf8")).version
const bun = process.platform === "win32" ? "bun.exe" : "bun"

const result = spawnSync(bun, ["run", "build", "--single", "--skip-install", "--skip-web-ui"], {
  cwd: cliDir,
  stdio: "inherit",
  env: {
    ...process.env,
    // Console gates free models on the official release channel and version.
    OPENCODE_CHANNEL: "latest",
    OPENCODE_VERSION: version
  }
})
if (result.error) throw result.error
process.exit(result.status ?? 1)
