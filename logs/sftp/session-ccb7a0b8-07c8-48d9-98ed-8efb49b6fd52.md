# SFTP MCP server availability

**Session ID:** ses_d3748db50ffet0Jleif3bUlTgU
**Created:** 12/30/2026, 8:49:35 PM
**Updated:** 12/30/2026, 8:54:46 PM

---

## User

do you see the sftp mcp server? 

---

## Assistant

_Thinking:_

**Checking SFTP MCP server**

The user is asking if I can see the SFTP MCP server. I need to check what tools or namespaces are available for MCP servers. I noticed that the `opencode` namespace mentions "reading MCP resources" and "MCP servers," but the question is more specific about the SFTP MCP server. I should also look at the environment and available tools to see if I can search for SFTP-related tools or check MCP resources.

**Exploring available tools**

Alright, let's start by exploring. I can check out `tools.opencode` since it seems relevant. The runtime mentions "Other tools..." and lists `tools.classify`. It also talks about namespaces, and the `opencode` namespace has some tools, but it says "(more: search)." Maybe I should search for "sftp" and "mcp" to see what comes up. I can also use the `execute` tool to run code, so I'll try a couple of searches in parallel to cover all my bases.

**Tool: execute**

**Input:**
```json
{
  "code": "await tools.search({ query: \"sftp\" })"
}
```

{"items":[{"path":"tools.opencode.create_mcp_resource","description":"Create a new MCP resource with text or base64 blob contents. Fails when a resource already exists at the URI; update it instead. Works only on servers that declare the resource operations extension. Server-defined `arguments` are passed through, e.g. SFTP password/privateKey when creating a mount.","signature":"tools.opencode.create_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /** Either { text, mimeType? } or { blob, mimeType? }; blob is base64. */\n  contents: {\n      text: string,\n      mimeType?: string,\n    } | {\n      blob: string,\n      mimeType?: string,\n    },\n  /**\n   * Server-defined create arguments, such as SFTP connection options (password, privateKey, passphrase, agent, readyTimeout) for a mount at sftp://user@host/.\n   */\n  arguments?: {},\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"}],"remaining":0,"next":null}

**Tool: execute**

**Input:**
```json
{
  "code": "await tools.search({ query: \"mcp\" })"
}
```

