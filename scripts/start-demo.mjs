#!/usr/bin/env node
import { existsSync, readdirSync } from "node:fs"
import { spawn, spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const exampleName = process.argv[2]
if (!exampleName) {
  console.error("Usage: node scripts/start-demo.mjs <localfs|memory|sftp>")
  process.exit(1)
}
const exampleDir = path.join(root, "examples", exampleName)
const vendorDir = path.join(root, "vendor", "opencode")
const cliDir = path.join(vendorDir, "packages", "cli")
const distDir = path.join(cliDir, "dist")
const bun = process.platform === "win32" ? "bun.exe" : "bun"

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit", ...options })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

function ensureSubmodules() {
  if (existsSync(path.join(vendorDir, "package.json"))) return
  run("git", ["submodule", "update", "--init", "--recursive"])
}

function opencodeBinary() {
  if (!existsSync(distDir)) return undefined
  const os = process.platform === "win32" ? "windows" : process.platform
  const prefix = `cli-${os}-${process.arch}`
  const directories = readdirSync(distDir)
    .filter((name) => name === prefix || name.startsWith(`${prefix}-`))
    .sort()
  for (const directory of directories) {
    const binary = path.join(distDir, directory, "bin", process.platform === "win32" ? "opencode.exe" : "opencode")
    if (existsSync(binary)) return binary
  }
  return undefined
}

function ensureVendoredOpencode() {
  if (opencodeBinary()) return
  if (!existsSync(path.join(vendorDir, "node_modules"))) {
    console.error("installing vendored opencode dependencies")
    run(bun, ["install", "--frozen-lockfile"], { cwd: vendorDir })
  }
  console.error("building vendored opencode for this platform")
  run(process.execPath, [path.join(root, "scripts", "build-opencode.mjs")], { cwd: root })
  if (!opencodeBinary()) throw new Error(`vendored opencode build did not produce a binary in ${distDir}`)
}

function ensurePackages() {
  const outputs = [
    path.join(root, "packages", "mcp-ext-fs", "packages", "ext-fs", "dist", "index.js"),
    path.join(root, "packages", "mcp-ext-fs", "reference", "localfs", "dist", "cli.js"),
    path.join(root, "packages", "mcp-ext-fs", "reference", "memory", "dist", "cli.js"),
    path.join(root, "packages", "mcp-ext-fs", "reference", "sftp", "dist", "cli.js")
  ]
  if (outputs.every((output) => existsSync(output))) return
  if (!existsSync(path.join(root, "node_modules"))) {
    console.error("installing monorepo dependencies")
    run("pnpm", ["install", "--frozen-lockfile"], { cwd: root })
  }
  console.error("building mcp-ext-fs packages")
  run("pnpm", ["run", "build:packages"], { cwd: root })
  const missing = outputs.filter((output) => !existsSync(output))
  if (missing.length > 0) throw new Error(`mcp-ext-fs build did not produce: ${missing.join(", ")}`)
}

if (!existsSync(path.join(exampleDir, ".opencode", "opencode.jsonc"))) {
  console.error(`start:demo must run from an example project directory (no .opencode/opencode.jsonc in ${exampleDir})`)
  process.exit(1)
}

ensureSubmodules()
ensureVendoredOpencode()
ensurePackages()
run(bun, [path.join(root, "scripts", "build-examples.mjs")], { cwd: root })

const binary = opencodeBinary()
if (!binary) throw new Error("vendored opencode binary not found")
const forwarded = process.argv.slice(3)
const args = forwarded.includes("--standalone") || forwarded.includes("--server") ? forwarded : ["--standalone", ...forwarded]
const child = spawn(binary, args, {
  cwd: exampleDir,
  stdio: "inherit",
  env: process.env
})
child.on("error", (error) => {
  console.error(error.message)
  process.exit(1)
})
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => child.kill(signal))
}
child.on("exit", (code, signal) => {
  if (signal) return process.kill(process.pid, signal)
  process.exit(code ?? 0)
})
