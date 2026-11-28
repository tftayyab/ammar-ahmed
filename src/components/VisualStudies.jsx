import { useCallback, useEffect, useId, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

const studies = [
  {
    id: 'portrait-type',
    number: '01',
    title: 'The figure in the typography',
    label: 'PORTRAIT / EDITORIAL',
    type: 'portrait',
    size: 'tall',
    note: 'A strong central silhouette, repeated outline lettering, and generous white space. This translates the portrait-poster idea into a graphic study without using the original image or presenting it as a real portrait.',
  },
  {
    id: 'illuminated-folio',
    number: '02',
    title: 'The illuminated folio',
    label: 'FRAME / RED LIGHT',
    type: 'folio',
    size: 'tall',
    note: 'A deep red field, one angled beam of light, and a richly framed centre. Fine borders and small annotations recreate the feeling of a carefully composed historical poster.',
  },
  {
    id: 'desert-script',
    number: '03',
    title: 'A passage through the dunes',
    label: 'DESERT / CALLIGRAPHIC RHYTHM',
    type: 'desert',
    size: 'wide',
    note: 'Warm sand, a distant sun, a small travelling silhouette, and sweeping letterform-inspired curves. The composition borrows the reference image’s balance of scale and negative space.',
  },
  {
    id: 'geometric-rosette',
    number: '04',
    title: 'The geometry of memory',
    label: 'ISLAMIC GEOMETRY / TILE',
    type: 'mosaic',
    size: 'normal',
    note: 'A radial star pattern built entirely with SVG geometry. Repeating diamonds, nested outlines, and a restrained green-and-stone palette echo the intricate tile reference.',
  },
  {
    id: 'sea-monolith',
    number: '05',
    title: 'The weight of a story',
    label: 'SEA / MONUMENTAL TYPE',
    type: 'sea',
    size: 'normal',
    note: 'A dark teal sea, a solitary rock formation, and oversized editorial type. The image is drawn in code as layered vector shapes, not used as a photograph.',
  },
  {
    id: 'red-summit',
    number: '06',
    title: 'A summit in red',
    label: 'RED / SOLITARY FIGURE',
    type: 'summit',
    size: 'normal',
    note: 'A red monochrome landscape with a mountain ridge and a tiny figure. The scale difference creates the same quiet, dramatic feeling as the original poster.',
  },
  {
    id: 'coral-portrait',
    number: '07',
    title: 'A portrait among patterns',
    label: 'CORAL / ORNAMENT / EDITORIAL',
    type: 'coral',
    size: 'normal',
    note: 'A coral field, a stylised anonymous portrait, and repeating ornamental marks. The figure is an abstract illustration, not a depiction of Amaar or another real person.',
  },
  {
    id: 'threshold',
    number: '08',
    title: 'The illuminated threshold',
    label: 'DARKNESS / OPENING / LIGHT',
    type: 'threshold',
    size: 'normal',
    note: 'A dark, irregular opening reveals a warm landscape beyond. Layered edges and a narrow light source create the feeling of looking into another place.',
  },
  {
    id: 'green-study',
    number: '09',
    title: 'The framed study',
    label: 'FOREST GREEN / PORTRAIT',
    type: 'green',
    size: 'normal',
    note: 'A forest-green poster with an ornamental frame, structured side typography, and a seated abstract silhouette. The composition references the green portrait poster without copying its subject.',
  },
  {
    id: 'manuscript-wall',
    number: '10',
    title: 'Fragments of a manuscript',
    label: 'PAPER / COLLAGE / MEMORY',
    type: 'manuscript',
    size: 'wide',
    note: 'A wall of paper fragments, each given its own angle, shadow, and small marks. It turns the manuscript-wall reference into a layered CSS collage.',
  },
  {
    id: 'calligraphy-field',
    number: '11',
    title: 'A field of flowing forms',
    label: 'CALLIGRAPHY / REPEAT PATTERN',
    type: 'calligraphy',
    size: 'wide',
    note: 'A repeating ornamental field made from custom SVG curves, dots, and interwoven strokes. It suggests the movement of calligraphy without inventing or misquoting sacred text.',
  },
];

function Rosette({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 220 220" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.15">
        <circle cx="110" cy="110" r="98" />
        <circle cx="110" cy="110" r="84" />
        <circle cx="110" cy="110" r="57" />
        {Array.from({ length: 8 }, (_, index) => (
          <g key={index} transform={`rotate(${index * 45} 110 110)`}>
            <path d="M110 12 L132 79 L110 110 L88 79 Z" />
            <path d="M110 26 L122 82 L110 96 L98 82 Z" />
            <path d="M110 12 L110 52 M88 79 L65 79 M132 79 L155 79" />
          </g>
        ))}
        <path d="M110 53 L167 110 L110 167 L53 110 Z" />
        <path d="M110 73 L147 110 L110 147 L73 110 Z" />
        <path d="M110 91 L129 110 L110 129 L91 110 Z" />
      </g>
      <circle cx="110" cy="110" r="7" fill="currentColor" />
    </svg>
  );
}

function PortraitArt() {
  return (
    <div className="art-portrait">
      <div className="portrait-repeat" aria-hidden="true"><span>HAYDAR</span><span>HAYDAR</span><span>HAYDAR</span></div>
      <svg viewBox="0 0 340 420" role="img" aria-label="Abstract cloaked portrait silhouette">
        <path d="M77 420 C81 344 98 291 139 262 L152 217 L203 217 L213 266 C263 286 287 351 294 420Z" fill="#183d37" />
        <path d="M132 188 C128 151 141 103 177 92 C212 103 225 151 216 190 L206 221 L148 221Z" fill="#102c29" />
        <path d="M120 155 C128 116 149 91 180 83 C211 94 231 124 235 163 L216 177 L209 141 L183 126 L151 145 L143 183Z" fill="#d5d0c5" />
        <path d="M140 166 C152 181 203 181 218 166 L213 209 C194 234 158 231 145 207Z" fill="#244b43" />
        <path d="M148 229 L110 420 M209 226 L252 420" fill="none" stroke="#b6b3a8" strokeWidth="2" opacity=".7" />
      </svg>
      <span className="portrait-caption">A STUDY IN CONTRAST</span>
    </div>
  );
}

function FolioArt() {
  return (
    <div className="art-folio">
      <span className="folio-beam" />
      <div className="folio-side-note folio-side-note-left">THE ARCHIVE<br />VOLUME 01</div>
      <div className="folio-frame">
        <div className="folio-frame-inner">
          <Rosette />
          <span className="folio-mark">A</span>
          <small>AN ILLUSTRATED STUDY</small>
        </div>
      </div>
      <div className="folio-side-note folio-side-note-right">HISTORY<br />& MEMORY</div>
      <span className="folio-bottom">A STORY HELD IN LIGHT</span>
    </div>
  );
}

function DesertArt() {
  return (
    <div className="art-desert">
      <div className="desert-sun" />
      <svg className="desert-calligraphy" viewBox="0 0 500 190" aria-hidden="true">
        <path d="M24 95 C67 18 91 163 141 79 S210 22 233 91 S282 159 315 79 S379 20 405 92 S453 156 482 63" />
        <path d="M75 125 Q122 26 164 105 T251 112 Q304 12 343 112 T438 112" />
      </svg>
      <div className="desert-dune dune-back" />
      <div className="desert-dune dune-front" />
      <svg className="desert-traveller" viewBox="0 0 280 150" aria-hidden="true">
        <path d="M35 102 C49 79 71 77 88 85 L106 94 L125 91 L144 68 Q156 58 166 75 L179 94 L215 95 Q229 94 236 106 L222 116 L172 115 L153 107 L135 117 L92 117 L78 109 L57 113Z" fill="#342a22" />
        <path d="M143 72 L145 45 L153 28 L161 46 L166 72 M150 48 Q165 37 175 48" fill="none" stroke="#342a22" strokeWidth="6" strokeLinecap="round" />
        <path d="M82 111 L78 143 M108 113 L111 143 M172 111 L175 143 M204 112 L208 143" stroke="#342a22" strokeWidth="5" />
        <path d="M151 15 Q162 5 174 17" fill="none" stroke="#342a22" strokeWidth="4" />
      </svg>
      <span className="desert-title">BEYOND<br /><em>THE HORIZON</em></span>
      <span className="desert-index">A VISUAL POEM · 03</span>
    </div>
  );
}

function MosaicArt() {
  return (
    <div className="art-mosaic">
      <div className="mosaic-wash" />
      <Rosette className="mosaic-rosette" />
      <span className="mosaic-caption">PATTERN / PROPORTION / ORDER</span>
    </div>
  );
}

function SeaArt() {
  return (
    <div className="art-sea">
      <div className="sea-sunlight" />
      <svg viewBox="0 0 460 340" className="sea-landscape" aria-hidden="true">
        <path d="M0 229 Q64 192 117 212 T231 194 Q305 181 460 220 L460 340 L0 340Z" fill="#18332f" />
        <path d="M95 255 Q132 203 165 167 Q182 141 205 111 Q221 77 241 94 Q263 112 280 151 Q306 184 338 203 Q370 227 405 244 L405 340 L95 340Z" fill="#2c4940" />
        <path d="M165 168 Q184 137 205 111 Q222 78 241 94 Q255 106 272 141 Q243 139 222 158 Q196 157 165 168Z" fill="#b78d5b" opacity=".55" />
        <path d="M0 277 Q66 255 120 276 T240 270 T360 276 T460 265" fill="none" stroke="#a9a17e" strokeWidth="2" opacity=".65" />
        <path d="M0 298 Q60 280 118 298 T236 296 T360 293 T460 301" fill="none" stroke="#b6a987" strokeWidth="1" opacity=".55" />
        <path d="M0 316 Q70 303 138 319 T273 316 T460 319" fill="none" stroke="#b6a987" strokeWidth="1" opacity=".4" />
      </svg>
      <span className="sea-title">THE<br /><em>DEEP</em></span>
      <span className="sea-coordinates">A STUDY OF SCALE & SILENCE</span>
    </div>
  );
}

function SummitArt() {
  return (
    <div className="art-summit">
      <div className="summit-script" aria-hidden="true">۞</div>
      <div className="summit-sun" />
      <svg viewBox="0 0 420 340" className="summit-mountains" aria-hidden="true">
        <path d="M0 265 L84 175 L138 226 L226 91 L300 212 L355 156 L420 232 L420 340 L0 340Z" fill="#9e292c" />
        <path d="M0 302 L95 232 L155 272 L252 172 L321 253 L373 210 L420 256 L420 340 L0 340Z" fill="#5e1d25" />
        <path d="M210 123 L226 91 L246 124 L231 118 L224 132Z" fill="#f6d3b9" opacity=".72" />
        <path d="M222 239 L222 207 M222 213 L211 225 M222 214 L233 225" stroke="#f2d9c3" strokeWidth="4" strokeLinecap="round" />
        <circle cx="222" cy="201" r="7" fill="#f2d9c3" />
      </svg>
      <span className="summit-title">ASCENT</span>
      <span className="summit-note">ONE STEP AT A TIME</span>
    </div>
  );
}

function CoralArt() {
  return (
    <div className="art-coral">
      <div className="coral-ornament coral-ornament-one"><Rosette /></div>
      <div className="coral-ornament coral-ornament-two"><Rosette /></div>
      <div className="coral-portrait-shape">
        <svg viewBox="0 0 230 280" aria-hidden="true">
          <path d="M34 280 C46 222 65 194 91 185 L96 152 L142 152 L151 190 C184 204 201 237 211 280Z" fill="#6f3028" />
          <path d="M84 117 C77 73 96 32 126 30 C165 37 175 83 156 128 L143 157 L98 151Z" fill="#3b2824" />
          <path d="M79 95 C76 59 100 20 131 20 C164 22 181 62 169 95 L153 70 L113 66 L92 104Z" fill="#d1ad87" />
          <path d="M96 155 Q124 175 151 154" fill="none" stroke="#d7a68a" strokeWidth="5" />
        </svg>
      </div>
      <span className="coral-side-type">FORM / VOICE / PRESENCE</span>
      <span className="coral-title">THE<br />HUMAN<br /><em>STORY</em></span>
    </div>
  );
}

function ThresholdArt() {
  return (
    <div className="art-threshold">
      <div className="threshold-frame" />
      <div className="threshold-opening">
        <div className="threshold-sky" />
        <div className="threshold-hills" />
        <span className="threshold-light" />
      </div>
      <span className="threshold-top">A DOORWAY INTO A STORY</span>
      <span className="threshold-bottom">LOOK BEYOND THE FRAME</span>
    </div>
  );
}

function GreenArt() {
  return (
    <div className="art-green">
      <div className="green-frame"><span /><span /></div>
      <div className="green-side-lines"><i /><i /><i /><i /></div>
      <svg className="green-seated-figure" viewBox="0 0 260 300" aria-hidden="true">
        <path d="M44 282 C52 235 72 207 103 199 L114 151 L159 151 L169 198 C199 207 217 241 224 282Z" fill="#091f19" />
        <path d="M104 119 C99 77 113 45 137 43 C166 48 177 82 166 122 L153 156 L114 151Z" fill="#0b201b" />
        <path d="M83 211 Q132 176 186 218 L204 235 L72 235Z" fill="#bc9a60" />
        <path d="M73 240 L202 240" stroke="#d0b17c" strokeWidth="5" />
      </svg>
      <span className="green-letter">ب</span>
      <span className="green-caption">A STUDY IN STILLNESS</span>
    </div>
  );
}

function ManuscriptArt() {
  const notes = [
    { text: 'THE BEGINNING', x: '8%', y: '15%', r: '-7deg' },
    { text: 'A MOMENT', x: '35%', y: '8%', r: '4deg' },
    { text: 'REMEMBER', x: '65%', y: '17%', r: '-3deg' },
    { text: 'THE JOURNEY', x: '17%', y: '52%', r: '3deg' },
    { text: 'A QUESTION', x: '47%', y: '46%', r: '-5deg' },
    { text: 'REFLECTION', x: '72%', y: '59%', r: '6deg' },
  ];
  return (
    <div className="art-manuscript">
      <div className="manuscript-wall-grain" />
      {notes.map((note, index) => (
        <div className={`manuscript-note manuscript-note-${index}`} key={note.text} style={{ left: note.x, top: note.y, '--note-rotate': note.r }}>
          <span>{note.text}</span><i /><b /><small>ARCHIVE / 0{index + 1}</small>
        </div>
      ))}
      <span className="manuscript-title">FRAGMENTS<br /><em>OF MEMORY</em></span>
    </div>
  );
}

function CalligraphyArt() {
  const patternId = useId().replace(/:/g, '');
  return (
    <div className="art-calligraphy">
      <svg viewBox="0 0 700 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id={`${patternId}-lines`} width="185" height="145" patternUnits="userSpaceOnUse">
            <path d="M8 92 C38 13 54 135 87 64 S128 16 152 79 S171 122 181 46 M15 116 Q49 55 79 106 T145 108 Q166 61 177 92" fill="none" stroke="#8a765d" strokeWidth="2" />
            <path d="M52 22 Q67 1 78 23 Q92 45 108 22 M92 125 Q109 105 122 125" fill="none" stroke="#8a765d" strokeWidth="1.6" />
            <circle cx="34" cy="41" r="3" fill="#8a765d" /><circle cx="146" cy="28" r="3" fill="#8a765d" />
            <path d="M89 7 l7 -7 l7 7 l-7 7Z M11 132 l6 -6 l6 6 l-6 6Z" fill="none" stroke="#8a765d" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="700" height="330" fill={`url(#${patternId}-lines)`} />
        <rect x="12" y="12" width="676" height="306" fill="none" stroke="#725e48" strokeWidth="1" opacity=".7" />
      </svg>
      <span className="calligraphy-title">THE ART OF THE LINE</span>
      <span className="calligraphy-note">AN ORNAMENTAL STUDY · NOT A TEXTUAL QUOTATION</span>
    </div>
  );
}

function StudyArtwork({ type }) {
  switch (type) {
    case 'portrait': return <PortraitArt />;
    case 'folio': return <FolioArt />;
    case 'desert': return <DesertArt />;
    case 'mosaic': return <MosaicArt />;
    case 'sea': return <SeaArt />;
    case 'summit': return <SummitArt />;
    case 'coral': return <CoralArt />;
    case 'threshold': return <ThresholdArt />;
    case 'green': return <GreenArt />;
    case 'manuscript': return <ManuscriptArt />;
    case 'calligraphy': return <CalligraphyArt />;
    default: return null;
  }
}

function StudyDialog({ study, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="study-dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="study-dialog" role="dialog" aria-modal="true" aria-labelledby="study-dialog-title" onMouseDown={(event) => event.stopPropagation()}>
        <button type="button" className="study-dialog-close" aria-label="Close visual study" onClick={onClose}><X size={18} /></button>
        <div className={`study-dialog-art study-art--${study.type}`}><StudyArtwork type={study.type} /></div>
        <div className="study-dialog-copy">
          <span className="micro-label">STUDY {study.number} / {study.label}</span>
          <h3 id="study-dialog-title">{study.title}</h3>
          <p>{study.note}</p>
          <span className="study-dialog-foot">CREATED WITH CSS, SVG & TYPOGRAPHY</span>
        </div>
      </div>
    </div>
  );
}

export default function VisualStudies() {
  const [selectedStudy, setSelectedStudy] = useState(null);
  const closeStudy = useCallback(() => setSelectedStudy(null), []);

  return (
    <section className="visual-studies-section section-pad" id="visual-studies">
      <div className="visual-studies-header" data-reveal>
        <div className="visual-studies-intro">
          <span className="micro-label">04 / THE MOODBOARD, REIMAGINED</span>
          <h2>Eleven ideas.<br /><em>One visual language.</em></h2>
        </div>
        <div className="visual-studies-description">
          <p>The images you shared are treated as design references, not posts. These original visual studies rebuild their key ideas — silhouette, calligraphy, geometry, light, landscape, portraiture and layered paper — directly in code.</p>
          <span>SELECT A STUDY TO EXPLORE ITS DESIGN</span>
        </div>
      </div>

      <div className="visual-studies-grid">
        {studies.map((study) => (
          <article className={`study-card study-card--${study.size} study-card--${study.type}`} key={study.id} data-reveal>
            <button type="button" className="study-card-button" onClick={() => setSelectedStudy(study)} aria-label={`Explore ${study.title}`}>
              <div className={`study-art study-art--${study.type}`}><StudyArtwork type={study.type} /></div>
              <div className="study-card-caption">
                <div><span>{study.number} / {study.label}</span><h3>{study.title}</h3></div>
                <span className="study-card-arrow"><ArrowUpRight size={17} /></span>
              </div>
            </button>
          </article>
        ))}
      </div>
      {selectedStudy && <StudyDialog study={selectedStudy} onClose={closeStudy} />}
    </section>
  );
}
