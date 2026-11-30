import { useEffect } from 'react';
import { ArrowUpRight, RotateCw, Sparkles } from 'lucide-react';

export function IntroReveal({ visible, cycle, onComplete }) {
  useEffect(() => {
    if (!visible) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(onComplete, reduced ? 650 : 4300);
    return () => window.clearTimeout(timeout);
  }, [visible, cycle, onComplete]);

  if (!visible) return null;
  return (
    <div className="intro-reveal" key={cycle} aria-label="The Amaar Archive opening animation" role="status">
      <svg className="intro-reveal-pattern" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="intro-islamic-lattice" width="34" height="34" patternUnits="userSpaceOnUse">
            <g transform="scale(.274)" fill="none" stroke="#c9ad70" strokeWidth="2.4" strokeLinejoin="round" opacity=".82">
              <path d="M62 0 76 22 102 22 102 48 124 62 102 76 102 102 76 102 62 124 48 102 22 102 22 76 0 62 22 48 22 22 48 22Z" />
              <path d="M62 13 73 51 111 62 73 73 62 111 51 73 13 62 51 51Z" />
              <path d="M0 0 31 31 62 0 93 31 124 0M0 124 31 93 62 124 93 93 124 124M0 0 31 31 0 62 31 93 0 124M124 0 93 31 124 62 93 93 124 124" />
              <path d="M62 0V13M124 62H111M62 124V111M0 62H13" />
            </g>
            <g transform="scale(.274)" fill="#d9bf87" opacity=".86">
              <circle cx="62" cy="62" r="3.2" />
              <circle cx="0" cy="0" r="2.2" /><circle cx="124" cy="0" r="2.2" />
              <circle cx="0" cy="124" r="2.2" /><circle cx="124" cy="124" r="2.2" />
            </g>
          </pattern>
          <radialGradient id="intro-pattern-light" cx="50%" cy="44%" r="76%">
            <stop offset="0%" stopColor="#263023" stopOpacity=".05" />
            <stop offset="100%" stopColor="#030705" stopOpacity=".68" />
          </radialGradient>
        </defs>
        <rect width="1000" height="1000" fill="url(#intro-islamic-lattice)" />
        <rect width="1000" height="1000" fill="url(#intro-pattern-light)" />
      </svg>
      <div className="intro-reveal-grain" aria-hidden="true" />
      <svg className="intro-reveal-arch" viewBox="0 0 700 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="intro-arch-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f1d99c" />
            <stop offset="48%" stopColor="#c9a45f" />
            <stop offset="100%" stopColor="#ead39a" />
          </linearGradient>
          <linearGradient id="intro-arch-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#080d09" />
            <stop offset="100%" stopColor="#050906" />
          </linearGradient>
        </defs>
        <path
          className="intro-arch-fill"
          d="M350 58 C377 137 425 178 491 204 C554 227 574 263 578 300 C639 316 671 364 671 424 L671 1000 L29 1000 L29 424 C29 364 61 316 122 300 C126 263 146 227 209 204 C275 178 323 137 350 58Z"
        />
        <path
          className="intro-arch-outline"
          d="M350 58 C377 137 425 178 491 204 C554 227 574 263 578 300 C639 316 671 364 671 424 L671 1040 M29 1040 L29 424 C29 364 61 316 122 300 C126 263 146 227 209 204 C275 178 323 137 350 58"
        />
        <path
          className="intro-arch-inner-line"
          d="M350 87 C378 154 423 190 483 219 C538 240 553 268 557 310 C611 326 641 367 641 426 L641 1040 M59 1040 L59 426 C59 367 89 326 143 310 C147 268 162 240 217 219 C277 190 322 154 350 87"
        />
      </svg>
      <div className="intro-reveal-copy">
        <span className="intro-reveal-mark" aria-hidden="true">۞</span>
        <span className="intro-reveal-kicker">THE AMAAR ARCHIVE</span>
        <h1>A moment of<br /><em>pattern.</em></h1>
        <span className="intro-reveal-divider" />
        <p>A pause before the story.</p>
        <span className="intro-reveal-foot">STORIES&nbsp; · &nbsp;STUDY&nbsp; · &nbsp;REFLECTION</span>
      </div>
      <span className="intro-reveal-edge-note">KARACHI&nbsp; · &nbsp;DIGITAL EDITION</span>
    </div>
  );
}

export default function OrnamentExperience({ onReplay }) {
  return (
    <section className="ornament-experience section-pad" id="ornament" aria-labelledby="ornament-title">
      <div className="ornament-experience-text" data-scroll-controlled>
        <div className="ornament-section-kicker"><span className="ornament-kicker-mark">۞</span> ORNAMENT & PATTERN</div>
        <p className="ornament-arabic" lang="ar" dir="rtl">جمالٌ في كلِّ تفصيل</p>
        <h2 id="ornament-title">A circle of <em>quiet wonder.</em></h2>
        <p className="ornament-description">Inspired by the geometry of traditional Islamic ornament, this piece finds its rhythm in symmetry, patience, and the beauty of repeating forms.</p>
        <div className="ornament-caption"><span className="ornament-caption-line" /> <span>FORM · PATTERN · STILLNESS</span></div>
        <div className="ornament-demo">
          <button type="button" className="ornament-replay-button" onClick={onReplay}>
            <RotateCw size={14} /> Replay the opening <ArrowUpRight size={14} />
          </button>
          <span className="ornament-demo-note"><Sparkles size={12} /> Preview the code-drawn reveal</span>
        </div>
      </div>
      <div className="ornament-experience-visual" data-ornament-stage data-reveal>
        <div className="ornament-visual-halo" />
        <img src="/assets/islamic-circular-ornament-optimized.webp" alt="Complete circular turquoise, ivory, and gold Islamic floral ornament with a transparent background" loading="lazy" />
        <span className="ornament-visual-index">A STUDY IN RADIAL SYMMETRY · 001</span>
      </div>
      <div className="ornament-background-mark" aria-hidden="true">۞</div>
    </section>
  );
}
