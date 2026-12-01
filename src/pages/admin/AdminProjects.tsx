import { getPortfolioGroup, portfolioGroups, regularProjectTags, setPortfolioGroup } from '@/lib/portfolioGroups';
import { Link } from 'react-router-dom';
import CrudPage, { type Column, type FieldDef } from './CrudPage';

const columns: Column[] = [
  { key: 'title', label: 'Title' },
  { key: 'portfolio_group', label: 'Work filter', render: (row) => getPortfolioGroup(String(row.category ?? ''), tagsOf(row.tags)) ?? 'All projects only' },
  { key: 'year', label: 'Year' },
  { key: 'image', label: 'Cover', render: (row) => row.image ? <img className="portfolio-thumb" src={String(row.image)} alt="" /> : 'No screenshot' },
  { key: 'is_published', label: 'Site status', render: (row) => row.is_published ? <Link to={`/work/${encodeURIComponent(String(row.slug))}`}>Published ↗</Link> : 'Draft' },
  { key: 'sort_order', label: 'Order' },
];

const fields: FieldDef[] = [
  { key: 'title', label: 'Title', type: 'text', placeholder: 'Project name' },
  { key: 'slug', label: 'Slug', type: 'text', placeholder: 'url-friendly-name' },
  { key: 'portfolio_group', label: 'Portfolio category', type: 'select', options: [...portfolioGroups] },
  { key: 'category', label: 'Client industry / project label', type: 'text', placeholder: 'e.g. Construction company' },
  { key: 'description', label: 'Description', type: 'textarea', placeholder: 'One-line summary' },
  { key: 'image', label: 'Project cover URL or /images/ path', type: 'text' },
  { key: 'mobile_image', label: 'Mobile screenshot URL or /images/ path', type: 'text' },
  { key: 'brief', label: 'Case study brief', type: 'textarea' },
  { key: 'scope', label: 'What we built', type: 'textarea' },
  { key: 'is_published', label: 'Show on Home, Work and the project page', type: 'checkbox' },
  { key: 'tone', label: 'Tone', type: 'select', options: ['peach', 'blue', 'yellow'] },
  { key: 'year', label: 'Year', type: 'text', placeholder: '2025' },
  { key: 'tags', label: 'Tags', type: 'tags', placeholder: 'Branding, Design, Marketing' },
  { key: 'sort_order', label: 'Sort Order', type: 'number' },
];

const tagsOf = (value: unknown): string[] => Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];

export default function AdminProjects() {
  return <CrudPage table="projects" title="Portfolio" note="Choose a portfolio category to place an approved project under the right Work filter. Published projects appear on Home and Work; drafts stay private."
    columns={columns} fields={fields}
    toForm={(row) => ({ ...row, portfolio_group: getPortfolioGroup(String(row.category ?? ''), tagsOf(row.tags)), tags: regularProjectTags(tagsOf(row.tags)) })}
    toRecord={({ portfolio_group, ...values }) => ({ ...values, tags: setPortfolioGroup(tagsOf(values.tags), portfolio_group) })} />;
}
