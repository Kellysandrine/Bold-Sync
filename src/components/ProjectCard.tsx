import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from '@/components/ProjectVisual';
import type { PortfolioProject } from '@/lib/siteContent';

export default function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <Link className="work-item portfolio-card" to={`/work/${project.slug}`}>
      <ProjectVisual project={project} />
      <div className="work-meta">
        {project.group && <div className="work-tags"><span>{project.group}</span></div>}
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <span className="portfolio-view">{project.videoUrl ? 'Watch video' : 'View project'} <ArrowUpRight size={15} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}
