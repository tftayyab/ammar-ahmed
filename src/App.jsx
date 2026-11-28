import { useCallback, useEffect, useState } from 'react';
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
  const [progress, setProgress] = useState(0);
  const [introVisible, setIntroVisible] = useState(true);
  const [introCycle, setIntroCycle] = useState(0);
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

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      // Scroll-driven motion should finish before the section releases the
      // visitor.  The empty tail tween creates a short, intentional pause at
      // the completed state instead of letting the page immediately rush on.
      const scrollToWithHold = (target, vars, hold = 0.14) => {
        const { scrollTrigger, ...tweenVars } = vars;
        const timeline = gsap.timeline({ scrollTrigger });
        timeline.to(target, { ...tweenVars, duration: tweenVars.duration ?? 0.5 });
        timeline.to({}, { duration: hold, ease: 'none' });
        return timeline;
      };

      const scrollFromToWithHold = (target, fromVars, vars, hold = 0.14) => {
        const { scrollTrigger, ...tweenVars } = vars;
        const timeline = gsap.timeline({ scrollTrigger });
        timeline.fromTo(target, fromVars, { ...tweenVars, duration: tweenVars.duration ?? 0.5 });
        timeline.to({}, { duration: hold, ease: 'none' });
        return timeline;
      };

      media.add({
        desktop: '(min-width: 901px)',
        mobile: '(max-width: 900px)',
      }, () => {

        // Every ordinary reveal follows the visitor's scroll in both directions.
        gsap.utils.toArray('[data-reveal]:not([data-scroll-controlled])').forEach((element) => {
          scrollFromToWithHold(element,
            { autoAlpha: 0, y: 34, filter: 'blur(5px)' },
            {
              autoAlpha: 1, y: 0, filter: 'blur(0px)', ease: 'none',
              scrollTrigger: {
                trigger: element,
                start: 'top 94%',
                end: 'top 62%',
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        // The opening landscape and architectural details move at different depths.
        scrollToWithHold('.hero-landscape', {
          yPercent: 13, scale: 1.12, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
        });
        scrollToWithHold('.hero-copy', {
          y: -82, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
        });
        scrollToWithHold('.story-arch', {
          y: -58, rotate: 8, ease: 'none',
          scrollTrigger: { trigger: '.story-composition', start: 'top bottom', end: 'bottom top', scrub: 0.9 },
        });
        scrollToWithHold('.story-composition-texture', {
          yPercent: 10, rotate: -10, ease: 'none',
          scrollTrigger: { trigger: '.story-composition', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        });
        scrollToWithHold('.interlude-orbit-one', {
          rotation: 310, ease: 'none',
          scrollTrigger: { trigger: '.interlude-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
        scrollToWithHold('.interlude-orbit-two', {
          rotation: -240, ease: 'none',
          scrollTrigger: { trigger: '.interlude-section', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        });

        // Reels and lecture tiles rise into view as the visitor reaches each one.
        gsap.utils.toArray('.reel-card, .reel-empty-card, .lecture-tile, .lecture-empty-state').forEach((element) => {
          scrollFromToWithHold(element,
            { autoAlpha: 0, y: 42, scale: 0.97 },
            {
              autoAlpha: 1, y: 0, scale: 1, ease: 'none',
              scrollTrigger: { trigger: element, start: 'top 94%', end: 'top 66%', scrub: 0.8 },
            },
          );
        });

        // Start with the empty parchment cards, then crossfade the calligraphy
        // onto them as one complete image. Nothing is wiped or revealed from an edge.
        gsap.set('.calligraphy-art-blank-layer', { autoAlpha: 1 });
        gsap.set('.calligraphy-art-written', {
          autoAlpha: 0,
          filter: 'none',
        });
        const calligraphyTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.calligraphy-section',
            start: 'top top',
            end: '+=145%',
            pin: true,
            scrub: 1.15,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        calligraphyTimeline
          .to('.calligraphy-art-written', { autoAlpha: 1, filter: 'none', ease: 'none', duration: 0.95 }, 0.28)
          .to('.calligraphy-art-blank-layer', { autoAlpha: 0, ease: 'none', duration: 0.95 }, 0.28)
          .to({}, { duration: 0.28, ease: 'none' });

        // A longer, pinned painting sequence: ground -> cliff -> pilgrim -> words -> brush.
        gsap.set('.painting-copy .painting-kicker, .painting-copy h2, .painting-intro', { autoAlpha: 0, y: 24 });
        gsap.set('.painting-layer-base', { autoAlpha: 0, scale: 1.045, filter: 'brightness(.78) saturate(.78)' });
        gsap.set('.painting-layer-cliff', { autoAlpha: 0, clipPath: 'inset(100% 0 0 0)', y: 18, filter: 'blur(7px) saturate(.76)' });
        gsap.set('.painting-layer-pilgrim', { autoAlpha: 0, y: 22, scale: 0.88, filter: 'blur(5px) brightness(1.12)' });
        gsap.set('.painting-layer-calligraphy', { autoAlpha: 0, clipPath: 'inset(0 100% 0 0)', x: -14, filter: 'blur(7px)' });
        gsap.set('.painting-layer-order li, .painting-text-link', { autoAlpha: 0, y: 14, x: -10 });
        gsap.set('.painting-brush-group path', { strokeDasharray: 1000, strokeDashoffset: 1000 });
        gsap.set('.painting-brush-flecks, .painting-artwork-caption', { autoAlpha: 0 });
        const paintingTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.umrah-painting-section',
            start: 'top top',
            end: '+=205%',
            pin: true,
            scrub: 1.25,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        paintingTimeline
          .to('.painting-copy .painting-kicker', { autoAlpha: 1, y: 0, duration: 0.42, ease: 'none' }, 0)
          .to('.painting-copy h2', { autoAlpha: 1, y: 0, duration: 0.5, ease: 'none' }, 0.06)
          .to('.painting-intro', { autoAlpha: 1, y: 0, duration: 0.5, ease: 'none' }, 0.15)
          .to('.painting-layer-base', { autoAlpha: 1, scale: 1, filter: 'brightness(1) saturate(1)', duration: 0.62, ease: 'none' }, 0.06)
          .to('.painting-layer-order li:nth-child(1)', { autoAlpha: 1, x: 0, y: 0, duration: 0.35, ease: 'none' }, 0.2)
          .to('.painting-layer-cliff', { autoAlpha: 1, clipPath: 'inset(0% 0 0 0)', y: 0, filter: 'blur(0px) saturate(1)', duration: 0.78, ease: 'none' }, 0.72)
          .to('.painting-layer-order li:nth-child(2)', { autoAlpha: 1, x: 0, y: 0, duration: 0.34, ease: 'none' }, 0.93)
          .to('.painting-layer-pilgrim', { autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px) brightness(1)', duration: 0.54, ease: 'none' }, 1.55)
          .to('.painting-layer-order li:nth-child(3)', { autoAlpha: 1, x: 0, y: 0, duration: 0.32, ease: 'none' }, 1.72)
          .to('.painting-layer-calligraphy', { autoAlpha: 1, clipPath: 'inset(0 0% 0 0)', x: 0, filter: 'blur(0px)', duration: 0.72, ease: 'none' }, 2.24)
          .to('.painting-layer-order li:nth-child(4)', { autoAlpha: 1, x: 0, y: 0, duration: 0.32, ease: 'none' }, 2.42)
          .to('.painting-brush-shadow, .painting-brush-core, .painting-brush-bristles', { strokeDashoffset: 0, duration: 0.9, ease: 'none', stagger: 0.05 }, 3.05)
          .to('.painting-brush-flecks', { autoAlpha: 0.84, duration: 0.25, ease: 'none' }, 3.73)
          .to('.painting-artwork-caption', { autoAlpha: 1, y: 0, duration: 0.3, ease: 'none' }, 3.8)
          .to('.painting-text-link', { autoAlpha: 1, x: 0, y: 0, duration: 0.35, ease: 'none' }, 3.9)
          .to({}, { duration: 0.38, ease: 'none' });

        // A restrained half-turn of the ornament is driven only by page scroll.
        gsap.set('.ornament-experience-text', { autoAlpha: 0, y: 30 });
        const ornamentTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.ornament-experience',
            start: 'top top',
            end: '+=190%',
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        ornamentTimeline
          .to('.ornament-experience-visual img', { rotation: 180, ease: 'none', duration: 2.1 }, 0)
          .to('.ornament-visual-halo', { rotation: -90, scale: 1.035, ease: 'none', duration: 2.1 }, 0)
          .to('.ornament-experience-text', { autoAlpha: 1, y: 0, ease: 'none', duration: 0.62 }, 0.18)
          .to({}, { duration: 0.38, ease: 'none' });

        // The lantern is shown first in the dark; its inner light ignites before its story appears.
        gsap.set('.lantern-copy', { autoAlpha: 0, y: 28 });
        gsap.set('.lantern-fallback-art', { opacity: 0.22 });
        gsap.set('.lantern-stage-top, .lantern-stage-bottom', { autoAlpha: 0 });
        const lanternSection = document.querySelector('.lantern-section');
        let lanternHoldStart = 1;
        const lanternTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.lantern-section',
            start: 'top top',
            end: '+=135%',
            pin: true,
            scrub: 1.1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => lanternSection?.style.setProperty('--lantern-light-progress', Math.min(self.progress / lanternHoldStart, 1).toFixed(3)),
          },
        });
        lanternTimeline
          .to('.lantern-fallback-art', { opacity: 0.82, ease: 'none', duration: 0.72 }, 0.38)
          .to('.lantern-copy', { autoAlpha: 1, y: 0, ease: 'none', duration: 0.55 }, 0.86)
          .to('.lantern-stage-top, .lantern-stage-bottom', { autoAlpha: 1, ease: 'none', duration: 0.25 }, 0.78);
        const lanternVisualDuration = lanternTimeline.duration();
        lanternTimeline.to({}, { duration: 0.32, ease: 'none' });
        lanternHoldStart = lanternVisualDuration / lanternTimeline.duration();

        // The closing chapter rises from the textured ground as the visitor reaches it.
        scrollToWithHold('.outro-ornament', {
          rotation: 20, scale: 1.05, ease: 'none',
          scrollTrigger: { trigger: '.outro-section', start: 'top bottom', end: 'bottom top', scrub: 1.1 },
        });

        return () => {};
      });
      gsap.delayedCall(0.35, () => ScrollTrigger.refresh());
    });

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <>
    <IntroReveal visible={introVisible} cycle={introCycle} onComplete={finishIntro} />
    <div className="app-shell">
      <div className="scroll-progress"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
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
          <div className="calligraphy-art" data-calligraphy-stage role="img" aria-label="Empty parchment cards that gently crossfade into the calligraphy artwork">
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
