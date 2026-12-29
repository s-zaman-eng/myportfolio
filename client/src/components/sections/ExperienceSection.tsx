import { Briefcase, Shield, Terminal, GraduationCap } from 'lucide-react';

const responsibilities = [
  'Maintain production network and server infrastructure across routers, switches, Cisco firewalls, VPN endpoints, and Windows/Linux platforms.',
  'Administer Active Directory, DNS and DHCP, applying security controls and operational improvements to strengthen service reliability.',
  'Conduct vulnerability assessments with Nessus and coordinate remediation, security patching and NIST-aligned hardening.',
  'Tune IDS/IPS configurations and develop Suricata and regex-based detection logic for phishing, suspicious traffic and emerging threats.',
  'Investigate infrastructure and security incidents, contribute to forensic analysis and recovery, and support business continuity.',
];

const affiliations = [
  ['Assistant General Secretary', 'BUET Robotics Society · 2016'],
  ['Treasurer', 'IEEE BUET Student Branch · 2016–2017'],
  ['Organizing Secretary', 'BUET Robotics Society · 2017'],
  ['Student Activity Coordinator', 'IEEE Robotics & Automation Society, Bangladesh · 2018–2019'],
  ['Paper Reviewer', 'ICDCS 2019 · PerCom 2020'],
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="portfolio-section portfolio-section-white">
      <div className="portfolio-shell">
        <div className="portfolio-section-intro">
          <p className="portfolio-eyebrow">01 / PROFESSIONAL EXPERIENCE</p>
          <h2>Production-minded security.</h2>
          <p>Hands-on experience maintaining secure networks, supporting incident response and improving detection and reliability in operational environments.</p>
        </div>
        <article className="portfolio-experience-card">
          <div className="portfolio-experience-head">
            <div className="portfolio-domain-icon"><Briefcase size={25} aria-hidden="true"/></div>
            <div><h3>Network & Server Maintenance Specialist</h3><p>AK Consulting Services Inc. · New York, NY</p></div>
            <span className="portfolio-time-pill">2024 – Present</span>
          </div>
          <div className="portfolio-impact-grid">
            <div><strong>30%</strong><span>Reduction in average downtime contributed to</span></div>
            <div><strong>25%</strong><span>Reduction in detection false positives contributed to</span></div>
          </div>
          <ul className="portfolio-bullets">{responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
        </article>
        <div className="portfolio-training-card">
          <div className="portfolio-domain-icon"><Terminal size={25} aria-hidden="true"/></div>
          <div><p className="portfolio-card-eyebrow">ADVANCED SECURITY TRAINING · 2025</p>
          <h3>DEF CON 33</h3>
          <p>Hands-on workshops in Ghidra automation, binary reverse engineering, WinDbg Time Travel Debugging and defensive detection resilience.</p>
          <div className="portfolio-tag-list"><span>Reverse engineering</span><span>Malware triage</span><span>Runtime debugging</span><span>Detection engineering</span></div></div>
        </div>
        <details className="portfolio-details">
          <summary><Shield size={18} aria-hidden="true"/> Earlier IT support & cybersecurity experience</summary>
          <p>Tier 1/2 technical support, incident ticketing, endpoint security and virtualization support, plus Bash and PowerShell administration.</p>
        </details>
        <details className="portfolio-details">
          <summary><GraduationCap size={18} aria-hidden="true"/> Professional affiliations & leadership</summary>
          <ul className="portfolio-affiliations">{affiliations.map(([role, org]) => <li key={role}><strong>{role}</strong><span>{org}</span></li>)}</ul>
        </details>
      </div>
    </section>
  );
}
