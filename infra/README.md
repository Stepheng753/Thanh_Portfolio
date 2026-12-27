# Infrastructure

- `compose.yml`: project `thanh`, service `web`, container `thanh-web`. Traefik routes `thanh.stepheng753.com` to port 80 over the external network `proxy`. No host port is published.
- `web.Dockerfile`: builds `frontend/` with Node 22, then copies the output into `nginx:alpine`. The build context is the repo root.
- `nginx.conf`: serves the build with gzip, long caching for `/assets/`, and a fallback to `index.html`.

Use `./scripts/system.sh`, or call Compose directly:

```bash
docker compose -f infra/compose.yml ps
docker compose -f infra/compose.yml logs -f web
```

The site is stateless: there are no volumes, data, or credentials.
