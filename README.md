# The Amaar Archive

A cinematic, editorial React + Vite website for Syed Amaar Ahmed Rizvi Warsi.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Key sections

- Hero and story introduction
- Horizontal reels and lecture collections
- Words of remembrance: a scroll-driven transition from the text-free card collage to the calligraphy collage
- Layered Talbiyah painting
- Rotating Islamic circular ornament
- Interactive 3D lantern with a full-section light bloom

## Media assets

Place site artwork in `public/assets/`. The calligraphy transition expects:

- `blank-card-collage.png` — clean, text-free card collage shown first
- `calligraphy-collage.png` — calligraphy version progressively revealed over it

The supplied archive contained `calligraphy-collage.png` but did not include `blank-card-collage.png`. Until that exact file is added, the page falls back to a softened version of the calligraphy artwork for the opening state. No replacement artwork is generated.


## Content

Update profile details, social links, reels and lecture collections in `src/data/content.js`. Put reel videos and covers in `public/media/reels/` and lecture media in `public/media/lectures/`.


## Separate mobile hero image

To use a different image in the top banner on phones/tablets:

1. Add the image file to `public/assets/` (for example, `public/assets/hero-mobile.webp`).
2. In `src/data/content.js`, set `siteConfig.mobileHeroImage` to `'/assets/hero-mobile.webp'`.
3. Leave `siteConfig.heroImage` as the desktop image. Set `mobileHeroImage` back to an empty string to reuse the desktop image on mobile.

## Reels added through collection links

The recommended approach is to add individual items to the `reels` array. If `reels` is empty, any collection with a top-level `instagramUrl` is also shown in the Reels shelf as a linked card. A local `videoSrc` must point to a real MP4/WebM file in `public/`; the example path `your-file.mp4` is treated as a placeholder and is not loaded as a video. Repeated Instagram URLs are shown only once. Collection-level links do not create lecture cards; add individual objects to a collection's `lectures` array for those.

## Deploy to Netlify

This project is configured for Netlify in `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: 20

### Deploy by connecting GitHub

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select GitHub and authorize Netlify if prompted.
4. Choose this repository. Netlify will read the build settings from `netlify.toml`.
5. Click **Deploy**. Future pushes to the connected branch trigger new deployments automatically.

### Deploy manually

Run `npm install` and `npm run build` locally. Then drag the generated `dist` folder into Netlify's manual deploy area. Upload the contents of `dist`, not the whole source project.

Do not commit `.env` files or private credentials. Add any required public build-time variables in Netlify's **Site configuration → Environment variables** and reference them through `import.meta.env` in the Vite app.

## Responsive and performance notes

- Tablet and phone layouts use natural document flow; the artwork sections are not pinned to a one-screen height, so headings and full images can expand without being clipped.
- The mobile navigation is a separate full-screen menu with keyboard Escape support.
- The 3D lantern runtime is split into its own production chunk and only loads as the visitor approaches the lantern section. The illustrated lantern remains visible while WebGL loads and on browsers where WebGL cannot start.
- The lantern uses a lower pixel ratio on compact screens, avoids real-time shadow maps, and does not measure layout inside its per-frame animation loop.
- The scroll progress indicator updates directly in the DOM, avoiding whole-page React renders during scrolling.
