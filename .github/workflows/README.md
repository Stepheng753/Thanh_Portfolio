# Workflows

## deploy.yml
Runs on a push to `main` or manually (`workflow_dispatch`).

1. **test**: `npm ci`, `npm test`, and `npm run build` in `frontend/`.
2. **deploy** (only if `test` passes): joins Tailscale, connects to the server over SSH, fast-forwards `/home/flash-server/Development/Thanh_Portfolio` to `main`, and runs `./scripts/system.sh --start`.

## Secrets
Set in the GitHub repository settings: `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`, `SERVER_IP`, `SSH_PRIVATE_KEY`.
