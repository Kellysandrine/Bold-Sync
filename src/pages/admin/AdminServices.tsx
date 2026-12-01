import CrudPage, { type Column, type FieldDef } from './CrudPage';

const columns: Column[] = [
  { key: 'number', label: 'No.' },
  { key: 'title', label: 'Title' },
  { key: 'detail', label: 'Detail' },
  { key: 'tone', label: 'Tone' },
  { key: 'sort_order', label: 'Order' },
];

const fields: FieldDef[] = [
  { key: 'number', label: 'Number', type: 'text', placeholder: '01' },
  { key: 'title', label: 'Title', type: 'text', placeholder: 'Brand strategy' },
  { key: 'detail', label: 'Detail', type: 'text', placeholder: 'Short one-line description' },
  { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Full paragraph' },
  { key: 'includes', label: 'Includes', type: 'tags', placeholder: 'Positioning, Naming, Identity systems' },
  { key: 'image', label: 'Image URL', type: 'text', placeholder: 'https://...' },
  { key: 'tone', label: 'Tone', type: 'select', options: ['peach', 'blue', 'yellow'] },
  { key: 'sort_order', label: 'Sort Order', type: 'number' },
];

export default function AdminServices() {
  return <CrudPage table="services" title="Services" note="These offerings appear on Home and Services in sort order. Keep Web Design & Development first." columns={columns} fields={fields} />;
}
