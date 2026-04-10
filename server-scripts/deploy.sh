#!/usr/bin/env bash
set -euo pipefail

# Usage: deploy.sh <image> <container_name> <domain> <npm_api_url> <npm_user> <npm_password>
IMAGE="$1"
CONTAINER_NAME="$2"
DOMAIN="$3"
NPM_API_URL="$4"
NPM_USER="$5"
NPM_PASSWORD="$6"

# Generate a fresh NPM API token
echo "==> Authenticating with NPM..."
NPM_API_TOKEN=$(curl -sf -X POST \
    -H "Content-Type: application/json" \
    "${NPM_API_URL}/api/tokens" \
    -d "{\"identity\": \"${NPM_USER}\", \"secret\": \"${NPM_PASSWORD}\"}" \
    | jq -r '.token')

if [ -z "${NPM_API_TOKEN}" ] || [ "${NPM_API_TOKEN}" = "null" ]; then
    echo "ERROR: Failed to authenticate with NPM" >&2
    exit 1
fi
echo "==> NPM authentication successful"

echo "==> Deploying PR preview: ${CONTAINER_NAME} at ${DOMAIN}"

# Pull the image (authenticate to ghcr.io using pre-configured docker login)
docker pull "${IMAGE}"

# Stop and remove existing container if it exists
docker rm -f "${CONTAINER_NAME}" 2>/dev/null || true

# Find a free port in the 10000-20000 range
find_free_port() {
    local port
    for port in $(shuf -i 10000-20000 -n 50); do
        if ! ss -tlnp | grep -q ":${port} "; then
            echo "${port}"
            return 0
        fi
    done
    echo "ERROR: Could not find free port" >&2
    return 1
}

HOST_PORT=$(find_free_port)
echo "==> Using port ${HOST_PORT}"

# Get Docker host IP (so NPM container can reach this container)
DOCKER_HOST_IP=$(ip -4 addr show docker0 | grep -oP '(?<=inet\s)\d+(\.\d+){3}' || echo "172.17.0.1")

# Run the container
docker run -d \
    --name "${CONTAINER_NAME}" \
    --restart unless-stopped \
    -p "${DOCKER_HOST_IP}:${HOST_PORT}:80" \
    --label "pr-preview=true" \
    "${IMAGE}"

echo "==> Container running on port ${HOST_PORT}"

# Check if NPM proxy host already exists for this domain
EXISTING_HOST_ID=$(curl -sf \
    -H "Authorization: Bearer ${NPM_API_TOKEN}" \
    "${NPM_API_URL}/api/nginx/proxy-hosts" \
    | jq -r ".[] | select(.domain_names[] == \"${DOMAIN}\") | .id" \
    || echo "")

if [ -n "${EXISTING_HOST_ID}" ]; then
    echo "==> Updating existing NPM proxy host (ID: ${EXISTING_HOST_ID})"
    curl -sf -X PUT \
        -H "Authorization: Bearer ${NPM_API_TOKEN}" \
        -H "Content-Type: application/json" \
        "${NPM_API_URL}/api/nginx/proxy-hosts/${EXISTING_HOST_ID}" \
        -d "{
            \"domain_names\": [\"${DOMAIN}\"],
            \"forward_scheme\": \"http\",
            \"forward_host\": \"${DOCKER_HOST_IP}\",
            \"forward_port\": ${HOST_PORT},
            \"ssl_forced\": true,
            \"http2_support\": true,
            \"block_exploits\": true,
            \"allow_websocket_upgrade\": false,
            \"certificate_id\": \"new\",
            \"meta\": {
                \"letsencrypt_agree\": true,
                \"dns_challenge\": false,
                \"letsencrypt_email\": \"mikkel@mikkelkaas.dk\"
            },
            \"advanced_config\": \"\",
            \"locations\": []
        }" > /dev/null
else
    echo "==> Creating NPM proxy host for ${DOMAIN}"
    curl -sf -X POST \
        -H "Authorization: Bearer ${NPM_API_TOKEN}" \
        -H "Content-Type: application/json" \
        "${NPM_API_URL}/api/nginx/proxy-hosts" \
        -d "{
            \"domain_names\": [\"${DOMAIN}\"],
            \"forward_scheme\": \"http\",
            \"forward_host\": \"${DOCKER_HOST_IP}\",
            \"forward_port\": ${HOST_PORT},
            \"ssl_forced\": true,
            \"http2_support\": true,
            \"block_exploits\": true,
            \"allow_websocket_upgrade\": false,
            \"certificate_id\": \"new\",
            \"meta\": {
                \"letsencrypt_agree\": true,
                \"dns_challenge\": false,
                \"letsencrypt_email\": \"mikkel@mikkelkaas.dk\"
            },
            \"advanced_config\": \"\",
            \"locations\": []
        }" > /dev/null
fi

echo "==> Preview live at https://${DOMAIN}"