{"items":[{"path":"tools.opencode.stat_mcp_resource","description":"Read one MCP resource's metadata and current revision without fetching its contents. Use this before update_mcp_resource or delete_mcp_resource; both require the returned revision. Works only on servers that declare the resource operations extension.","signature":"tools.opencode.stat_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  ttlMs?: number,\n  cacheScope?: \"public\" | \"private\",\n}>"},{"path":"tools.opencode.delete_mcp_resource","description":"Delete an MCP resource. Requires ifMatch, the revision from stat_mcp_resource or the previous write. Works only on servers that declare the resource operations extension.","signature":"tools.opencode.delete_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /**\n   * The revision returned by stat_mcp_resource, create_mcp_resource or a previous update. The server refuses the call when it no longer matches.\n   */\n  ifMatch: string,\n}): Promise<{\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"},{"path":"tools.opencode.list_mcp_events","description":"List the events an MCP server sends. Use one as an automation's event trigger.","signature":"tools.opencode.list_mcp_events({\n  /** MCP server name as configured */\n  server: string,\n}): Promise<{\n  events: Array<{\n      server: string,\n      event: string,\n      title?: string | null,\n      description?: string | null,\n      /** JSON Schema of the trigger's args */\n      args?: {} | null,\n      /** JSON Schema of the data each event carries */\n      data?: {} | null,\n    }>,\n}>"},{"path":"tools.opencode.update_mcp_resource","description":"Replace an MCP resource's contents. Requires ifMatch, the revision from stat_mcp_resource or the previous write; on revisionMismatch, stat again and retry with the new revision. Works only on servers that declare the resource operations extension.","signature":"tools.opencode.update_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /** Either { text, mimeType? } or { blob, mimeType? }; blob is base64. */\n  contents: {\n      text: string,\n      mimeType?: string,\n    } | {\n      blob: string,\n      mimeType?: string,\n    },\n  /**\n   * The revision returned by stat_mcp_resource, create_mcp_resource or a previous update. The server refuses the call when it no longer matches.\n   */\n  ifMatch: string,\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"},{"path":"tools.opencode.read_mcp_directory","description":"List every direct child of an MCP directory resource, following pagination. Use this instead of list_mcp_resources when a resource is a directory (mime type inode/directory) and you need its entries. Works only on servers that declare the resource operations extension with directoryRead.","signature":"tools.opencode.read_mcp_directory({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n}): Promise<{\n  resources: Array<{\n      uri: string,\n      name: string,\n      title?: string,\n      description?: string,\n      mimeType?: string,\n      size?: number,\n      annotations?: {},\n      _meta?: {},\n    }>,\n}>"},{"path":"tools.opencode.list_mcp_resources","description":"List documents, records, and other data exposed by MCP servers. Use this when the user refers to something that is not a local file, such as a URI with a custom scheme, then load a match with read_mcp_resource. Each entry names the server to read it from. Templates are resources addressed by a parameter such as a record ID; fill in the uriTemplate placeholders before reading.","signature":"tools.opencode.list_mcp_resources({\n  /** MCP server name as configured. Omit to list every server. */\n  server?: string,\n}): Promise<{\n  resources: Array<{\n      server: string,\n      name: string,\n      uri: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n  templates: Array<{\n      server: string,\n      name: string,\n      uriTemplate: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n}>"},{"path":"tools.opencode.read_mcp_resource","description":"Read one MCP resource by server and URI. Not for local files. Always return the full contents rather than slicing or filtering them; oversized output is truncated automatically and the full content is saved to a file you can read. Images and PDFs are shown to you directly.","signature":"tools.opencode.read_mcp_resource({\n  /** The server field of the discovered resource. */\n  server: string,\n  /** Exact resource URI from discovery, an expanded uriTemplate, or the user. */\n  uri: string,\n}): Promise<{\n  server: string,\n  uri: string,\n  contents: Array<{\n        type: \"text\",\n        uri: string,\n        text: string,\n        mimeType?: string,\n        _meta?: {},\n      } | {\n        type: \"blob\",\n        uri: string,\n        blob: string,\n        mimeType?: string,\n        _meta?: {},\n      }>,\n}>"},{"path":"tools.opencode.create_mcp_resource","description":"Create a new MCP resource with text or base64 blob contents. Fails when a resource already exists at the URI; update it instead. Works only on servers that declare the resource operations extension. Server-defined `arguments` are passed through, e.g. SFTP password/privateKey when creating a mount.","signature":"tools.opencode.create_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /** Either { text, mimeType? } or { blob, mimeType? }; blob is base64. */\n  contents: {\n      text: string,\n      mimeType?: string,\n    } | {\n      blob: string,\n      mimeType?: string,\n    },\n  /**\n   * Server-defined create arguments, such as SFTP connection options (password, privateKey, passphrase, agent, readyTimeout) for a mount at sftp://user@host/.\n   */\n  arguments?: {},\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"},{"path":"tools.automation.create","description":"Create an automation that runs a prompt, a Code Mode script, or a shell command once at a set time, on an interval, on a cron, or when an MCP server sends an event.","signature":"tools.automation.create({\n  /** A short label shown in lists. @minLength 1 */\n  name: string,\n  /**\n   * When it runs: { type: \"at\", at: \"in 20 minutes\" | \"2026-10-27T09:00\" }, { type: \"every\", every: \"1 hour\" } or { type: \"cron\", cron: \"0 9 * * 1-5\" }, each with an optional tz. Or { type: \"event\", server, event, args? } for an event from a connected MCP server.\n   */\n  trigger: {\n      type: \"at\",\n      /** An instant with an offset, a wall-clock time in tz such as \"2026-10-27T09:00\", or \"in 10 minutes\". */\n      at: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"every\",\n      /** A duration such as \"90 seconds\", \"5 minutes\" or \"2 hours\". */\n      every: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"cron\",\n      cron: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"event\",\n      /** @minLength 1 */\n      server: string,\n      /** @minLength 1 */\n      event: string,\n      args?: {},\n    },\n  /**\n   * What it does: { type: \"prompt\", prompt, to? } sends a prompt; { type: \"code\", code, args? } runs Code Mode; { type: \"shell\", command } runs a fixed shell command.\n   */\n  action: {\n      type: \"prompt\",\n      /**\n       * The message the target Session receives, with enough context to act on it without this conversation.\n       * @minLength 1\n       */\n      prompt: string,\n      /**\n       * Where the prompt goes: { session: \"ses_...\" }, or { subagent: \"<agent>\", model?: \"providerID/modelID\" | \"providerID/modelID#variant\" } to start a new child of the creating Session each run (model overrides the agent's and creating Session's). Defaults to the creating Session.\n       */\n      to?: {\n          /** @pattern ^ses */\n          session: string,\n          subagent?: unknown,\n          model?: unknown,\n        } | {\n          subagent: string,\n          session?: unknown,\n          /**\n           * A model written \"providerID/modelID\", or \"providerID/modelID#variant\" to include a variant.\n           * @pattern ^[^/#]+\\/[^#]+(?:#[^#]+)?$\n           */\n          model?: string,\n        },\n    } | {\n      type: \"code\",\n      /**\n       * Code Mode JavaScript run on each trigger with no model (32 KB output cap). Call tools statically as tools.<ns>.<tool>(...) or tools[\"ns-name\"].tool(...); each is authorized once at creation to run unattended. A shell command still running at its timeout is stopped and the call throws; it never moves to the background. Receives input = { state, now, runs, args } (also globals): state starts null, now is epoch ms, runs counts earlier runs. Event triggers also receive input.event = { id, timestamp, data }; data follows the event type's payloadSchema. Return nothing, or { state?, done?, send? }. JSON state is kept for the next run; done: true stops. lastOutput shows the delivery target and any logs. Return at most one send per run. { send: { prompt } } steers the creating session; { send: { prompt, to: { subagent, model? } } } starts a permitted child that does not report back, where model \"providerID/modelID\" (or \"providerID/modelID#variant\") picks the child's model. No session IDs. Omit send to stay quiet. A rejected send commits neither state nor done. Example code string: if (runs < 2) return; return { done: true, send: { prompt: \"Three checks elapsed. Review the build.\" } }\n       * @minLength 1\n       */\n      code: string,\n      /** JSON passed to every run as input.args. */\n      args?: unknown,\n    } | {\n      type: \"shell\",\n      /** The fixed shell command to run on each trigger without a model. @minLength 1 */\n      command: string,\n    },\n  /** When it stops for good: an instant, a wall-clock time in tz, or \"in 8 hours\". */\n  expires?: string,\n  /** Max run duration for code and shell only, like \"10 minutes\" (no limit if unset). */\n  timeout?: string,\n  /** Initial JSON state (`input.state` for code actions). Defaults to `null`. */\n  state?: unknown,\n}): Promise<{\n  /** @pattern ^aut_ */\n  id: string,\n  name: string,\n  /** @pattern ^ses */\n  sessionID?: string,\n  trigger: {\n      type: \"at\",\n      /** An instant with an offset, a wall-clock time in tz such as \"2026-10-27T09:00\", or \"in 10 minutes\". */\n      at: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"every\",\n      /** A duration such as \"90 seconds\", \"5 minutes\" or \"2 hours\". */\n      every: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"cron\",\n      cron: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"event\",\n      /** @minLength 1 */\n      server: string,\n      /** @minLength 1 */\n      event: string,\n      args?: {},\n    },\n  tz: string,\n  status: \"active\" | \"paused\" | \"done\",\n  nextDueAt?: string,\n  expires?: string,\n  timeout?: string,\n  runCount: number,\n  lastRunAt?: string,\n  lastOutcome?: \"fired\" | \"late\" | \"skipped\" | \"disabled\" | \"failed\" | \"expired\",\n  action: {\n      type: \"prompt\",\n      prompt: string,\n      to: {\n          /** @pattern ^ses */\n          session: string,\n          subagent?: unknown,\n          model?: unknown,\n        } | {\n          subagent: string,\n          session?: unknown,\n          /**\n           * A model written \"providerID/modelID\", or \"providerID/modelID#variant\" to include a variant.\n           * @pattern ^[^/#]+\\/[^#]+(?:#[^#]+)?$\n           */\n          model?: string,\n        },\n    } | {\n      type: \"code\",\n      code: string,\n      args?: unknown,\n    } | {\n      type: \"shell\",\n      /** @minLength 1 */\n      command: string,\n    },\n  lastOutput?: string,\n  state?: unknown,\n}>"},{"path":"tools.opencode.models","description":"Search the models available to use. Use this to turn a model name the user mentions into an exact reference for a tool that takes a model. Check your own provider first. Prefer the standard offering unless the user explicitly requests another tier. Use the listed pricing to compare costs when available; missing pricing does not mean free.","signature":"tools.opencode.models({\n  /** Text to search for in model names and IDs. */\n  query?: string,\n  /** Provider ID or name to filter by. Try your own provider first. */\n  provider?: string,\n  /**\n   * Which kind of model to list. Defaults to \"chat\".\n   * \"chat\": a language model (LLM). Powers sessions, agents and subagents, and can call tools.\n   * \"image\": generates or edits images from a prompt. It can't chat or call tools.\n   * \"video\": generates videos from a prompt. It can't chat or call tools.\n   * \"decision\": a classifier that answers questions with probabilities, for the classify tool. It can't chat or call tools.\n   */\n  type?: \"chat\" | \"image\" | \"video\" | \"decision\",\n  /** Include older versions of each model family. By default only the newest version is listed. */\n  all?: boolean,\n  /** Maximum number of models to return. Defaults to 20. @integer @minimum 1 @maximum 100 */\n  limit?: number,\n  /** Number of models to skip, for paging through results. @integer @minimum 0 */\n  offset?: number,\n}): Promise<{\n  /** Number of matching models across all pages. @integer */\n  total: number,\n  /** Offset of the next page, or null on the last page. @integer */\n  next: number | null,\n  /** Matching models grouped by provider. Your own provider comes first. */\n  providers: Array<{\n      id: string,\n      name: string,\n      /** Newest first. */\n      models: Array<{\n          /** providerID/modelID */\n          id: string,\n          name: string,\n          /** Release date as a Unix timestamp in milliseconds, or 0 when unknown. */\n          released: number,\n          variants: Array<string>,\n          /** Pricing in USD per million tokens. */\n          cost: Array<{\n              tier?: {\n                type: \"context\",\n                /** @integer */\n                size: number,\n              },\n              input: number,\n              output: number,\n              cache: {\n                read: number,\n                write: number,\n              },\n            }>,\n          status: \"alpha\" | \"beta\" | \"deprecated\" | \"active\",\n        }>,\n    }>,\n}>"}],"remaining":13,"next":{"offset":10}}

