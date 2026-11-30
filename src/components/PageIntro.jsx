import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function PageIntro({ number, eyebrow, title, emphasis, description, image, imageAlt = '', dark = false, action, actionHref = '#page-content' }) {
  return (
    <section className={`page-intro ${dark ? 'page-intro-dark' : ''} ${image ? 'has-image' : ''}`} id="top">
      {image && <div className="page-intro-image" style={{ backgroundImage: `url("${image}")` }} aria-hidden="true" />}
      <div className="page-intro-overlay" aria-hidden="true" />
      <div className="page-intro-meta"><span>{number} / {eyebrow}</span><span>THE AMAAR ARCHIVE</span></div>
      <div className="page-intro-copy" data-reveal>
        <span className="micro-label">A DIGITAL COLLECTION · {eyebrow}</span>
        <h1>{title}<br /><em>{emphasis}</em></h1>
        <p>{description}</p>
        <div className="page-intro-actions">
          {action && <a className="page-intro-action" href={actionHref}>{action} <ArrowUpRight size={15} /></a>}
          <a className="page-intro-down" href="#page-content" aria-label="Scroll to page content"><ArrowDown size={16} /></a>
        </div>
      </div>
      <span className="page-intro-index" aria-hidden="true">{number.padStart(2, '0')}</span>
      {imageAlt && <span className="page-intro-image-caption">{imageAlt}</span>}
    </section>
  );
}
