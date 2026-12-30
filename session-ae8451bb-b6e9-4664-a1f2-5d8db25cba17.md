# Reading an SFTP location

**Session ID:** ses_da5493d41ffeglxOT5Veg59tyb
**Created:** 12/9/2026, 7:10:56 AM
**Updated:** 12/9/2026, 7:11:53 AM

---

## User

read sftp:// 

---

## Assistant

_Thinking:_

The user says "read sftp://". Very terse. Likely they want to read a directory over SFTP? Working directory is /home/ubuntu/repos/gh-org/quantcompute/mcp/ext-filesystems/ts-fs-ext/examples. Perhaps this is an MCP filesystem extension project that supports sftp:// paths, and the user wants me to read the sftp:// path using the tool. Let me look at the project context first.

Let me explore the directory.

**Tool: execute**

**Input:**
```json
{
  "code": "const r = await tools.read({ path: \".\" });\nconsole.log(JSON.stringify(r, null, 2).slice(0, 4000));\n"
}
```

Logs:
{
  "type": "directory",
  "entries": [
    "workspace/",
    "opencode.jsonc"
  ]
}

---

## Assistant

_Thinking:_

Let's look at opencode.jsonc and workspace.

**Tool: execute**

**Input:**
```json
{
  "code": "const [a,b] = await Promise.all([\n  tools.read({ path: \"opencode.jsonc\" }),\n  tools.read({ path: \"workspace\" }),\n]);\nconsole.log(a.content);\nconsole.log(JSON.stringify(b, null, 2));\n"
}
```

Logs:
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["../../mcp-fs-ext"],
  "mcp": {
    "servers": {
      // myfs serves both schemes: localfs:// for examples/workspace and
      // sftp:// for runtime mounts. Read localfs:// or sftp:// for the guides.
      // --read-only refuses writes on both schemes while mounts still work;
      // remove it to allow writes.
      "myfs": {
        "type": "local",
        "command": [
          "node",
          "/home/ubuntu/repos/gh-org/quantcompute/mcp/ext-filesystems/ts-fs-ext/packages/localfs/dist/cli.js",
          "/home/ubuntu/repos/gh-org/quantcompute/mcp/ext-filesystems/ts-fs-ext/examples/workspace",
          "--read-only"
        ],
        "protocol": "2026-07-28"
      }
    }
  },
  "permissions": [
    { "action": "opencode_list_mcp_resources", "resource": "myfs:*", "effect": "allow" },
    { "action": "opencode_read_mcp_resource", "resource": "myfs:*", "effect": "allow" },
    { "action": "opencode_create_mcp_resource", "resource": "myfs:*", "effect": "allow" },
    { "action": "opencode_update_mcp_resource", "resource": "myfs:*", "effect": "allow" },
    { "action": "opencode_delete_mcp_resource", "resource": "myfs:*", "effect": "allow" }
  ]
}

{
  "type": "directory",
  "entries": [
    "notes/",
    ".ts-fs-ext-meta.json",
    "hello.md"
  ]
}

---

## Assistant

_Thinking:_

There's an MCP server "myfs" with resources. The user says "read sftp://". Likely they want me to list the resources of the myfs MCP server and read the sftp:// guide. Let me search for MCP resource tools. The opencode namespace has tools like opencode_list_mcp_resources maybe. Let me search.

**Tool: execute**

**Input:**
```json
{
  "code": "const s = await search({ query: \"mcp resource\" });\nconsole.log(JSON.stringify(s, null, 2));\nconst s2 = await search({ query: \"list mcp resources\", limit: 20 });\nconsole.log(JSON.stringify(s2, null, 2));\n"
}
```

