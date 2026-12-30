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
published OpenCode target packages. The vendored binary is stamped with OpenCode's official release version and
`latest` channel from `vendor/opencode/package.json`, so Console detects it as a current release when using free
models.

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

## Isolated Docker demo

If running the vendored OpenCode build on the host is a concern, use the Docker wrapper:

```bash
pnpm run docker:demo
```

The first run builds the image and builds OpenCode and the packages inside the container. It then
starts an interactive bash shell in `/app` as the unprivileged `node` user with all Linux
capabilities dropped, `no-new-privileges`, and no host directories mounted. The built vendored `opencode` wrapper is on `PATH` and uses a private standalone server, so
project config and plugin loading stay inside the container session:

```bash
cd examples/localfs && opencode
cd examples/memory && opencode
cd examples/sftp && opencode
```

You can also use the top-level demo commands from the container's `/app` directory:

```bash
pnpm start:localfs
pnpm start:memory
pnpm start:sftp
```

To provide model credentials without mounting host config, pass environment variables explicitly,
for example:

```bash
docker run --rm -it --security-opt no-new-privileges --cap-drop ALL \
  --env-file .env mcp-ext-fs-oc-example:local
```

Docker networking stays enabled because the demos need it for model providers and the SFTP demo.
`pnpm run docker:build` builds the image without starting a shell.
