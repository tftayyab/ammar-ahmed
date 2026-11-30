import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { lectureCollections, reelCategories, reels } from '../data/content';

function ReelCard({ reel, index }) {
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (!('IntersectionObserver' in window)) {
      video.play().catch(() => {});
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { rootMargin: '120px', threshold: 0.15 });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, []);
  const hasVideo = Boolean(reel.videoSrc);
  const hasPoster = Boolean(reel.poster);
  const isLinked = Boolean(reel.instagramUrl);

  return (
    <article className={`reel-card reel-card-${index % 4} ${isLinked ? 'is-linked' : ''}`}>
      <div className="reel-media">
        {hasVideo ? (
          <video ref={videoRef} src={reel.videoSrc} poster={reel.poster || undefined} muted={muted} loop playsInline preload="none" />
        ) : hasPoster ? (
          <img src={reel.poster} alt="" loading="lazy" />
        ) : (
          <div className="reel-art-placeholder" aria-hidden="true"><span className="reel-art-orbit" /><span className="reel-art-glyph">۞</span><span className="reel-art-word">A MOMENT<br />TO RETURN TO</span></div>
        )}
        <div className="reel-shade" />
        {isLinked && <a className="reel-click-area" href={reel.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Open ${reel.title} on Instagram`} />}
        <span className="reel-number">{String(index + 1).padStart(2, '0')}</span>
        {hasVideo && (
          <button className="reel-sound" type="button" aria-label={muted ? 'Unmute video preview' : 'Mute video preview'} onClick={() => setMuted(!muted)}>
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        )}
        <span className="reel-category">{reel.category}</span>
      </div>
      <div className="reel-caption">
        <div>
          <span className="micro-label">{reel.duration || 'SHORT VIDEO'}</span>
          <h3>{reel.title}</h3>
        </div>
        {isLinked ? <a href={reel.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Open ${reel.title} on Instagram`}><ArrowUpRight size={18} /></a> : <span className="add-link">ADD INSTAGRAM URL</span>}
      </div>
    </article>
  );
}

function EmptyReelRail() {
  return (
    <div className="reel-empty-rail">
      {[0, 1, 2, 3].map((item) => (
        <div className={`reel-empty-card reel-empty-card-${item}`} key={item}>
          <div className="reel-empty-art"><span>۞</span><i /><b /></div>
          <div className="reel-empty-copy"><span>REEL SLOT / 0{item + 1}</span><strong>Your next short story</strong><small>Add its Instagram link in the content file</small></div>
        </div>
      ))}
    </div>
  );
}

export default function ReelSlider() {
  const [activeCategory, setActiveCategory] = useState('All');
  const rail = useRef(null);
  // Explicit reel entries take priority. For convenience, collection-level
  // Instagram links also appear in the Reels shelf when reels[] is still empty.
  const visibleReels = useMemo(() => {
    if (reels.length) return reels;

    const linkedCollections = lectureCollections
      .filter((collection) => Boolean(collection.instagramUrl))
      .map((collection) => {
        const collectionName = `${collection.id || ''} ${collection.title || ''}`.toLowerCase();
        const category = collection.reelCategory || (
          collectionName.includes('history') ? 'History' :
          collectionName.includes('reflection') ? 'Reflections' :
          collectionName.includes('ahlul') ? 'Ahlul Bayt' : 'Talks'
        );
        const candidateVideo = collection.videoSrc || '';
        const videoSrc = /your-file\.(mp4|webm)$/i.test(candidateVideo) ? '' : candidateVideo;
        return {
          id: `${collection.id}-linked-reel`,
          title: collection.reelTitle || collection.title || 'Untitled reel',
          category,
          duration: collection.duration || 'SHORT VIDEO',
          poster: collection.poster || '',
          videoSrc,
          instagramUrl: collection.instagramUrl,
        };
      });

    // The same Instagram URL was copied into multiple collection entries in
    // the supplied config. Show one card for each unique post, not duplicates.
    return linkedCollections.filter((reel, index, list) =>
      list.findIndex((item) => item.instagramUrl === reel.instagramUrl) === index,
    );
  }, []);
  const filteredReels = useMemo(
    () => activeCategory === 'All' ? visibleReels : visibleReels.filter((reel) => reel.category === activeCategory),
    [activeCategory, visibleReels],
  );
  const move = (direction) => {
    if (!rail.current) return;
    rail.current.scrollBy({ left: direction * Math.min(rail.current.clientWidth * 0.78, 560), behavior: 'smooth' });
  };

  return (
    <div className="reel-experience">
      <div className="reel-toolbar">
        <div className="filter-pills" role="group" aria-label="Filter reels by topic">
          {reelCategories.map((category) => (
            <button key={category} className={activeCategory === category ? 'filter-pill active' : 'filter-pill'} onClick={() => setActiveCategory(category)}>{category}</button>
          ))}
        </div>
        <div className="rail-controls">
          <button aria-label="Scroll reels left" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
          <button aria-label="Scroll reels right" onClick={() => move(1)}><ArrowRight size={17} /></button>
        </div>
      </div>
      {filteredReels.length ? (
        <div className="reel-rail" ref={rail} key={activeCategory}>
          {filteredReels.map((reel, index) => <ReelCard key={reel.id} reel={reel} index={index} />)}
        </div>
      ) : visibleReels.length ? (
        <div className="reel-no-results">No reels in this topic yet.</div>
      ) : (
        <EmptyReelRail />
      )}
      <div className="reel-footnote"><span className="footline" /> DRAG / SWIPE TO EXPLORE <span className="footline" /></div>
    </div>
  );
}
