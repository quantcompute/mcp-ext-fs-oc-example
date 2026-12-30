# mcp-ext-fs-oc-example

OpenCode example project for the MCP Filesystems resource-operations extension.

Expected sibling checkouts:

```text
mcp-ext-fs-oc-plugin/
mcp-ext-fs/
mcp-ext-fs-oc-example/
```

Build the reference server and plugin, then open this directory in OpenCode:

```bash
(cd ../mcp-ext-fs && pnpm install && pnpm build)
```

`opencode.jsonc` connects server `myfs` from
`../mcp-ext-fs/reference/localfs/dist/cli.js` over `./workspace` and loads
`@qcomp/opencode-ext-fs-plugin` from `../mcp-ext-fs-oc-plugin`.

The `session-*.md` files are example OpenCode session transcripts exercising
the `myfs` server, `localfs://` and `sftp://` resources.
