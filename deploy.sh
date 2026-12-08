#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# portfoblog deploy, part 1 (dev machine): build -> tag -> pack.
#
#   ./deploy.sh
#
# Produces /tmp/portfoblog.tar.gz and prints the exact scp/ssh commands for
# part 2 (you run those, they need your SSH access). On the VPS the image
# loads as portfoblog:prod; Dokploy's compose service
# (docker-compose.dokploy.yml) runs that tag — final step is pressing
# Deploy in the Dokploy UI.
#
# Requires: docker, git. No registry, no credentials, nothing leaves
# this machine except the tarball you scp yourself.
# ---------------------------------------------------------------------------
set -euo pipefail
cd "$(dirname "$0")"

IMAGE="portfoblog"
SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://parhamforati.com}"
TARBALL="/tmp/portfoblog.tar.gz"
SHA="$(git rev-parse --short HEAD 2>/dev/null || echo "nogit")"

# 1. Build with prod args baked in (NEXT_PUBLIC_* only exist at build time).
#    If Docker's bridge network can't reach fonts.googleapis.com (Next fetches
#    Google Fonts during the build), run: DOCKER_BUILD_FLAGS=--network=host ./deploy.sh
echo "==> [1/3] Building ${IMAGE}:${SHA} (site: ${SITE_URL})"
docker build ${DOCKER_BUILD_FLAGS:-} \
  --build-arg NEXT_PUBLIC_SITE_URL="${SITE_URL}" \
  -t "${IMAGE}:${SHA}" \
  -t "${IMAGE}:prod" \
  .

# 2. Pack for transfer
echo "==> [2/3] Packing ${TARBALL}"
docker save "${IMAGE}:prod" | gzip > "${TARBALL}"
echo "==> [3/3] Done: $(ls -lh "${TARBALL}" | awk '{print $5}') at ${TARBALL}"

cat <<EOF

-----------------------------------------------------------------------------
PART 2 — you run these (replace <VPS_IP>):

  scp ${TARBALL} root@<VPS_IP>:/tmp/
  ssh root@<VPS_IP> 'gunzip -c /tmp/portfoblog.tar.gz | docker load && rm /tmp/portfoblog.tar.gz'

  # If Dokploy runs compose as a non-root user, recreate the service so it
  # picks up the new image ID:
  # docker compose -p <dokploy-project> up -d --force-recreate app

PART 3 — Dokploy UI: create/choose the app service with compose path
  docker-compose.dokploy.yml, then press Deploy.
  Domain: add parhamforati.com -> service app, port 3000, enable HTTPS.

Rollback on the VPS (older SHA images are still there):
  docker tag ${IMAGE}:<older-sha> ${IMAGE}:prod && docker compose -p <proj> up -d --force-recreate app
-----------------------------------------------------------------------------
EOF
