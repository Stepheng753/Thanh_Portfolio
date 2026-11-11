# Scripts Directory

All development and build commands are provided as standalone bash scripts. Never run `npm` or package manager commands directly.

## Available Scripts

- `./scripts/setup.sh`: Installs all frontend dependencies.
- `./scripts/dev.sh`: Starts the Vite local development server on `http://localhost:5173`.
- `./scripts/build.sh`: Runs TypeScript compilation check and creates the production distribution under `frontend/dist/`.
- `./scripts/system.sh [command]`: Master command runner (`setup`, `dev`, `build`).
