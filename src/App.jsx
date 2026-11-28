import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Instagram, Mail, Play, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import ReelSlider from './components/ReelSlider.jsx';
import LectureLibrary from './components/LectureLibrary.jsx';
import LanternExperience from './components/LanternExperience.jsx';
import OrnamentExperience, { IntroReveal } from './components/OrnamentExperience.jsx';
import UmrahPaintingSection from './components/UmrahPaintingSection.jsx';
import { siteConfig } from './data/content.js';

gsap.registerPlugin(ScrollTrigger);

function SectionHeading({ index, kicker, title, description, inverse = false }) {
  return (
    <div className={`section-heading ${inverse ? 'on-dark' : ''}`} data-reveal>
      <div className="section-heading-top"><span>{index} / {kicker}</span><span className="heading-rule" /></div>
      <div className="section-heading-main">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div
        className="hero-landscape"
        aria-hidden="true"
        style={{
          '--hero-desktop-image': `url("${siteConfig.heroImage || '/assets/hero-desert.webp'}")`,
          ...(siteConfig.mobileHeroImage ? { '--hero-mobile-image': `url("${siteConfig.mobileHeroImage}")` } : {}),
        }}
      />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-topline"><span>{siteConfig.eyebrow}</span><span>STORIES · REFLECTIONS · LECTURES</span></div>
      <div className="hero-copy">
        <p className="hero-pretitle" data-reveal><span className="tiny-star">✳</span> AN OPEN SPACE FOR IDEAS</p>
        <h1 data-reveal><span>Syed Amaar</span><span className="hero-name-middle">Ahmed <em>Rizvi</em></span><span>Warsi<span className="hero-period">.</span></span></h1>
        <div className="hero-bottom-copy" data-reveal>
          <p>{siteConfig.intro}</p>
          <a href="#story" className="round-link" aria-label="Scroll to explore"><ArrowDown size={18} /></a>
        </div>
        <div className="hero-actions" data-reveal>
          <a className="hero-primary" href="#reels">Explore the archive <ArrowUpRight size={15} /></a>
          <a className="hero-secondary" href="#lectures">Browse lectures <Play size={12} fill="currentColor" /></a>
        </div>
      </div>
      <div className="hero-vertical-note"><span>01</span><span>SCROLL TO EXPLORE</span></div>
      <div className="hero-bottomline"><span>KARACHI · DIGITAL EDITION</span><span>A COLLECTION THAT KEEPS GROWING <Sparkles size={13} /></span></div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="story-section section-pad" id="story">
      <div className="story-top-grid">
        <div className="story-index" data-reveal><span className="tiny-star">✳</span><span>THE IDEA<br />BEHIND THE ARCHIVE</span></div>
        <div className="story-statement" data-reveal>
          <p className="eyebrow">NOT JUST ANOTHER FEED.</p>
          <h2>Some ideas deserve <em>more than a passing glance.</em></h2>
          <p className="story-description">A considered space for short moments, complete lectures, and connected themes — designed to make it easier to discover something, stay with it, and return when you need it.</p>
          <a className="text-link" href="#reels">Explore the collection <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="story-composition" data-reveal>
        <div className="story-composition-texture" />
        <div className="story-composition-copy">
          <span className="micro-label">A LIVING COLLECTION</span>
          <strong>Listen with attention.<br /><em>Leave with a thought.</em></strong>
          <span className="story-composition-foot">MOMENTS / MEANING / MEMORY</span>
        </div>
        <div className="story-arch" aria-hidden="true"><div className="story-arch-inner"><span>۞</span></div></div>
        <div className="story-coordinate">24°51′ N &nbsp; 67°00′ E</div>
      </div>
      <div className="feature-row">
        <article className="feature-card feature-card-red" data-reveal><span>01 / SHORT FORM</span><h3>Moments<br /><em>in motion.</em></h3><p>Browse short videos, grouped by subject and linked to their original source.</p><a href="#reels">Explore reels <ArrowUpRight size={14} /></a></article>
        <article className="feature-card feature-card-paper" data-reveal><span>02 / LONG FORM</span><h3>Stay for the<br /><em>whole story.</em></h3><p>Find complete lectures and follow a series without losing the thread.</p><a href="#lectures">Explore lectures <ArrowUpRight size={14} /></a></article>
        <article className="feature-card feature-card-green" data-reveal><span>03 / COLLECTIONS</span><h3>Follow an<br /><em>idea further.</em></h3><p>Move between related talks, themes, and collections in one place.</p><a href="#lectures">Find a collection <ArrowUpRight size={14} /></a></article>
      </div>
    </section>
  );
}

