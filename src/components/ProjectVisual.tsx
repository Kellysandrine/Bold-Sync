import { useState } from 'react';
import type { PortfolioProject } from '@/lib/siteContent';

export default function ProjectVisual({ project, detail = false }: { project: PortfolioProject; detail?: boolean }) {
  const [failedSource, setFailedSource] = useState('');
  const desktopImage = project.image && failedSource !== project.image ? project.image : '';
  if (!desktopImage && !project.mobileImage) return null;

  return (
    <div className={`portfolio-visual ${detail ? 'portfolio-visual-detail' : ''}`}>
      {desktopImage && <img src={desktopImage} alt={`${project.title} website, desktop view`} loading="lazy" decoding="async" onError={() => setFailedSource(project.image)} />}
      {project.mobileImage && <img className="portfolio-mobile" src={project.mobileImage} alt={`${project.title} website, mobile view`} loading="lazy" decoding="async" />}
    </div>
  );
}