---

## Assistant

_Thinking:_

Let's list MCP resources and events / check configured servers. Let's call list_mcp_resources first with no server filter, and also see if there's a tool listing MCP servers.

**Tool: execute**

**Input:**
```json
{
  "code": "const [res, more] = await Promise.all([\n  tools.opencode[\"list_mcp_resources\"]({}),\n  tools.search({ query: \"list mcp servers\" }),\n]);\nreturn { res, more };"
}
```

{"res":{"resources":[{"server":"sftp","name":"README.md","uri":"sftp://","mimeType":"text/markdown"}],"templates":[{"server":"sftp","name":"filesystems","uriTemplate":"sftp://{+path}"},{"server":"sftp","name":"guide","uriTemplate":"sftp://","mimeType":"text/markdown"}]},"more":{"items":[{"path":"tools.automation.list","description":"List this project's automations.","signature":"tools.automation.list(): Promise<{\n  /** The current time, in UTC. */\n  now: string,\n  automations: Array<{\n      /** @pattern ^aut_ */\n      id: string,\n      name: string,\n      /** @pattern ^ses */\n      sessionID?: string,\n      trigger: {\n          type: \"at\",\n          /** An instant with an offset, a wall-clock time in tz such as \"2026-10-27T09:00\", or \"in 10 minutes\". */\n          at: string,\n          /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n          tz?: string,\n        } | {\n          type: \"every\",\n          /** A duration such as \"90 seconds\", \"5 minutes\" or \"2 hours\". */\n          every: string,\n          /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n          tz?: string,\n        } | {\n          type: \"cron\",\n          cron: string,\n          /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n          tz?: string,\n        } | {\n          type: \"event\",\n          /** @minLength 1 */\n          server: string,\n          /** @minLength 1 */\n          event: string,\n          args?: {},\n        },\n      tz: string,\n      status: \"active\" | \"paused\" | \"done\",\n      nextDueAt?: string,\n      expires?: string,\n      timeout?: string,\n      runCount: number,\n      lastRunAt?: string,\n      lastOutcome?: \"fired\" | \"late\" | \"skipped\" | \"disabled\" | \"failed\" | \"expired\",\n      action: {\n          type: \"prompt\",\n          prompt: string,\n          to: {\n              /** @pattern ^ses */\n              session: string,\n              subagent?: unknown,\n              model?: unknown,\n            } | {\n              subagent: string,\n              session?: unknown,\n              /**\n               * A model written \"providerID/modelID\", or \"providerID/modelID#variant\" to include a variant.\n               * @pattern ^[^/#]+\\/[^#]+(?:#[^#]+)?$\n               */\n              model?: string,\n            },\n        } | {\n          type: \"code\",\n          code: string,\n          args?: unknown,\n        } | {\n          type: \"shell\",\n          /** @minLength 1 */\n          command: string,\n        },\n      lastOutput?: string,\n      state?: unknown,\n    }>,\n}>"},{"path":"tools.opencode.list_mcp_events","description":"List the events an MCP server sends. Use one as an automation's event trigger.","signature":"tools.opencode.list_mcp_events({\n  /** MCP server name as configured */\n  server: string,\n}): Promise<{\n  events: Array<{\n      server: string,\n      event: string,\n      title?: string | null,\n      description?: string | null,\n      /** JSON Schema of the trigger's args */\n      args?: {} | null,\n      /** JSON Schema of the data each event carries */\n      data?: {} | null,\n    }>,\n}>"},{"path":"tools.opencode.list_mcp_resources","description":"List documents, records, and other data exposed by MCP servers. Use this when the user refers to something that is not a local file, such as a URI with a custom scheme, then load a match with read_mcp_resource. Each entry names the server to read it from. Templates are resources addressed by a parameter such as a record ID; fill in the uriTemplate placeholders before reading.","signature":"tools.opencode.list_mcp_resources({\n  /** MCP server name as configured. Omit to list every server. */\n  server?: string,\n}): Promise<{\n  resources: Array<{\n      server: string,\n      name: string,\n      uri: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n  templates: Array<{\n      server: string,\n      name: string,\n      uriTemplate: string,\n      description?: string,\n      mimeType?: string,\n    }>,\n}>"},{"path":"tools.opencode.worktree_list","description":"List a repository's worktrees.","signature":"tools.opencode.worktree_list(): Promise<{\n  worktrees: Array<{\n      directory: string,\n      strategy?: string,\n    }>,\n}>"},{"path":"tools.opencode.read_mcp_directory","description":"List every direct child of an MCP directory resource, following pagination. Use this instead of list_mcp_resources when a resource is a directory (mime type inode/directory) and you need its entries. Works only on servers that declare the resource operations extension with directoryRead.","signature":"tools.opencode.read_mcp_directory({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n}): Promise<{\n  resources: Array<{\n      uri: string,\n      name: string,\n      title?: string,\n      description?: string,\n      mimeType?: string,\n      size?: number,\n      annotations?: {},\n      _meta?: {},\n    }>,\n}>"},{"path":"tools.opencode.models","description":"Search the models available to use. Use this to turn a model name the user mentions into an exact reference for a tool that takes a model. Check your own provider first. Prefer the standard offering unless the user explicitly requests another tier. Use the listed pricing to compare costs when available; missing pricing does not mean free.","signature":"tools.opencode.models({\n  /** Text to search for in model names and IDs. */\n  query?: string,\n  /** Provider ID or name to filter by. Try your own provider first. */\n  provider?: string,\n  /**\n   * Which kind of model to list. Defaults to \"chat\".\n   * \"chat\": a language model (LLM). Powers sessions, agents and subagents, and can call tools.\n   * \"image\": generates or edits images from a prompt. It can't chat or call tools.\n   * \"video\": generates videos from a prompt. It can't chat or call tools.\n   * \"decision\": a classifier that answers questions with probabilities, for the classify tool. It can't chat or call tools.\n   */\n  type?: \"chat\" | \"image\" | \"video\" | \"decision\",\n  /** Include older versions of each model family. By default only the newest version is listed. */\n  all?: boolean,\n  /** Maximum number of models to return. Defaults to 20. @integer @minimum 1 @maximum 100 */\n  limit?: number,\n  /** Number of models to skip, for paging through results. @integer @minimum 0 */\n  offset?: number,\n}): Promise<{\n  /** Number of matching models across all pages. @integer */\n  total: number,\n  /** Offset of the next page, or null on the last page. @integer */\n  next: number | null,\n  /** Matching models grouped by provider. Your own provider comes first. */\n  providers: Array<{\n      id: string,\n      name: string,\n      /** Newest first. */\n      models: Array<{\n          /** providerID/modelID */\n          id: string,\n          name: string,\n          /** Release date as a Unix timestamp in milliseconds, or 0 when unknown. */\n          released: number,\n          variants: Array<string>,\n          /** Pricing in USD per million tokens. */\n          cost: Array<{\n              tier?: {\n                type: \"context\",\n                /** @integer */\n                size: number,\n              },\n              input: number,\n              output: number,\n              cache: {\n                read: number,\n                write: number,\n              },\n            }>,\n          status: \"alpha\" | \"beta\" | \"deprecated\" | \"active\",\n        }>,\n    }>,\n}>"},{"path":"tools.automation.create","description":"Create an automation that runs a prompt, a Code Mode script, or a shell command once at a set time, on an interval, on a cron, or when an MCP server sends an event.","signature":"tools.automation.create({\n  /** A short label shown in lists. @minLength 1 */\n  name: string,\n  /**\n   * When it runs: { type: \"at\", at: \"in 20 minutes\" | \"2026-10-27T09:00\" }, { type: \"every\", every: \"1 hour\" } or { type: \"cron\", cron: \"0 9 * * 1-5\" }, each with an optional tz. Or { type: \"event\", server, event, args? } for an event from a connected MCP server.\n   */\n  trigger: {\n      type: \"at\",\n      /** An instant with an offset, a wall-clock time in tz such as \"2026-10-27T09:00\", or \"in 10 minutes\". */\n      at: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"every\",\n      /** A duration such as \"90 seconds\", \"5 minutes\" or \"2 hours\". */\n      every: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"cron\",\n      cron: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"event\",\n      /** @minLength 1 */\n      server: string,\n      /** @minLength 1 */\n      event: string,\n      args?: {},\n    },\n  /**\n   * What it does: { type: \"prompt\", prompt, to? } sends a prompt; { type: \"code\", code, args? } runs Code Mode; { type: \"shell\", command } runs a fixed shell command.\n   */\n  action: {\n      type: \"prompt\",\n      /**\n       * The message the target Session receives, with enough context to act on it without this conversation.\n       * @minLength 1\n       */\n      prompt: string,\n      /**\n       * Where the prompt goes: { session: \"ses_...\" }, or { subagent: \"<agent>\", model?: \"providerID/modelID\" | \"providerID/modelID#variant\" } to start a new child of the creating Session each run (model overrides the agent's and creating Session's). Defaults to the creating Session.\n       */\n      to?: {\n          /** @pattern ^ses */\n          session: string,\n          subagent?: unknown,\n          model?: unknown,\n        } | {\n          subagent: string,\n          session?: unknown,\n          /**\n           * A model written \"providerID/modelID\", or \"providerID/modelID#variant\" to include a variant.\n           * @pattern ^[^/#]+\\/[^#]+(?:#[^#]+)?$\n           */\n          model?: string,\n        },\n    } | {\n      type: \"code\",\n      /**\n       * Code Mode JavaScript run on each trigger with no model (32 KB output cap). Call tools statically as tools.<ns>.<tool>(...) or tools[\"ns-name\"].tool(...); each is authorized once at creation to run unattended. A shell command still running at its timeout is stopped and the call throws; it never moves to the background. Receives input = { state, now, runs, args } (also globals): state starts null, now is epoch ms, runs counts earlier runs. Event triggers also receive input.event = { id, timestamp, data }; data follows the event type's payloadSchema. Return nothing, or { state?, done?, send? }. JSON state is kept for the next run; done: true stops. lastOutput shows the delivery target and any logs. Return at most one send per run. { send: { prompt } } steers the creating session; { send: { prompt, to: { subagent, model? } } } starts a permitted child that does not report back, where model \"providerID/modelID\" (or \"providerID/modelID#variant\") picks the child's model. No session IDs. Omit send to stay quiet. A rejected send commits neither state nor done. Example code string: if (runs < 2) return; return { done: true, send: { prompt: \"Three checks elapsed. Review the build.\" } }\n       * @minLength 1\n       */\n      code: string,\n      /** JSON passed to every run as input.args. */\n      args?: unknown,\n    } | {\n      type: \"shell\",\n      /** The fixed shell command to run on each trigger without a model. @minLength 1 */\n      command: string,\n    },\n  /** When it stops for good: an instant, a wall-clock time in tz, or \"in 8 hours\". */\n  expires?: string,\n  /** Max run duration for code and shell only, like \"10 minutes\" (no limit if unset). */\n  timeout?: string,\n  /** Initial JSON state (`input.state` for code actions). Defaults to `null`. */\n  state?: unknown,\n}): Promise<{\n  /** @pattern ^aut_ */\n  id: string,\n  name: string,\n  /** @pattern ^ses */\n  sessionID?: string,\n  trigger: {\n      type: \"at\",\n      /** An instant with an offset, a wall-clock time in tz such as \"2026-10-27T09:00\", or \"in 10 minutes\". */\n      at: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"every\",\n      /** A duration such as \"90 seconds\", \"5 minutes\" or \"2 hours\". */\n      every: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"cron\",\n      cron: string,\n      /** IANA time zone. Defaults to the configured timezone, then the server's local zone. */\n      tz?: string,\n    } | {\n      type: \"event\",\n      /** @minLength 1 */\n      server: string,\n      /** @minLength 1 */\n      event: string,\n      args?: {},\n    },\n  tz: string,\n  status: \"active\" | \"paused\" | \"done\",\n  nextDueAt?: string,\n  expires?: string,\n  timeout?: string,\n  runCount: number,\n  lastRunAt?: string,\n  lastOutcome?: \"fired\" | \"late\" | \"skipped\" | \"disabled\" | \"failed\" | \"expired\",\n  action: {\n      type: \"prompt\",\n      prompt: string,\n      to: {\n          /** @pattern ^ses */\n          session: string,\n          subagent?: unknown,\n          model?: unknown,\n        } | {\n          subagent: string,\n          session?: unknown,\n          /**\n           * A model written \"providerID/modelID\", or \"providerID/modelID#variant\" to include a variant.\n           * @pattern ^[^/#]+\\/[^#]+(?:#[^#]+)?$\n           */\n          model?: string,\n        },\n    } | {\n      type: \"code\",\n      code: string,\n      args?: unknown,\n    } | {\n      type: \"shell\",\n      /** @minLength 1 */\n      command: string,\n    },\n  lastOutput?: string,\n  state?: unknown,\n}>"},{"path":"tools.opencode.create_mcp_resource","description":"Create a new MCP resource with text or base64 blob contents. Fails when a resource already exists at the URI; update it instead. Works only on servers that declare the resource operations extension. Server-defined `arguments` are passed through, e.g. SFTP password/privateKey when creating a mount.","signature":"tools.opencode.create_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /** Either { text, mimeType? } or { blob, mimeType? }; blob is base64. */\n  contents: {\n      text: string,\n      mimeType?: string,\n    } | {\n      blob: string,\n      mimeType?: string,\n    },\n  /**\n   * Server-defined create arguments, such as SFTP connection options (password, privateKey, passphrase, agent, readyTimeout) for a mount at sftp://user@host/.\n   */\n  arguments?: {},\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"},{"path":"tools.opencode.delete_mcp_resource","description":"Delete an MCP resource. Requires ifMatch, the revision from stat_mcp_resource or the previous write. Works only on servers that declare the resource operations extension.","signature":"tools.opencode.delete_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n  /**\n   * The revision returned by stat_mcp_resource, create_mcp_resource or a previous update. The server refuses the call when it no longer matches.\n   */\n  ifMatch: string,\n}): Promise<{\n  changes: Array<{\n      uri: string,\n      effect: \"created\" | \"updated\" | \"deleted\",\n      previousRevision?: string,\n      revision?: string,\n    }>,\n}>"},{"path":"tools.opencode.stat_mcp_resource","description":"Read one MCP resource's metadata and current revision without fetching its contents. Use this before update_mcp_resource or delete_mcp_resource; both require the returned revision. Works only on servers that declare the resource operations extension.","signature":"tools.opencode.stat_mcp_resource({\n  /** MCP server name as configured. */\n  server: string,\n  /** Resource URI, usually one returned by list_mcp_resources or read_mcp_directory. */\n  uri: string,\n}): Promise<{\n  resource: {\n    uri: string,\n    name: string,\n    title?: string,\n    description?: string,\n    mimeType?: string,\n    size?: number,\n    annotations?: {},\n    _meta?: {},\n  },\n  revision: string,\n  ttlMs?: number,\n  cacheScope?: \"public\" | \"private\",\n}>"}],"remaining":13,"next":{"offset":10}}}

