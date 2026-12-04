import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { usePortfolio } from '@/lib/siteContent';
import ProjectCard from '@/components/ProjectCard';
import ProjectVisual from '@/components/ProjectVisual';
import VimeoProjectPlayer from '@/components/VimeoProjectPlayer';
import { parseVimeoUrl } from '@/lib/vimeo';

const previousVideoSlugs: Record<string, string> = {
  'deborah-workshop': 'biuty-app-effortless-hair-braiding',
  'rusam-home-service': 'biuty-app-on-demand-booking',
};

const liveProjectSites: Record<string, string | undefined> = {
  'kraft-society': 'https://kraftsociety.com/',
};

const biutyBriefs: Record<string, string> = {
  'biuty-app': 'Show first-time customers how to book, pay and earn loyalty points in the BIUTY app.',
  'biuty-app-effortless-hair-braiding': 'Show how the app can help a customer find and book a braider, using one appointment to tell the story.',
  'biuty-app-on-demand-booking': 'Show what it looks like to book a hair-braiding appointment from home.',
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
  const liveProjectSite = liveProjectSites[project.slug];
  const brief = project.brief || biutyBriefs[project.slug];
  const otherProjects = projects.filter((item) => item.slug !== project.slug);
  const sameGroup = project.group ? otherProjects.filter((item) => item.group === project.group) : [];
  const relatedProjects = [...sameGroup, ...otherProjects.filter((item) => !sameGroup.includes(item))].slice(0, 3);

  return (
    <div id="top">
      <section className="project-hero">
        <div className="project-hero-inner">
          <Link className="back-link" to="/work"><ArrowLeft size={16} /> All work</Link>
          <span className="kicker-line">{project.group ?? 'Selected work'}</span>
          <h1 className="h-display">{project.title}</h1>
          <p className="section-lead">{project.description}</p>
        </div>
      </section>

      {(hasVideo || project.image || project.mobileImage) && (
        <div className="project-media">
          {hasVideo ? <VimeoProjectPlayer key={project.slug + project.videoUrl} project={project} /> : <ProjectVisual project={project} detail />}
        </div>
      )}

      <section className="project-body" aria-label="About this project">
        <dl className="project-facts">
          {project.group && <div className="project-fact">
            <dt className="label">Category</dt><dd className="value">{project.group}</dd>
          </div>}
          {project.category && <div className="project-fact">
            <dt className="label">Project type</dt><dd className="value">{project.category}</dd>
          </div>}
          <div className="project-fact">
            <dt className="label">Deliverable</dt><dd className="value">{project.built}</dd>
          </div>
        </dl>
        <div className="project-story">
          {brief && <div className="project-copy-block"><h2>The brief</h2><p>{brief}</p></div>}
          <div className="project-copy-block"><h2>What we did</h2><p>{project.scope || project.description}</p></div>
          {liveProjectSite && <a className="btn btn-ghost" href={liveProjectSite} target="_blank" rel="noopener noreferrer">Visit the live KRAFT store <span className="btn-icon"><ArrowUpRight size={16} aria-hidden="true" /></span></a>}
          <Link className="btn btn-solid" to="/contact">
            {hasVideo ? 'Get a video project quote' : project.group === 'Websites' ? 'Get a website quote' : 'Get a project quote'}
            <span className="btn-icon"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
      </section>

      {project.slug === 'kraft-society' && (
        <section className="project-studio-preview" aria-labelledby="kraft-studio-heading">
          <span className="kicker-line">Behind the shop</span>
          <h2 className="h-display" id="kraft-studio-heading">KRAFT Studio<span className="serif-em">.</span></h2>
          <p>One dashboard to see what’s selling, check stock, and keep track of orders and verified payments.</p>
          <figure>
            <img src="/images/portfolio/kraft-studio-demo.webp" alt="KRAFT Studio overview showing sales, stock alerts and most-viewed products" width={1380} height={1009} loading="lazy" decoding="async" />
            <figcaption>KRAFT Studio shown with demo data. <a href="/images/portfolio/kraft-studio-demo.webp" target="_blank" rel="noopener noreferrer">View full-size screenshot</a></figcaption>
          </figure>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="related-work" aria-labelledby="related-work-heading">
          <div className="related-work-heading">
            <div>
              <span className="kicker-line">More selected work</span>
              <h2 className="h-display" id="related-work-heading">Related <span className="serif-em">projects.</span></h2>
            </div>
            <Link className="btn btn-ghost" to="/work">View all work <span className="btn-icon"><ArrowUpRight size={16} /></span></Link>
          </div>
          <div className="related-work-grid">
            {relatedProjects.map((item) => <ProjectCard key={item.slug} project={item} />)}
          </div>
        </section>
      )}
    </div>
  );
}
