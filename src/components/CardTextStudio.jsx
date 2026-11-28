import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'amaar-archive-card-text-v1';

// Positions follow the blank paper cards in the supplied artwork (1024 × 1536).
const cards = [
  { x: 12.3, y: 12.0, w: 16.5, h: 10.8 },
  { x: 35.0, y: 12.7, w: 14.1, h: 11.8 },
  { x: 52.8, y: 5.5, w: 15.0, h: 13.0 },
  { x: 73.4, y: 11.1, w: 20.4, h: 16.7 },
  { x: 8.7, y: 26.4, w: 14.0, h: 10.0 },
  { x: 55.2, y: 20.0, w: 15.6, h: 11.1 },
  { x: 80.0, y: 30.0, w: 15.6, h: 12.2 },
  { x: 55.2, y: 33.5, w: 21.9, h: 17.7 },
  { x: 81.0, y: 44.4, w: 14.7, h: 11.0 },
  { x: 53.5, y: 54.6, w: 20.5, h: 12.3 },
  { x: 77.1, y: 56.3, w: 15.5, h: 11.1 },
  { x: 30.8, y: 63.0, w: 16.5, h: 11.0 },
  { x: 11.5, y: 71.0, w: 16.5, h: 11.3 },
  { x: 49.3, y: 68.9, w: 17.6, h: 11.5 },
  { x: 69.1, y: 69.5, w: 17.9, h: 15.7 },
];

export default function CardTextStudio() {
  const [values, setValues] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(values)); } catch { /* storage may be unavailable */ }
  }, [values]);

  const updateCard = (index, value) => setValues((current) => ({ ...current, [index]: value }));
  const clearAll = () => setValues({});

  return (
    <section className="card-text-studio section-pad" id="card-text-studio">
      <div className="card-studio-heading" data-reveal>
        <div>
          <span className="micro-label">A PERSONAL CANVAS / 06</span>
          <h2>Your words,<br /><em>in their place.</em></h2>
          <p>Write directly on the pinned papers. Select any card and add your own words; your edits stay saved in this browser.</p>
        </div>
        <button className="card-studio-reset" type="button" onClick={clearAll}><RotateCcw size={14} /> Clear all text</button>
      </div>
      <div className="card-studio-frame">
        <img src="/assets/blank-card-collage.png" alt="A dark vintage wall covered with blank pinned parchment cards" />
        {cards.map((card, index) => (
          <textarea
            key={index}
            className={`card-studio-input ${index === 7 ? 'card-studio-featured' : ''}`}
            aria-label={`Text for paper card ${index + 1}`}
            placeholder="Add your text…"
            value={values[index] || ''}
            onChange={(event) => updateCard(index, event.target.value)}
            maxLength={220}
            spellCheck="false"
            style={{ left: `${card.x}%`, top: `${card.y}%`, width: `${card.w}%`, height: `${card.h}%` }}
          />
        ))}
      </div>
      <div className="card-studio-foot"><span>15 PAPER CARDS · EDITABLE TEXT</span><span>YOUR WORDS ARE SAVED IN THIS BROWSER</span></div>
    </section>
  );
}