---

## Assistant

_Thinking:_

Yes, there's an `sftp` MCP server. Let's check its resources, events, and README to give a helpful answer.

**Tool: execute**

**Input:**
```json
{
  "code": "const [events, dir, readme] = await Promise.allSettled([\n  tools.opencode[\"list_mcp_events\"]({ server: \"sftp\" }),\n  tools.opencode[\"read_mcp_directory\"]({ server: \"sftp\", uri: \"sftp://\" }),\n  tools.opencode[\"read_mcp_resource\"]({ server: \"sftp\", uri: \"sftp://\" }),\n]);\nreturn { events, dir, readme };"
}
```

{"events":{"status":"rejected","reason":{"name":"Error","message":"MCP server \"sftp\" is not connected or sends no events"}},"dir":{"status":"fulfilled","value":{"resources":[]}},"readme":{"status":"fulfilled","value":{"server":"sftp","uri":"sftp://","contents":[{"type":"text","uri":"sftp://","text":"# sftp:// resources\n\nThis MCP server can serve more than one scheme; the SFTP functionality described here is served under `sftp://`. No SFTP server is reachable until it is mounted, and every `sftp://` URI below a mount names a path on that remote server.\n\nThe server exposes runtime-mounted SFTP servers as `sftp://` resources through the Resource operations extension (`resources/stat`, `resources/create`, `resources/update`, `resources/delete`, `resources/directory/read`).\n\n## URI grammar\n\n```\nsftp://<user>@<host>[:<port>]/<remote-absolute-path>\n```\n\n- **The authority is the mount.** `sftp://deploy@example.com:2222/` names one mounted server. User, host and port identify it; port 22 is canonicalized away.\n- **The path is the remote absolute path.** `sftp://deploy@example.com/var/data/a.md` is `/var/data/a.md` on that server. The mount root lists remote `/`.\n- The username is required. Credentials are never part of a URI.\n\n## Mounting a server\n\nresources/create on the authority root (`sftp://<user>@<host>[:<port>]/`) mounts that server. The request's `contents` are ignored; `params.arguments` MUST carry one of `password`, `privateKey` or `agent`, plus any optional ssh2 connect options (`passphrase`, `readyTimeout`, ...). The URI supplies host, port and username; credentials never go in the URI.\n\n```json\n{\n  \"method\": \"resources/create\",\n  \"params\": {\n    \"uri\": \"sftp://deploy@example.com:2222/\",\n    \"contents\": { \"text\": \"\" },\n    \"arguments\": { \"password\": \"s3cret\", \"readyTimeout\": 20000 }\n  }\n}\n```\n\nOn success the mount is a directory resource whose `uri` is the mount root and whose revision is the mount revision.\n\n## Navigating a mounted server\n\nOnce a server is mounted, the same URIs address its remote tree (examples use `user@example.com`):\n\n- `resources/directory/read` on `sftp://user@example.com/` lists remote `/`.\n- `resources/directory/read` on `sftp://user@example.com/a/` lists remote `/a`.\n- `resources/stat` and `resources/read` on `sftp://user@example.com/a/b.md` address remote `/a/b.md`.\n- `resources/create` on a non-root path creates that remote file; the parent directory must already exist.\n- `resources/update` and `resources/delete` require `ifMatch` equal to the revision from `resources/stat` (or from the write that produced it).\n- Directories are read-only: they cannot be created, updated or deleted.\n\n## Files, revisions and directories\n\n- `resources/stat` returns the resource and its current revision.\n- `resources/read` returns file contents and `resources/directory/read` lists a remote directory.\n- A successful write also mints a fresh revision, so the write is detectable even when remote metadata did not change.\n\n## Unmounting\n\n`resources/delete` on the mount root (`sftp://<user>@<host>[:<port>]/`) unmounts it. Pass the mount revision from `resources/stat` or from the mount itself as `ifMatch`.\n\n## The root guide\n\nThis document is the live resource at `sftp://`. `resources/read` of `sftp://` or `sftp:///` returns it fresh on every read, `resources/stat` reports it as `text/markdown`, and `resources/directory/read` of the authority root lists the mounted servers. Re-read it after mounting: the \"Mounted servers\" section always reflects the current mounts.\n\nThis server is read-only: remote-file create, update and delete are refused with notSupported, while mounting and unmounting still work.\n\n## Mounted servers\n\nNo mounts yet. Create an SFTP mount with `resources/create` at its authority root; `contents` is ignored and `params.arguments` carries the connection credentials:\n\n```json\n{\n  \"method\": \"resources/create\",\n  \"params\": {\n    \"uri\": \"sftp://user@example.com/\",\n    \"contents\": { \"text\": \"\" },\n    \"arguments\": { \"password\": \"s3cret\" }\n  }\n}\n```\n\nRe-read this document after the mount succeeds to see the mount and its navigation examples.\n","mimeType":"text/markdown"}]}}}

