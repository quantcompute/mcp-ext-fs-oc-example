FROM oven/bun:1.4.4 AS bun

FROM node:24-bookworm-slim AS build

COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates git \
 && rm -rf /var/lib/apt/lists/* \
 && npm install -g pnpm@10.26.2 \
 && mkdir -p /app /out \
 && chown -R node:node /app /out

WORKDIR /app

COPY --chown=node:node . .

USER node
ENV HOME=/home/node

RUN pnpm run setup

USER root
RUN set -eux \
 && binary="$(find /app/vendor/opencode/packages/cli/dist -path '*/bin/opencode' -type f | head -n 1)" \
 && test -n "$binary" \
 && install -m 0755 "$binary" /out/opencode-bin \
 && printf '#!/bin/sh\nexec /usr/local/bin/opencode-bin --standalone "$@"\n' > /out/opencode \
 && chmod 0755 /out/opencode

FROM node:24-bookworm-slim AS runtime

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates git \
 && rm -rf /var/lib/apt/lists/* \
 && mkdir -p /app/examples /home/node \
 && chown -R node:node /app /home/node

COPY --from=build /out/opencode /usr/local/bin/opencode
COPY --from=build /out/opencode-bin /usr/local/bin/opencode-bin
COPY --from=build --chown=node:node /app/examples /app/examples

USER node
ENV HOME=/home/node
WORKDIR /app/examples

ENTRYPOINT ["/bin/bash"]
