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
scripts/build-examples.mjs         release artifact builder for example projects
scripts/start-demo.mjs             shared launcher for example demos
```

Each example contains only an `.opencode/` directory (its project configuration and built release artifacts) plus its
workspace data where needed. The built plugin and MCP server release bundles are minified JS with source comments
removed. See [EXAMPLES.md](./EXAMPLES.md) for demo usage.

## Setup

```bash
pnpm run setup
```

`setup` initializes submodules, installs vendored OpenCode dependencies, installs the pnpm workspace, builds the
`mcp-ext-fs` packages, builds the release plugin/server artifacts into each example's `.opencode/` directory, and
builds the vendored OpenCode binary for the current platform only. It does not install the published OpenCode target
packages. The vendored binary is stamped with OpenCode's official release version and `latest` channel from
`vendor/opencode/package.json`, so Console detects it as a current release when using free models.

## Demos

```bash
pnpm start:localfs
pnpm start:memory
pnpm start:sftp
```

Or pass OpenCode flags after `--`, for example `pnpm start:localfs --version`.

The top-level `start:*` script builds any missing workspace or vendored OpenCode artifacts, rebuilds the release example
artifacts, then launches `vendor/opencode/packages/cli/dist/cli-<platform>-<arch>/bin/opencode` with the example
directory as the project root. OpenCode reads the example's `.opencode/opencode.jsonc`, which loads the release plugin
from `.opencode/plugin/opencode-ext-fs-plugin` and configures the example's reference MCP server from `.opencode/mcp/`.

## Isolated Docker demo

See [EXAMPLES.md](./EXAMPLES.md#run-inside-docker) for the Docker workflow. The runtime image contains only the
`examples/` directory (no plugin or server source), starts in `/app/examples`, and runs as the unprivileged `node` user
with all Linux capabilities dropped, `no-new-privileges`, and no host directories mounted.

To provide model credentials without mounting host config, pass environment variables explicitly, for example:

```bash
docker run --rm -it --security-opt no-new-privileges --cap-drop ALL \
  --env-file .env mcp-ext-fs-oc-example:local
```

For a container that stays alive after you exit a shell and can be revisited in the same filesystem:

```bash
pnpm run docker:up
pnpm run docker:attach
pnpm run docker:down
```

`docker:attach` runs `docker compose exec demo bash`; exiting it leaves the container running. Files created in
`/app/examples` survive until `docker:down`. While the container is running, `pnpm run docker:logs` copies OpenCode
`session-*.md` / `session-*.json` exports from `/app/examples` into host `logs/` using `docker cp`. For the non-Docker
demos, `pnpm run logs` collects exports from `examples/` into `logs/`. The Compose service carries the same isolation
flags and optional `.env` support as the one-shot image.

Docker networking stays enabled because the demos need it for model providers and the SFTP demo.
`pnpm run docker:build` builds the image without starting a shell.