---

## Assistant

_Thinking:_

We can give a concise answer: yes, server `sftp` is connected as an MCP resource server, exposing `sftp://` resources; no events; no mounts yet; it's read-only for remote files, mounting/unmounting supported. Include what tools are available. Also note working directory /app/examples/sftp maybe has config/credentials; user just asked "do you see the sftp mcp server?" — keep it clear and concise, maybe mention no mounts yet and ask if they want to mount/inspect.

Let's quickly check the directory contents of /app/examples/sftp for context? Could be useful but not necessary. Maybe slight context helps: there might be config with host. But the question is simply about seeing the server. Let's check quickly to avoid missing something obvious.

**Tool: read**

**Input:**
```json
{
  "path": "."
}
```

Read directory ., entries 1-1
.opencode/

---

## Assistant

Yes — the `sftp` MCP server is connected and visible.

- It exposes `sftp://` resources via the MCP resource operations extension (`stat`, `create`, `update`, `delete`, `directory/read`), with a live guide at `sftp://`.
- Currently **no SFTP servers are mounted** (`read_mcp_directory` on `sftp://` returns an empty list).
- Its guide says remote file create/update/delete are read-only (`notSupported`), while mounting and unmounting work via `resources/create` / `resources/delete` on an authority root like `sftp://user@host/`, with credentials passed in `arguments` (`password`, `privateKey`, or `agent`).
- It sends no MCP events.

