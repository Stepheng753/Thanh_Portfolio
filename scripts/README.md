# Scripts

`system.sh` takes one flag and works from any directory.

| Command | Effect |
| :--- | :--- |
| `./scripts/system.sh --start` | Build and start the container, wait until healthy |
| `./scripts/system.sh --stop` | Stop and remove the container |
| `./scripts/system.sh --restart` | Rebuild and recreate the container |
| `./scripts/system.sh --status` | Show container status |
| `./scripts/system.sh --test` | Run frontend tests and the production build |
| `./scripts/system.sh --dev` | Vite dev server with reload on port 5173 (Ctrl+C to stop) |
| `./scripts/system.sh --help` | Show usage |

`--test` and `--dev` run `npm ci` first if the tool they need is not installed. The dev server listens on all network interfaces.
