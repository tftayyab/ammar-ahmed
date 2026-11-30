import { ArrowUpRight, Headphones, ListMusic } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import LectureLibrary from '../components/LectureLibrary.jsx';

function LectureNotes() {
  return (
    <section className="lecture-notes section-pad" data-reveal>
      <div className="lecture-notes-mark"><Headphones size={22} /></div>
      <div>
        <span className="micro-label">A WAY TO LISTEN</span>
        <h2>Take the time<br /><em>the idea deserves.</em></h2>
        <p>Choose a collection to see its available lectures. New talks can be added to the relevant series from the archive content file, and each item can link to its original viewing source.</p>
      </div>
      <a href="/extra" className="lecture-notes-link">Explore the extra chapters <ArrowUpRight size={15} /></a>
    </section>
  );
}

export default function LecturePage() {
  return (
    <>
      <PageIntro
        number="02"
        eyebrow="THE LONG FORM"
        title="Stay with the"
        emphasis="whole story."
        description="A home for complete talks, connected themes, and lecture series. Choose a collection and follow an idea beyond the first few minutes."
        image="/assets/manuscript-wall.jpg"
        imageAlt="Fragments of a manuscript wall"
        action="Browse collections"
        actionHref="#lecture-library"
      />
      <section className="lectures-section section-pad lecture-page-section" id="page-content">
        <div className="page-section-lead" data-reveal>
          <div><span className="micro-label">THE LISTENING ROOM / 01</span><h2>Find a thread.<br /><em>Follow it through.</em></h2></div>
          <p>Move between the collections below. Each one is designed to hold a sequence of talks as it grows.</p>
        </div>
        <div id="lecture-library"><LectureLibrary /></div>
        <div className="lecture-library-foot"><span><ListMusic size={14} /> COLLECTIONS ARE UPDATED AS NEW TALKS ARE ADDED</span><a href="/">Return to the home page <ArrowUpRight size={14} /></a></div>
      </section>
      <LectureNotes />
    </>
  );
}
