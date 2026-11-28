import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Move, RotateCw, Sparkles as SparklesIcon } from 'lucide-react';

const LanternModel = lazy(() => import('./LanternModel.jsx'));

class LanternLoadBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('The 3D lantern could not be loaded; the illustrated lantern remains available.', error);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export default function LanternExperience() {
  const sectionRef = useRef(null);
  const [canvasVisible, setCanvasVisible] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 1024px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1024px)');
    const update = () => setIsMobile(media.matches);
    update();
    if (media.addEventListener) media.addEventListener('change', update);
    else media.addListener(update);
    return () => {
      if (media.removeEventListener) media.removeEventListener('change', update);
      else media.removeListener(update);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    // Desktop ScrollTrigger owns the glow while its chapter is pinned. On
    // smaller screens, update once per scroll frame rather than per WebGL frame.
    let frame = 0;
    const updateProgress = () => {
      if (window.matchMedia('(min-width: 1025px)').matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = section.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0,
          (window.innerHeight - bounds.top) / (bounds.height + window.innerHeight),
        ));
        section.style.setProperty('--lantern-light-progress', progress.toFixed(3));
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
    const section = sectionRef.current;
    if (!section) return undefined;
    if (!('IntersectionObserver' in window)) {
      setCanvasVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCanvasVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '240px 0px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="lantern-section" id="lantern" ref={sectionRef}>
      <div className="lantern-section-pattern" aria-hidden="true" />
      <div className="lantern-copy" data-scroll-controlled>
        <span className="micro-label">05 / A SYMBOL OF THE ARCHIVE</span>
        <h2>Keep a light<br /><em>within reach.</em></h2>
        <p>A lantern is a quiet metaphor for a good archive: it does not tell you where to go, it simply makes the next few steps easier to see. This object is built in real-time 3D — brass framing, coloured glass, a warm inner light, and a gentle response to movement.</p>
        <div className="lantern-actions">
          <span><RotateCw size={15} /> DRAG TO TURN</span><span><Move size={15} /> SCROLL TO SHIFT</span>
        </div>
        <div className="lantern-specs">
          <div><strong>08</strong><small>GLASS PANELS</small></div>
          <div><strong>01</strong><small>WARM LIGHT SOURCE</small></div>
          <div><strong>360°</strong><small>INTERACTIVE VIEW</small></div>
        </div>
      </div>

      <div className={`lantern-stage ${canvasReady ? 'has-webgl' : ''}`} data-lantern-stage data-reveal>
        <div className="lantern-canvas-wrap">
          <svg className={`lantern-fallback-art ${canvasReady ? 'is-hidden' : ''}`} viewBox="0 0 460 580" aria-hidden="true">
            <g fill="none" stroke="#d5b580" strokeWidth="3" opacity=".86">
              <path d="M230 35V100 M205 100Q230 82 255 100L300 155L285 205H175L160 155Z" />
              <path d="M175 205H285V395H175Z M160 215H300 M160 385H300" />
              <path d="M175 395L155 445L230 490L305 445L285 395" />
              <path d="M190 205V395 M270 205V395 M230 205V395" opacity=".72" />
              <path d="M205 490L230 520L255 490 M230 520V545" />
            </g>
            <path d="M230 250Q194 315 230 355Q266 315 230 250Z" fill="#e5a55f" opacity=".64" />
          </svg>
          {canvasVisible && (
            <LanternLoadBoundary fallback={null}>
              <Suspense fallback={null}>
                <LanternModel sectionRef={sectionRef} isMobile={isMobile} onReady={() => setCanvasReady(true)} />
              </Suspense>
            </LanternLoadBoundary>
          )}
        </div>
        <div className="lantern-stage-top"><span>OBJECT STUDY / 01</span><span><SparklesIcon size={12} /> HAND-FORMED LIGHT</span></div>
        <div className="lantern-stage-bottom"><span>BRASS / GLASS / GLOW</span><span>{canvasReady ? 'INTERACTIVE 3D MODEL' : 'LANTERN STUDY'}</span></div>
      </div>
    </section>
  );
}
