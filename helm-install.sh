#!/usr/bin/env bash
# Deploys blog-user to the current kubectl context. Despite the name it uses plain kubectl, no
# Helm chart.
#
#   ./helm-install.sh
#   VITE_API_URL=https://api.example.com ./helm-install.sh
#   NAMESPACE=blog ./helm-install.sh
#
# VITE_API_URL is blog-api's URL as the browser sees it (default http://localhost:5000). It's baked
# into the bundle, so changing it means rebuilding and redeploying.

set -euo pipefail
cd "$(dirname "$0")"

APP_NAME="blog-user"
IMAGE_NAME="blog-user-image"
IMAGE_TAG=$(date +%s)
IMAGE="${IMAGE_NAME}:${IMAGE_TAG}"
VITE_API_URL="${VITE_API_URL:-http://localhost:5000}"

kc() { kubectl ${NAMESPACE:+--namespace "$NAMESPACE"} "$@"; }

echo "Step 1: Building Docker image ${IMAGE} (VITE_API_URL=${VITE_API_URL})..."
docker build --build-arg VITE_API_URL="${VITE_API_URL}" -t "${IMAGE}" .

echo "Step 2: Deploying ${APP_NAME}..."
# Apply the manifest with the new image already in it, so the deployment never briefly rolls
# back to :latest.
sed "s|${IMAGE_NAME}:latest|${IMAGE}|g" deployment.yaml | kc apply -f -

echo "Step 3: Waiting for rollout to complete..."
kc rollout status "deployment/${APP_NAME}"

echo "Deployment complete!"
