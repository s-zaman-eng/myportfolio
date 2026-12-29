import { ArrowRight, ArrowUpRight, ShieldCheck, MapPin } from 'lucide-react';
import { researchMetrics } from '@/data/research-data';

export default function HeroSection() {
  const { allTime } = researchMetrics;
  return (
    <section id="top" className="portfolio-hero">
      <div className="portfolio-shell portfolio-hero-grid">
        <div className="portfolio-hero-copy">
          <p className="portfolio-eyebrow portfolio-hero-eyebrow"><span className="portfolio-status-dot" /> CYBERSECURITY · INFRASTRUCTURE · RESEARCH</p>
          <h1>Sums <span>Uz Zaman</span></h1>
          <p className="portfolio-hero-heading">Securing real-world systems.<br/>Advancing applied security research.</p>
          <p className="portfolio-hero-description">Cybersecurity professional and systems administrator with a master's degree in cybersecurity, an electrical engineering foundation, and hands-on experience protecting production networks and infrastructure.</p>
          <div className="portfolio-hero-actions">
            <a className="portfolio-button portfolio-button-gold" href="#experience">Explore my experience <ArrowRight size={19} aria-hidden="true"/></a>
            <a className="portfolio-button portfolio-button-outline" href="#publications">View research <ArrowUpRight size={18} aria-hidden="true"/></a>
          </div>
          <p className="portfolio-location"><MapPin size={16} aria-hidden="true"/> Queens, New York · Open to cybersecurity opportunities and research collaboration</p>
        </div>
        <aside className="portfolio-hero-panel" aria-label="Career highlights">
          <div className="portfolio-panel-top">
            <span className="portfolio-panel-kicker">CAREER HIGHLIGHTS</span>
            <ShieldCheck size={30} aria-hidden="true"/>
          </div>
          <a href="#recognition" className="portfolio-recognition-highlight">
            <span className="portfolio-card-eyebrow">CITY OF NEW YORK · 2026</span>
            <strong>Publicly acknowledged security researcher</strong>
            <span>Responsible vulnerability disclosure <ArrowUpRight size={15} aria-hidden="true"/></span>
          </a>
          <div className="portfolio-proof-grid">
            <div><strong>{allTime.citations}</strong><span>Verified citations</span></div>
            <div><strong>{allTime.hIndex}</strong><span>h-index</span></div>
            <div><strong>3</strong><span>CompTIA certifications</span></div>
            <div><strong>FE</strong><span>NCEES examination passed</span></div>
          </div>
          <div className="portfolio-panel-bottom">M.S. Cybersecurity · CCNY <span> / </span> B.Sc. EEE · BUET</div>
        </aside>
      </div>
    </section>
  );
}
