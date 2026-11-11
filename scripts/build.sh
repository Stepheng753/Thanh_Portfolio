#!/usr/bin/env bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"

echo "==> Building frontend for production..."
cd "$ROOT_DIR/frontend"
npm run build

echo "==> Build finished successfully!"
