#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FRONTEND_DIR="$ROOT_DIR/frontend"

usage() {
  cat <<'USAGE'
Usage: ./scripts/system.sh <command>

  --start     Build and start the Docker container, wait until healthy
  --stop      Stop and remove the container
  --restart   Rebuild and recreate the container
  --status    Show container status
  --test      Run the frontend tests and the production build
  --dev       Run the Vite dev server with reload on http://localhost:5173
  --help      Show this help
USAGE
}

compose() {
  docker compose -f "$ROOT_DIR/infra/compose.yml" "$@"
}

# Installs from the lockfile when the given tool is not there yet.
install_deps() {
  if [[ ! -x "$FRONTEND_DIR/node_modules/.bin/$1" ]]; then
    (cd "$FRONTEND_DIR" && npm ci)
  fi
}

if [[ $# -ne 1 ]]; then
  usage >&2
  exit 1
fi

case "$1" in
  --start)
    compose up -d --build --wait
    ;;
  --stop)
    compose down
    ;;
  --restart)
    compose up -d --build --force-recreate --wait
    ;;
  --status)
    compose ps
    ;;
  --test)
    install_deps vitest
    cd "$FRONTEND_DIR"
    npm test
    npm run build
    ;;
  --dev)
    install_deps vite
    cd "$FRONTEND_DIR"
    exec npm run dev
    ;;
  --help | -h)
    usage
    ;;
  *)
    usage >&2
    exit 1
    ;;
esac
