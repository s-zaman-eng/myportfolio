import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navigation = [
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'about' },
  { label: 'Recognition', id: 'recognition' },
  { label: 'Projects', id: 'projects' },
  { label: 'Research', id: 'publications' },
  { label: 'Education', id: 'education' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <header className="portfolio-header">
      <nav className="portfolio-shell portfolio-nav" aria-label="Main navigation">
        <a href="#top" className="portfolio-brand" onClick={close} aria-label="Sums Uz Zaman home">
          <span className="portfolio-mark">SZ</span><span>Sums Uz Zaman</span>
        </a>
        <div className="portfolio-desktop-nav">
          {navigation.map(item => <a key={item.id} href={'#' + item.id}>{item.label}</a>)}
          <a className="portfolio-nav-cta" href="#contact">Contact <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <button type="button" className="portfolio-menu-toggle" onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen} aria-controls="mobile-navigation">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {isOpen && <div id="mobile-navigation" className="portfolio-mobile-nav portfolio-shell">
        {[...navigation, {label: 'Contact', id: 'contact'}].map(item =>
          <a key={item.id} href={'#' + item.id} onClick={close}>{item.label}</a>
        )}
      </div>}
    </header>
  );
}
