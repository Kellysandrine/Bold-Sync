import { getPortfolioGroup, portfolioGroups, regularProjectTags, setPortfolioGroup } from '@/lib/portfolioGroups';
import { parseVimeoUrl } from '@/lib/vimeo';
import { Link } from 'react-router-dom';
import CrudPage, { type Column, type FieldDef } from './CrudPage';

const columns: Column[] = [
  { key: 'title', label: 'Title' },
  { key: 'portfolio_group', label: 'Work filter', render: (row) => getPortfolioGroup(String(row.category ?? ''), tagsOf(row.tags)) ?? 'All projects only' },
  { key: 'year', label: 'Year' },
  { key: 'video_url', label: 'Video', render: (row) => parseVimeoUrl(String(row.video_url ?? '')) ? 'Vimeo' : '—' },
  { key: 'image', label: 'Cover', render: (row) => row.image ? <img className="portfolio-thumb" src={String(row.image)} alt="" /> : 'No screenshot' },
  { key: 'is_published', label: 'Site status', render: (row) => row.is_published ? <Link to={`/work/${encodeURIComponent(String(row.slug))}`}>Published ↗</Link> : 'Draft' },
  { key: 'sort_order', label: 'Order' },
];

const fields: FieldDef[] = [
  { key: 'title', label: 'Title', type: 'text', placeholder: 'Project name' },
  { key: 'slug', label: 'Slug', type: 'text', placeholder: 'url-friendly-name' },
  { key: 'portfolio_group', label: 'Portfolio category', type: 'select', options: [...portfolioGroups] },
  { key: 'category', label: 'Client industry / project label', type: 'text', placeholder: 'e.g. Construction company' },
  { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Short portfolio card summary' },
  { key: 'image', label: 'Project cover URL or /images/ path', type: 'text' },
  { key: 'video_url', label: 'Vimeo video URL (optional)', type: 'text', placeholder: 'https://vimeo.com/123456789' },
  { key: 'mobile_image', label: 'Mobile screenshot URL or /images/ path', type: 'text' },
  { key: 'brief', label: 'Case study brief', type: 'textarea' },
  { key: 'scope', label: 'What we did / project details', type: 'textarea' },
  { key: 'is_published', label: 'Publish on the website', type: 'checkbox' },
  { key: 'tone', label: 'Tone', type: 'select', options: ['peach', 'blue', 'yellow'] },
  { key: 'year', label: 'Year', type: 'text', placeholder: '2025' },
  { key: 'tags', label: 'Tags', type: 'tags', placeholder: 'Branding, Design, Marketing' },
  { key: 'sort_order', label: 'Sort Order', type: 'number' },
];

const tagsOf = (value: unknown): string[] => Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];

export default function AdminProjects() {
  return <CrudPage table="projects" title="Portfolio" note="Choose a portfolio category to place an approved project under the right Work filter. Add the full Vimeo share link or player URL. Published video projects appear in the Work portfolio."
    columns={columns} fields={fields}
    toForm={(row) => ({ ...row, portfolio_group: getPortfolioGroup(String(row.category ?? ''), tagsOf(row.tags)), tags: regularProjectTags(tagsOf(row.tags)) })}
    toRecord={({ portfolio_group, video_url, ...values }) => {
      const url = String(video_url ?? '').trim();
      if (url && !parseVimeoUrl(url)) throw new Error('Enter a Vimeo video link, not a profile link or embed code.');
      return { ...values, video_url: url, tags: setPortfolioGroup(tagsOf(values.tags), portfolio_group) };
    }} />;
}
