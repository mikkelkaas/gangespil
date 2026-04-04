#!/usr/bin/env bash
set -euo pipefail

# Usage: teardown.sh <container_name> <domain> <npm_api_url> <npm_api_token>
CONTAINER_NAME="$1"
DOMAIN="$2"
NPM_API_URL="$3"
NPM_API_TOKEN="$4"

echo "==> Tearing down PR preview: ${CONTAINER_NAME}"

# Stop and remove the container
docker rm -f "${CONTAINER_NAME}" 2>/dev/null || true

# Remove the image to free disk space
IMAGE_ID=$(docker images --filter "reference=*:${CONTAINER_NAME##gangespil-}" -q 2>/dev/null || echo "")
if [ -n "${IMAGE_ID}" ]; then
    docker rmi "${IMAGE_ID}" 2>/dev/null || true
fi

# Find and delete the NPM proxy host
HOST_ID=$(curl -sf \
    -H "Authorization: Bearer ${NPM_API_TOKEN}" \
    "${NPM_API_URL}/api/nginx/proxy-hosts" \
    | jq -r ".[] | select(.domain_names[] == \"${DOMAIN}\") | .id" \
    || echo "")

if [ -n "${HOST_ID}" ]; then
    echo "==> Deleting NPM proxy host (ID: ${HOST_ID}) for ${DOMAIN}"
    curl -sf -X DELETE \
        -H "Authorization: Bearer ${NPM_API_TOKEN}" \
        "${NPM_API_URL}/api/nginx/proxy-hosts/${HOST_ID}" > /dev/null
    echo "==> NPM proxy host deleted (SSL certificate will be cleaned up by NPM)"
else
    echo "==> No NPM proxy host found for ${DOMAIN}, skipping"
fi

# Prune any dangling images
docker image prune -f 2>/dev/null || true

echo "==> Teardown complete for ${CONTAINER_NAME}"
