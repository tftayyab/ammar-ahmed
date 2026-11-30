# The Amaar Archive

A responsive, editorial React + Vite archive for Syed Amaar Ahmed Rizvi Warsi. The site keeps its scroll-led visual language while organizing the experience into five focused routes.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Pages

- `/` — Home: archive introduction, short-form video shelf, and page directory.
- `/lecture` — Lecture: collection tabs and the long-form lecture library.
- `/about` — About: archive context, profile artwork, and the collection's guiding principles.
- `/work` — Work: the visual archive, including the horizontal scrollytelling gallery and clickable artwork viewer.
- `/extra` — Extra: the calligraphy transition, layered Talbiyah painting, rotating ornament, lantern experience, and closing chapter.

Each page has its own component under `src/pages/`. Shared page sections and navigation live in `src/components/`.

## Add content

Update profile details, social links, reels, and lecture collections in `src/data/content.js`.

- Add reel video files to `public/media/reels/`.
- Add lecture media to `public/media/lectures/`.
- Set `videoSrc` to a local MP4/WebM file and `instagramUrl` / `watchUrl` to the original source link.
- Add an item to a `lectureCollections[].lectures` array to populate the Lecture page.

The supplied archive contains one local reel video. Lecture collections are structured and ready for real lecture entries; no sample lecture titles or media are fabricated.

## Responsive and motion behavior

- The navigation collapses to a touch-friendly menu on smaller screens.
- The Work gallery uses horizontal scrolling on mobile and a pinned horizontal scrollytelling sequence on wider screens.
- Scroll-driven sections respect `prefers-reduced-motion` and use mobile-specific layouts.
- The hero and large Extra artwork use optimized WebP assets to reduce transfer size while retaining the original PNG sources.

## Deploy to Netlify

This project is configured for Netlify:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: 20

The Netlify redirect configuration supports direct visits to `/lecture`, `/about`, `/work`, and `/extra`.