Want me to mount a server, read the guide again after a mount, or explore something specific?

---

## User

does sftp mcp server expose any tools? 

---

## Assistant

_Thinking:_

The user asks whether the sftp MCP server exposes any tools. We need to check the tool catalog for tools from the sftp server. Earlier `tools.search({ query: "sftp" })` returned only `tools.opencode.create_mcp_resource` — an opencode namespace tool. Let's do a broader search listing all tools, to confirm no `sftp` namespace or tool exists. Use tools.search with no query / high limit.

**Tool: execute**

**Input:**
```json
{
  "code": "const all = await tools.search({ limit: 100 });\nconst namespaces = await tools.search({ namespace: \"sftp\" });\nreturn { total: all.items.length, remaining: all.remaining, items: all.items.map(i => i.path), namespaces };"
}
```

{"total":24,"remaining":0,"items":["tools.automation.create","tools.automation.delete","tools.automation.list","tools.automation.pause","tools.automation.resume","tools.automation.update","tools.classify","tools.opencode.create_mcp_resource","tools.opencode.delete_mcp_resource","tools.opencode.list_mcp_events","tools.opencode.list_mcp_resources","tools.opencode.models","tools.opencode.read_mcp_directory","tools.opencode.read_mcp_resource","tools.opencode.session.create","tools.opencode.session.interrupt","tools.opencode.session.move","tools.opencode.session.prompt","tools.opencode.session.rename","tools.opencode.stat_mcp_resource","tools.opencode.update_mcp_resource","tools.opencode.worktree_create","tools.opencode.worktree_list","tools.opencode.worktree_remove"],"namespaces":{"items":[],"remaining":0,"next":null}}

---

## Assistant

_Thinking:_

Confirmed: 24 tools total, all in `automation`, `classify`, and `opencode` namespaces. No `sftp` namespace or tools. The SFTP server exposes MCP resources (and the resource operations extension), not MCP tools, at least not surfaced in this session's tool catalog.

Note that MCP servers can expose tools, but this one appears to expose resources only. Let's answer concisely.

No. In this session's tool catalog there are 24 tools total, all under `tools.automation`, `tools.classify`, and `tools.opencode` — none come from the `sftp` server, and there's no `sftp` tool namespace.

The `sftp` server exposes **MCP resources** only (plus the resource-operations extension), accessed through the generic `tools.opencode.*_mcp_*` tools:

- `list_mcp_resources`, `read_mcp_resource`, `read_mcp_directory`, `stat_mcp_resource`
- `create_mcp_resource`, `update_mcp_resource`, `delete_mcp_resource` (used for mounting/unmounting SFTP hosts)
- `list_mcp_events` (returns "not connected or sends no events")

So SFTP operations are driven by resource URIs like `sftp://user@host/path` rather than dedicated MCP tools.

---

## User

i need to create sftp://demo@test.rebex.net/ and it will need in its arguments password: "password"

---

## Assistant

_Thinking:_

The user wants to create an SFTP mount at `sftp://demo@test.rebex.net/` with arguments password `"password"`. We have `tools.opencode.create_mcp_resource` signature: server, uri, contents ({text} or {blob}), arguments. Let's call it. Note "contents" ignored. Let's do it.

**Tool: execute**

**Input:**
```json
{
  "code": "return await tools.opencode.create_mcp_resource({\n  server: \"sftp\",\n  uri: \"sftp://demo@test.rebex.net/\",\n  contents: { text: \"\" },\n  arguments: { password: \"password\" },\n});"
}
```

{"resource":{"uri":"sftp://demo@test.rebex.net/","name":"demo@test.rebex.net","mimeType":"inode/directory"},"revision":"sha256:ca531164825f988db0c333eb53fa0066dee459ccc0e9b1f971c5da378d7d2b43","changes":[{"uri":"sftp://demo@test.rebex.net/","effect":"created","revision":"sha256:ca531164825f988db0c333eb53fa0066dee459ccc0e9b1f971c5da378d7d2b43"}]}

---

## Assistant

_Thinking:_

Mount created. Let's verify by reading the directory and/or the guide.

**Tool: execute**

**Input:**
```json
{
  "code": "const [dir, guide] = await Promise.all([\n  tools.opencode[\"read_mcp_directory\"]({ server: \"sftp\", uri: \"sftp://demo@test.rebex.net/\" }),\n  tools.opencode[\"read_mcp_resource\"]({ server: \"sftp\", uri: \"sftp://\" }),\n]);\nreturn { dir, guide: guide.contents[0].text.slice(-1200) };"
}
```

{"dir":{"resources":[{"uri":"sftp://demo@test.rebex.net/pub","name":"pub","mimeType":"inode/directory"},{"uri":"sftp://demo@test.rebex.net/readme.txt","name":"readme.txt","mimeType":"text/plain","size":379,"annotations":{"lastModified":"2023-09-19T11:12:03.000Z"},"_meta":{"io.modelcontextprotocol/resource-revision":"sha256:76d2ba02d51fe0da082bce4af9edc6679bd58e093fa96921dd3865e81c6fe681"}},{"uri":"sftp://demo@test.rebex.net/report.md","name":"report.md","mimeType":"text/markdown","size":1821,"annotations":{"lastModified":"2026-12-30T20:52:09.000Z"},"_meta":{"io.modelcontextprotocol/resource-revision":"sha256:c82d9a91e771cf562b1a16ccac698b579848be68ffe7b3c6ec8e917fe522fb0c"}}]},"guide":"fresh revision, so the write is detectable even when remote metadata did not change.\n\n## Unmounting\n\n`resources/delete` on the mount root (`sftp://<user>@<host>[:<port>]/`) unmounts it. Pass the mount revision from `resources/stat` or from the mount itself as `ifMatch`.\n\n## The root guide\n\nThis document is the live resource at `sftp://`. `resources/read` of `sftp://` or `sftp:///` returns it fresh on every read, `resources/stat` reports it as `text/markdown`, and `resources/directory/read` of the authority root lists the mounted servers. Re-read it after mounting: the \"Mounted servers\" section always reflects the current mounts.\n\nThis server is read-only: remote-file create, update and delete are refused with notSupported, while mounting and unmounting still work.\n\n## Mounted servers\n\nThese mounts are live in this process; this section is regenerated whenever a mount is created or deleted.\n\n- `sftp://demo@test.rebex.net/` — `resources/directory/read` on `sftp://demo@test.rebex.net/` lists remote `/`; `resources/directory/read` on `sftp://demo@test.rebex.net/a/` lists remote `/a`; `resources/stat` and `resources/read` on `sftp://demo@test.rebex.net/a/b.md` address remote `/a/b.md`.\n"}

---

## Assistant

Mounted `sftp://demo@test.rebex.net/` with `password: "password"`.

- Mount revision: `sha256:ca531164825f988db0c333eb53fa0066dee459ccc0e9b1f971c5da378d7d2b43`
- Remote `/` contains: `pub/` (directory), `readme.txt`, and `report.md`
- The root guide now lists `sftp://demo@test.rebex.net/` under "Mounted servers"

Let me know if you want to read any of those files or unmount it.

---

## User

can you list the full resource tree now sftp:// 

---

## Assistant

