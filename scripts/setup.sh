#!/usr/bin/env bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"

echo "==> Setting up portfolio frontend dependencies..."
cd "$ROOT_DIR/frontend"
npm install

echo "==> Setup completed successfully!"
