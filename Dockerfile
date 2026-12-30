FROM oven/bun:1.4.4 AS bun

FROM node:24-bookworm-slim

COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates git \
 && rm -rf /var/lib/apt/lists/* \
 && npm install -g pnpm@10.26.2 \
 && mkdir -p /app \
 && chown -R node:node /app

WORKDIR /app

COPY --chown=node:node . .

USER node
ENV HOME=/home/node
ENV OPENCODE_CHANNEL=mcp-client-extensions

RUN pnpm run setup

USER root
RUN set -eux \
 && binary="$(find /app/vendor/opencode/packages/cli/dist -path '*/bin/opencode' -type f | head -n 1)" \
 && test -n "$binary" \
 && printf '#!/bin/sh\nexec "%s" --standalone "$@"\n' "$binary" > /usr/local/bin/opencode \
 && chmod +x /usr/local/bin/opencode
USER node

ENTRYPOINT ["/bin/bash"]
