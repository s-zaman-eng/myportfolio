import { Shield, Binary, Server, Cloud, Code, Cpu, FileCheck, Network } from 'lucide-react';

const domains = [
  { title: 'Security Operations & Detection', Icon: Shield, summary: 'Threat analysis, incident handling, vulnerability assessment and detection engineering.', skills: ['Suricata', 'Splunk', 'Nessus', 'Wireshark', 'Burp Suite', 'Metasploit', 'IDS/IPS'] },
  { title: 'Reverse Engineering & Forensics', Icon: Binary, summary: 'Static and dynamic malware analysis, memory forensics, binary triage and artifact extraction.', skills: ['Ghidra', 'IDA', 'WinDbg', 'Time Travel Debugging', 'Assembly', 'IoC development'] },
  { title: 'Network Security & Infrastructure', Icon: Network, summary: 'Production infrastructure security, traffic analysis, segmentation and secure connectivity.', skills: ['Cisco', 'Fortinet', 'TCP/IP', 'VLANs', 'VPNs', 'Firewalls', 'Routing & Switching'] },
  { title: 'Systems Administration', Icon: Server, summary: 'Secure and reliable Windows/Linux environments, identity services and virtualization.', skills: ['Windows Server', 'Linux', 'Active Directory', 'Group Policy', 'DNS', 'DHCP', 'VMware', 'Hyper-V'] },
  { title: 'Cloud Security & Identity', Icon: Cloud, summary: 'Cloud security fundamentals, access control, configuration review and identity protection.', skills: ['AWS', 'Azure', 'GCP', 'Microsoft Entra ID', 'MFA', 'RBAC', 'Okta'] },
  { title: 'Programming & Automation', Icon: Code, summary: 'Security automation, rule development and applied software engineering.', skills: ['Python', 'Bash', 'PowerShell', 'JavaScript', 'Git', 'GitHub', 'Regex'] },
  { title: 'Applied AI & Embedded Systems', Icon: Cpu, summary: 'Academic and project-based research in intelligent intrusion detection, connected systems and embedded computing.', skills: ['TensorFlow', 'OpenCV', 'Machine Learning', 'IoT', 'BLE', 'Embedded firmware', 'Solidity'] },
  { title: 'Security Frameworks & Communication', Icon: FileCheck, summary: 'Risk-aware engineering, security hardening, compliance awareness and clear technical reporting.', skills: ['NIST', 'MITRE ATT&CK', 'HIPAA/GDPR awareness', 'Responsible disclosure', 'Technical writing'] },
];

export default function AboutSection() {
  return (
    <section id="about" className="portfolio-section portfolio-section-tinted">
      <div className="portfolio-shell">
        <div className="portfolio-section-intro">
          <p className="portfolio-eyebrow">02 / TECHNICAL EXPERTISE</p>
          <h2>From infrastructure to investigation.</h2>
          <p>A multidisciplinary background spanning operational security, systems engineering and technical research. My focus is on improving the resilience of real systems, informed by applied cybersecurity research and an electrical engineering foundation.</p>
        </div>
        <div className="portfolio-skill-grid">
          {domains.map(({title, Icon, summary, skills}) => (
            <article key={title} className="portfolio-skill-card">
              <div className="portfolio-domain-icon"><Icon size={24} strokeWidth={1.8} aria-hidden="true"/></div>
              <h3>{title}</h3><p>{summary}</p>
              <div className="portfolio-tag-list">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="portfolio-language-line"><span>LANGUAGES</span> English · Bengali · Japanese (intermediate)</div>
      </div>
    </section>
  );
}