Logs:
{
  "items": [
    {
      "path": "tools.opencode.stat_mcp_resource",
      "description": "Read one MCP resource's metadata and current revision without fetching its contents. Use this before update_mcp_resource or delete_mcp_resource; both require the returned revision. Works only on servers that declare the resource operations extension.",
      "signature": "tools.opencode.stat_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  ttlMs?: number,\n  cacheScope?: \"public\" | \"private\",\n}>"
    },
    {
      "path": "tools.opencode.delete_mcp_resource",
      "description": "Delete an MCP resource. Requires ifMatch, the revision from stat_mcp_resource or the previous write. Works only on servers that declare the resource operations extension.",
      "signature": "tools.opencode.delete_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /**\n   * The revision returned by stat_mcp_resource, create_mcp_resource or a previous update. The server refuses the call when it no longer matches.\n   */\n  ifMatch: string,\n}): Promise<{\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.update_mcp_resource",
      "description": "Replace an MCP resource's contents. Requires ifMatch, the revision from stat_mcp_resource or the previous write; on revisionMismatch, stat again and retry with the new revision. Works only on servers that declare the resource operations extension.",
      "signature": "tools.opencode.update_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /** Either { text, mimeType? } or { blob, mimeType? }; blob is base64. */\n  contents: {\n      text: string,\n      mimeType?: string,\n    } | {\n      blob: string,\n      mimeType?: string,\n    },\n  /**\n   * The revision returned by stat_mcp_resource, create_mcp_resource or a previous update. The server refuses the call when it no longer matches.\n   */\n  ifMatch: string,\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.read_mcp_directory",
      "description": "List every direct child of an MCP directory resource, following pagination. Use this instead of list_mcp_resources when a resource is a directory (mime type inode/directory) and you need its entries. Works only on servers that declare the resource operations extension with directoryRead.",
      "signature": "tools.opencode.read_mcp_directory({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n}): Promise<{\n  resources: Array<{\n      uri: string,\n      name: string,\n      title?: string,\n      description?: string,\n      mimeType?: string,\n      size?: number,\n      annotations?: {},\n      _meta?: {},\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.create_mcp_resource",
      "description": "Create a new MCP resource with text or base64 blob contents. Fails when a resource already exists at the URI; update it instead. Works only on servers that declare the resource operations extension. Server-defined `arguments` are passed through, e.g. SFTP password/privateKey when creating a mount.",
      "signature": "tools.opencode.create_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /** Either { text, mimeType? } or { blob, mimeType? }; blob is base64. */\n  contents: {\n      text: string,\n      mimeType?: string,\n    } | {\n      blob: string,\n      mimeType?: string,\n    },\n  /**\n   * Server-defined create arguments, such as SFTP connection options (password, privateKey, passphrase, agent, readyTimeout) for a mount at sftp://user@host/.\n   */\n  arguments?: {},\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.list_mcp_resources",
      "description": "List documents, records, and other data exposed by MCP servers. Use this when the user refers to something that is not a local file, such as a URI with a custom scheme, then load a match with read_mcp_resource. Each entry names the server to read it from. Templates are resources addressed by a parameter such as a record ID; fill in the uriTemplate placeholders before reading.",
      "signature": "tools.opencode.list_mcp_resources({\n  /** MCP server name as configured. Omit to list every server. */\n  server?: string,\n}): Promise<{\n  resources: Array<{\n      server: string,\n      name: string,\n      uri: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n  templates: Array<{\n      server: string,\n      name: string,\n      uriTemplate: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.read_mcp_resource",
      "description": "Read one MCP resource by server and URI. Not for local files. Always return the full contents rather than slicing or filtering them; oversized output is truncated automatically and the full content is saved to a file you can read. Images and PDFs are shown to you directly.",
      "signature": "tools.opencode.read_mcp_resource({\n  /** The server field of the discovered resource. */\n  server: string,\n  /** Exact resource URI from discovery, an expanded uriTemplate, or the user. */\n  uri: string,\n}): Promise<{\n  server: string,\n  uri: string,\n  contents: Array<{\n        type: \"text\",\n        uri: string,\n        text: string,\n        mimeType?: string,\n        _meta?: {},\n      } | {\n        type: \"blob\",\n        uri: string,\n        blob: string,\n        mimeType?: string,\n        _meta?: {},\n      }>,\n}>"
    },
    {
      "path": "tools.opencode.list_mcp_events",
      "description": "List the events an MCP server sends. Use one as an automation's event trigger.",
      "signature": "tools.opencode.list_mcp_events({\n  /** MCP server name as configured */\n  server: string,\n}): Promise<{\n  events: Array<{\n      server: string,\n      event: string,\n      description?: string | null,\n      args?: {} | null,\n      data?: {} | null,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.models",
      "description": "Search the models available to use. Use this to turn a model name the user mentions into an exact reference for a tool that takes a model. Check your own provider first. Prefer the standard offering unless the user explicitly requests another tier. Use the listed pricing to compare costs when available; missing pricing does not mean free.",
      "signature": "tools.opencode.models({\n  /** Text to search for in model names and IDs. */\n  query?: string,\n  /** Provider ID or name to filter by. Try your own provider first. */\n  provider?: string,\n  /**\n   * Which kind of model to list. Defaults to \"chat\".\n   * \"chat\": a language model (LLM). Powers sessions, agents and subagents, and can call tools.\n   * \"image\": generates or edits images from a prompt. It can't chat or call tools.\n   * \"video\": generates videos from a prompt. It can't chat or call tools.\n   * \"decision\": a classifier that answers questions with probabilities, for the classify tool. It can't chat or call tools.\n   */\n  type?: \"chat\" | \"image\" | \"video\" | \"decision\",\n  /** Include older versions of each model family. By default only the newest version is listed. */\n  all?: boolean,\n  /** Maximum number of models to return. Defaults to 20. @integer @minimum 1 @maximum 100 */\n  limit?: number,\n  /** Number of models to skip, for paging through results. @integer @minimum 0 */\n  offset?: number,\n}): Promise<{\n  /** Number of matching models across all pages. @integer */\n  total: number,\n  /** Offset of the next page, or null on the last page. */\n  next: number | null,\n  /** Matching models grouped by provider. Your own provider comes first. */\n  providers: Array<{\n      id: string,\n      name: string,\n      /** Newest first. */\n      models: Array<{\n          /** providerID/modelID */\n          id: string,\n          name: string,\n          /** Release date as a Unix timestamp in milliseconds, or 0 when unknown. */\n          released: number,\n          variants: Array<string>,\n          /** Pricing in USD per million tokens. */\n          cost: Array<{\n              tier?: {\n                type: \"context\",\n                /** @integer */\n                size: number,\n              },\n              input: number,\n              output: number,\n              cache: {\n                read: number,\n                write: number,\n              },\n            }>,\n          status: \"alpha\" | \"beta\" | \"deprecated\" | \"active\",\n        }>,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.session.interrupt",
      "description": "Interrupt a session, and stop its background commands and subagents too.",
      "signature": "tools.opencode.session.interrupt({\n  /** The session to interrupt. @pattern ^ses */\n  sessionID: string,\n}): Promise<string>"
    }
  ],
  "remaining": 16,
  "next": {
    "offset": 10
  }
}
{
  "items": [
    {
      "path": "tools.opencode.list_mcp_resources",
      "description": "List documents, records, and other data exposed by MCP servers. Use this when the user refers to something that is not a local file, such as a URI with a custom scheme, then load a match with read_mcp_resource. Each entry names the server to read it from. Templates are resources addressed by a parameter such as a record ID; fill in the uriTemplate placeholders before reading.",
      "signature": "tools.opencode.list_mcp_resources({\n  /** MCP server name as configured. Omit to list every server. */\n  server?: string,\n}): Promise<{\n  resources: Array<{\n      server: string,\n      name: string,\n      uri: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n  templates: Array<{\n      server: string,\n      name: string,\n      uriTemplate: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.read_mcp_directory",
      "description": "List every direct child of an MCP directory resource, following pagination. Use this instead of list_mcp_resources when a resource is a directory (mime type inode/directory) and you need its entries. Works only on servers that declare the resource operations extension with directoryRead.",
      "signature": "tools.opencode.read_mcp_directory({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n}): Promise<{\n  resources: Array<{\n      uri: string,\n      name: string,\n      title?: string,\n      description?: string,\n      mimeType?: string,\n      size?: number,\n      annotations?: {},\n      _meta?: {},\n    }>,\n}>"
    },
    {
      "path": "tools.automation.list",
      "description": "List this project's automations with their status and next run, and the current time.",
      "signature": "tools.automation.list(): Promise<{\n  /** The current time, in UTC. */\n  now: string,\n  automations: Array<{\n      /** @pattern ^aut_ */\n      id: string,\n      name: string,\n      trigger: {\n          type: \"at\",\n          /** An instant with an offset, a wall-clock time in tz such as \"2026-10-27T09:00\", or \"in 10 minutes\". */\n          at: string,\n          tz?: string,\n        } | {\n          type: \"every\",\n          /** A duration such as \"90 seconds\", \"5 minutes\" or \"2 hours\". */\n          every: string,\n          tz?: string,\n        } | {\n          type: \"cron\",\n          cron: string,\n          tz?: string,\n        } | {\n          type: \"event\",\n          /** @minLength 1 */\n          server: string,\n          /** @minLength 1 */\n          event: string,\n          args?: {},\n        },\n      tz: string,\n      status: \"active\" | \"paused\" | \"done\",\n      nextDueAt?: string,\n      expires?: string,\n      runCount: number,\n      lastRunAt?: string,\n      lastOutcome?: \"fired\" | \"late\" | \"skipped\" | \"disabled\" | \"failed\" | \"expired\",\n      action: {\n          type: \"prompt\",\n          prompt: string,\n          to: {\n              /** @pattern ^ses */\n              session: string,\n              subagent?: unknown,\n              model?: unknown,\n            } | {\n              subagent: string,\n              session?: unknown,\n              /**\n               * A model written \"providerID/modelID\", or \"providerID/modelID#variant\" to include a variant.\n               * @pattern ^[^/#]+\\/[^#]+(?:#[^#]+)?$\n               */\n              model?: string,\n            },\n        } | {\n          type: \"code\",\n          code: string,\n          args?: unknown,\n        } | {\n          type: \"shell\",\n          /** @minLength 1 */\n          command: string,\n        },\n      lastOutput?: string,\n      state?: unknown,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.list_mcp_events",
      "description": "List the events an MCP server sends. Use one as an automation's event trigger.",
      "signature": "tools.opencode.list_mcp_events({\n  /** MCP server name as configured */\n  server: string,\n}): Promise<{\n  events: Array<{\n      server: string,\n      event: string,\n      description?: string | null,\n      args?: {} | null,\n      data?: {} | null,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.worktree_list",
      "description": "List a repository's worktrees.",
      "signature": "tools.opencode.worktree_list(): Promise<{\n  worktrees: Array<{\n      directory: string,\n      strategy?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.machine.list",
      "description": "List the machines: each one's name (`id`) and `status`: `online` with its system, chip and worker version (`os`, `arch`, `version`), `offline`, `unpaired` while it is still waiting to join, or `incompatible` with the `reason` its worker was refused.",
      "signature": "tools.machine.list(): Promise<{\n  machines: Array<{\n      id: string,\n      status: {\n          type: \"unpaired\",\n        } | {\n          type: \"offline\",\n        } | {\n          type: \"online\",\n          os: string,\n          arch: string,\n          version?: string,\n          connection?: {\n              type: \"websocket\",\n            } | {\n              type: \"iroh\",\n              route?: {\n                path: \"direct\" | \"relayed\",\n                rtt: number,\n              },\n            },\n        } | {\n          type: \"incompatible\",\n          reason: {\n              type: \"protocol-mismatch\",\n              /** @integer */\n              worker: number,\n              /** @integer */\n              server: number,\n            } | {\n              type: \"protocol-error\",\n            },\n        },\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.session.search",
      "description": "Find the user's past sessions, in this project unless scope is \"all\". With query: full-text search over session titles, user and assistant messages, and compaction summaries. Matches any query word, ranked so messages with more and rarer words come first; supports \"exact phrase\", prefix*, AND, OR, NOT. Returns the best-matching sessions with up to 3 snippets and messageIDs each. Without query: lists sessions, most recently updated first. Filter either way by directory. Follow up with opencode.session.read({ sessionID, messageID }).",
      "signature": "tools.opencode.session.search({\n  /** Distinctive keywords, names, numbers or phrases. Omit to list sessions. */\n  query?: string,\n  /** Which sessions to cover: \"project\" (default) for this project, \"all\" for every project. */\n  scope?: \"project\" | \"all\",\n  /** Search only inside this session, in any project. @pattern ^ses */\n  sessionID?: string,\n  /** Only sessions in this directory or below it. */\n  directory?: string,\n  /** When listing, include subagent sessions (default false). Searches include them by default. */\n  subagents?: boolean,\n  /** Max sessions. Default 5 when searching (max 20), 20 when listing (max 100). @integer */\n  limit?: number,\n  /** When listing, skip this many sessions. @integer @minimum 0 */\n  offset?: number,\n}): Promise<{\n  next?: number | null,\n  results?: Array<{\n      /** @pattern ^ses */\n      sessionID: string,\n      title: string,\n      directory: string,\n      created: string,\n      updated: string,\n      /** @pattern ^ses */\n      parentID?: string,\n      matches: Array<{\n          /** @pattern ^msg_ */\n          messageID?: string,\n          type: string,\n          time: string,\n          snippet: string,\n        }>,\n    }>,\n  sessions?: Array<{\n      /** @pattern ^ses */\n      sessionID: string,\n      title: string,\n      directory: string,\n      created: string,\n      updated: string,\n      /** @pattern ^ses */\n      parentID?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.stat_mcp_resource",
      "description": "Read one MCP resource's metadata and current revision without fetching its contents. Use this before update_mcp_resource or delete_mcp_resource; both require the returned revision. Works only on servers that declare the resource operations extension.",
      "signature": "tools.opencode.stat_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  ttlMs?: number,\n  cacheScope?: \"public\" | \"private\",\n}>"
    },
    {
      "path": "tools.opencode.delete_mcp_resource",
      "description": "Delete an MCP resource. Requires ifMatch, the revision from stat_mcp_resource or the previous write. Works only on servers that declare the resource operations extension.",
      "signature": "tools.opencode.delete_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /**\n   * The revision returned by stat_mcp_resource, create_mcp_resource or a previous update. The server refuses the call when it no longer matches.\n   */\n  ifMatch: string,\n}): Promise<{\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.update_mcp_resource",
      "description": "Replace an MCP resource's contents. Requires ifMatch, the revision from stat_mcp_resource or the previous write; on revisionMismatch, stat again and retry with the new revision. Works only on servers that declare the resource operations extension.",
      "signature": "tools.opencode.update_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /** Either { text, mimeType? } or { blob, mimeType? }; blob is base64. */\n  contents: {\n      text: string,\n      mimeType?: string,\n    } | {\n      blob: string,\n      mimeType?: string,\n    },\n  /**\n   * The revision returned by stat_mcp_resource, create_mcp_resource or a previous update. The server refuses the call when it no longer matches.\n   */\n  ifMatch: string,\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.create_mcp_resource",
      "description": "Create a new MCP resource with text or base64 blob contents. Fails when a resource already exists at the URI; update it instead. Works only on servers that declare the resource operations extension. Server-defined `arguments` are passed through, e.g. SFTP password/privateKey when creating a mount.",
      "signature": "tools.opencode.create_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /** Either { text, mimeType? } or { blob, mimeType? }; blob is base64. */\n  contents: {\n      text: string,\n      mimeType?: string,\n    } | {\n      blob: string,\n      mimeType?: string,\n    },\n  /**\n   * Server-defined create arguments, such as SFTP connection options (password, privateKey, passphrase, agent, readyTimeout) for a mount at sftp://user@host/.\n   */\n  arguments?: {},\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.read_mcp_resource",
      "description": "Read one MCP resource by server and URI. Not for local files. Always return the full contents rather than slicing or filtering them; oversized output is truncated automatically and the full content is saved to a file you can read. Images and PDFs are shown to you directly.",
      "signature": "tools.opencode.read_mcp_resource({\n  /** The server field of the discovered resource. */\n  server: string,\n  /** Exact resource URI from discovery, an expanded uriTemplate, or the user. */\n  uri: string,\n}): Promise<{\n  server: string,\n  uri: string,\n  contents: Array<{\n        type: \"text\",\n        uri: string,\n        text: string,\n        mimeType?: string,\n        _meta?: {},\n      } | {\n        type: \"blob\",\n        uri: string,\n        blob: string,\n        mimeType?: string,\n        _meta?: {},\n      }>,\n}>"
    },
    {
      "path": "tools.opencode.models",
      "description": "Search the models available to use. Use this to turn a model name the user mentions into an exact reference for a tool that takes a model. Check your own provider first. Prefer the standard offering unless the user explicitly requests another tier. Use the listed pricing to compare costs when available; missing pricing does not mean free.",
      "signature": "tools.opencode.models({\n  /** Text to search for in model names and IDs. */\n  query?: string,\n  /** Provider ID or name to filter by. Try your own provider first. */\n  provider?: string,\n  /**\n   * Which kind of model to list. Defaults to \"chat\".\n   * \"chat\": a language model (LLM). Powers sessions, agents and subagents, and can call tools.\n   * \"image\": generates or edits images from a prompt. It can't chat or call tools.\n   * \"video\": generates videos from a prompt. It can't chat or call tools.\n   * \"decision\": a classifier that answers questions with probabilities, for the classify tool. It can't chat or call tools.\n   */\n  type?: \"chat\" | \"image\" | \"video\" | \"decision\",\n  /** Include older versions of each model family. By default only the newest version is listed. */\n  all?: boolean,\n  /** Maximum number of models to return. Defaults to 20. @integer @minimum 1 @maximum 100 */\n  limit?: number,\n  /** Number of models to skip, for paging through results. @integer @minimum 0 */\n  offset?: number,\n}): Promise<{\n  /** Number of matching models across all pages. @integer */\n  total: number,\n  /** Offset of the next page, or null on the last page. */\n  next: number | null,\n  /** Matching models grouped by provider. Your own provider comes first. */\n  providers: Array<{\n      id: string,\n      name: string,\n      /** Newest first. */\n      models: Array<{\n          /** providerID/modelID */\n          id: string,\n          name: string,\n          /** Release date as a Unix timestamp in milliseconds, or 0 when unknown. */\n          released: number,\n          variants: Array<string>,\n          /** Pricing in USD per million tokens. */\n          cost: Array<{\n              tier?: {\n                type: \"context\",\n                /** @integer */\n                size: number,\n              },\n              input: number,\n              output: number,\n              cache: {\n                read: number,\n                write: number,\n              },\n            }>,\n          status: \"alpha\" | \"beta\" | \"deprecated\" | \"active\",\n        }>,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.artifact_read",
      "description": "Read an artifact's metadata and file contents so you can inspect or update it. Binary files and text past 64 KiB a file or 256 KiB in all are listed in omitted with their byte size instead.",
      "signature": "tools.opencode.artifact_read({\n  /** Artifact ID (art_...) to read. @pattern ^art_ */\n  id: string,\n}): Promise<{\n  info: {\n    /** @pattern ^art_ */\n    id: string,\n    provider: string,\n    /** @pattern ^ses */\n    sessionID?: string,\n    title: string,\n    entry: string,\n    url: string,\n    visibility?: \"local\" | \"private\" | \"public\",\n    time: {\n      created: number,\n      updated: number,\n    },\n  },\n  files: {\n    [key: string]: string,\n  },\n  omitted: {\n    [key: string]: number,\n  },\n  source: \"live\" | \"snapshot\",\n}>"
    },
    {
      "path": "tools.opencode.artifact_update",
      "description": "Replace an existing artifact's files at the same ID and URL. Files a read listed in omitted are kept unless you send that path, and can be overwritten but not deleted; text files you were shown and leave out are removed. A directory is the whole artifact, so a file it no longer has is removed.",
      "signature": "tools.opencode.artifact_update({\n  /** Artifact ID (art_...) to update. @pattern ^art_ */\n  id: string,\n  title?: string,\n  files?: {\n    [key: string]: string,\n  },\n  directory?: string,\n  entry?: string,\n}): Promise<{\n  /** @pattern ^art_ */\n  id: string,\n  provider: string,\n  /** @pattern ^ses */\n  sessionID?: string,\n  title: string,\n  entry: string,\n  url: string,\n  visibility?: \"local\" | \"private\" | \"public\",\n  time: {\n    created: number,\n    updated: number,\n  },\n}>"
    },
    {
      "path": "tools.opencode.session.interrupt",
      "description": "Interrupt a session, and stop its background commands and subagents too.",
      "signature": "tools.opencode.session.interrupt({\n  /** The session to interrupt. @pattern ^ses */\n  sessionID: string,\n}): Promise<string>"
    },
    {
      "path": "tools.opencode.session.move",
      "description": "Move a session to another directory, or omit sessionID to move the current session. The current session moves at the next safe boundary; do not run destination-dependent tools in the same execute call.",
      "signature": "tools.opencode.session.move({\n  /** Omit to move the current session. @pattern ^ses */\n  sessionID?: string,\n  /** Destination directory, relative to the target session's directory or absolute. Supports ~. @minLength 1 */\n  directory: string,\n}): Promise<{\n  /** @pattern ^ses */\n  sessionID: string,\n  directory: string,\n}>"
    },
    {
      "path": "tools.opencode.session.read",
      "description": "Read messages from one session, including history from before compaction. With messageID (from opencode.session.search), returns messages around it; direction \"before\" or \"after\" reads only one side. Without messageID, reads the newest messages, or the oldest with direction \"after\". Tool calls are one-line summaries in calls unless full is true. To keep reading, pass older as messageID with direction \"before\", or newer with direction \"after\"; pages never repeat.",
      "signature": "tools.opencode.session.read({\n  /** Session to read. @pattern ^ses */\n  sessionID: string,\n  /**\n   * Anchor message, from session.search or a cursor. Omit to start from the newest or oldest message.\n   * @pattern ^msg_\n   */\n  messageID?: string,\n  /**\n   * Which messages to read relative to the anchor (default \"around\"). Without messageID, \"around\" and \"before\" read the newest messages and \"after\" the oldest.\n   */\n  direction?: \"around\" | \"before\" | \"after\",\n  /** Number of messages. Default 7, at most 50. @integer */\n  limit?: number,\n  /** Show each tool call's full input, output and error, and include system messages. Default false. */\n  full?: boolean,\n}): Promise<{\n  session: {\n    /** @pattern ^ses */\n    sessionID: string,\n    title: string,\n    directory: string,\n    created: string,\n    updated: string,\n    /** @pattern ^ses */\n    parentID?: string,\n  },\n  /** @pattern ^msg_ */\n  older?: string,\n  /** @pattern ^msg_ */\n  newer?: string,\n  messages: Array<{\n      /** @pattern ^msg_ */\n      messageID: string,\n      type: string,\n      time: string,\n      text?: string,\n      calls?: Array<string | {\n            name: string,\n            status: string,\n            error?: string,\n            input?: string,\n            output?: string,\n          }>,\n    }>,\n}>"
    },
    {
      "path": "tools.opencode.session.rename",
      "description": "Rename a session, or omit sessionID to rename the current session. Use a short, specific title that summarizes the work being done.",
      "signature": "tools.opencode.session.rename({\n  /** Omit to rename the current session. @pattern ^ses */\n  sessionID?: string,\n  /** New session title. @minLength 1 */\n  title: string,\n}): Promise<{\n  /** @pattern ^ses */\n  sessionID: string,\n  title: string,\n}>"
    },
    {
      "path": "tools.automation.create",
      "description": "Create an automation that runs a prompt, a Code Mode script, or a shell command once at a set time, on an interval, on a cron, or when an MCP server sends an event.",
      "signature": "tools.automation.create({\n  /** A short label shown in lists. @minLength 1 */\n  name: string,\n  /**\n   * When it runs: { type: \"at\", at: \"in 20 minutes\" | \"2026-10-27T09:00\" }, { type: \"every\", every: \"1 hour\" } or { type: \"cron\", cron: \"0 9 * * 1-5\" }, each with an optional tz. Or { type: \"event\", server, event, args? } for a connected MCP server advertising push delivery.\n   */\n  trigger: {\n      type: \"at\",\n      /** An instant with an offset, a wall-clock time in tz such as \"2026-10-27T09:00\", or \"in 10 minutes\". */\n      at: string,\n      tz?: string,\n    } | {\n      type: \"every\",\n      /** A duration such as \"90 seconds\", \"5 minutes\" or \"2 hours\". */\n      every: string,\n      tz?: string,\n    } | {\n      type: \"cron\",\n      cron: string,\n      tz?: string,\n    } | {\n      type: \"event\",\n      /** @minLength 1 */\n      server: string,\n      /** @minLength 1 */\n      event: string,\n      args?: {},\n    },\n  /**\n   * What it does: { type: \"prompt\", prompt, to? } sends a prompt; { type: \"code\", code, args? } runs Code Mode; { type: \"shell\", command } runs a fixed shell command.\n   */\n  action: {\n      type: \"prompt\",\n      /**\n       * The message the target Session receives, with enough context to act on it without this conversation.\n       * @minLength 1\n       */\n      prompt: string,\n      to?: {\n          /** @pattern ^ses */\n          session: string,\n          subagent?: unknown,\n          model?: unknown,\n        } | {\n          subagent: string,\n          session?: unknown,\n          /**\n           * A model written \"providerID/modelID\", or \"providerID/modelID#variant\" to include a variant.\n           * @pattern ^[^/#]+\\/[^#]+(?:#[^#]+)?$\n           */\n          model?: string,\n        },\n    } | {\n      type: \"code\",\n      /**\n       * Code Mode JavaScript run on each trigger with no model (32 KB output cap). Call tools statically as tools.<ns>.<tool>(...) or tools[\"ns-name\"].tool(...); each is authorized once at creation to run unattended. A shell command still running at its timeout is stopped and the call throws; it never moves to the background. Receives input = { state, now, runs, args } (also globals): state starts null, now is epoch ms, runs counts earlier runs. Event triggers also receive input.event = { id, timestamp, data }; data follows the event type's payloadSchema. Return nothing, or { state?, done?, send? }. JSON state is kept for the next run; done: true stops. lastOutput shows the delivery target and any logs. Return at most one send per run. { send: { prompt } } steers the creating session; { send: { prompt, to: { subagent, model? } } } starts a permitted child that does not report back, where model \"providerID/modelID\" (or \"providerID/modelID#variant\") picks the child's model. No session IDs. Omit send to stay quiet. A rejected send commits neither state nor done. Example code string: if (runs < 2) return; return { done: true, send: { prompt: \"Three checks elapsed. Review the build.\" } }\n       * @minLength 1\n       */\n      code: string,\n      args?: unknown,\n    } | {\n      type: \"shell\",\n      /** The fixed shell command to run on each trigger without a model. @minLength 1 */\n      command: string,\n    },\n  expires?: string,\n}): Promise<{\n  /** @pattern ^aut_ */\n  id: string,\n  name: string,\n  trigger: {\n      type: \"at\",\n      /** An instant with an offset, a wall-clock time in tz such as \"2026-10-27T09:00\", or \"in 10 minutes\". */\n      at: string,\n      tz?: string,\n    } | {\n      type: \"every\",\n      /** A duration such as \"90 seconds\", \"5 minutes\" or \"2 hours\". */\n      every: string,\n      tz?: string,\n    } | {\n      type: \"cron\",\n      cron: string,\n      tz?: string,\n    } | {\n      type: \"event\",\n      /** @minLength 1 */\n      server: string,\n      /** @minLength 1 */\n      event: string,\n      args?: {},\n    },\n  tz: string,\n  status: \"active\" | \"paused\" | \"done\",\n  nextDueAt?: string,\n  expires?: string,\n  runCount: number,\n  lastRunAt?: string,\n  lastOutcome?: \"fired\" | \"late\" | \"skipped\" | \"disabled\" | \"failed\" | \"expired\",\n  action: {\n      type: \"prompt\",\n      prompt: string,\n      to: {\n          /** @pattern ^ses */\n          session: string,\n          subagent?: unknown,\n          model?: unknown,\n        } | {\n          subagent: string,\n          session?: unknown,\n          /**\n           * A model written \"providerID/modelID\", or \"providerID/modelID#variant\" to include a variant.\n           * @pattern ^[^/#]+\\/[^#]+(?:#[^#]+)?$\n           */\n          model?: string,\n        },\n    } | {\n      type: \"code\",\n      code: string,\n      args?: unknown,\n    } | {\n      type: \"shell\",\n      /** @minLength 1 */\n      command: string,\n    },\n  lastOutput?: string,\n  state?: unknown,\n}>"
    }
  ],
  "remaining": 7,
  "next": {
    "offset": 20
  }
}

