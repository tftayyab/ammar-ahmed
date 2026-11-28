import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Instagram, Mail, Play, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import ReelSlider from './components/ReelSlider.jsx';
import LectureLibrary from './components/LectureLibrary.jsx';
import MoodboardGallery from './components/MoodboardGallery.jsx';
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
      <div className="hero-landscape" aria-hidden="true" />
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
    const context = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 32 }, {
          autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
      gsap.to('.hero-landscape', {
        yPercent: 8, scale: 1.08, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      });
      gsap.to('.story-arch', {
        y: -38, rotate: 4, ease: 'none',
        scrollTrigger: { trigger: '.story-composition', start: 'top bottom', end: 'bottom top', scrub: 0.7 },
      });
      gsap.to('.interlude-orbit-one', {
        rotate: 100, ease: 'none',
        scrollTrigger: { trigger: '.interlude-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    });
    return () => context.revert();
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
        <MoodboardGallery />
        <section className="calligraphy-section section-pad" id="calligraphy" aria-label="Islamic calligraphy collection">
          <div className="calligraphy-section-heading" data-reveal>
            <span className="eyebrow">WORDS OF REMEMBRANCE</span>
            <h2>Words to <em>return to.</em></h2>
            <p>Short reminders, prayers, and verses gathered in the beauty of Arabic calligraphy.</p>
          </div>
          <div className="calligraphy-art" data-reveal>
            <img src="/assets/calligraphy-collage.png" alt="Pinned parchment cards displaying meaningful Islamic Arabic phrases in calligraphy" loading="lazy" />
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