_Thinking:_

User wants full resource tree under sftp:// — i.e., traverse the mounted server recursively, plus note root guide. Let's do a recursive traversal via read_mcp_directory. We should be careful about depth / loops. Let's write a JS script in execute that recursively lists directories with a visited set and max depth, plus stat for files maybe to include size. Let's do it.

**Tool: execute**

**Input:**
```json
{
  "code": "const root = \"sftp://demo@test.rebex.net/\";\nconst visited = new Set();\nconst lines = [\"sftp:// (root guide: README.md)\"];\nasync function walk(uri, indent) {\n  if (visited.has(uri)) { lines.push(indent + \"(cycle)\"); return; }\n  visited.add(uri);\n  const res = await tools.opencode.read_mcp_directory({ server: \"sftp\", uri });\n  for (const r of res.resources) {\n    const isDir = r.mimeType === \"inode/directory\" || r.uri.endsWith(\"/\");\n    lines.push(indent + r.name + (isDir ? \"/\" : \"\") + (r.size !== undefined ? ` (${r.size} bytes)` : \"\"));\n    if (isDir && indent.length < 40) await walk(r.uri, indent + \"  \");\n  }\n}\nawait walk(root, \"  \");\nreturn lines.join(\"\\n\");"
}
```

sftp:// (root guide: README.md)
  pub/
    example/
      KeyGenerator.png (36672 bytes)
      KeyGeneratorSmall.png (24029 bytes)
      ResumableTransfer.png (11546 bytes)
      WinFormClient.png (80000 bytes)
      WinFormClientSmall.png (17911 bytes)
      imap-console-client.png (19156 bytes)
      mail-editor.png (16471 bytes)
      mail-send-winforms.png (35414 bytes)
      mime-explorer.png (49011 bytes)
      pocketftp.png (58024 bytes)
      pocketftpSmall.png (20197 bytes)
      pop3-browser.png (20472 bytes)
      pop3-console-client.png (11205 bytes)
      readme.txt (379 bytes)
      winceclient.png (2635 bytes)
      winceclientSmall.png (6146 bytes)
  readme.txt (379 bytes)
  report.md (1821 bytes)

---

## Assistant

_Thinking:_

Wait, `pub/readme.txt`? Actually the output shows pub/example/... and readme.txt at 4 spaces indent -> under pub/example. Let's confirm: lines indent "  " for root children, "    " for children of pub/example, "  " for root-level readme.txt and report.md. Looking at output: "  pub/", "    example/", "      KeyGenerator.png", ..., "      readme.txt (379 bytes)" then "  readme.txt (379 bytes)", "  report.md (1821 bytes)". Yes.

So `pub/example/` has 16 files, root has `pub/`, `readme.txt`, `report.md`. Let's double-check there's no hidden files or deeper directories — our walk handled all directory mime types, none of the files are directories. Good.

Let's present the tree nicely.

Full tree under `sftp://` (root guide + the mounted `sftp://demo@test.rebex.net/`):

```
sftp://                          (root guide, README.md, text/markdown)
└── demo@test.rebex.net/         (mount root, remote /)
    ├── pub/
    │   └── example/
    │       ├── KeyGenerator.png (36672 B)
    │       ├── KeyGeneratorSmall.png (24029 B)
    │       ├── ResumableTransfer.png (11546 B)
    │       ├── WinFormClient.png (80000 B)
    │       ├── WinFormClientSmall.png (17911 B)
    │       ├── imap-console-client.png (19156 B)
    │       ├── mail-editor.png (16471 B)
    │       ├── mail-send-winforms.png (35414 B)
    │       ├── mime-explorer.png (49011 B)
    │       ├── pocketftp.png (58024 B)
    │       ├── pocketftpSmall.png (20197 B)
    │       ├── pop3-browser.png (20472 B)
    │       ├── pop3-console-client.png (11205 B)
    │       ├── readme.txt (379 B)
    │       ├── winceclient.png (2635 B)
    │       └── winceclientSmall.png (6146 B)
    ├── readme.txt (379 B)
    └── report.md (1821 B)
```

That's 19 files across 3 directory levels (plus the live `sftp://` guide). Want me to read `readme.txt` or `report.md`?

---

## User

can you read sftp://demo@test.rebex.net/report.md 

---

## Assistant

_Thinking:_

Read the resource via read_mcp_resource, return full contents.

**Tool: execute**

**Input:**
```json
{
  "code": "return await tools.opencode.read_mcp_resource({ server: \"sftp\", uri: \"sftp://demo@test.rebex.net/report.md\" });"
}
```

{"server":"sftp","uri":"sftp://demo@test.rebex.net/report.md","contents":[{"type":"text","uri":"sftp://demo@test.rebex.net/report.md","text":"# SSH client report\r\n\r\nSSH client info:\r\n  Address: 71.105.212.199\r\n  Port: 59903\r\n  Software: ssh2js1.17.0\r\n  Session: 8XW5ohWPiU7xBi+yY4/Afw\r\n\r\nSSH cipher used for this session:\r\n  SSH 2.0, curve25519-sha256, ssh-ed25519, aes128-gcm@openssh.com/aes128-gcm@openssh.com\r\n\r\nSSH client supports the following algorithms:\r\n\nkex_algorithms\n  curve25519-sha256@libssh.org\n  curve25519-sha256\n  ecdh-sha2-nistp256\n  ecdh-sha2-nistp384\n  ecdh-sha2-nistp521\n  diffie-hellman-group-exchange-sha256\n  diffie-hellman-group14-sha256\n  diffie-hellman-group15-sha512\n  diffie-hellman-group16-sha512\n  diffie-hellman-group17-sha512\n  diffie-hellman-group18-sha512\n  ext-info-c\n  kex-strict-c-v00@openssh.com\r\n\nserver_host_key_algorithms\n  ssh-ed25519\n  ecdsa-sha2-nistp256\n  ecdsa-sha2-nistp384\n  ecdsa-sha2-nistp521\n  rsa-sha2-512\n  rsa-sha2-256\n  ssh-rsa\r\n\nencryption_algorithms_client_to_server\n  aes128-gcm@openssh.com\n  aes256-gcm@openssh.com\n  aes128-ctr\n  aes192-ctr\n  aes256-ctr\n  chacha20-poly1305@openssh.com\r\n\nencryption_algorithms_server_to_client\n  aes128-gcm@openssh.com\n  aes256-gcm@openssh.com\n  aes128-ctr\n  aes192-ctr\n  aes256-ctr\n  chacha20-poly1305@openssh.com\r\n\nmac_algorithms_client_to_server\n  hmac-sha2-256-etm@openssh.com\n  hmac-sha2-512-etm@openssh.com\n  hmac-sha1-etm@openssh.com\n  hmac-sha2-256\n  hmac-sha2-512\n  hmac-sha1\r\n\nmac_algorithms_server_to_client\n  hmac-sha2-256-etm@openssh.com\n  hmac-sha2-512-etm@openssh.com\n  hmac-sha1-etm@openssh.com\n  hmac-sha2-256\n  hmac-sha2-512\n  hmac-sha1\r\n\ncompression_algorithms_client_to_server\n  none\n  zlib@openssh.com\n  zlib\r\n\ncompression_algorithms_server_to_client\n  none\n  zlib@openssh.com\n  zlib\r\n\r\n---------------------\r\nThis report was generated by test.rebex.net on: 2026-12-30 20:52:09Z.\r\nPowered by Rebex File Server: https://www.rebex.net/file-server/\r\n\r\n","mimeType":"text/markdown"}]}

