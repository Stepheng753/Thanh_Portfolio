# Frontend: React + Vite + Tailwind CSS v4 + TypeScript

The user interface for Thanh Vuong's personal portfolio.

## Structure
- `src/main.tsx`: Entry mount point.
- `src/App.tsx`: Root layout assembling each section component.
- `src/index.css`: Core stylesheet importing Tailwind CSS v4 (`@import "tailwindcss";`).
- `src/types.ts`: TypeScript interfaces for portfolio data.
- `src/data/portfolioData.ts`: Content and configuration for all sections.
- `src/components/`:
  - `Navbar.tsx`: Sticky navigation bar with mobile support.
  - `Hero.tsx`: Main hero section with big display title "Thanh Vuong".
  - `About.tsx`: About section with teacher story, wedding milestone, and US move.
  - `Testimonials.tsx`: Dual-row marquee student feedback section ("What My Students Say").
  - `Timeline.tsx`: Life milestones from birth to graduation, wedding, and US journey.
  - `LifeOutside.tsx`: "My Life Outside the Classroom" with travel, family, and YouTube channel.
  - `TravelArcSection.tsx`: Interactive exploratory travel section (Cobe Globe with on-earth pins + GSAP Masonry Gallery).
  - `GlobePolaroids.tsx`: Interactive Cobe WebGL globe with on-surface country names and drag/scroll interaction.
  - `MasonryGallery.tsx`: High-performance GSAP-powered Masonry photo showcase with blur-to-focus.
  - `PhotoZoomModal.tsx`: Click-to-zoom lightbox modal for enlarged travel photos.
  - `FamilyPhotoCard.tsx`: Photo card for family memories.
  - `YouTubeFeatureCard.tsx`: YouTube channel feature with video previews.
  - `Photos.tsx`: 4 groups (Myself, My Family, My Friends, My Daily Life) with category filters.
  - `PhotoModal.tsx`: Enlarged lightbox modal for photo gallery.
  - `Contact.tsx`: Email, YouTube, TikTok channels, and message form.
  - `Footer.tsx`: Footer with copyright and social links.
