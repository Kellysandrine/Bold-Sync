import CrudPage, { type Column, type FieldDef } from './CrudPage';

const columns: Column[] = [
  { key: 'name', label: 'Client' },
  { key: 'url', label: 'Website' },
  { key: 'sort_order', label: 'Order' },
];

const fields: FieldDef[] = [
  { key: 'name', label: 'Client Name', type: 'text', placeholder: 'Winhuma Capital' },
  { key: 'url', label: 'Website URL', type: 'text', placeholder: 'https://...' },
  { key: 'sort_order', label: 'Sort Order', type: 'number' },
];

export default function AdminClients() {
  return <CrudPage table="clients" title="Client proof" note="These names appear in the homepage proof strip. Only add confirmed client relationships." columns={columns} fields={fields} />;
}
