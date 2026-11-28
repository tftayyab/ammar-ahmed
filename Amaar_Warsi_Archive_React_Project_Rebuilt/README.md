# The Amaar Archive

A cinematic, editorial React + Vite website for **Syed Amaar Ahmed Rizvi Warsi**. The archive keeps its existing hero, story introduction, reels rail, lecture collections, responsive navigation and scroll-reveal system. This revision replaces the earlier concept-card section with complete poster compositions and replaces the simple spinning geometry with a more substantial interactive 3D object.

## What changed in this revision

### 1. Visual archive: eleven finished vector poster remakes

The 11 supplied images are a visual brief, not profile posts. They remain safely stored in `design-reference/moodboard/`; the website does not display those original uploads as content. Instead, `src/components/MoodboardGallery.jsx` draws 11 distinct, full-size poster compositions directly with SVG:

1. A high-contrast white/green portrait poster with repeated outlined display type and a layered figure illustration.
2. A burgundy illuminated folio with nested ornamental borders, a central miniature frame, side notes and gold detailing.
3. A warm desert scene with a camel traveller, layered dunes and sweeping calligraphy-inspired strokes.
4. A cream and green eight-fold geometric tile field with a radial fade.
5. A deep teal sea poster with a monumental rock formation, water lines and large display typography.
6. A red monochrome mountain scene with a small white figure and calligraphic-inspired linework.
7. A coral editorial portrait with a geometric side field, text hierarchy and a foreground figure.
8. A dark broken-wall composition with an irregular aperture revealing a lit landscape behind it.
9. A forest-green framed portrait with a seated figure, ornamental frame and Arabic letterform accent.
10. A layered manuscript wall with nine individually rotated parchment fragments, shadows and drawn writing marks.
11. A warm parchment field with a repeating calligraphic-inspired ornamental pattern and central title plaque.

These are designed as actual posters: every SVG contains its own layout, typography, framing, graphic details, foreground/background layers and footer marks. They are not generic idea tiles. The gallery is a horizontal, scroll-pinned wall on desktop, swipeable on mobile, and each poster opens into a full-size viewer with previous/next navigation. The calligraphy-inspired ornament is abstract linework, not an invented quotation of sacred text.

### 2. Interactive 3D lantern

`src/components/LanternExperience.jsx` builds a brass-and-glass lantern using React Three Fiber, Three.js and Drei. It includes an eight-sided frame, tinted glass panels, brass uprights, crown, chain, lower finial, warm emissive centre, a point light, small dust particles and contact shadows. Pointer input changes its pose, scroll position influences its rotation, and OrbitControls allow visitors to turn the object. A vector fallback remains behind the WebGL canvas for devices where WebGL is unavailable.

The lantern replaces the previous rotating rings and the previous small 3D rosette. It is the single intentional 3D feature in this revision.

## GitHub research used for implementation direction

These public repositories were reviewed for techniques and implementation patterns. Their code was not copied into this project:

- [NoesisNous / Satori-web](https://github.com/NoesisNous/Satori-web) — React Three Fiber scene tied to GSAP ScrollTrigger and section progress.
- [mirzasahin / r3f-gsap-scroll-3d-animation](https://github.com/mirzasahin/r3f-gsap-scroll-3d-animation) — React Three Fiber and GSAP scroll-driven 3D animation example.
- [dgreenheck / nextjs-3d-scroll-animations](https://github.com/dgreenheck/nextjs-3d-scroll-animations) — scroll-linked camera/geometry ideas and responsive treatment for an immersive 3D scene.
- [css-doodle / css-doodle](https://github.com/css-doodle/css-doodle) — creative-coding approach to repeatable geometric and ornamental patterns; this project implements its patterns in inline SVG instead of adding another runtime dependency.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Add Instagram reels

Edit `src/data/content.js` and add objects to the `reels` array. Each reel supports:

- `id`: unique key, such as `reel-01`.
- `title`: title shown under the preview.
- `category`: one of the labels in `reelCategories`.
- `duration`: optional small label.
- `poster`: optional custom cover image, such as `/media/reels/reel-01-cover.jpg`.
- `videoSrc`: optional MP4/WebM preview, such as `/media/reels/reel-01.mp4`.
- `instagramUrl`: the original Instagram reel URL that opens when selected.

Copy your files into `public/media/reels/`. Local video previews autoplay muted, loop, and play inline. Each preview has a sound toggle. The reel link opens Instagram in a new tab. Instagram media itself is not scraped or hot-linked.

## Add lecture collections

In the same file, edit `lectureCollections`. Each collection contains a title, description, and a `lectures` array. A lecture supports `id`, `title`, `subtitle`, `category`, `date`, optional `poster`, optional `videoSrc`, and `watchUrl`.

## Update profile links and text

At the top of `src/data/content.js`, edit `siteConfig`:

- `intro`
- `instagramUrl`
- `youtubeUrl`
- `contactEmail`

No unverified biography, credentials, or claims are included. Add approved biography wording only when you have the correct source material.

## Project structure

```text
src/
  components/
    Navbar.jsx
    ReelSlider.jsx
    LectureLibrary.jsx
    MoodboardGallery.jsx       # 11 complete vector poster designs + horizontal lightbox gallery
    LanternExperience.jsx     # procedural interactive 3D lantern
    OrnamentExperience.jsx    # rotating transparent medallion + code-drawn arch intro reveal
  data/content.js              # editable text, links, reels and lecture groups
  styles/global.css            # design system and responsive layout
public/
  assets/                      # hero landscape, textures, calligraphy collage, and transparent circular ornament
  media/reels/                 # local reel preview videos
  media/lectures/              # local lecture preview videos
design-reference/
  moodboard/                   # original user-supplied visual references (not displayed as posts)
```


## Ornament introduction

The page opens with a full-viewport Islamic geometric lattice and a tall, pointed arch outlined in antique gold. The pattern, arch, and typography are drawn in SVG/CSS, so the opening stays crisp at every screen size without depending on a flattened reference image. The intro fades away after its short reveal and can be replayed from the Ornament section. The section itself still displays `public/assets/islamic-circular-ornament.png`, a transparent full-circle artwork that rotates slowly beside its text. Motion is reduced for visitors who enable the system reduced-motion preference.
