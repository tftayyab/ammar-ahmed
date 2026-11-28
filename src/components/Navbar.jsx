import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/content';

const links = [
  { label: 'The idea', href: '#story' },
  { label: 'Reels', href: '#reels' },
  { label: 'Lectures', href: '#lectures' },
  { label: 'Calligraphy', href: '#calligraphy' },
  { label: 'The painting', href: '#talbiyah-painting' },
  { label: 'Ornament', href: '#ornament' },
  { label: 'The light', href: '#lantern' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const profileUrl = siteConfig.instagramUrl;

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <header className={`site-header ${open ? 'menu-is-open' : ''}`}>
      <a className="brand" href="#top" aria-label="Back to top" onClick={close}>
        <span className="brand-mark" aria-hidden="true">۞</span>
        <span className="brand-name">THE AMAAR ARCHIVE</span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        {links.map((item, index) => (
          <a key={item.href} href={item.href}>
            <span className="nav-index">{String(index + 1).padStart(2, '0')}</span>{item.label}
          </a>
        ))}
        <a className="nav-social" href={profileUrl || '#reels'} target={profileUrl ? '_blank' : undefined} rel="noreferrer">
          {profileUrl ? 'Instagram' : 'Explore reels'} <ArrowUpRight size={14} />
        </a>
      </nav>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav id="mobile-menu" className="mobile-menu-panel" aria-label="Mobile navigation" aria-hidden={!open}>
          <div className="mobile-menu-heading">
            <span>THE AMAAR ARCHIVE</span>
            <span>EXPLORE THE COLLECTION</span>
          </div>
          <div className="mobile-menu-links">
            {links.map((item, index) => (
              <a key={item.href} href={item.href} onClick={close} tabIndex={open ? 0 : -1}>
                <span className="mobile-menu-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="mobile-menu-label">{item.label}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="mobile-menu-footer">
            <span>STORIES · STUDY · REFLECTION</span>
            <a href={profileUrl || '#reels'} target={profileUrl ? '_blank' : undefined} rel="noreferrer" onClick={close} tabIndex={open ? 0 : -1}>
              {profileUrl ? 'Follow on Instagram' : 'Explore the reels'} <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
