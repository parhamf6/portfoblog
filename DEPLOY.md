# Deploying portfoblog (Dokploy on your own VPS)

Self-hosted deployment, mirroring the kavlabs-academy-frontend setup: the
image is **built on this machine** and shipped to the VPS with
`docker save | scp | docker load`. Nothing is built on the server, no
registry, no credentials.

## Files

| File | Purpose |
| --- | --- |
| `Dockerfile` | Multi-stage build. `deps` → `builder` → `runner` (standalone output, runs as non-root `nextjs`). |
| `.dockerignore` | Keeps `node_modules`, `.next`, `.env*`, docs and the deploy tooling out of the build context. |
| `docker-compose.dokploy.yml` | Dokploy service definition. Runs the pre-built `portfoblog:prod` image, `pull_policy: never`, attached to `dokploy-network`. |
| `deploy.sh` | Part 1: builds, tags `:prod`, writes `/tmp/portfoblog.tar.gz`, prints the scp/ssh commands. |

`next.config.ts` switches to `output: "standalone"` only when
`NEXT_STANDALONE=1` (set by the Dockerfile), so local `pnpm build && pnpm start`
keeps working unchanged.
## One-time VPS / Dokploy setup

1. **Project** in Dokploy → *Create Service* → **Compose**.
2. Compose path: `docker-compose.dokploy.yml`.
3. **Domains** tab → add `parhamforati.com` (and `www` if you want it) →
   service `app`, port `3000`, enable **HTTPS** (Let's Encrypt).
4. Make sure the shared `dokploy-network` exists (Dokploy creates it).

`NEXT_PUBLIC_SITE_URL` is baked into the image at build time and also set at
runtime in the compose file, so sitemap/robots/canonicals use
`https://parhamforati.com`.

## Deploying a new version

On this machine:

```bash
DOCKER_BUILD_FLAGS=--network=host ./deploy.sh
```

`--network=host` is needed because the build fetches Google Fonts; see Notes.

It prints the two commands to run (replace `<VPS_IP>`):

```bash
scp /tmp/portfoblog.tar.gz root@<VPS_IP>:/tmp/
ssh root@<VPS_IP> 'gunzip -c /tmp/portfoblog.tar.gz | docker load && rm /tmp/portfoblog.tar.gz'
```

Then in Dokploy press **Deploy** on the service. If the compose is run by a
non-root user and the old container lingers:

```bash
docker compose -p <dokploy-project> up -d --force-recreate app
```

## Rollback

Every build is also tagged with its git SHA (`portfoblog:<sha>`), so:

```bash
docker tag portfoblog:<older-sha> portfoblog:prod
docker compose -p <dokploy-project> up -d --force-recreate app
```

## Notes

- **Google Fonts at build time.** `app/[locale]/layout.tsx` uses `next/font/google`,
  so Next fetches the font files during the build. Two consequences:
  1. Docker's default bridge network often can't reach `fonts.googleapis.com`
     → the build fails with `Failed to fetch <font> from Google Fonts`. Build
     with host networking: `DOCKER_BUILD_FLAGS=--network=host ./deploy.sh`.
  2. Turbopack (Next 16's default bundler) intermittently fails these imports
     afterwards with `next/font/google queries have exactly one entry`, even
     when the fonts downloaded. The Docker build therefore runs
     `pnpm run build:webpack` (`next build --webpack`), which is deterministic.
     The fonts are embedded into the build output; the running container needs
     no internet access.
- **Blog content is read at runtime** from `public/content/blogs/**/*.md`
  (`process.cwd()`), so `public/` must ship in the image — the Dockerfile
  copies it into the runner stage.
- **`@swc/helpers` fix:** under pnpm, Next's file tracer copies only the `cjs`
  half of `@swc/helpers`, which crashes the standalone server with
  `Cannot find module .../@swc/helpers/esm/...`. `next.config.ts` adds an
  `outputFileTracingIncludes` entry so the whole package is included.
- The image is ~350 MB (Next + fonts + public assets). On a small VPS watch
  `docker builder prune` / `docker image prune` between deploys.