function Interlude() {
  return (
    <section className="interlude-section">
      <div className="interlude-pattern" aria-hidden="true" />
      <div className="interlude-orbit interlude-orbit-one" aria-hidden="true" />
      <div className="interlude-orbit interlude-orbit-two" aria-hidden="true" />
      <div className="interlude-inner" data-reveal>
        <span className="interlude-ornament">۞</span>
        <p className="eyebrow">A SMALL INVITATION</p>
        <h2>Pause.<br />Listen.<br /><em>Look closer.</em></h2>
        <p className="interlude-note">Explore at your own pace. There is no need to rush through a good idea.</p>
      </div>
      <span className="interlude-side">A NOTE TO SELF · 002</span>
    </section>
  );
}

function ReelsSection() {
  return (
    <section className="reels-section section-pad" id="reels">
      <SectionHeading index="02" kicker="THE SHORT FORM" title={<>Ideas in <em>motion.</em></>} description="A horizontal shelf of short videos. Choose a subject, move through the collection, and open each clip on Instagram." inverse />
      <ReelSlider />
    </section>
  );
}

function LectureSection() {
  return (
    <section className="lectures-section section-pad" id="lectures">
      <SectionHeading index="03" kicker="THE LONG FORM" title={<>Stay for the <em>whole story.</em></>} description="Full talks and connected videos, organised into collections. Each collection can grow as new lectures are added." />
      <LectureLibrary />
    </section>
  );
}

function AboutOutro() {
  return (
    <section className="outro-section" id="about">
      <div className="outro-texture" aria-hidden="true" />
      <div className="outro-content" data-reveal>
        <span className="eyebrow">THE AMAAR ARCHIVE</span>
        <h2>A place for<br /><em>what stays with you.</em></h2>
        <p>This digital space brings short videos and longer lectures together in one calm, considered experience. New material can be added without changing the design.</p>
        <a href="#top" className="outro-cta">Return to the beginning <ArrowUpRight size={17} /></a>
      </div>
      <div className="outro-ornament" aria-hidden="true"><span>۞</span><i /><b /></div>
      <div className="outro-bottom-note">STORIES · STUDY · REFLECTION</div>
    </section>
  );
}

