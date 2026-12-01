import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { usePortfolio } from '@/lib/siteContent';
import ProjectVisual from '@/components/ProjectVisual';
import VimeoProjectPlayer from '@/components/VimeoProjectPlayer';
import { parseVimeoUrl } from '@/lib/vimeo';

const previousVideoSlugs: Record<string, string> = {
  'deborah-workshop': 'biuty-app-effortless-hair-braiding',
  'rusam-home-service': 'biuty-app-on-demand-booking',
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const { content: projects, loading } = usePortfolio();
  const project = projects.find((p) => p.slug === slug);
  if (!project && loading) return <p className="admin-empty">Loading project…</p>;
  if (!project) {
    const replacement = slug ? previousVideoSlugs[slug] : undefined;
    if (replacement && projects.some((item) => item.slug === replacement)) {
      return <Navigate to={`/work/${replacement}`} replace />;
    }
    return <Navigate to="/work" replace />;
  }

  const hasVideo = Boolean(parseVimeoUrl(project.videoUrl));

  return (
    <div id="top">
      <section className="project-hero">
        <div className="project-hero-inner">
          <Link className="back-link" to="/work"><ArrowLeft size={16} /> All work</Link>
          <span className="kicker-line">{project.category}</span>
          <h1 className="h-display">{project.title}</h1>
          <p className="section-lead">{project.description}</p>
          <div className="work-tags" style={{ marginTop: 22 }}>
            <span>{project.built}</span>
          </div>
        </div>
      </section>

      {hasVideo ? <VimeoProjectPlayer key={project.slug + project.videoUrl} project={project} /> : <ProjectVisual project={project} detail />}
      <section className="project-body">
        <div>
          <div className="project-facts">
            {!hasVideo && <div className="project-fact">
              <span className="label">Client</span>
              <span className="value">{project.title}</span>
            </div>}
            <div className="project-fact">
              <span className="label">{hasVideo ? 'Project type' : 'Sector'}</span>
              <span className="value">{project.category}</span>
            </div>
            <div className="project-fact">
              <span className="label">{hasVideo ? 'Format' : 'What we built'}</span>
              <span className="value">{project.built}</span>
            </div>
          </div>
        </div>
        <div>
          {project.brief && <><h2>The brief</h2><p>{project.brief}</p></>}
          {project.scope && <><h2>{hasVideo ? 'What we did' : 'What we built'}</h2><p>{project.scope}</p></>}
          <Link className="btn btn-solid" to="/contact">
            {hasVideo ? 'Get a video project quote' : 'Get a website quote'}
            <span className="btn-icon"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
