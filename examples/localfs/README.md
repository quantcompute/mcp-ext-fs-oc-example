# localfs demo

This example serves the files in `workspace/` through the reference `localfs://` MCP server.

## Run

From the monorepo root:

```bash
pnpm start:localfs
```

The example's `opencode.jsonc` loads `../../packages/mcp-ext-fs-oc-plugin` and configures the
`localfs` MCP server on `./workspace` in read-only mode.

## Try it

Ask OpenCode to list the resources on `localfs` or read a file, for example:

```text
Use the localfs MCP server to read localfs://hello.md
```

The plugin exposes `stat_mcp_resource`, `read_mcp_directory`, `create_mcp_resource`,
`update_mcp_resource` and `delete_mcp_resource` for servers that advertise the MCP resource
operations extension. `localfs` is read-only here, so writes are rejected while listing and reads
work.