---

## Assistant

_Thinking:_

Now list MCP resources for myfs server.

**Tool: execute**

**Input:**
```json
{
  "code": "try {\n  const r = await tools.opencode.list_mcp_resources({ server: \"myfs\" });\n  console.log(JSON.stringify(r, null, 2));\n} catch (e) {\n  console.log(\"ERR\", e?.message || e);\n}\n"
}
```

Logs:
{
  "resources": [
    {
      "server": "myfs",
      "name": "hello.md",
      "uri": "localfs://hello.md",
      "mimeType": "text/markdown"
    },
    {
      "server": "myfs",
      "name": "notes",
      "uri": "localfs://notes",
      "mimeType": "inode/directory"
    },
    {
      "server": "myfs",
      "name": "README.md",
      "uri": "localfs://",
      "mimeType": "text/markdown"
    },
    {
      "server": "myfs",
      "name": "README.md",
      "uri": "sftp://",
      "mimeType": "text/markdown"
    }
  ],
  "templates": [
    {
      "server": "myfs",
      "name": "filesystems",
      "uriTemplate": "localfs://{+path}"
    },
    {
      "server": "myfs",
      "name": "filesystems:1",
      "uriTemplate": "sftp://{+path}"
    }
  ]
}

---

## Assistant

_Thinking:_

