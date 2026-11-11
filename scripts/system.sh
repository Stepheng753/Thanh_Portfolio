#!/usr/bin/env bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
COMMAND="${1:-dev}"

case "$COMMAND" in
  setup)
    "$SCRIPT_DIR/setup.sh"
    ;;
  dev)
    "$SCRIPT_DIR/dev.sh"
    ;;
  build)
    "$SCRIPT_DIR/build.sh"
    ;;
  *)
    echo "Usage: ./scripts/system.sh [setup|dev|build]"
    exit 1
    ;;
esac
