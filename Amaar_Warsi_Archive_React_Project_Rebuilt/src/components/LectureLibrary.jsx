import { useMemo, useState } from 'react';
import { ArrowUpRight, Play, Volume2, VolumeX } from 'lucide-react';
import { lectureCollections } from '../data/content';

function LectureTile({ lecture }) {
  const [muted, setMuted] = useState(true);
  const hasVideo = Boolean(lecture.videoSrc);
  const hasPoster = Boolean(lecture.poster);
  const linked = Boolean(lecture.watchUrl);

  return (
    <article className="lecture-tile">
      <div className="lecture-thumb">
        {hasVideo ? <video src={lecture.videoSrc} poster={lecture.poster || undefined} autoPlay loop muted={muted} playsInline preload="metadata" /> : hasPoster ? <img src={lecture.poster} alt="" loading="lazy" /> : <div className="lecture-cover-placeholder"><span>۞</span><small>LECTURE</small></div>}
        <div className="lecture-thumb-overlay"><span><Play size={15} fill="currentColor" /></span></div>
        {linked && <a className="lecture-link-area" href={lecture.watchUrl} target="_blank" rel="noreferrer" aria-label={`Watch ${lecture.title}`} />}
        {hasVideo && <button type="button" className="lecture-sound" aria-label={muted ? 'Unmute lecture preview' : 'Mute lecture preview'} onClick={() => setMuted(!muted)}>{muted ? <VolumeX size={14} /> : <Volume2 size={14} />}</button>}
      </div>
      <div className="lecture-details">
        <div className="lecture-meta"><span>{lecture.category || 'LECTURE'}</span><span>{lecture.date || ''}</span></div>
        <h4>{lecture.title}</h4>
        {lecture.subtitle && <p>{lecture.subtitle}</p>}
        {linked ? <a className="lecture-open" href={lecture.watchUrl} target="_blank" rel="noreferrer">Watch lecture <ArrowUpRight size={14} /></a> : <span className="lecture-open">ADD WATCH URL <ArrowUpRight size={14} /></span>}
      </div>
    </article>
  );
}

export default function LectureLibrary() {
  const availableCollections = useMemo(() => lectureCollections, []);
  const [activeCollection, setActiveCollection] = useState(availableCollections[0]?.id || '');
  const selected = availableCollections.find((item) => item.id === activeCollection) || availableCollections[0];
  const lectures = selected?.lectures || [];

  if (!availableCollections.length) {
    return <div className="lecture-empty-state"><span className="empty-ornament">۞</span><h3>Your lecture library starts here.</h3><p>Add collections and video links in <code>src/data/content.js</code>.</p></div>;
  }

  return (
    <div className="library-layout">
      <div className="collection-list" role="tablist" aria-label="Lecture collections">
        {availableCollections.map((collection, index) => (
          <button key={collection.id} role="tab" aria-selected={activeCollection === collection.id} className={activeCollection === collection.id ? 'collection-tab active' : 'collection-tab'} onClick={() => setActiveCollection(collection.id)}>
            <span className="collection-number">0{index + 1}</span><span>{collection.title}</span><span className="collection-arrow">↗</span>
          </button>
        ))}
      </div>
      <div className="collection-content" role="tabpanel">
        <div className="collection-intro">
          <div><span className="micro-label">{selected?.count || 'LECTURE COLLECTION'}</span><h3>{selected?.title}</h3><p>{selected?.description}</p></div>
          <div className="collection-seal" aria-hidden="true">۞</div>
        </div>
        {lectures.length ? (
          <div className="lecture-grid">{lectures.map((lecture) => <LectureTile key={lecture.id} lecture={lecture} />)}</div>
        ) : (
          <div className="lecture-empty-state compact"><span className="empty-ornament">✳</span><h3>This collection is ready for its first lecture.</h3><p>Add a lecture object to this collection in <code>src/data/content.js</code>.</p></div>
        )}
      </div>
    </div>
  );
}
