#!/usr/bin/env node
import { spawnSync } from "node:child_process"
import { copyFile, mkdir, readdir } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const examples = path.join(root, "examples")
const destination = path.join(root, "logs")
const fromDocker = process.argv.includes("--docker")
const exportFile = /^session-.*\.(md|json)$/

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit", ...options })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

function containerID() {
  const result = spawnSync("docker", ["compose", "ps", "-q", "demo"], { cwd: root, encoding: "utf8" })
  if (result.error) throw result.error
  if (result.status !== 0 || !result.stdout.trim()) {
    console.error("The Compose demo container is not running. Start it with: pnpm run docker:up")
    process.exit(1)
  }
  return result.stdout.trim().split(/\r?\n/)[0]
}

async function localExports(directory, relative = "") {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    if (entry.name === ".opencode" || entry.name === "node_modules") continue
    const relativePath = path.join(relative, entry.name)
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await localExports(fullPath, relativePath)))
    } else if (exportFile.test(entry.name)) {
      files.push(relativePath)
    }
  }
  return files.sort()
}

async function collectHost() {
  const files = await localExports(examples)
  for (const relative of files) {
    const target = path.join(destination, relative)
    await mkdir(path.dirname(target), { recursive: true })
    await copyFile(path.join(examples, relative), target)
  }
  console.log(`Captured ${files.length} OpenCode session export(s) into logs/`)
}

async function collectDocker() {
  const id = containerID()
  const result = spawnSync(
    "docker",
    ["compose", "exec", "-T", "demo", "find", "/app/examples", "-type", "f", "-name", "session-*"],
    { cwd: root, encoding: "utf8" },
  )
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
  const files = result.stdout
    .split(/\r?\n/)
    .filter(Boolean)
    .filter((file) => !file.includes("/.opencode/") && exportFile.test(path.posix.basename(file)))
    .sort()
  for (const file of files) {
    const relative = path.posix.relative("/app/examples", file)
    const target = path.join(destination, relative)
    await mkdir(path.dirname(target), { recursive: true })
    run("docker", ["cp", `${id}:${file}`, target])
  }
  console.log(`Captured ${files.length} OpenCode session export(s) from the Compose container into logs/`)
}

if (fromDocker) {
  await collectDocker()
} else {
  await collectHost()
}
