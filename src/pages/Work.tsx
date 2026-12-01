import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '@/lib/siteContent';
import { portfolioGroups, type PortfolioGroup } from '@/lib/portfolioGroups';
import ProjectVisual from '@/components/ProjectVisual';

const filters = ['All projects', ...portfolioGroups] as const;

export default function Work() {
  const { content: selectedWork, loading } = usePortfolio();
  const [filter, setFilter] = useState<PortfolioGroup | 'All projects'>('All projects');
  const projects = filter === 'All projects' ? selectedWork : selectedWork.filter((project) => project.group === filter);

  return (
    <div id="top">
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker-line">Selected work</span>
          <h1 className="h-display">Work that brings<br />brands <span className="serif-em">to life.</span></h1>
          <p className="section-lead">Explore the websites, identities and visual work we create for businesses in Rwanda.</p>
        </div>
      </section>

      <section className="work-section work-portfolio" aria-label="Project portfolio">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map((name) => (
            <button type="button" key={name} aria-pressed={name === filter} aria-controls="portfolio-results" onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
        <p className="sr-only" role="status">{loading ? 'Loading projects' : `${projects.length} ${projects.length === 1 ? 'project' : 'projects'} shown`}</p>
        <div id="portfolio-results">
          {projects.length ? (
            <div className="work-page-grid">
              {projects.map((project) => (
                <Link className="work-item portfolio-card" to={`/work/${project.slug}`} key={project.slug}>
                  <ProjectVisual project={project} />
                  <div className="work-meta">
                    {project.group && <div className="work-tags"><span>{project.group}</span></div>}
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className="portfolio-view">{project.videoUrl ? 'Watch video' : 'View project'} <ArrowUpRight size={15} aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>
          ) : <p className="portfolio-empty">{loading ? 'Loading projects…' : 'No projects are published in this category yet.'}</p>}
        </div>
        <div className="work-more">
          <Link className="btn btn-solid" to="/contact">
            Get a project quote
            <span className="btn-icon"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
