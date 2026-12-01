import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import type { PortfolioProject } from '@/lib/siteContent';
import { parseVimeoUrl } from '@/lib/vimeo';

export default function VimeoProjectPlayer({ project }: { project: PortfolioProject }) {
  const [playing, setPlaying] = useState(false);
  const video = parseVimeoUrl(project.videoUrl);
  if (!video) return null;

  return (
    <figure className="portfolio-video">
      <div className="portfolio-video-frame">
        {playing ? (
          <iframe
            src={video.embed}
            title={`Video: ${project.title}`}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            ref={(frame) => frame?.focus()}
          />
        ) : (
          <button type="button" className="portfolio-video-play" onClick={() => setPlaying(true)} aria-label={`Play ${project.title}`}>
            {project.image && <img src={project.image} alt="" decoding="async" />}
            <span className="portfolio-play-label"><Play size={20} aria-hidden="true" /> Play video</span>
          </button>
        )}
      </div>
      <figcaption>
        <a href={video.watch} target="_blank" rel="noopener noreferrer">Watch on Vimeo <ArrowUpRight size={15} aria-hidden="true" /></a>
      </figcaption>
    </figure>
  );
}
