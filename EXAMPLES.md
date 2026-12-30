# Examples

Each example is a standalone OpenCode project under `examples/`. The release
plugin is built into `<example>/.opencode/plugin/opencode-ext-fs-plugin/index.js`
and the reference MCP server for that example is built into
`<example>/.opencode/mcp/<name>.js`. OpenCode reads the project configuration
from `.opencode/opencode.jsonc`, which loads the plugin from
`./plugin/opencode-ext-fs-plugin`.

Build the artifacts directly with:

```bash
pnpm run build:examples
```

`pnpm run setup` and each `pnpm start:*` command also build them.

## Run from the monorepo

```bash
pnpm start:localfs
pnpm start:memory
pnpm start:sftp
```

Pass OpenCode flags after `--`, for example `pnpm start:localfs --version`.

## Run inside Docker

One-shot isolated shell:

```bash
pnpm run docker:build
pnpm run docker:demo
```

Persistent container (detach and re-enter the same filesystem):

```bash
pnpm run docker:up
pnpm run docker:attach
```

`docker:up` starts the container detached with an idle main process. `docker:attach`
opens a shell in that same container; exiting the shell does not remove it, so
`docker:attach` can be run again and files created inside `/app/examples` remain
until `pnpm run docker:down` removes the container. Use `docker compose stop`
and `docker compose start` instead of `down` if you want to preserve a stopped
container.

OpenCode's TUI Markdown export writes `session-<id>.md` into the current
example directory. Copy exports from the running Compose container to the host
`logs/` directory while it is still running:

```bash
pnpm run docker:logs
```

For the non-Docker demos, collect exports from `examples/` the same way:

```bash
pnpm run logs
```

Both commands copy `session-*.md` and `session-*.json` files, preserving each
example's subdirectory under `logs/`.

The container starts a shell in `/app/examples`, containing only the example
projects and the built vendored OpenCode wrapper on `PATH`. Launch an example
from there:

```bash
cd localfs && opencode
cd memory && opencode
cd sftp && opencode
```

## localfs

Serves the files in `examples/localfs/workspace/` through the reference
`localfs://` MCP server in read-only mode.

Ask OpenCode:

```text
Use the localfs MCP server to read localfs://hello.md
```

The plugin exposes `stat_mcp_resource`, `read_mcp_directory`,
`create_mcp_resource`, `update_mcp_resource` and `delete_mcp_resource` for
servers that advertise the MCP resource operations extension. Writes are
rejected because `localfs` is read-only here.

## memory

Serves an ephemeral in-memory resource store under `mem:///` using the
reference `@modelcontextprotocol/ext-fs-memory` server. The server starts with
sample resources such as `mem:///hello.md` and `mem:///notes/alpha.md`.

Ask OpenCode:

```text
Use the memory MCP server to read mem:///hello.md
```

```text
Use the memory MCP server to create mem:///scratch.md with text "temporary"
```

Writes live only for the lifetime of the MCP server process; restarting the
demo restores the seeded resources.

## sftp

Configures the reference `sftp://` MCP server in read-only mode. The server
starts with no mounts; create a mount at runtime to connect to an SFTP host.

The public Rebex demo SFTP server is available at `demo@test.rebex.net` with
password `password`. Mount it through `create_mcp_resource`, then list or read
resources:

```text
Use the sftp MCP server to create a mount for sftp://demo@test.rebex.net/ with arguments {"password":"password"}
```

```text
Use the sftp MCP server to read the directory at sftp://demo@test.rebex.net/
```

```text
Use the sftp MCP server to read sftp://demo@test.rebex.net/readme.txt
```

The mount is held in memory by the running MCP server process. Delete the mount
root to close the SFTP connection. Remote writes are refused because the server
runs with `--read-only`.
