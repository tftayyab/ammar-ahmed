import { ArrowUpRight, BookOpen, Compass, Repeat2 } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import { siteConfig } from '../data/content.js';

function AboutPortrait() {
  return (
    <section className="about-portrait-section section-pad" id="page-content">
      <div className="about-portrait-copy" data-reveal>
        <span className="micro-label">THE PERSON & THE COLLECTION</span>
        <h2>{siteConfig.name.split(' ').slice(0, 2).join(' ')}<br /><em>{siteConfig.name.split(' ').slice(2).join(' ')}</em></h2>
        <p>This archive is a digital space built around talks, short reflections, connected themes, and visual studies. It brings different formats into one place so that an idea can be discovered, followed, and revisited.</p>
        <p>Rather than treating every item as a passing post, the collection gives each subject room to sit alongside the things it speaks to.</p>
        <a href="/lecture" className="text-link">Explore the lecture library <ArrowUpRight size={15} /></a>
      </div>
      <div className="about-portrait-frame" data-reveal>
        <picture>
          <source media="(max-width: 520px)" srcSet="/assets/syed-amaar-profile-poster-640.webp" />
          <source media="(max-width: 900px)" srcSet="/assets/syed-amaar-profile-poster-960.webp" />
          <source srcSet="/assets/syed-amaar-profile-poster-1280.webp 1280w, /assets/syed-amaar-profile-poster-1672.webp 1672w" sizes="(max-width: 900px) 90vw, 44vw" />
          <img src="/assets/syed-amaar-profile-poster-960.webp" alt={`Profile artwork for ${siteConfig.name}`} loading="lazy" decoding="async" />
        </picture>
        <span>THE ARCHIVE / PROFILE STUDY</span>
      </div>
    </section>
  );
}

function ArchiveValues() {
  const values = [
    { number: '01', icon: <Compass size={19} />, title: 'Discover', copy: 'Find a starting point across short videos, lectures, and visual themes.' },
    { number: '02', icon: <BookOpen size={19} />, title: 'Stay with it', copy: 'Give longer ideas their space through collections and connected talks.' },
    { number: '03', icon: <Repeat2 size={19} />, title: 'Return', copy: 'Revisit a moment, a subject, or a piece of visual work when it calls you back.' },
  ];
  return (
    <section className="about-values section-pad">
      <div className="page-section-lead" data-reveal>
        <div><span className="micro-label">WHY THIS SPACE EXISTS</span><h2>Three ways<br /><em>to spend time.</em></h2></div>
        <p>A simple structure for a growing collection: open, considered, and easy to return to.</p>
      </div>
      <div className="about-values-grid">
        {values.map((item) => (
          <article className="about-value-card" key={item.number} data-reveal>
            <div className="about-value-top"><span>{item.number} / ARCHIVE PRINCIPLE</span>{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
      <div className="about-last-line" data-reveal>
        <p>Not just another feed.<br /><em>A place for what stays with you.</em></p>
        <a href="/work">See the visual archive <ArrowUpRight size={15} /></a>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageIntro
        number="03"
        eyebrow="ABOUT THE ARCHIVE"
        title="A place for"
        emphasis="what stays."
        description="A digital collection of ideas, lectures, reflections, and visual studies — brought together to make discovery feel more intentional."
        image="/assets/heritage-story.jpg"
        imageAlt="A visual fragment from the archive"
        action="Meet the collection"
      />
      <AboutPortrait />
      <ArchiveValues />
    </>
  );
}