The user says "read sftp://" — read the README.md at sftp://.

**Tool: execute**

**Input:**
```json
{
  "code": "const r = await tools.opencode.read_mcp_resource({ server: \"myfs\", uri: \"sftp://\" });\nfor (const c of r.contents) console.log(c.type === \"text\" ? c.text : `[blob ${c.mimeType} ${c.blob.length}b64]`);\n"
}
```

Logs:
This same server also serves `localfs://` for a folder on this machine; read `localfs://` for that guide. This document covers the `sftp://` scheme.

# sftp:// resources

This MCP server can serve more than one scheme; the SFTP functionality described here is served under `sftp://`. No SFTP server is reachable until it is mounted, and every `sftp://` URI below a mount names a path on that remote server.

The server exposes runtime-mounted SFTP servers as `sftp://` resources through the Resource operations extension (`resources/stat`, `resources/create`, `resources/update`, `resources/delete`, `resources/directory/read`).

## URI grammar

```
sftp://<user>@<host>[:<port>]/<remote-absolute-path>
```

- **The authority is the mount.** `sftp://deploy@example.com:2222/` names one mounted server. User, host and port identify it; port 22 is canonicalized away.
- **The path is the remote absolute path.** `sftp://deploy@example.com/var/data/a.md` is `/var/data/a.md` on that server. The mount root lists remote `/`.
- The username is required. Credentials are never part of a URI.

