# syntax=docker/dockerfile:1

FROM node:22-alpine AS base

# ---------------------------------------------------------------------------
# deps — install with pnpm (matches pnpm-lock.yaml)
# ---------------------------------------------------------------------------
FROM base AS deps
RUN npm install -g pnpm@12.26.0
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# ---------------------------------------------------------------------------
# builder — NEXT_PUBLIC_* is inlined at build time, so it must be a build arg
# ---------------------------------------------------------------------------
FROM base AS builder
RUN npm install -g pnpm@12.26.0
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Used by lib/site.ts (metadata, sitemap.xml, robots.txt) and baked into
# <head> tags. Override per deployment, e.g. a staging host.
ARG NEXT_PUBLIC_SITE_URL=https://parhamforati.com

# Switches next.config.ts to `output: "standalone"` so the runner stage only
# needs .next/standalone + .next/static + public. Locally `pnpm start` keeps
# working because the flag is absent outside Docker.
ENV NEXT_TELEMETRY_DISABLED=1 \
    NEXT_STANDALONE=1 \
    NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}

# Turbopack (the Next 16 default) intermittently fails next/font/google with
# "next/font/google queries have exactly one entry" — the fonts download fine
# and then the font import map can't resolve, failing the whole build. The
# webpack build path is deterministic, so production uses it.
RUN pnpm run build:webpack

# ---------------------------------------------------------------------------
# runner — standalone output, no node_modules
# ---------------------------------------------------------------------------
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

# public/ is read at runtime: the blog loader reads
# public/content/blogs/**/*.md relative to process.cwd().
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
