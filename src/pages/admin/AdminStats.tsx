import CrudPage, { type Column, type FieldDef } from './CrudPage';

const columns: Column[] = [
  { key: 'number', label: 'Number' },
  { key: 'label', label: 'Label' },
  { key: 'sub', label: 'Subtext' },
  { key: 'sort_order', label: 'Order' },
];

const fields: FieldDef[] = [
  { key: 'number', label: 'Number', type: 'text', placeholder: '72' },
  { key: 'label', label: 'Label', type: 'text', placeholder: 'NPS score' },
  { key: 'sub', label: 'Subtext', type: 'text', placeholder: 'Updated 09/2026' },
  { key: 'sort_order', label: 'Sort Order', type: 'number' },
];

export default function AdminStats() {
  return <CrudPage table="stats" title="Stats" columns={columns} fields={fields} />;
}
