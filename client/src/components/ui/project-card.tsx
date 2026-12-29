import { ReactNode } from 'react';

interface ProjectCardProps {
  title: string;
  year: string;
  description: string;
  technologies: string[];
  icon: ReactNode;
}

const ProjectCard = ({ title, year, description, technologies, icon }: ProjectCardProps) => (
  <article className="portfolio-project-card">
    <div className="portfolio-project-top"><div className="portfolio-domain-icon portfolio-project-icon">{icon}</div><span className="portfolio-time-pill">{year}</span></div>
    <h3>{title}</h3>
    <p>{description}</p>
    <div className="portfolio-tag-list">{technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
  </article>
);
export default ProjectCard;
