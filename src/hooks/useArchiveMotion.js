import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useArchiveMotion() {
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

        // Route-specific page covers keep the same slow, layered movement as Home.
        scrollToWithHold('.page-intro-image', {
          yPercent: 10, scale: 1.1, ease: 'none',
          scrollTrigger: { trigger: '.page-intro', start: 'top top', end: 'bottom top', scrub: 1 },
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
}
