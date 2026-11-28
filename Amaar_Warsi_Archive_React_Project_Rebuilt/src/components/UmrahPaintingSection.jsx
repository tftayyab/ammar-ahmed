import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const layers = [
  {
    number: '04',
    label: 'Crimson ground',
    className: 'painting-layer-base',
    src: '/assets/umrah-painting/04_blank_crimson_background.png',
  },
  {
    number: '02',
    label: 'The mountain',
    className: 'painting-layer-cliff',
    src: '/assets/umrah-painting/02_cliff.png',
  },
  {
    number: '03',
    label: 'The pilgrim',
    className: 'painting-layer-pilgrim',
    src: '/assets/umrah-painting/03_pilgrim.png',
  },
  {
    number: '01',
    label: 'The Talbiyah',
    className: 'painting-layer-calligraphy',
    src: '/assets/umrah-painting/01_arabic_calligraphy.png',
  },
];

export default function UmrahPaintingSection() {
  const sectionRef = useRef(null);
  const [isPainting, setIsPainting] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setIsPainting(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsPainting(true);
        observer.disconnect();
      }
    }, { threshold: 0.24, rootMargin: '0px 0px -7% 0px' });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="umrah-painting-section" id="talbiyah-painting" ref={sectionRef}>
      <div className="painting-atmosphere" aria-hidden="true" />
      <div className="painting-copy" data-reveal>
        <span className="painting-kicker"><i /> A STUDY IN THE TALBIYAH</span>
        <h2>Four layers.<br />One living <em>moment.</em></h2>
        <p className="painting-intro">
          The scene takes shape from the crimson ground upwards — the mountain,
          the pilgrim, and finally the words of remembrance above him.
        </p>

        <ol className="painting-layer-order" aria-label="Artwork layers, from background to foreground">
          {layers.map((layer) => (
            <li key={layer.number}>
              <span className="painting-layer-number">{layer.number}</span>
              <span>{layer.label}</span>
            </li>
          ))}
        </ol>

        <a className="painting-text-link" href="#ornament">
          Continue through the archive <ArrowUpRight size={15} />
        </a>
      </div>

      <div className={`painting-artwork ${isPainting ? 'is-painting' : ''}`} role="img" aria-label="A layered crimson painting of a pilgrim standing on a red mountain beneath Arabic Talbiyah calligraphy">
        <div className="painting-image-stack" aria-hidden="true">
          {layers.map((layer) => (
            <img
              key={layer.number}
              className={`painting-layer ${layer.className}`}
              src={layer.src}
              alt=""
              draggable="false"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>

        <svg className="painting-brushwork" viewBox="0 0 736 1022" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <filter id="umrah-paint-roughen" x="-8%" y="-30%" width="116%" height="160%">
              <feTurbulence type="fractalNoise" baseFrequency="0.045 0.16" numOctaves="2" seed="8" result="paint-noise" />
              <feDisplacementMap in="SourceGraphic" in2="paint-noise" scale="3.6" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g className="painting-brush-group" filter="url(#umrah-paint-roughen)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              className="painting-brush-shadow"
              pathLength="1000"
              d="M 4 929 C 42 894 73 879 96 868 C 125 850 145 837 160 824 C 187 803 208 782 224 773 C 248 757 269 750 288 746 C 316 739 331 718 352 714 C 374 712 390 719 416 726 C 443 733 459 748 480 757 C 507 769 527 795 544 803 C 567 815 589 831 608 841 C 635 857 656 879 672 897 C 691 915 713 927 732 936"
            />
            <path
              className="painting-brush-core"
              pathLength="1000"
              d="M 4 929 C 42 894 73 879 96 868 C 125 850 145 837 160 824 C 187 803 208 782 224 773 C 248 757 269 750 288 746 C 316 739 331 718 352 714 C 374 712 390 719 416 726 C 443 733 459 748 480 757 C 507 769 527 795 544 803 C 567 815 589 831 608 841 C 635 857 656 879 672 897 C 691 915 713 927 732 936"
            />
            <path
              className="painting-brush-bristles"
              pathLength="1000"
              d="M 30 916 C 111 858 151 833 221 779 M 251 759 C 296 744 328 716 358 718 M 394 727 C 435 737 464 765 493 774 M 520 791 C 581 834 621 852 694 909"
            />
          </g>
          <g className="painting-brush-flecks" fill="#ed7a62">
            <path d="M 112 858 l 21 -14 -12 22Z" />
            <path d="M 272 740 l 17 -8 -9 15Z" />
            <path d="M 462 744 l 20 8 -15 2Z" />
            <path d="M 620 848 l 17 8 -12 3Z" />
          </g>
        </svg>

        <div className="painting-artwork-caption" aria-hidden="true">
          <span>THE TALBIYAH</span>
          <span>04 / 02 / 03 / 01</span>
        </div>
      </div>
    </section>
  );
}
