import { ArrowUpRight, Layers3, Sparkles } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import UmrahPaintingSection from '../components/UmrahPaintingSection.jsx';
import OrnamentExperience from '../components/OrnamentExperience.jsx';
import LanternExperience from '../components/LanternExperience.jsx';
import { AboutOutro } from '../components/ArchiveSections.jsx';

function ExtraIndex() {
  const items = [
    { id: 'calligraphy', number: '01', title: 'Words of remembrance', note: 'Calligraphy & reflections' },
    { id: 'talbiyah-painting', number: '02', title: 'A layered painting', note: 'The Talbiyah in four parts' },
    { id: 'ornament', number: '03', title: 'Geometry & ornament', note: 'A study in radial symmetry' },
    { id: 'lantern', number: '04', title: 'The lantern', note: 'A small study in light' },
  ];
  return (
    <section className="extra-index section-pad" id="page-content">
      <div className="extra-index-intro" data-reveal>
        <span className="micro-label"><Sparkles size={13} /> THE SIDE ROOMS / A FIELD GUIDE</span>
        <h2>Stay a little<br /><em>longer here.</em></h2>
        <p>These are the slower, more immersive chapters of the archive. Each one uses a different visual language to explore remembrance, form, and light.</p>
      </div>
      <div className="extra-index-list">
        {items.map((item) => (
          <a href={`#${item.id}`} className="extra-index-item" key={item.id} data-reveal>
            <span className="extra-index-number">{item.number}</span>
            <span className="extra-index-copy"><strong>{item.title}</strong><small>{item.note}</small></span>
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
    </section>
  );
}

function CalligraphyChapter() {
  return (
    <section className="calligraphy-section section-pad" id="calligraphy" aria-label="Islamic calligraphy collection">
      <div className="calligraphy-section-heading" data-reveal>
        <span className="eyebrow">WORDS OF REMEMBRANCE</span>
        <h2>Words to <em>return to.</em></h2>
        <p>Short reminders, prayers, and verses gathered in the beauty of Arabic calligraphy.</p>
      </div>
      <div className="calligraphy-art" data-calligraphy-stage role="img" aria-label="Blank parchment cards that gently crossfade into the calligraphy artwork">
        <div className="calligraphy-art-blank-layer">
          <div className="blank-card-fallback" aria-hidden="true">
            {Array.from({ length: 13 }, (_, index) => <span key={index} />)}
          </div>
          <img
            className="calligraphy-art-blank"
            src="/assets/blank-card-collage-optimized.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.style.display = 'none';
            }}
          />
        </div>
        <img className="calligraphy-art-written" src="/assets/calligraphy-collage-optimized.webp" alt="Pinned parchment cards displaying meaningful Islamic Arabic phrases in calligraphy" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}

function ExtraChapterDivider() {
  return (
    <div className="extra-chapter-divider" data-reveal>
      <span><Layers3 size={15} /> A CHANGE OF PACE</span>
      <p>From words on paper to a scene built one layer at a time.</p>
    </div>
  );
}

export default function ExtraPage({ onReplay }) {
  return (
    <>
      <PageIntro
        number="05"
        eyebrow="EXTRA CHAPTERS"
        title="Beyond the"
        emphasis="main collection."
        description="A series of slower visual experiences: calligraphy, a layered Talbiyah painting, a rotating ornament, and a lantern that comes to life with light."
        image="/assets/desert-calligraphy.jpg"
        imageAlt="A calligraphic landscape study"
        action="Explore the chapters"
      />
      <ExtraIndex />
      <CalligraphyChapter />
      <ExtraChapterDivider />
      <UmrahPaintingSection />
      <OrnamentExperience onReplay={onReplay} />
      <LanternExperience />
      <AboutOutro />
    </>
  );
}
