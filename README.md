<div align="center">

<img src="frontend/public/favicon.png" alt="Thanh Vuong" width="140" />

# Thanh Vuong Portfolio
**Personal portfolio of Thanh Vuong: English and Vietnamese teacher, storyteller, and life explorer**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-nginx-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

*A static single-page site served at `thanh.stepheng753.com`.*

---

</div>

## Table of Contents

- [Core Identity & Architecture](#core-identity--architecture)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Page Sections](#page-sections)
- [Testing](#testing)
- [Documentation](#documentation)
- [Configuration & Secrets](#configuration--secrets)
- [Local Development](#local-development)
- [CI/CD](#cicd)

---

## Core Identity & Architecture

A React app built into static files and served by nginx in one Docker container behind Traefik. There is no backend, database, or configuration file.

```
[Visitor] ──> https://thanh.stepheng753.com
                        │
                        ▼
                    [Traefik]          (external Docker network "proxy")
                        │ :80
                        ▼
              [thanh-web: nginx]
                        │
                        ▼
        /usr/share/nginx/html          (Vite build of frontend/)
```

The page also loads fonts from Google Fonts and the experience card images from Unsplash in the visitor's browser.

---

## Technology Stack

| Area | Tools |
| :--- | :--- |
| UI | React 19, TypeScript, Tailwind CSS 4, lucide-react |
| Animation and graphics | Motion, GSAP, cobe (WebGL globe) |
| Build | Vite 6 |
| Tests | Vitest, Testing Library, jsdom |
| Serving | nginx (Alpine), Docker Compose, Traefik |

---

## Repository Structure

| Path | Description |
| :--- | :--- |
| [`frontend/`](frontend/) | React + Vite application, static images, and tests |
| [`infra/`](infra/) | Compose file, Dockerfile, and nginx config |
| [`scripts/`](scripts/) | `system.sh`, the single entry point for running and testing |
| [`docs/`](docs/) | Design notes |
| [`.github/workflows/`](.github/workflows/) | Test and deploy workflow |

---

## Page Sections

In page order:

1. **Navbar**: section links, mobile menu, and a scroll progress bar.
2. **Hero**: interactive illustrated "Thanh Vuong" headline.
3. **Education & Experience**: expanding cards for university and teaching roles.
4. **What My Students Say**: scrolling student feedback.
5. **Certifications & Achievements**: rotating spotlight gallery.
6. **My Life Outside the Classroom**: a globe with travel photo galleries, plus filterable family and friends photos.
7. **Contact**: email (with copy button), YouTube, and TikTok.
8. **Footer**: quick links and social icons.

Most content lives in [`frontend/src/data/portfolioData.ts`](frontend/src/data/portfolioData.ts). The experience cards are in `About.tsx`, and the contact links are in `Contact.tsx`, `Footer.tsx`, and `App.tsx`.

---

## Testing

```bash
./scripts/system.sh --test
```

Runs the Vitest suite, then the type check and production build. See [`frontend/README.md`](frontend/README.md#tests) for what is covered.

---

## Documentation

- [Frontend](frontend/README.md)
- [Infrastructure](infra/README.md)
- [Scripts](scripts/README.md)
- [Workflows](.github/workflows/README.md)
- [Design notes](docs/README.md)

---

## Configuration & Secrets

The site needs no configuration, credentials, or `.env` files. The deploy workflow uses GitHub Actions secrets, listed in [`.github/workflows/README.md`](.github/workflows/README.md).

---

## Local Development

Requires Node.js 22 and, for the container commands, Docker with Compose.

```bash
./scripts/system.sh --dev     # Vite with reload on http://localhost:5173
./scripts/system.sh --test    # tests and production build
./scripts/system.sh --start   # build and run the container
./scripts/system.sh --help    # all commands
```

`--start` expects the external Docker network `proxy` to exist and publishes no host port; the site is reached through Traefik.

---

## CI/CD

A push to `main` runs the tests and build on GitHub, then deploys to the server over Tailscale SSH only if they pass. Details are in [`.github/workflows/README.md`](.github/workflows/README.md).
