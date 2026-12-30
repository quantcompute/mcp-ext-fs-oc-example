# sftp demo

This example configures the reference `sftp://` MCP server with the OpenCode plugin. The server
starts with no mounts; create a mount at runtime to connect to an SFTP host.

## Run

From the monorepo root:

```bash
pnpm start:sftp
```

The example's `opencode.jsonc` loads `../../packages/mcp-ext-fs-oc-plugin` and configures the
`sftp` MCP server in read-only mode.

## Try it

The public Rebex demo SFTP server is available at `demo@test.rebex.net` with password `password`.
Mount it through the plugin's `create_mcp_resource` tool, then list or read resources:

```text
Use the sftp MCP server to create a mount for sftp://demo@test.rebex.net/ with arguments {"password":"password"}
```

```text
Use the sftp MCP server to read the directory at sftp://demo@test.rebex.net/
```

```text
Use the sftp MCP server to read sftp://demo@test.rebex.net/readme.txt
```

The mount is held in memory by the running MCP server process. Delete the mount root to close the
SFTP connection. Because this example runs with `--read-only`, remote file writes are refused
while mount, stat, read and directory operations remain available.
