import { clientProof } from '@/lib/clientProof';
import CrudPage, { type Column, type FieldDef } from './CrudPage';

const columns: Column[] = [
  { key: 'name', label: 'Client' },
  { key: 'logo', label: 'Home logo', render: (row) => {
    const proof = clientProof(String(row.name ?? ''));
    return proof ? <img className="portfolio-thumb" src={proof.image} alt="" /> : 'No approved logo';
  } },
  { key: 'url', label: 'Website' },
  { key: 'sort_order', label: 'Order' },
];

const fields: FieldDef[] = [
  { key: 'name', label: 'Client Name', type: 'text', placeholder: 'World Intermedia Network' },
  { key: 'url', label: 'Website URL', type: 'text', placeholder: 'https://...' },
  { key: 'sort_order', label: 'Sort Order', type: 'number' },
];

export default function AdminClients() {
  return <CrudPage table="clients" title="Client proof" note="The homepage carousel uses the approved logo files bundled with the site. Changes here update client records, not the carousel." columns={columns} fields={fields} />;
}
