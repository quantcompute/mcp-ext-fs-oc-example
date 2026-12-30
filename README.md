# mcp-ext-fs-oc-example

OpenCode example project for the MCP Filesystems resource-operations extension.

Expected sibling checkouts:

```text
opencode-ext-fs-plugin/
ts-fs-ext/
mcp-ext-fs-oc-example/
```

Build the reference server and plugin, then open this directory in OpenCode:

```bash
(cd ../ts-fs-ext && pnpm install && pnpm build)
```

`opencode.jsonc` connects server `myfs` from
`../ts-fs-ext/reference/localfs/dist/cli.js` over `./workspace` and loads
`@qcomp/opencode-ext-fs-plugin` from `../opencode-ext-fs-plugin`.

The `session-*.md` files are example OpenCode session transcripts exercising
the `myfs` server, `localfs://` and `sftp://` resources.
