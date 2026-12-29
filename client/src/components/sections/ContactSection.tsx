import { ArrowUpRight, Mail, Phone, MapPin, Linkedin, BookOpen, Github } from 'lucide-react';
import { researchMetrics } from '@/data/research-data';

export default function ContactSection() {
  return (
    <section id="contact" className="portfolio-contact portfolio-section">
      <div className="portfolio-shell portfolio-contact-grid">
        <div>
          <p className="portfolio-eyebrow portfolio-hero-eyebrow">07 / CONTACT</p>
          <h2>Let's work together.</h2>
          <p>Open to cybersecurity, network security and infrastructure roles, as well as applied research and responsible security collaboration.</p>
          <a className="portfolio-button portfolio-button-gold" href="mailto:s.u.zaman@ieee.org">Email me <ArrowUpRight size={18} aria-hidden="true"/></a>
        </div>
        <div className="portfolio-contact-panel">
          <a href="mailto:s.u.zaman@ieee.org"><Mail aria-hidden="true" size={20}/><span><small>Email</small>s.u.zaman@ieee.org</span></a>
          <a href="tel:+19789428150"><Phone aria-hidden="true" size={20}/><span><small>Phone</small>978-942-8150</span></a>
          <div className="portfolio-contact-location"><MapPin aria-hidden="true" size={20}/><span><small>Based in</small>Queens, New York</span></div>
          <div className="portfolio-socials">
            <a href="https://linkedin.com/in/suzaman" target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden="true"/> LinkedIn</a>
            <a href="https://github.com/s-zaman-eng" target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true"/> GitHub</a>
            <a href={researchMetrics.profileUrl} target="_blank" rel="noopener noreferrer"><BookOpen size={18} aria-hidden="true"/> Scholar</a>
          </div>
        </div>
      </div>
    </section>
  );
}