---

## Assistant

_Thinking:_

Return full contents. Note: instructions say "Always return the full contents rather than slicing or filtering them" for read_mcp_resource — that's about tool usage, but good practice to show full text here too. It's 1821 bytes, manageable. Let's output it verbatim (as markdown block to preserve formatting).

Here are the full contents of `sftp://demo@test.rebex.net/report.md`:

````markdown
# SSH client report

SSH client info:
  Address: 71.105.212.199
  Port: 59903
  Software: ssh2js1.17.0
  Session: 8XW5ohWPiU7xBi+yY4/Afw

SSH cipher used for this session:
  SSH 2.0, curve25519-sha256, ssh-ed25519, aes128-gcm@openssh.com/aes128-gcm@openssh.com

SSH client supports the following algorithms:

kex_algorithms
  curve25519-sha256@libssh.org
  curve25519-sha256
  ecdh-sha2-nistp256
  ecdh-sha2-nistp384
  ecdh-sha2-nistp521
  diffie-hellman-group-exchange-sha256
  diffie-hellman-group14-sha256
  diffie-hellman-group15-sha512
  diffie-hellman-group16-sha512
  diffie-hellman-group17-sha512
  diffie-hellman-group18-sha512
  ext-info-c
  kex-strict-c-v00@openssh.com

server_host_key_algorithms
  ssh-ed25519
  ecdsa-sha2-nistp256
  ecdsa-sha2-nistp384
  ecdsa-sha2-nistp521
  rsa-sha2-512
  rsa-sha2-256
  ssh-rsa

encryption_algorithms_client_to_server
  aes128-gcm@openssh.com
  aes256-gcm@openssh.com
  aes128-ctr
  aes192-ctr
  aes256-ctr
  chacha20-poly1305@openssh.com

encryption_algorithms_server_to_client
  aes128-gcm@openssh.com
  aes256-gcm@openssh.com
  aes128-ctr
  aes192-ctr
  aes256-ctr
  chacha20-poly1305@openssh.com

mac_algorithms_client_to_server
  hmac-sha2-256-etm@openssh.com
  hmac-sha2-512-etm@openssh.com
  hmac-sha1-etm@openssh.com
  hmac-sha2-256
  hmac-sha2-512
  hmac-sha1

mac_algorithms_server_to_client
  hmac-sha2-256-etm@openssh.com
  hmac-sha2-512-etm@openssh.com
  hmac-sha1-etm@openssh.com
  hmac-sha2-256
  hmac-sha2-512
  hmac-sha1

compression_algorithms_client_to_server
  none
  zlib@openssh.com
  zlib

compression_algorithms_server_to_client
  none
  zlib@openssh.com
  zlib

---------------------
This report was generated by test.rebex.net on: 2026-12-30 20:52:09Z.
Powered by Rebex File Server: https://www.rebex.net/file-server/
````

---

## User

can you delete sftp://demo@test.rebex.net/

---

## Assistant

_Thinking:_

The user asks to delete `sftp://demo@test.rebex.net/`. Per the guide, `resources/delete` on the mount root unmounts it, and requires `ifMatch` equal to the mount revision from `resources/stat` or the mount itself. We already have revision `sha256:ca531164825f988db0c333eb53fa0066dee459ccc0e9b1f971c5da378d7d2b43`, but let's stat first as recommended (and to handle any changed revision). Then delete.

**Tool: execute**

**Input:**
```json
{
  "code": "const stat = await tools.opencode.stat_mcp_resource({ server: \"sftp\", uri: \"sftp://demo@test.rebex.net/\" });\nconst del = await tools.opencode.delete_mcp_resource({ server: \"sftp\", uri: \"sftp://demo@test.rebex.net/\", ifMatch: stat.revision });\nconst remaining = await tools.opencode.read_mcp_directory({ server: \"sftp\", uri: \"sftp://\" });\nreturn { stat, del, remaining };"
}
```

{"stat":{"resource":{"uri":"sftp://demo@test.rebex.net/","name":"demo@test.rebex.net","mimeType":"inode/directory"},"revision":"sha256:ca531164825f988db0c333eb53fa0066dee459ccc0e9b1f971c5da378d7d2b43"},"del":{"changes":[{"uri":"sftp://demo@test.rebex.net/","effect":"deleted","previousRevision":"sha256:ca531164825f988db0c333eb53fa0066dee459ccc0e9b1f971c5da378d7d2b43"}]},"remaining":{"resources":[]}}

---

## Assistant

Unmounted and deleted `sftp://demo@test.rebex.net/`.

- Used the current mount revision `sha256:ca531164825f988db0c333eb53fa0066dee459ccc0e9b1f971c5da378d7d2b43` as `ifMatch`.
- `read_mcp_directory` on `sftp://` now returns no mounts. The live guide at `sftp://` is still available.

---

## User

can you list the full resource tree now sftp:// 

---

## Assistant

_Thinking:_

Now that the mount is deleted, the full tree under `sftp://` is just the root guide. Let's verify with list_mcp_resources, read_mcp_directory, and read_mcp_resource on sftp:// to be thorough (maybe include the updated guide "Mounted servers: No mounts yet").

**Tool: execute**

**Input:**
```json
{
  "code": "const [listed, dir, guide] = await Promise.all([\n  tools.opencode[\"list_mcp_resources\"]({ server: \"sftp\" }),\n  tools.opencode[\"read_mcp_directory\"]({ server: \"sftp\", uri: \"sftp://\" }),\n  tools.opencode[\"read_mcp_resource\"]({ server: \"sftp\", uri: \"sftp://\" }),\n]);\nreturn { listed, dir, guideTail: guide.contents[0].text.slice(-500) };"
}
```

{"listed":{"resources":[{"server":"sftp","name":"README.md","uri":"sftp://","mimeType":"text/markdown"}],"templates":[{"server":"sftp","name":"filesystems","uriTemplate":"sftp://{+path}"},{"server":"sftp","name":"guide","uriTemplate":"sftp://","mimeType":"text/markdown"}]},"dir":{"resources":[]},"guideTail":"hile mounting and unmounting still work.\n\n## Mounted servers\n\nNo mounts yet. Create an SFTP mount with `resources/create` at its authority root; `contents` is ignored and `params.arguments` carries the connection credentials:\n\n```json\n{\n  \"method\": \"resources/create\",\n  \"params\": {\n    \"uri\": \"sftp://user@example.com/\",\n    \"contents\": { \"text\": \"\" },\n    \"arguments\": { \"password\": \"s3cret\" }\n  }\n}\n```\n\nRe-read this document after the mount succeeds to see the mount and its navigation examples.\n"}

---

## Assistant

With the mount deleted, the full tree under `sftp://` is just the live root guide:

```
sftp://    README.md (text/markdown)
```

- `list_mcp_resources` reports 1 resource (`sftp://`, named `README.md`) and 2 URI templates (`sftp://{+path}` for filesystems, `sftp://` for the guide).
- `read_mcp_directory` on `sftp://` returns no children — "Mounted servers: No mounts yet." in the guide confirms it.
