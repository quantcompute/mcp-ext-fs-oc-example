#!/usr/bin/env bun
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const pluginSource = path.join(root, "packages", "mcp-ext-fs-oc-plugin", "src", "index.ts")
const pluginDir = path.join("plugin", "opencode-ext-fs-plugin")
const examples = [
  { name: "localfs", server: "localfs/src/cli.ts" },
  { name: "memory", server: "memory/src/cli.ts" },
  { name: "sftp", server: "sftp/src/cli.ts" },
]
const pluginExternals = ["@opencode/plugin", "@opencode/plugin/*", "effect"]
const serverExternals = ["cpu-features"]

const sftpClientVersion = {
  name: "ssh2-client-package-version",
  setup(build) {
    build.onLoad({ filter: /ssh2-sftp-client[\\/]src[\\/]index\.js$/ }, (args) => {
      const source = readFileSync(args.path, "utf8")
      const pattern =
        /const \{ version: packageVersion \} = JSON\.parse\(\s*fs\.readFileSync\(fileURLToPath\(new URL\('\.\.\/package\.json', import\.meta\.url\)\), 'utf8'\),\s*\);/
      if (!pattern.test(source)) throw new Error(`unsupported ssh2-sftp-client layout: ${args.path}`)
      return {
        contents: source.replace(pattern, "const packageVersion = '13.0.1';"),
        loader: "js",
      }
    })
  },
}

async function bundle(entrypoint, { target, external, plugins = [] }) {
  const result = await Bun.build({
    entrypoints: [entrypoint],
    target,
    format: "esm",
    minify: true,
    external,
    plugins,
  })
  if (!result.success) {
    for (const log of result.logs) console.error(log)
    throw new Error(`failed to bundle ${entrypoint}`)
  }
  return await result.outputs[0].text()
}

async function release(entrypoint, options) {
  const minified = await bundle(entrypoint, options)
  const stripped = ts.transpileModule(minified, {
    compilerOptions: {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      allowJs: true,
      checkJs: false,
      removeComments: true,
      sourceMap: false,
      inlineSourceMap: false,
    },
  }).outputText
  const temporary = mkdtempSync(path.join(os.tmpdir(), "mcp-ext-fs-release-"))
  try {
    const file = path.join(temporary, "bundle.js")
    writeFileSync(file, stripped)
    const final = await bundle(file, { ...options, plugins: [] })
    return final.replace(/^#![^\n]*\n/, "")
  } finally {
    rmSync(temporary, { recursive: true, force: true })
  }
}

const pluginArtifact = await release(pluginSource, {
  target: "node",
  external: pluginExternals,
})
for (const example of examples) {
  const exampleDir = path.join(root, "examples", example.name)
  const opencode = path.join(exampleDir, ".opencode")
  rmSync(path.join(opencode, "plugin"), { recursive: true, force: true })
  rmSync(path.join(opencode, "mcp"), { recursive: true, force: true })
  mkdirSync(path.join(opencode, pluginDir), { recursive: true })
  mkdirSync(path.join(opencode, "mcp"), { recursive: true })
  writeFileSync(path.join(opencode, pluginDir, "index.js"), pluginArtifact)
  const server = path.join(root, "packages", "mcp-ext-fs", "reference", example.server)
  const serverArtifact = await release(server, {
    target: "node",
    external: serverExternals,
    plugins: [sftpClientVersion],
  })
  writeFileSync(path.join(opencode, "mcp", `${example.name}.js`), serverArtifact)
  console.log(`built examples/${example.name}/.opencode`)
}