## Mounting a server

resources/create on the authority root (`sftp://<user>@<host>[:<port>]/`) mounts that server. The request's `contents` are ignored; `params.arguments` MUST carry one of `password`, `privateKey` or `agent`, plus any optional ssh2 connect options (`passphrase`, `readyTimeout`, ...). The URI supplies host, port and username; credentials never go in the URI.

```json
{
  "method": "resources/create",
  "params": {
    "uri": "sftp://deploy@example.com:2222/",
    "contents": { "text": "" },
    "arguments": { "password": "s3cret", "readyTimeout": 20000 }
  }
}
```

On success the mount is a directory resource whose `uri` is the mount root and whose revision is the mount revision.

## Navigating a mounted server

Once a server is mounted, the same URIs address its remote tree (examples use `user@example.com`):

- `resources/directory/read` on `sftp://user@example.com/` lists remote `/`.
- `resources/directory/read` on `sftp://user@example.com/a/` lists remote `/a`.
- `resources/stat` and `resources/read` on `sftp://user@example.com/a/b.md` address remote `/a/b.md`.
- `resources/create` on a non-root path creates that remote file; the parent directory must already exist.
- `resources/update` and `resources/delete` require `ifMatch` equal to the revision from `resources/stat` (or from the write that produced it).
- Directories are read-only: they cannot be created, updated or deleted.

