import { getPortfolioGroup, regularProjectTags } from './portfolioGroups';
import { useEffect, useState } from 'react';
import { selectedWork, services, clients } from '@/data';
import { fetchClients, fetchProjects, fetchServices, hasBackend } from './supabase';

export type PortfolioProject = (typeof selectedWork)[number];

function useContent<T>(fallback: T, load: () => Promise<T>) {
  const [content, setContent] = useState(fallback);
  const [loading, setLoading] = useState(hasBackend);
  useEffect(() => {
    if (!hasBackend) return;
    let active = true;
    load().then((value) => { if (active) setContent(value); })
      .catch(() => { /* Render the reviewed, bundled content if the backend is unavailable. */ })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [load]);
  return { content, loading };
}

const loadProjects = async (): Promise<PortfolioProject[]> => (await fetchProjects()).map((row) => ({
  slug: row.slug, title: row.title, category: row.category, description: row.description,
  tone: row.tone, group: getPortfolioGroup(row.category, row.tags),
  built: regularProjectTags(row.tags).join(' · ') || getPortfolioGroup(row.category, row.tags) || 'Creative project',
  image: row.image, mobileImage: row.mobile_image, brief: row.brief, scope: row.scope, videoUrl: row.video_url,
}));
const loadServices = async (): Promise<typeof services> => (await fetchServices()).map((row) => ({
  number: row.number, title: row.title, short: row.detail, description: row.description,
  deliverables: row.includes, tone: row.tone,
}));
const loadClients = async () => (await fetchClients()).map(({ name, url }) => ({ name, url }));

// The bundled videos are for a local preview only. In production, staff controls
// their visibility and edits through Supabase.
const portfolioFallback = hasBackend ? selectedWork.filter((project) => !project.videoUrl) : selectedWork;
export const usePortfolio = () => useContent(portfolioFallback, loadProjects);
export const useServices = () => useContent(services, loadServices).content;
export const useClients = () => useContent(clients, loadClients).content;
