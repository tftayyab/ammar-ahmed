import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/content';

const links = [
  { label: 'Home', href: '/', path: '/' },
  { label: 'Lecture', href: '/lecture', path: '/lecture' },
  { label: 'About', href: '/about', path: '/about' },
  { label: 'Work', href: '/work', path: '/work' },
  { label: 'Extra', href: '/extra', path: '/extra' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const profileUrl = siteConfig.instagramUrl;
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="The Amaar Archive home" onClick={close}>
        <span className="brand-mark" aria-hidden="true">۞</span>
        <span className="brand-name">THE AMAAR ARCHIVE</span>
      </a>
      <nav id="primary-navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map((item, index) => {
          const active = currentPath === item.path;
          return (
            <a key={item.path} href={item.href} onClick={close} aria-current={active ? 'page' : undefined} className={active ? 'is-active' : ''}>
              <span className="nav-index">0{index + 1}</span>{item.label}
            </a>
          );
        })}
        <a className="nav-social" href={profileUrl || '/#reels'} target={profileUrl ? '_blank' : undefined} rel="noreferrer" onClick={close}>
          {profileUrl ? 'Instagram' : 'Short videos'} <ArrowUpRight size={14} />
        </a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}