## Files, revisions and directories

- `resources/stat` returns the resource and its current revision.
- `resources/read` returns file contents and `resources/directory/read` lists a remote directory.
- A successful write also mints a fresh revision, so the write is detectable even when remote metadata did not change.

## Unmounting

`resources/delete` on the mount root (`sftp://<user>@<host>[:<port>]/`) unmounts it. Pass the mount revision from `resources/stat` or from the mount itself as `ifMatch`.

## The root guide

This document is the live resource at `sftp://`. `resources/read` of `sftp://` or `sftp:///` returns it fresh on every read, `resources/stat` reports it as `text/markdown`, and `resources/directory/read` of the authority root lists the mounted servers. Re-read it after mounting: the "Mounted servers" section always reflects the current mounts.

This server is read-only: remote-file create, update and delete are refused with notSupported, while mounting and unmounting still work.

## Mounted servers

No mounts yet. Create an SFTP mount with `resources/create` at its authority root; `contents` is ignored and `params.arguments` carries the connection credentials:

```json
{
  "method": "resources/create",
  "params": {
    "uri": "sftp://user@example.com/",
    "contents": { "text": "" },
    "arguments": { "password": "s3cret" }
  }
}
```

Re-read this document after the mount succeeds to see the mount and its navigation examples.


---

