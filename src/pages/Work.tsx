import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '@/lib/siteContent';
import ProjectVisual from '@/components/ProjectVisual';

export default function Work() {
  const { content: selectedWork } = usePortfolio();
  return (
    <div id="top">
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker-line">Selected work</span>
          <h1 className="h-display">Websites built for<br />real <span className="serif-em">businesses.</span></h1>
          <p className="section-lead">A selection of websites designed and built by BoldSync for companies in Rwanda. Each page explains the brief and what we built.</p>
        </div>
      </section>

      <section className="work-section" style={{ paddingTop: 20 }}>
        <div className="work-page-grid">
          {selectedWork.map((project) => (
            <Link className={`work-item ${project.image || project.mobileImage ? "" : "work-item-text"}`} to={`/work/${project.slug}`} key={project.slug}>
              <ProjectVisual project={project} />
              <div className="work-meta">
                <h3>{project.title}</h3>
                <div className="work-tags">
                  <span>{project.category}</span>
                </div>
                <p>{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="work-more">
          <Link className="btn btn-solid" to="/contact">
            Get a website quote
            <span className="btn-icon"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
