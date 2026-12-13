#!/usr/bin/env bash
# Rebuilds this repo's image and recreates its container in the local "blog" Compose stack. The
# other repos' containers are left alone. The local-dev counterpart of helm-install.sh.
#
#   ./docker-up.sh               rebuild, restart, and return
#   ./docker-up.sh --logs        the same, then follow the logs (Ctrl+C stops following only)
#   ./docker-up.sh --no-cache    rebuild every layer from scratch
#
# On Windows, run it from Git Bash, or as  bash docker-up.sh

set -euo pipefail
cd "$(dirname "$0")"

# The other repos' containers share the "blog" project, so Compose calls them orphans and suggests
# --remove-orphans, which would delete them. Hide that warning.
export COMPOSE_IGNORE_ORPHANS=true

SERVICE="blog-user"
URL="http://localhost:3000"

FOLLOW_LOGS=false
BUILD_ARGS=()
for arg in "$@"; do
    case "$arg" in
        --logs) FOLLOW_LOGS=true ;;
        --no-cache) BUILD_ARGS+=(--no-cache) ;;
        -h|--help) sed -n '2,/^$/p' "$(basename "$0")"; exit 0 ;;
        *) echo "Unknown option: $arg (see --help)" >&2; exit 1 ;;
    esac
done

echo "Step 1: Building the ${SERVICE} image..."
docker compose build ${BUILD_ARGS[@]+"${BUILD_ARGS[@]}"} "$SERVICE"

echo "Step 2: Recreating the ${SERVICE} container..."
docker compose up --detach "$SERVICE"

echo "Done. ${SERVICE} is running${URL:+ at ${URL}}."

if [ "$FOLLOW_LOGS" = true ]; then
    docker compose logs --follow "$SERVICE"
fi
