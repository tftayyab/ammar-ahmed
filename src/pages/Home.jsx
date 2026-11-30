import { ArrowUpRight, BookOpen, Layers3, Play, Sparkles } from 'lucide-react';
import { Hero, Interlude, ReelsSection, StorySection } from '../components/ArchiveSections.jsx';
import { siteConfig } from '../data/content.js';

function HomeDirectory() {
  return (
    <section className="home-directory section-pad" id="page-content">
      <div className="home-directory-heading" data-reveal>
        <span className="micro-label">FIND YOUR WAY THROUGH</span>
        <h2>Choose a thread.<br /><em>Follow it further.</em></h2>
        <p>The archive is arranged as a set of connected spaces. Start with a short moment, settle into a full lecture, or explore the visual work and extra studies.</p>
      </div>
      <div className="home-directory-grid">
        <a className="directory-card directory-card-lecture" href="/lecture" data-reveal>
          <span className="directory-card-top">01 / LISTEN & LEARN <BookOpen size={16} /></span>
          <span className="directory-card-symbol">01</span>
          <h3>Lectures<br /><em>in full.</em></h3>
          <p>Follow a talk or move through a connected series without losing the thread.</p>
          <span className="directory-card-link">Visit the lecture library <ArrowUpRight size={15} /></span>
        </a>
        <a className="directory-card directory-card-work" href="/work" data-reveal>
          <span className="directory-card-top">02 / SEE & EXPLORE <Layers3 size={16} /></span>
          <span className="directory-card-symbol">02</span>
          <h3>Visual<br /><em>studies.</em></h3>
          <p>Explore the archive’s visual language through pattern, composition, light, and form.</p>
          <span className="directory-card-link">Explore the work <ArrowUpRight size={15} /></span>
        </a>
        <a className="directory-card directory-card-extra" href="/extra" data-reveal>
          <span className="directory-card-top">03 / PAUSE & NOTICE <Sparkles size={16} /></span>
          <span className="directory-card-symbol">03</span>
          <h3>Extra<br /><em>chapters.</em></h3>
          <p>Stay with the calligraphy, layered painting, ornament, and light sequences.</p>
          <span className="directory-card-link">Enter the extra chapters <ArrowUpRight size={15} /></span>
        </a>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <StorySection />
      <Interlude />
      <ReelsSection />
      <HomeDirectory />
      <section className="home-closing-note" data-reveal>
        <span className="micro-label">A NOTE BEFORE YOU GO</span>
        <p>{siteConfig.shortName} is a collection to return to — not a place to rush through.</p>
        <a href="/about">A little about the archive <ArrowUpRight size={15} /></a>
      </section>
    </>
  );
}
