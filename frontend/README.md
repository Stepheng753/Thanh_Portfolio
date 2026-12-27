# Frontend

React 19 + TypeScript + Tailwind CSS 4, built with Vite.

## Structure
- `src/main.tsx`: entry point; wraps the app in the error boundary.
- `src/App.tsx`: assembles the page sections.
- `src/index.css`: Tailwind import and shared styles.
- `src/types.ts`: content types.
- `src/data/portfolioData.ts`: most page content.
- `src/components/`: one component per section or widget; reusable effects are in `components/ui/`.
- `src/lib/utils.ts`: class name helper.
- `src/test/`: tests and jsdom setup.
- `public/`: favicon and photos, served as is.

## Sections used by the page
`Navbar`, `Hero`, `ui/ScrollToSeeMore`, `About`, `Testimonials`, `CertificationsAchievements`, `LifeOutside`, `Contact`, `Footer`.

`LifeOutside` uses `TravelArcSection` (with `GlobePolaroids`, `MasonryGallery`, `PhotoZoomModal`), `FamilyPhotoCard`, and `PhotoModal`.

These components are in the tree but not rendered by the page: `Timeline`, `Photos`, `OrbitEarth`, `ArcPicker`, `YouTubeFeatureCard`, `TravelDestinationCard`, `ui/apple-hello-effect`, `ui/spine-accordion`, `ui/stacking-cards`.

## Tests
Run `./scripts/system.sh --test` from the repo root.

- `App.test.tsx`: every section renders and every in-page link has a target.
- `interactions.test.tsx`: mobile menu, copy email, family photo filter and lightbox, error fallback.
- `assets.test.ts`: every `/images/...` path in `portfolioData.ts` exists in `public/`.

jsdom has no layout or WebGL, so visuals, animations, and the globe are not tested.
