/**
 * CONTENT CONFIGURATION
 * ---------------------
 * The supplied reference images are a DESIGN MOODBOARD, not website posts.
 * They live in /design-reference/moodboard and are not rendered as content.
 * A few pattern crops are used subtly as CSS textures in public/assets/textures.
 *
 * Add real reels and lectures below. Do not put Instagram media URLs in videoSrc:
 * videoSrc is for an MP4/WebM file you own or are allowed to host locally.
 * instagramUrl / watchUrl are the links opened when visitors select the item.
 */

export const siteConfig = {
  name: 'Syed Amaar Ahmed Rizvi Warsi',
  shortName: 'Amaar Warsi',
  eyebrow: 'A DIGITAL ARCHIVE',
  intro: 'A space to explore talks, revisit ideas, and spend time with stories worth remembering.',
  heroImage: '/assets/hero-desert.webp',
  mobileHeroImage: '', // Add a separate image path here, e.g. '/assets/hero-mobile.webp'.
  instagramUrl: '', // Paste the official Instagram profile URL here.
  youtubeUrl: '',
  contactEmail: '',
};

// Edit these labels to match the real subjects and series.
export const reelCategories = ['All', 'Talks', 'History', 'Reflections', 'Ahlul Bayt'];

// Add one object per reel. The site intentionally starts without invented videos.
export const reels = [
  
   {
     id: 'reel-01',
     title: 'Your reel title',
     category: 'Reflections',
     duration: 'SHORT VIDEO',
     poster: '/media/reels/reel-01-cover.jpg', // optional
     videoSrc: '/media/reels/reel-01.mp4',     // optional muted preview
     instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
   },
   {
    id: 'reel-01',
    title: 'Your reel title',
    category: 'Reflections',
    duration: 'SHORT VIDEO',
    poster: '/media/reels/reel-01-cover.jpg', // optional
    videoSrc: '/media/reels/reel-01.mp4',     // optional muted preview
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
  },
  {
    id: 'reel-01',
    title: 'Your reel title',
    category: 'Reflections',
    duration: 'SHORT VIDEO',
    poster: '/media/reels/reel-01-cover.jpg', // optional
    videoSrc: '/media/reels/reel-01.mp4',     // optional muted preview
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
  },
  {
    id: 'reel-01',
    title: 'Your reel title',
    category: 'Reflections',
    duration: 'SHORT VIDEO',
    poster: '/media/reels/reel-01-cover.jpg', // optional
    videoSrc: '/media/reels/reel-01.mp4',     // optional muted preview
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
  },
  {
    id: 'reel-01',
    title: 'Your reel title',
    category: 'Reflections',
    duration: 'SHORT VIDEO',
    poster: '/media/reels/reel-01-cover.jpg', // optional
    videoSrc: '/media/reels/reel-01.mp4',     // optional muted preview
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
  },
  {
    id: 'reel-01',
    title: 'Your reel title',
    category: 'Reflections',
    duration: 'SHORT VIDEO',
    poster: '/media/reels/reel-01-cover.jpg', // optional
    videoSrc: '/media/reels/reel-01.mp4',     // optional muted preview
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
  },
  {
    id: 'reel-01',
    title: 'Your reel title',
    category: 'Reflections',
    duration: 'SHORT VIDEO',
    poster: '/media/reels/reel-01-cover.jpg', // optional
    videoSrc: '/media/reels/reel-01.mp4',     // optional muted preview
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
  },
  
];

// Each collection becomes a tab. Add lectures to its lectures array.
export const lectureCollections = [
  {
    id: 'recent-talks',
    title: 'Recent talks',
    description: 'Newly added lectures and longer conversations.',
    count: 'COLLECTION 01',
    videoSrc: '/media/reels/reel-01.mp4',
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
    lectures: [],
  },
  {
    id: 'history-stories',
    title: 'History & stories',
    description: 'A dedicated place for connected talks and historical themes.',
    count: 'COLLECTION 02',
    videoSrc: '/media/reels/reel-01.mp4',
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
    lectures: [],
  },
  {
    id: 'reflections',
    title: 'Reflections',
    description: 'Lectures and reminders collected around ideas worth revisiting.',
    count: 'COLLECTION 03',
    videoSrc: '/media/reels/reel-01.mp4',
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
    lectures: [],
  },
  {
    id: 'series',
    title: 'Lecture series',
    description: 'Multi-part talks grouped together in the right order.',
    count: 'COLLECTION 04',
    videoSrc: '/media/reels/reel-01.mp4',
    instagramUrl: 'https://www.instagram.com/share/BAglPc2E_z',
    lectures: [],
  },
];

/*
Lecture object example:
{
  id: 'lecture-01',
  title: 'Lecture title',
  subtitle: 'Optional one-line description',
  category: 'History',
  date: '26 NOV 2026',
  poster: '/media/lectures/lecture-01-cover.jpg', // optional
  videoSrc: '/media/lectures/lecture-01.mp4',    // optional muted preview
  watchUrl: 'https://www.instagram.com/reel/...', // Instagram / YouTube / other URL
}
*/