## Assistant

Here is `sftp://` — the live guide served by the `myfs` MCP server:

---

This same server also serves `localfs://` for a folder on this machine; read `localfs://` for that guide. This document covers the `sftp://` scheme.

# sftp:// resources

This MCP server can serve more than one scheme; the SFTP functionality described here is served under `sftp://`. No SFTP server is reachable until it is mounted, and every `sftp://` URI below a mount names a path on that remote server.

The server exposes runtime-mounted SFTP servers as `sftp://` resources through the Resource operations extension (`resources/stat`, `resources/create`, `resources/update`, `resources/delete`, `resources/directory/read`).

## URI grammar

```
sftp://<user>@<host>[:<port>]/<remote-absolute-path>
```

- **The authority is the mount.** `sftp://deploy@example.com:2222/` names one mounted server. User, host and port identify it; port 22 is canonicalized away.
- **The path is the remote absolute path.** `sftp://deploy@example.com/var/data/a.md` is `/var/data/a.md` on that server. The mount root lists remote `/`.
- The username is required. Credentials are never part of a URI.

## Mounting a server

resources/create on the authority root (`sftp://<user>@<host>[:<port>]/`) mounts that server. The request's `contents` are ignored; `params.arguments` MUST carry one of `password`, `privateKey` or `agent`, plus any optional ssh2 connect options (`passphrase`, `readyTimeout`, ...). The URI supplies host, port and username; credentials never go in the URI.

```json
{
  "method": "resources/create",
  "params": {
    "uri": "sftp://deploy@example.com:2222/",
    "contents": { "text": "" },
    "arguments": { "password": "s3cret", "readyTimeout": 20000 }
  }
}
```

On success the mount is a directory resource whose `uri` is the mount root and whose revision is the mount revision.

## Navigating a mounted server

Once a server is mounted, the same URIs address its remote tree (examples use `user@example.com`):

- `resources/directory/read` on `sftp://user@example.com/` lists remote `/`.
- `resources/directory/read` on `sftp://user@example.com/a/` lists remote `/a`.
- `resources/stat` and `resources/read` on `sftp://user@example.com/a/b.md` address remote `/a/b.md`.
- `resources/create` on a non-root path creates that remote file; the parent directory must already exist.
- `resources/update` and `resources/delete` require `ifMatch` equal to the revision from `resources/stat` (or from the write that produced it).
- Directories are read-only: they cannot be created, updated or deleted.

## Files, revisions and directories

- `resources/stat` returns the resource and its current revision.
- `resources/read` returns file contents and `resources/directory/read` lists a remote directory.
- A successful write also mints a fresh revision, so the write is detectable even when remote metadata did not change.

## Unmounting

`resources/delete` on the mount root (`sftp://<user>@<host>[:<port>]/`) unmounts it. Pass the mount revision from `resources/stat` or from the mount itself as `ifMatch`.

## The root guide

This document is the live resource at `sftp://`. `resources/read` of `sftp://` or `sftp:///` returns it fresh on every read, `resources/stat` reports it as `text/markdown`, and `resources/directory/read` of the authority root lists the mounted servers. Re-read it after mounting: the "Mounted servers" section always reflects the current mounts.

This server is read-only: remote-file create, update and delete are refused with notSupported, while mounting and unmounting still work.

## Mounted servers

No mounts yet. Create an SFTP mount with `resources/create` at its authority root; `contents` is ignored and `params.arguments` carries the connection credentials:

```json
{
  "method": "resources/create",
  "params": {
    "uri": "sftp://user@example.com/",
    "contents": { "text": "" },
    "arguments": { "password": "s3cret" }
  }
}
```

Re-read this document after the mount succeeds to see the mount and its navigation examples.