function Footer() {
  const hasInstagram = Boolean(siteConfig.instagramUrl);
  const hasEmail = Boolean(siteConfig.contactEmail);
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="#top" className="footer-brand"><span className="brand-mark">۞</span><span>THE AMAAR ARCHIVE</span></a>
        <span className="footer-note">A DIGITAL COLLECTION OF IDEAS & LECTURES</span>
        <a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={15} /></a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span className="footer-socials">
          {hasInstagram && <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram</a>}
          {hasEmail && <a href={`mailto:${siteConfig.contactEmail}`}><Mail size={15} /> Contact</a>}
          {!hasInstagram && !hasEmail && <span>LINKS CAN BE ADDED IN CONTENT.JS</span>}
        </span>
        <span>MADE TO BE EXPLORED SLOWLY <Sparkles size={13} /></span>
      </div>
    </footer>
  );
}

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introCycle, setIntroCycle] = useState(0);
  const progressBarRef = useRef(null);
  const finishIntro = useCallback(() => setIntroVisible(false), []);
  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroCycle((cycle) => cycle + 1);
    setIntroVisible(true);
  }, []);

  useEffect(() => {
    if (!introVisible) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [introVisible]);

  // Update the tiny progress indicator without re-rendering the complete page
  // (and its WebGL canvas) on every scroll event.
  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressBarRef.current?.style.setProperty('transform', `scaleX(${progress})`);
      });
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      // Desktop keeps the editorial scroll chapters. Smaller screens use a
      // natural-flow layout and simple reveals, so content never gets pinned
      // into a viewport that is too short for it.
      media.add('(min-width: 1025px)', () => {
        gsap.utils.toArray('[data-reveal]:not([data-scroll-controlled])').forEach((element) => {
          gsap.fromTo(element,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 92%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        });

        gsap.to('.hero-landscape', {
          yPercent: 8,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.7 },
        });
        gsap.to('.hero-copy', {
          y: -44,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.7 },
        });
        gsap.to('.story-arch', {
          y: -34,
          rotate: 5,
          ease: 'none',
          scrollTrigger: { trigger: '.story-composition', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        });
        gsap.to('.story-composition-texture', {
          yPercent: 6,
          rotate: -5,
          ease: 'none',
          scrollTrigger: { trigger: '.story-composition', start: 'top bottom', end: 'bottom top', scrub: 0.9 },
        });
        gsap.to('.interlude-orbit-one', {
          rotation: 250,
          ease: 'none',
          scrollTrigger: { trigger: '.interlude-section', start: 'top bottom', end: 'bottom top', scrub: 0.9 },
        });
        gsap.to('.interlude-orbit-two', {
          rotation: -190,
          ease: 'none',
          scrollTrigger: { trigger: '.interlude-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
        });

        gsap.utils.toArray('.reel-card, .reel-empty-card, .lecture-tile, .lecture-empty-state').forEach((element) => {
          gsap.fromTo(element,
            { autoAlpha: 0, y: 28, scale: 0.985 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: { trigger: element, start: 'top 92%', toggleActions: 'play none none reverse' },
            },
          );
        });

        // Calligraphy chapter: a clean crossfade with no expensive blur filters.
        gsap.set('.calligraphy-art-blank-layer', { autoAlpha: 1 });
        gsap.set('.calligraphy-art-written', { autoAlpha: 0 });
        const calligraphyTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.calligraphy-section',
            start: 'top top',
            end: '+=115%',
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        calligraphyTimeline
          .to('.calligraphy-art-written', { autoAlpha: 1, ease: 'none', duration: 1 }, 0.22)
          .to('.calligraphy-art-blank-layer', { autoAlpha: 0, ease: 'none', duration: 1 }, 0.22);

        // Talbiyah artwork: keep the layered reveal, but limit costly filters.
        gsap.set('.painting-copy .painting-kicker, .painting-copy h2, .painting-intro', { autoAlpha: 0, y: 18 });
        gsap.set('.painting-layer-base', { autoAlpha: 0, scale: 1.025 });
        gsap.set('.painting-layer-cliff', { autoAlpha: 0, y: 14 });
        gsap.set('.painting-layer-pilgrim', { autoAlpha: 0, y: 16, scale: 0.94 });
        gsap.set('.painting-layer-calligraphy', { autoAlpha: 0, clipPath: 'inset(0 100% 0 0)' });
        gsap.set('.painting-layer-order li, .painting-text-link', { autoAlpha: 0, y: 10 });
        gsap.set('.painting-brush-group path', { strokeDasharray: 1000, strokeDashoffset: 1000 });
        gsap.set('.painting-brush-flecks, .painting-artwork-caption', { autoAlpha: 0 });
        const paintingTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.umrah-painting-section',
            start: 'top top',
            end: '+=170%',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        paintingTimeline
          .to('.painting-copy .painting-kicker', { autoAlpha: 1, y: 0, duration: 0.35, ease: 'none' }, 0)
          .to('.painting-copy h2', { autoAlpha: 1, y: 0, duration: 0.42, ease: 'none' }, 0.05)
          .to('.painting-intro', { autoAlpha: 1, y: 0, duration: 0.42, ease: 'none' }, 0.12)
          .to('.painting-layer-base', { autoAlpha: 1, scale: 1, duration: 0.55, ease: 'none' }, 0.08)
          .to('.painting-layer-order li:nth-child(1)', { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' }, 0.18)
          .to('.painting-layer-cliff', { autoAlpha: 1, y: 0, duration: 0.65, ease: 'none' }, 0.65)
          .to('.painting-layer-order li:nth-child(2)', { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' }, 0.82)
          .to('.painting-layer-pilgrim', { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: 'none' }, 1.35)
          .to('.painting-layer-order li:nth-child(3)', { autoAlpha: 1, y: 0, duration: 0.28, ease: 'none' }, 1.5)
          .to('.painting-layer-calligraphy', { autoAlpha: 1, clipPath: 'inset(0 0% 0 0)', duration: 0.66, ease: 'none' }, 1.95)
          .to('.painting-layer-order li:nth-child(4)', { autoAlpha: 1, y: 0, duration: 0.28, ease: 'none' }, 2.1)
          .to('.painting-brush-shadow, .painting-brush-core, .painting-brush-bristles', { strokeDashoffset: 0, duration: 0.8, ease: 'none', stagger: 0.04 }, 2.65)
          .to('.painting-brush-flecks', { autoAlpha: 0.84, duration: 0.22, ease: 'none' }, 3.25)
          .to('.painting-artwork-caption', { autoAlpha: 1, duration: 0.25, ease: 'none' }, 3.3)
          .to('.painting-text-link', { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' }, 3.4);

        // Ornament turns gently while its description moves into view.
        gsap.set('.ornament-experience-text', { autoAlpha: 0, y: 22 });
        const ornamentTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.ornament-experience',
            start: 'top top',
            end: '+=155%',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        ornamentTimeline
          .to('.ornament-experience-visual img', { rotation: 180, ease: 'none', duration: 1.8 }, 0)
          .to('.ornament-visual-halo', { rotation: -90, scale: 1.025, ease: 'none', duration: 1.8 }, 0)
          .to('.ornament-experience-text', { autoAlpha: 1, y: 0, ease: 'none', duration: 0.55 }, 0.2);

        // The 3D lantern remains available behind its SVG fallback while WebGL
        // starts. Scroll progress controls its glow without a page re-render.
        gsap.set('.lantern-copy', { autoAlpha: 0, y: 22 });
        gsap.set('.lantern-stage-top, .lantern-stage-bottom', { autoAlpha: 0 });
        const lanternSection = document.querySelector('.lantern-section');
        const lanternTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.lantern-section',
            start: 'top top',
            end: '+=115%',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => lanternSection?.style.setProperty('--lantern-light-progress', self.progress.toFixed(3)),
          },
        });
        lanternTimeline
          .to('.lantern-copy', { autoAlpha: 1, y: 0, ease: 'none', duration: 0.55 }, 0.72)
          .to('.lantern-stage-top, .lantern-stage-bottom', { autoAlpha: 1, ease: 'none', duration: 0.25 }, 0.66);

        gsap.to('.outro-ornament', {
          rotation: 18,
          scale: 1.035,
          ease: 'none',
          scrollTrigger: { trigger: '.outro-section', start: 'top bottom', end: 'bottom top', scrub: 0.9 },
        });
      });

      media.add('(max-width: 1024px)', () => {
        // Compact screens: natural document flow, no pinned sections, no blur,
        // and short opacity/position reveals that stay readable at every height.
        gsap.utils.toArray('[data-reveal]:not([data-scroll-controlled])').forEach((element) => {
          gsap.fromTo(element,
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 94%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        });
      });
    });

    const refreshCall = gsap.delayedCall(0.3, () => ScrollTrigger.refresh());
    return () => {
      refreshCall.kill();
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <>
      <IntroReveal visible={introVisible} cycle={introCycle} onComplete={finishIntro} />
      <div className="app-shell">
        <div className="scroll-progress"><span ref={progressBarRef} /></div>
        <Navbar />
        <main>
          <Hero />
          <StorySection />
          <Interlude />
          <ReelsSection />
          <LectureSection />
          <section className="calligraphy-section section-pad" id="calligraphy" aria-label="Islamic calligraphy collection">
            <div className="calligraphy-section-heading" data-reveal>
              <span className="eyebrow">WORDS OF REMEMBRANCE</span>
              <h2>Words to <em>return to.</em></h2>
              <p>Short reminders, prayers, and verses gathered in the beauty of Arabic calligraphy.</p>
            </div>
            <div className="calligraphy-art" data-calligraphy-stage role="img" aria-label="Calligraphy artwork with meaningful Islamic Arabic phrases">
              <div className="calligraphy-art-blank-layer">
                <div className="blank-card-fallback" aria-hidden="true">
                  {Array.from({ length: 13 }, (_, index) => <span key={index} />)}
                </div>
                <img
                  className="calligraphy-art-blank"
                  src="/assets/blank-card-collage.png"
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <img className="calligraphy-art-written" src="/assets/calligraphy-collage.png" alt="Pinned parchment cards displaying meaningful Islamic Arabic phrases in calligraphy" loading="eager" />
            </div>
          </section>
          <UmrahPaintingSection />
          <OrnamentExperience onReplay={replayIntro} />
          <LanternExperience />
          <AboutOutro />
        </main>
        <Footer />
      </div>
    </>
  );
}
