# memory demo

This example serves an ephemeral in-memory MCP resource store under `mem:///` using the
reference `@modelcontextprotocol/ext-fs-memory` server.

## Run

From the monorepo root:

```bash
pnpm start:memory
```

The example's `opencode.jsonc` loads `../../packages/mcp-ext-fs-oc-plugin` and configures the
`memory` MCP server.

## Try it

The server starts with sample resources such as `mem:///hello.md` and `mem:///notes/alpha.md`.
Ask OpenCode to read them or create a new resource:

```text
Use the memory MCP server to read mem:///hello.md
```

```text
Use the memory MCP server to create mem:///scratch.md with text "temporary"
```

Writes are stored only for the lifetime of the MCP server process; restarting the demo starts
from the seeded resources again.