---

Currently there are **no SFTP servers mounted** on this read-only instance. If you want, I can mount one for you (I'd need the host, username, port, and a credential), then read files under `sftp://user@host/...`.

---

## User

create sftp://demo@test.rebex.net/ with password being "password"

---

## Assistant

_Thinking:_

The user wants to mount sftp://demo@test.rebex.net/ with password "password". This is the well-known public Rebex test server (demo/password). Let's use create_mcp_resource with arguments.

Note the server is read-only, but mounting works. Let's do it.

**Tool: execute**

**Input:**
```json
{
  "code": "try {\n  const r = await tools.opencode.create_mcp_resource({\n    server: \"myfs\",\n    uri: \"sftp://demo@test.rebex.net/\",\n    contents: { text: \"\" },\n    arguments: { password: \"password\" },\n  });\n  console.log(JSON.stringify(r, null, 2));\n} catch (e) {\n  console.log(\"ERR\", e?.message || e);\n}\n"
}
```

Logs:
{
  "resource": {
    "uri": "sftp://demo@test.rebex.net/",
    "name": "demo@test.rebex.net",
    "mimeType": "inode/directory"
  },
  "revision": "sha256:ff76ac03433e93666eae3c182ddda4d02ee02d8e71b454b245192f9c83c697e3",
  "changes": [
    {
      "uri": "sftp://demo@test.rebex.net/",
      "effect": "created",
      "revision": "sha256:ff76ac03433e93666eae3c182ddda4d02ee02d8e71b454b245192f9c83c697e3"
    }
  ]
}

---

## Assistant

_Thinking:_

Mounted. Let's verify by listing the root directory.

**Tool: execute**

**Input:**
```json
{
  "code": "try {\n  const r = await tools.opencode.read_mcp_directory({ server: \"myfs\", uri: \"sftp://demo@test.rebex.net/\" });\n  console.log(JSON.stringify(r, null, 2));\n} catch (e) {\n  console.log(\"ERR\", e?.message || e);\n}\n"
}
```

Logs:
{
  "resources": [
    {
      "uri": "sftp://demo@test.rebex.net/pub",
      "name": "pub",
      "mimeType": "inode/directory"
    },
    {
      "uri": "sftp://demo@test.rebex.net/readme.txt",
      "name": "readme.txt",
      "mimeType": "text/plain",
      "size": 379,
      "annotations": {
        "lastModified": "2023-09-19T11:12:03.000Z"
      },
      "_meta": {
        "io.modelcontextprotocol/resource-revision": "sha256:76d2ba02d51fe0da082bce4af9edc6679bd58e093fa96921dd3865e81c6fe681"
      }
    }
  ]
}

---

## Assistant

_Thinking:_

Mounted successfully. Report. Maybe also read readme.txt since it demonstrates reading. The user's earlier request was "read sftp://" but this turn is create. I'll offer/do a quick read of readme.txt as confirmation. Keep concise. Let me read it — small 379 bytes, harmless.

**Tool: execute**

**Input:**
```json
{
  "code": "const r = await tools.opencode.read_mcp_resource({ server: \"myfs\", uri: \"sftp://demo@test.rebex.net/readme.txt\" });\nfor (const c of r.contents) console.log(c.type === \"text\" ? c.text : `[blob ${c.mimeType}]`);\n"
}
```

Logs:
Welcome to test.rebex.net!

You are connected to an FTP or SFTP server used for testing purposes
by Rebex FTP/SSL or Rebex SFTP sample code. Only read access is allowed.

For information about Rebex FTP/SSL, Rebex SFTP and other Rebex libraries
for .NET, please visit our website at https://www.rebex.net/

For feedback and support, contact support@rebex.net

Thanks!


---

## Assistant

Mounted successfully.

- **Mount:** `sftp://demo@test.rebex.net/` — created, revision `sha256:ff76ac03…c697e3`
- **Root listing:**
  - `pub/` (directory)
  - `readme.txt` (379 bytes, `text/plain`)

Verified connectivity by reading `readme.txt`:

> Welcome to test.rebex.net!
>
> You are connected to an FTP or SFTP server used for testing purposes by Rebex FTP/SSL or Rebex SFTP sample code. Only read access is allowed.
> …

The server is mounted for this session; I can browse `pub/` or read any file under it. Note this MCP server is configured read-only, so writes/deletes will be refused (mount/unmount still work).

---

## User

read the readme 

---

## Assistant

**Tool: execute**

**Input:**
```json
{
  "code": "const r = await tools.opencode.read_mcp_resource({ server: \"myfs\", uri: \"sftp://demo@test.rebex.net/readme.txt\" });\nconsole.log(JSON.stringify(r.contents.map(c => ({type:c.type, uri:c.uri, mimeType:c.mimeType, ...(c.type===\"text\"?{text:c.text}:{})})), null, 2));\n"
}
```

Logs:
[
  {
    "type": "text",
    "uri": "sftp://demo@test.rebex.net/readme.txt",
    "mimeType": "text/plain",
    "text": "Welcome to test.rebex.net!\r\n\r\nYou are connected to an FTP or SFTP server used for testing purposes\r\nby Rebex FTP/SSL or Rebex SFTP sample code. Only read access is allowed.\r\n\r\nFor information about Rebex FTP/SSL, Rebex SFTP and other Rebex libraries\r\nfor .NET, please visit our website at https://www.rebex.net/\r\n\r\nFor feedback and support, contact support@rebex.net\r\n\r\nThanks!\r\n"
  }
]

---

## Assistant

`readme.txt` at `sftp://demo@test.rebex.net/readme.txt` (`text/plain`, 379 bytes):

```
Welcome to test.rebex.net!

You are connected to an FTP or SFTP server used for testing purposes
by Rebex FTP/SSL or Rebex SFTP sample code. Only read access is allowed.

For information about Rebex FTP/SSL, Rebex SFTP and other Rebex libraries
for .NET, please visit our website at https://www.rebex.net/

For feedback and support, contact support@rebex.net

Thanks!
```
