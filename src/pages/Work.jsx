import { ArrowDownRight, ArrowUpRight, Layers3, ScanEye } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import MoodboardGallery from '../components/MoodboardGallery.jsx';

function WorkApproach() {
  const steps = [
    { number: '01', title: 'Collect', copy: 'Gather references, motifs, textures, and visual ideas into a clear direction.' },
    { number: '02', title: 'Compose', copy: 'Use scale, rhythm, geometry, and negative space to shape a visual story.' },
    { number: '03', title: 'Refine', copy: 'Bring the parts together as a responsive, interactive experience.' },
  ];
  return (
    <section className="work-approach section-pad" data-reveal>
      <div className="work-approach-heading">
        <span className="micro-label">A SMALL CREATIVE PROCESS / 01</span>
        <h2>From visual language<br /><em>to a living archive.</em></h2>
        <p>The work shown here explores how editorial typography, Islamic geometry, landscape, paper, and light can become part of one consistent visual system.</p>
      </div>
      <div className="work-approach-steps">
        {steps.map((step) => (
          <article key={step.number} className="work-approach-step">
            <span>{step.number} <ArrowDownRight size={14} /></span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageIntro
        number="04"
        eyebrow="THE VISUAL ARCHIVE"
        title="Ideas take"
        emphasis="visual form."
        description="A collection of original compositions inspired by pattern, portraiture, landscape, manuscript textures, and the quiet drama of light."
        image="/assets/geometric-pattern.jpg"
        imageAlt="Geometric pattern study"
        action="Explore the visual wall"
        actionHref="#visual-archive"
      />
      <WorkApproach />
      <div className="work-gallery-intro" data-reveal>
        <span className="micro-label"><Layers3 size={13} /> SELECT A COMPOSITION TO OPEN IT</span>
        <p><ScanEye size={15} /> A visual archive built to be explored slowly.</p>
      </div>
      <MoodboardGallery />
      <section className="work-closing section-pad" data-reveal>
        <span className="micro-label">THE NEXT CHAPTER</span>
        <h2>Look closer.<br /><em>Then keep exploring.</em></h2>
        <a href="/extra">Move into the extra studies <ArrowUpRight size={15} /></a>
      </section>
    </>
  );
}
