# mcp-ext-fs-oc-example

pnpm monorepo that wires a vendored OpenCode build to the MCP filesystem extension and the OpenCode plugin.

## Layout

```text
vendor/opencode                    git submodule (branch mcp-client-extensions)
packages/mcp-ext-fs                git submodule
packages/mcp-ext-fs-oc-plugin      git submodule
examples/localfs                   OpenCode demo project (localfs://)
examples/memory                    OpenCode demo project (mem:///)
examples/sftp                      OpenCode demo project (sftp://)
scripts/start-demo.mjs             shared launcher for example demos
```

Each example is only a project-level OpenCode configuration (`opencode.jsonc`) and a package script that launches the
vendored OpenCode binary in that directory. The extension servers and plugin are built from the package submodules.

## Setup

```bash
pnpm run setup
```

`setup` initializes submodules, installs vendored OpenCode dependencies, installs the pnpm workspace, builds the
`mcp-ext-fs` packages, and builds the vendored OpenCode binary for the current platform only. It does not install the
published OpenCode target packages.

## Demos

```bash
pnpm start:localfs
pnpm start:memory
pnpm start:sftp
```

Or pass OpenCode flags after `--`, for example `pnpm start:localfs --version`.

The top-level `start:*` script builds any missing workspace or vendored OpenCode artifacts, then launches
`vendor/opencode/packages/cli/dist/cli-<platform>-<arch>/bin/opencode` with the example directory as the project root.
OpenCode loads the example's `opencode.jsonc`, which enables `../../packages/mcp-ext-fs-oc-plugin` and configures the
reference MCP server for that example.
