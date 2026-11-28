import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/content';

const links = [
  { label: 'The idea', href: '#story' },
  { label: 'Reels', href: '#reels' },
  { label: 'Lectures', href: '#lectures' },
  { label: 'Visual archive', href: '#visual-archive' },
  { label: 'Ornament', href: '#ornament' },
  { label: 'The light', href: '#lantern' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const profileUrl = siteConfig.instagramUrl;

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Back to top" onClick={close}>
        <span className="brand-mark" aria-hidden="true">۞</span>
        <span className="brand-name">THE AMAAR ARCHIVE</span>
      </a>
      <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map((item, index) => (
          <a key={item.href} href={item.href} onClick={close}>
            <span className="nav-index">0{index + 1}</span>{item.label}
          </a>
        ))}
        <a className="nav-social" href={profileUrl || '#reels'} target={profileUrl ? '_blank' : undefined} rel="noreferrer" onClick={close}>
          {profileUrl ? 'Instagram' : 'Explore reels'} <ArrowUpRight size={14} />
        </a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}
