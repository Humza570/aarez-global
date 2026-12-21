'use client';
import { useState } from 'react';

const links = ['About us', 'Services', 'Destinations', 'Resources', 'Contact'];
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="shell nav-inner">
    <a className="brand" href="/" aria-label="Aarez Global home"><span className="brand-mark">A<span>↗</span></span><span><strong>AAREZ</strong><small>G L O B A L</small></span></a>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation"><a className="current" href="/" aria-current="page">Home</a>{links.map(link => <span key={link} aria-disabled="true">{link}</span>)}</nav>
    <a className="button nav-cta" href="#consultation">Book a consultation <span>↗</span></a>
  </div></header>;
}
